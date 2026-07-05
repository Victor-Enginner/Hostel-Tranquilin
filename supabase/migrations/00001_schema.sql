-- Tranquilin OS - Database Schema
-- Migration 00001: Initial Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USER PROFILES (extends Supabase Auth)
-- ============================================
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'operator', 'morador', 'investor')),
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'morador')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- UNITS
-- ============================================
CREATE TABLE public.units (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  cidade TEXT NOT NULL,
  estado TEXT NOT NULL,
  endereco TEXT NOT NULL,
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  description TEXT,
  photos TEXT[] DEFAULT '{}',
  capacity INTEGER NOT NULL DEFAULT 1,
  price_monthly DECIMAL(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'inactive', 'reserved')),
  operator_id UUID NOT NULL REFERENCES public.profiles(id),
  occupancy_rate DECIMAL(5, 2) DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- MORADORES (Residents)
-- ============================================
CREATE TABLE public.moradores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id),
  unit_id UUID NOT NULL REFERENCES public.units(id),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
  check_in DATE NOT NULL,
  check_out DATE,
  contract_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- PAYMENTS
-- ============================================
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  morador_id UUID NOT NULL REFERENCES public.moradores(id),
  unit_id UUID NOT NULL REFERENCES public.units(id),
  amount DECIMAL(10, 2) NOT NULL,
  due_date DATE NOT NULL,
  paid_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue', 'cancelled')),
  payment_method TEXT NOT NULL DEFAULT 'pix' CHECK (payment_method IN ('pix', 'credit_card', 'boleto', 'cash')),
  pix_code TEXT,
  pix_qr_code TEXT,
  transaction_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- CHAMADOS (Tickets)
-- ============================================
CREATE TABLE public.tickets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  unit_id UUID NOT NULL REFERENCES public.units(id),
  morador_id UUID NOT NULL REFERENCES public.moradores(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('manutencao', 'limpeza', 'ruido', 'infraestrutura', 'outros')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  assigned_to UUID REFERENCES public.profiles(id),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- INVESTMENTS
-- ============================================
CREATE TABLE public.investments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  investor_id UUID NOT NULL REFERENCES public.profiles(id),
  unit_id UUID NOT NULL REFERENCES public.units(id),
  amount DECIMAL(10, 2) NOT NULL,
  fraction_percentage DECIMAL(5, 2) NOT NULL,
  monthly_return DECIMAL(10, 2) DEFAULT 0,
  total_returned DECIMAL(10, 2) DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.moradores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.investments ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read their own profile, admin can read all
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR auth.jwt()->>'role' = 'admin');

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Units: operators can CRUD their own units, everyone can read active
CREATE POLICY "Anyone can view active units" ON public.units
  FOR SELECT USING (status = 'active' OR operator_id = auth.uid() OR auth.jwt()->>'role' IN ('admin', 'investor'));

CREATE POLICY "Operators can insert units" ON public.units
  FOR INSERT WITH CHECK (operator_id = auth.uid() OR auth.jwt()->>'role' = 'admin');

CREATE POLICY "Operators can update own units" ON public.units
  FOR UPDATE USING (operator_id = auth.uid() OR auth.jwt()->>'role' = 'admin');

-- Moradores
CREATE POLICY "Users can view own morador records" ON public.moradores
  FOR SELECT USING (user_id = auth.uid() OR auth.jwt()->>'role' IN ('admin', 'operator'));

-- Payments
CREATE POLICY "Users can view own payments" ON public.payments
  FOR SELECT USING (
    morador_id IN (SELECT id FROM public.moradores WHERE user_id = auth.uid())
    OR auth.jwt()->>'role' IN ('admin', 'operator')
  );

-- Tickets
CREATE POLICY "Users can view own tickets" ON public.tickets
  FOR SELECT USING (
    morador_id IN (SELECT id FROM public.moradores WHERE user_id = auth.uid())
    OR assigned_to = auth.uid()
    OR auth.jwt()->>'role' IN ('admin', 'operator')
  );

CREATE POLICY "Moradores can create tickets" ON public.tickets
  FOR INSERT WITH CHECK (
    morador_id IN (SELECT id FROM public.moradores WHERE user_id = auth.uid())
  );

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_units_operator ON public.units(operator_id);
CREATE INDEX idx_units_cidade ON public.units(cidade);
CREATE INDEX idx_moradores_user ON public.moradores(user_id);
CREATE INDEX idx_moradores_unit ON public.moradores(unit_id);
CREATE INDEX idx_payments_morador ON public.payments(morador_id);
CREATE INDEX idx_payments_status ON public.payments(status);
CREATE INDEX idx_tickets_unit ON public.tickets(unit_id);
CREATE INDEX idx_tickets_status ON public.tickets(status);
CREATE INDEX idx_investments_investor ON public.investments(investor_id);

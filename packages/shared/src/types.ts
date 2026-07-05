// === User Roles ===
export type UserRole = "admin" | "operator" | "morador" | "investor"

export interface UserProfile {
  id: string
  email: string
  full_name: string
  role: UserRole
  avatar_url?: string
  phone?: string
  created_at: string
  updated_at: string
}

// === Units ===
export type UnitStatus = "active" | "maintenance" | "inactive" | "reserved"

export interface Unit {
  id: string
  name: string
  slug: string
  cidade: string
  estado: string
  endereco: string
  latitude: number
  longitude: number
  description?: string
  photos: string[]
  capacity: number
  price_monthly: number
  status: UnitStatus
  operator_id: string
  occupancy_rate: number
  created_at: string
  updated_at: string
}

// === Moradores (Residents) ===
export type MoradorStatus = "active" | "inactive" | "pending"

export interface Morador {
  id: string
  user_id: string
  unit_id: string
  full_name: string
  email: string
  phone?: string
  status: MoradorStatus
  check_in: string
  check_out?: string
  contract_url?: string
  created_at: string
  updated_at: string
}

// === Payments ===
export type PaymentStatus = "pending" | "paid" | "overdue" | "cancelled"
export type PaymentMethod = "pix" | "credit_card" | "boleto" | "cash"

export interface Payment {
  id: string
  morador_id: string
  unit_id: string
  amount: number
  due_date: string
  paid_at?: string
  status: PaymentStatus
  payment_method: PaymentMethod
  pix_code?: string
  pix_qr_code?: string
  transaction_id?: string
  created_at: string
  updated_at: string
}

// === Chamados (Tickets) ===
export type TicketPriority = "low" | "medium" | "high" | "urgent"
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed"
export type TicketCategory = "manutencao" | "limpeza" | "ruido" | "infraestrutura" | "outros"

export interface Ticket {
  id: string
  unit_id: string
  morador_id: string
  title: string
  description: string
  category: TicketCategory
  priority: TicketPriority
  status: TicketStatus
  assigned_to?: string
  resolved_at?: string
  created_at: string
  updated_at: string
}

// === Dashboard Metrics ===
export interface DashboardMetrics {
  occupancy_rate: number
  monthly_revenue: number
  monthly_profit: number
  active_moradores: number
  total_units: number
  open_tickets: number
  revenue_change: number
  occupancy_change: number
}

// === AI Chat ===
export interface ChatMessage {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  created_at: string
}

// === Investment ===
export interface Investment {
  id: string
  investor_id: string
  unit_id: string
  amount: number
  fraction_percentage: number
  monthly_return: number
  total_returned: number
  status: "active" | "completed" | "cancelled"
  created_at: string
}

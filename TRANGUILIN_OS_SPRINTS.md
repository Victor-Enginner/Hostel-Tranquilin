# 🏗️ TRANQUILIN OS — Pipeline Completo de Produção

> **Versão:** 1.0.0  
> **Stack:** Next.js 14 (App Router) + Turborepo + Tailwind + shadcn/ui + Supabase + Leaflet + Mercado Pago  
> **Público:** City Operators / Investidores / Moradores  
> **Propósito:** Documento mestre para qualquer agente de IDE (Cursor, Windsurf, Codebuff, etc.) executar a produção completa do sistema.

---

## 📋 Índice

1. [Stack e Arquitetura](#1-stack-e-arquitetura)
2. [Estrutura do Projeto](#2-estrutura-do-projeto)
3. [Sprint 0 — Setup & Fundação](#3-sprint-0--setup--fundação)
4. [Sprint 1 — Website Institucional + Landing Page](#4-sprint-1--website-institucional--landing-page)
5. [Sprint 2 — Tranquilin OS Dashboard Core](#5-sprint-2--tranquilin-os-dashboard-core)
6. [Sprint 3 — Portal do Morador + App](#6-sprint-3--portal-do-morador--app)
7. [Sprint 4 — IA Agent + Automations](#7-sprint-4--ia-agent--automations)
8. [Sprint 5 — Motor de Expansão + Partner Network](#8-sprint-5--motor-de-expansão--partner-network)
9. [Sprint 6 — Financeiro, Pagamentos e Métricas](#9-sprint-6--financeiro-pagamentos-e-métricas)
10. [Sprint 7 — Polimento, Testes e Deploy Final](#10-sprint-7--polimento-testes-e-deploy-final)
11. [Sprint 8 — Futuro (Backlog)](#11-sprint-8--futuro-backlog)
12. [Checklists de Qualidade](#12-checklists-de-qualidade)
13. [Pipeline de CI/CD](#13-pipeline-de-cicd)

---

## 1. Stack e Arquitetura

### Stack Confirmada

| Camada | Tecnologia | Versão | Uso |
|--------|-----------|--------|-----|
| **Framework** | Next.js | 14 (App Router) | Frontend + API Routes |
| **Monorepo** | Turborepo | 2.x | Gerenciamento de pacotes |
| **Package Manager** | pnpm | 11.x | Instalação de dependências |
| **Estilo** | Tailwind CSS | 3.4 | Design system |
| **Componentes** | shadcn/ui | latest | UI components |
| **Auth** | Supabase Auth | latest | Login, registros, RLS |
| **Database** | Supabase PostgreSQL | latest | Dados da aplicação |
| **Storage** | Supabase Storage | latest | Upload de fotos/docs |
| **Realtime** | Supabase Realtime | latest | Métricas em tempo real |
| **Mapa** | Leaflet | 1.9 | Mapas interativos |
| **Gráficos** | Recharts | 2.x | Dashboards |
| **IA** | OpenAI / Groq | latest | Chat e automações |
| **Pagamentos** | Mercado Pago | latest | PIX e cartão |
| **Deploy** | Vercel | - | Hospedagem |
| **Animações** | Framer Motion | 11 | Transições |
| **Formulários** | React Hook Form + Zod | latest | Validação |

### Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    Cliente (Browser)                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Landing  │ │Dashboard │ │  Portal  │ │  Mapa    │  │
│  │  Page    │ │ Operator │ │ Morador  │ │Interativo│  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │ Next.js App Router
┌──────────────────────▼──────────────────────────────────┐
│              API Routes / Server Actions                  │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │  Auth    │ │ Unidades │ │Pagamentos│ │   IA     │  │
│  │  Routes  │ │  CRUD    │ │  PIX     │ │  Chat    │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│                  Supabase Backend                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │PostgreSQL│ │   Auth   │ │ Storage  │ │Realtime  │  │
│  │    DB    │ │          │ │  Buckets │ │   DB     │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Fluxo de Dados

```
Usuário → Next.js (SSR/CSR) → Supabase Client → PostgreSQL
                                        ↕
                               Mercado Pago API (PIX)
                                        ↕
                               OpenAI/Groq API (IA Chat)
```

---

## 2. Estrutura do Projeto

```
tranquilin/
├── apps/
│   └── web/                          # Next.js 14 App Router
│       ├── public/                   # Assets estáticos
│       └── src/
│           ├── app/                  # App Router pages
│           │   ├── layout.tsx        # Root layout (SEO, Providers)
│           │   ├── page.tsx          # Landing page
│           │   ├── providers.tsx      # Theme, Toast, Auth listeners
│           │   ├── globals.css       # Tailwind + Tema Tranquilin
│           │   ├── (public)/         # Rotas públicas
│           │   │   ├── unidades/     # Listagem de unidades
│           │   │   ├── sobre/        # Sobre nós
│           │   │   └── contato/      # Contato / WhatsApp
│           │   ├── login/            # Login page
│           │   ├── register/         # Register page
│           │   ├── auth/
│           │   │   └── callback/     # OAuth callback
│           │   ├── dashboard/        # Dashboard operator
│           │   │   ├── page.tsx      # Main dashboard
│           │   │   ├── unidades/     # CRUD unidades
│           │   │   ├── financeiro/   # Financeiro
│           │   │   └── chamados/     # Tickets
│           │   ├── morador/          # Portal morador
│           │   │   ├── page.tsx      # Dashboard morador
│           │   │   ├── pagamento/    # Pagamentos
│           │   │   └── suporte/      # Chat suporte
│           │   ├── investidor/       # Portal investidor
│           │   └── admin/            # Admin central
│           ├── components/           # Componentes React
│           │   ├── ui/               # shadcn/ui components
│           │   ├── layout/           # Sidebar, Navbar, Footer
│           │   ├── mapa/             # Leaflet map components
│           │   ├── dashboard/        # Dashboard widgets
│           │   ├── charts/           # Recharts components
│           │   ├── forms/            # Form components
│           │   └── shared/           # Shared components
│           ├── lib/                  # Utilities
│           │   ├── supabase/         # Supabase clients
│           │   │   ├── client.ts     # Browser client
│           │   │   ├── server.ts     # Server client
│           │   │   └── admin.ts      # Service role client
│           │   ├── utils.ts          # cn() utility
│           │   └── constants.ts      # Constantes do app
│           ├── hooks/                # Custom hooks
│           │   ├── use-auth.ts       # Auth state
│           │   ├── use-units.ts      # Units queries
│           │   └── use-payments.ts   # Payments queries
│           └── types/                # Tipagens específicas
├── packages/
│   ├── shared/                       # Tipos e utilidades compartilhadas
│   │   └── src/
│   │       ├── types.ts              # Todos os tipos do domínio
│   │       └── index.ts
│   └── ui/                           # Componentes UI (shadcn)
│       └── src/
│           ├── button.tsx
│           ├── card.tsx
│           ├── ... (14+ componentes)
│           └── index.ts
├── supabase/
│   └── migrations/
│       └── 00001_schema.sql          # Schema inicial
├── .env.example
├── .prettierrc
├── .npmrc
├── package.json                      # Root monorepo
├── pnpm-workspace.yaml
├── turbo.json
└── TRANGUILIN_OS_SPRINTS.md          # Este documento
```

---

## 3. Sprint 0 — Setup & Fundação

> **Status:** ✅ PARCIALMENTE CONCLUÍDO  
> **Dependências:** Nenhuma  
> **Arquivos criados:** Estrutura do monorepo, Next.js config, Supabase clients, components shadcn/ui, migration SQL, login/register/dashboard pages

### 3.1 Tarefas Pendentes

| # | Tarefa | Arquivos | Prioridade |
|---|--------|----------|------------|
| 0.1 | Configurar ESLint + Prettier + Husky | `.eslintrc.js`, `.husky/pre-commit` | Alta |
| 0.2 | Criar página `/forgot-password` | `apps/web/src/app/forgot-password/page.tsx` | Alta |
| 0.3 | Criar bucket Storage (fotos unidades) | Supabase Dashboard | Média |
| 0.4 | Criar repositório GitHub | `git init && gh repo create` | Alta |
| 0.5 | Deploy inicial Vercel | Vercel Dashboard | Alta |
| 0.6 | Rodar migration SQL no Supabase | Supabase Dashboard > SQL Editor | Crítica |
| 0.7 | Instalar dependências (pnpm install) | `pnpm install` no drive NTFS | Crítica |

### 3.2 Pipeline de Execução para Agente

```bash
# 1. Se estiver no drive exFAT, mover para NTFS
mv /d/TRANQUILIN /c/TRANQUILIN

# 2. Instalar dependências
cd /c/TRANQUILIN
pnpm install

# 3. Configurar ESLint
pnpm add -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin -w
# Criar .eslintrc.js na raiz

# 4. Configurar Husky
pnpm add -D husky lint-staged -w
pnpm husky init
# Adicionar pre-commit hook: npx lint-staged

# 5. Rodar migration no Supabase
# Abrir Supabase Dashboard > SQL Editor > Colar 00001_schema.sql > Run

# 6. Configurar Storage Buckets
# Supabase Dashboard > Storage > Create bucket "unit-photos" (public)
# Create bucket "contracts" (private)

# 7. Build de verificação
pnpm build

# 8. Deploy Vercel
npx vercel --prod
```

### 3.3 Variáveis de Ambiente Necessárias

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 4. Sprint 1 — Website Institucional + Landing Page

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Sprint 0 completa  
> **Duração estimada:** 1 semana  
> **Objetivo:** Site público bonito e funcional com mapa interativo

### 4.1 Arquivos a Criar/Modificar

```
apps/web/src/app/page.tsx                          # Landing page (JÁ CRIADA - aprimorar)
apps/web/src/app/(public)/layout.tsx                # Layout público com navbar
apps/web/src/app/(public)/unidades/page.tsx          # Listagem de unidades
apps/web/src/app/(public)/unidades/[slug]/page.tsx   # Detalhe da unidade
apps/web/src/app/(public)/sobre/page.tsx             # Sobre nós
apps/web/src/app/(public)/contato/page.tsx           # Contato + WhatsApp
apps/web/src/components/mapa/MapaInteractive.tsx     # Mapa Leaflet
apps/web/src/components/mapa/UnitMarker.tsx          # Marker personalizado
apps/web/src/components/public/HeroSection.tsx       # Hero component
apps/web/src/components/public/FeaturesGrid.tsx      # Features grid
apps/web/src/components/public/Testimonials.tsx      # Depoimentos
apps/web/src/components/public/CTASection.tsx        # Call to action
apps/web/src/components/public/UnitCard.tsx          # Card de unidade
```

### 4.2 Implementação Detalhada

#### 4.2.1 Mapa Interativo (Leaflet)

```tsx
// apps/web/src/components/mapa/MapaInteractive.tsx
"use client"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { icon } from "leaflet"

// Ícone personalizado Tranquilin
const tranquilinaIcon = icon({
  iconUrl: "/marker-tranquilin.svg",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
})

interface CityData {
  cidade: string
  lat: number
  lng: number
  unitsCount: number
}

const CIDADES: CityData[] = [
  { cidade: "São Paulo", lat: -23.5505, lng: -46.6333, unitsCount: 5 },
  { cidade: "Campinas", lat: -22.9058, lng: -47.0608, unitsCount: 3 },
  { cidade: "Rio de Janeiro", lat: -22.9068, lng: -43.1729, unitsCount: 4 },
  { cidade: "Belo Horizonte", lat: -19.9167, lng: -43.9345, unitsCount: 2 },
]

export function MapaInteractive() {
  return (
    <div className="w-full h-[500px] rounded-xl overflow-hidden shadow-lg">
      <MapContainer
        center={[-23, -46]}
        zoom={6}
        className="w-full h-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {CIDADES.map((city) => (
          <Marker
            key={city.cidade}
            position={[city.lat, city.lng]}
            icon={tranquilinaIcon}
          >
            <Popup>
              <div className="text-center">
                <strong>{city.cidade}</strong>
                <br />
                <span className="text-sm">{city.unitsCount} unidades</span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
```

#### 4.2.2 Página de Unidades

```tsx
// apps/web/src/app/(public)/unidades/page.tsx
// Server component que busca dados do Supabase
import { createClient } from "@/lib/supabase/server"
import { UnitCard } from "@/components/public/UnitCard"
import { MapaInteractive } from "@/components/mapa/MapaInteractive"

export default async function UnidadesPage() {
  const supabase = createClient()
  const { data: units } = await supabase
    .from("units")
    .select("*")
    .eq("status", "active")
    .order("cidade", { ascending: true })

  return (
    <div className="container py-12 space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Nossas Unidades</h1>
        <p className="text-muted-foreground mt-2">
          Encontre o espaço ideal para sua moradia
        </p>
      </div>

      {/* Mapa */}
      <div className="w-full h-[400px] rounded-xl overflow-hidden">
        <MapaInteractive />
      </div>

      {/* Filtros */}
      <div className="flex gap-4">
        <Input placeholder="Buscar por cidade..." />
        <Select>
          <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Disponível</SelectItem>
            <SelectItem value="reserved">Reservado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid de unidades */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units?.map((unit) => (
          <UnitCard key={unit.id} unit={unit} />
        ))}
      </div>
    </div>
  )
}
```

#### 4.2.3 Componentes Institucionais

```tsx
// apps/web/src/components/public/HeroSection.tsx
export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-tranquilina-50 via-white to-tranquil-blue-50 dark:from-tranquilina-950 dark:via-background dark:to-tranquil-blue-950" />
      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <Badge variant="secondary" className="text-sm">
            🏡 Moradia Urbana Acessível
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Morar na cidade grande{" "}
            <span className="bg-gradient-to-r from-tranquilina-500 to-tranquil-blue-500 bg-clip-text text-transparent">
              nunca foi tão fácil
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tranquilin é a infraestrutura operacional digital para moradia urbana acessível.
            Hostels, coliving e investimento fracionado em um só ecossistema.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/register">Começar Agora</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/unidades">Ver Unidades</Link>
            </Button>
          </div>
          <div className="flex justify-center gap-8 text-sm">
            {[
              { icon: CheckCircle2, text: "Sem fiador" },
              { icon: CheckCircle2, text: "Pagamento via PIX" },
              { icon: CheckCircle2, text: "IA 24h" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-1.5 text-muted-foreground">
                <item.icon className="h-4 w-4 text-tranquilina-500" />
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

### 4.3 Testes

```bash
# Visual
pnpm dev
# Verificar em: http://localhost:3000
# Navegar: Landing → Unidades → Sobre → Contato
# Testar responsivo (mobile/tablet/desktop)
# Testar mapa (zoom, markers, popups)
```

---

## 5. Sprint 2 — Tranquilin OS Dashboard Core

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Sprint 1  
> **Duração estimada:** 2 semanas  
> **Objetivo:** Dashboard principal do Operator funcional

### 5.1 Arquivos a Criar/Modificar

```
apps/web/src/app/dashboard/page.tsx                    # Dashboard principal (JÁ CRIADA - refatorar)
apps/web/src/app/dashboard/layout.tsx                   # Layout do dashboard com sidebar
apps/web/src/components/layout/Sidebar.tsx               # Sidebar navigation
apps/web/src/components/layout/DashboardHeader.tsx       # Top bar
apps/web/src/components/layout/UserNav.tsx               # User dropdown
apps/web/src/components/dashboard/StatCard.tsx           # Card métrica
apps/web/src/components/dashboard/OccupancyChart.tsx     # Gráfico ocupação
apps/web/src/components/dashboard/RevenueChart.tsx       # Gráfico receita
apps/web/src/components/dashboard/RecentPayments.tsx     # Tabela pagamentos recentes
apps/web/src/components/dashboard/OpenTickets.tsx        # Tickets abertos
apps/web/src/components/dashboard/UnitStatus.tsx         # Status das unidades
apps/web/src/app/dashboard/unidades/page.tsx             # CRUD unidades
apps/web/src/app/dashboard/unidades/[id]/page.tsx        # Editar unidade
apps/web/src/app/dashboard/unidades/novo/page.tsx        # Nova unidade
apps/web/src/app/dashboard/financeiro/page.tsx           # Financeiro
apps/web/src/app/dashboard/chamados/page.tsx             # Chamados
apps/web/src/app/dashboard/chamados/[id]/page.tsx        # Detalhe chamado
apps/web/src/app/dashboard/moradores/page.tsx            # Lista moradores
apps/web/src/hooks/use-realtime.ts                       # Hook Supabase Realtime
apps/web/src/hooks/use-dashboard.ts                      # Hook métricas dashboard
```

### 5.2 Componentes Core

#### 5.2.1 Sidebar

```tsx
// apps/web/src/components/layout/Sidebar.tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  Ticket,
  Users,
  Settings,
  LogOut,
} from "lucide-react"
import { Button } from "@tranquilin/ui"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Building2, label: "Unidades", href: "/dashboard/unidades" },
  { icon: Users, label: "Moradores", href: "/dashboard/moradores" },
  { icon: TrendingUp, label: "Financeiro", href: "/dashboard/financeiro" },
  { icon: Ticket, label: "Chamados", href: "/dashboard/chamados" },
  { icon: Settings, label: "Configurações", href: "/dashboard/config" },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 p-4 border-b">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-tranquilina-500 to-tranquil-blue-500 flex items-center justify-center">
          <Building2 className="h-4 w-4 text-white" />
        </div>
        <span className="font-bold">Tranquilin OS</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-tranquilina-50 text-tranquilina-700 dark:bg-tranquilina-950 dark:text-tranquilina-300"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
            {item.label === "Chamados" && (
              <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                3
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
      </div>
    </aside>
  )
}
```

#### 5.2.2 Gráfico de Ocupação (Recharts)

```tsx
// apps/web/src/components/dashboard/OccupancyChart.tsx
"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@tranquilin/ui"

const data = [
  { day: "Seg", occupancy: 82 },
  { day: "Ter", occupancy: 85 },
  { day: "Qua", occupancy: 88 },
  { day: "Qui", occupancy: 87 },
  { day: "Sex", occupancy: 90 },
  { day: "Sáb", occupancy: 92 },
  { day: "Dom", occupancy: 89 },
]

export function OccupancyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Ocupação Diária</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="day"
                className="text-xs text-muted-foreground"
              />
              <YAxis
                domain={[0, 100]}
                className="text-xs text-muted-foreground"
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                formatter={(value: number) => [`${value}%`, "Ocupação"]}
              />
              <Line
                type="monotone"
                dataKey="occupancy"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 4, fill: "#10b981" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
```

#### 5.2.3 Dashboard Principal

```tsx
// apps/web/src/app/dashboard/page.tsx (refatorado)
"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { StatCard } from "@/components/dashboard/StatCard"
import { OccupancyChart } from "@/components/dashboard/OccupancyChart"
import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { RecentPayments } from "@/components/dashboard/RecentPayments"
import { OpenTickets } from "@/components/dashboard/OpenTickets"
import { UnitStatus } from "@/components/dashboard/UnitStatus"
import { Building2, Users, TrendingUp, Ticket } from "lucide-react"

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    occupancy: 85,
    revenue: 12450,
    moradores: 24,
    tickets: 3,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Visão geral das suas unidades
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Ocupação"
          value="85%"
          change="+2%"
          trend="up"
          icon={Building2}
          variant="tranquilina"
        />
        <StatCard
          title="Receita Mensal"
          value="R$ 12.450"
          change="+8%"
          trend="up"
          icon={TrendingUp}
          variant="blue"
        />
        <StatCard
          title="Moradores Ativos"
          value="24"
          change="+3"
          trend="up"
          icon={Users}
          variant="emerald"
        />
        <StatCard
          title="Chamados Abertos"
          value="3"
          change="2 pendentes"
          trend="down"
          icon={Ticket}
          variant="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <OccupancyChart />
        <RevenueChart />
      </div>

      {/* Tables Row */}
      <div className="grid gap-4 md:grid-cols-2">
        <RecentPayments />
        <OpenTickets />
      </div>

      {/* Unit Status */}
      <UnitStatus />
    </div>
  )
}
```

### 5.3 Supabase Realtime Setup

```sql
-- Habilitar Realtime para tabelas do dashboard
ALTER PUBLICATION supabase_realtime ADD TABLE public.units;
ALTER PUBLICATION supabase_realtime ADD TABLE public.moradores;
ALTER PUBLICATION supabase_realtime ADD TABLE public.payments;
```

```tsx
// apps/web/src/hooks/use-realtime.ts
"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { RealtimePostgresChangesPayload } from "@supabase/supabase-js"

export function useRealtimeSubscription<T>(
  table: string,
  initialData: T[]
) {
  const [data, setData] = useState<T[]>(initialData)
  const supabase = createClient()

  useEffect(() => {
    const channel = supabase
      .channel(`realtime-${table}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: table,
        },
        (payload: RealtimePostgresChangesPayload<T>) => {
          if (payload.eventType === "INSERT") {
            setData((prev) => [payload.new, ...prev])
          } else if (payload.eventType === "UPDATE") {
            setData((prev) =>
              prev.map((item: any) =>
                item.id === (payload.new as any).id
                  ? { ...item, ...payload.new }
                  : item
              )
            )
          } else if (payload.eventType === "DELETE") {
            setData((prev) =>
              prev.filter((item: any) => item.id !== (payload.old as any).id)
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [table, supabase])

  return data
}
```

### 5.4 Testes

```bash
# Verificar todas as páginas do dashboard
pnpm dev
# /dashboard - métricas e gráficos
# /dashboard/unidades - CRUD
# /dashboard/chamados - tickets
# Testar responsivo
# Verificar WebSocket Realtime (abrir 2 abas)
```

---

## 6. Sprint 3 — Portal do Morador + App

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Sprint 2  
> **Duração estimada:** 1.5 semanas  
> **Objetivo:** Portal do morador funcional com pagamentos, check-in/out e chat

### 6.1 Arquivos a Criar

```
apps/web/src/app/morador/page.tsx                      # Dashboard morador
apps/web/src/app/morador/layout.tsx                     # Layout do portal morador
apps/web/src/app/morador/contrato/page.tsx              # Visualizar contrato
apps/web/src/app/morador/pagamento/page.tsx             # Pagamentos
apps/web/src/app/morador/pagamento/[id]/page.tsx        # Detalhe pagamento + PIX
apps/web/src/app/morador/chamados/page.tsx              # Abrir chamado
apps/web/src/app/morador/chamados/novo/page.tsx         # Novo chamado
apps/web/src/app/morador/suporte/page.tsx               # Chat suporte IA
apps/web/src/app/morador/checkin/page.tsx               # Check-in digital
apps/web/src/components/morador/ContractViewer.tsx       # Visualizador de contrato
apps/web/src/components/morador/PixPayment.tsx           # Pagamento PIX
apps/web/src/components/morador/CheckInFlow.tsx          # Fluxo check-in
apps/web/src/components/morador/MoradorSidebar.tsx       # Sidebar morador
apps/web/src/components/morador/QrCodePix.tsx            # QR Code PIX
apps/web/src/components/chat/ChatWidget.tsx              # Chat de suporte
apps/web/src/hooks/use-morador.ts                        # Hook dados morador
```

### 6.2 Funcionalidades Core

#### 6.2.1 Dashboard Morador

```tsx
// apps/web/src/app/morador/page.tsx
"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle, Button, Avatar, Badge } from "@tranquilin/ui"
import { Home, CreditCard, Ticket, MessageCircle, Calendar, Key } from "lucide-react"
import Link from "next/link"

export default function MoradorDashboard() {
  const [morador, setMorador] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from("moradores")
        .select("*, unit:units(*)")
        .eq("user_id", user.id)
        .single()

      setMorador(data)
      setLoading(false)
    }
    load()
  }, [supabase])

  if (loading) return <div>Carregando...</div>
  if (!morador) return <div>Você não está vinculado a nenhuma unidade.</div>

  const actions = [
    { icon: CreditCard, label: "Pagamentos", href: "/morador/pagamento", color: "text-tranquilina-500" },
    { icon: Ticket, label: "Abrir Chamado", href: "/morador/chamados/novo", color: "text-amber-500" },
    { icon: MessageCircle, label: "Suporte IA", href: "/morador/suporte", color: "text-tranquil-blue-500" },
    { icon: Calendar, label: "Check-in/out", href: "/morador/checkin", color: "text-purple-500" },
    { icon: Key, label: "Abrir Porta", href: "#", color: "text-rose-500" },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarFallback className="bg-tranquilina-100 text-tranquilina-700 text-lg">
            {morador.full_name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">Olá, {morador.full_name.split(" ")[0]}!</h1>
          <p className="text-muted-foreground">
            {morador.unit?.name} • {morador.unit?.cidade}
          </p>
        </div>
        <Badge variant={morador.status === "active" ? "success" : "warning"}>
          {morador.status === "active" ? "Ativo" : "Pendente"}
        </Badge>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {actions.map((action) => (
          <Link key={action.label} href={action.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
                <div className={`p-3 rounded-full bg-muted group-hover:scale-110 transition-transform ${action.color}`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Contract + Payment Status */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Contrato</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              Check-in: {new Date(morador.check_in).toLocaleDateString("pt-BR")}
            </p>
            {morador.contract_url && (
              <Button variant="link" className="p-0 h-auto" asChild>
                <a href={morador.contract_url} target="_blank">
                  Ver contrato completo →
                </a>
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Próximo Pagamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-tranquilina-500">
              R$ {morador.unit?.price_monthly?.toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground">
              Vencimento: 10/{new Date().getMonth() + 1 < 10 ? `0${new Date().getMonth() + 1}` : new Date().getMonth() + 1}/2024
            </p>
            <Button size="sm" className="mt-2">
              Pagar com PIX
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
```

#### 6.2.2 Pagamento PIX (Mercado Pago)

```tsx
// apps/web/src/components/morador/PixPayment.tsx
"use client"

import { useState } from "react"
import { Button, Card, CardContent, CardHeader, CardTitle } from "@tranquilin/ui"
import { Copy, Check, Loader2 } from "lucide-react"

interface PixPaymentProps {
  amount: number
  onSuccess: () => void
}

export function PixPayment({ amount, onSuccess }: PixPaymentProps) {
  const [loading, setLoading] = useState(false)
  const [pixCode, setPixCode] = useState<string | null>(null)
  const [pixQrCode, setPixQrCode] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const generatePix = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/payments/pix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      })
      const data = await response.json()
      setPixCode(data.pixCode)
      setPixQrCode(data.qrCode)
    } catch (error) {
      console.error("Erro ao gerar PIX:", error)
    } finally {
      setLoading(false)
    }
  }

  const copyPixCode = () => {
    if (pixCode) {
      navigator.clipboard.writeText(pixCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pagamento via PIX</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-tranquilina-500">
            R$ {amount.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground">
            Pague com PIX e confirme instantaneamente
          </p>
        </div>

        {!pixCode ? (
          <Button
            className="w-full"
            size="lg"
            onClick={generatePix}
            disabled={loading}
          >
            {loading ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Gerando PIX...</>
            ) : (
              "Gerar Código PIX"
            )}
          </Button>
        ) : (
          <div className="space-y-4">
            {/* QR Code */}
            {pixQrCode && (
              <div className="flex justify-center">
                <img
                  src={`data:image/png;base64,${pixQrCode}`}
                  alt="QR Code PIX"
                  className="w-48 h-48"
                />
              </div>
            )}

            {/* Pix Code */}
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono truncate max-w-[80%]">{pixCode}</p>
                <Button variant="ghost" size="icon" onClick={copyPixCode}>
                  {copied ? (
                    <Check className="h-4 w-4 text-tranquilina-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Após o pagamento, a confirmação é automática
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
```

#### 6.2.3 API Route — Gerar PIX

```tsx
// apps/web/src/app/api/payments/pix/route.ts
import { NextResponse } from "next/server"
import { MercadoPagoConfig, Payment } from "mercadopago"

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN!,
})

export async function POST(request: Request) {
  try {
    const { amount, description = "Aluguel Tranquilin" } = await request.json()

    const payment = new Payment(client)
    const result = await payment.create({
      body: {
        transaction_amount: amount,
        description,
        payment_method_id: "pix",
        payer: { email: "comprador@email.com" },
      },
    })

    return NextResponse.json({
      pixCode: result.point_of_interaction?.transaction_data?.qr_code,
      qrCode: result.point_of_interaction?.transaction_data?.qr_code_base64,
      id: result.id,
    })
  } catch (error) {
    console.error("Erro ao gerar PIX:", error)
    return NextResponse.json(
      { error: "Erro ao processar pagamento" },
      { status: 500 }
    )
  }
}
```

### 6.3 Testes

```bash
# Testar portal morador
pnpm dev
# Login como morador
# /morador - dashboard
# /morador/pagamento - gerar PIX
# /morador/chamados - criar ticket
# /morador/suporte - chat IA
# /morador/checkin - fluxo check-in
```

---

## 7. Sprint 4 — IA Agent + Automations

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Sprint 3  
> **Duração estimada:** 2 semanas  
> **Objetivo:** Agente IA 24h com WhatsApp + Web Chat + Automações

### 7.1 Arquivos a Criar

```
apps/web/src/app/api/chat/route.ts                        # API chat IA
apps/web/src/app/api/chat/webhook/whatsapp/route.ts       # WhatsApp webhook
apps/web/src/app/api/automations/route.ts                 # Automações
apps/web/src/lib/ai/openai.ts                             # OpenAI client
apps/web/src/lib/ai/groq.ts                               # Groq client (fallback)
apps/web/src/lib/ai/prompts.ts                            # Prompts estruturados
apps/web/src/lib/ai/tools.ts                              # Tools para o agente
apps/web/src/lib/automations/payment-reminder.ts          # Lembrete pagamento
apps/web/src/lib/automations/pricing-suggestion.ts         # Sugestão preço dinâmico
apps/web/src/lib/automations/cleaning-order.ts             # Ordem limpeza automática
apps/web/src/lib/automations/reports.ts                   # Relatórios inteligentes
apps/web/src/components/chat/ChatWidget.tsx                # Widget web chat
apps/web/src/components/chat/ChatMessage.tsx               # Bolha de mensagem
apps/web/src/components/chat/ChatInput.tsx                 # Input de mensagem
```

### 7.2 Implementação

#### 7.2.1 Prompts do Agente IA

```ts
// apps/web/src/lib/ai/prompts.ts
export const SYSTEM_PROMPT = `
Você é a Tranquilina, assistente IA do Tranquilin OS.
Você ajuda moradores, operators e investidores com:

**Moradores:**
- Informações sobre pagamentos e faturas
- Abertura de chamados de manutenção/limpeza
- Regras do contrato e da casa
- Horários de check-in/check-out
- Conexão com suporte humano se necessário

**Operators:**
- Relatórios de ocupação e receita
- Sugestões de preço dinâmico
- Alertas de manutenção preventiva
- Análise de desempenho das unidades

**Investidores:**
- Retorno sobre investimento
- Oportunidades de expansão
- Análise de mercado

**Regras:**
1. Seja educada e profissional
2. Use linguagem simples e direta
3. Se não souber, encaminhe para suporte humano
4. Priorize segurança - nunca compartilhe dados sensíveis
5. Responda em português do Brasil
6. Seu tom é amigável mas profissional
`

export const PAYMENT_REMINDER_PROMPT = `
Você é um assistente de cobrança do Tranquilin.
Lembre o morador sobre o pagamento do aluguel que vence em breve.

**Contexto:**
- Nome: {nome}
- Valor: R$ {valor}
- Vencimento: {vencimento}
- Dias atraso: {dias_atraso}

**Tom:** Amigável mas direto. Lembre dos benefícios de manter o pagamento em dia.
**Ação:** Se o morador disser que já pagou, verifique o status no sistema.
`

export const PRICING_SUGGESTION_PROMPT = `
Você é um analista de precificação do Tranquilin.
Analise os dados e sugira um preço otimizado.

**Dados Atuais:**
- Preço atual: R$ {preco_atual}
- Ocupação: {ocupacao}%
- Concorrência na região: {concorrencia}
- Histórico de preços: {historico}

**Sugestão:** Recomende um preço com justificativa baseada nos dados.
`
```

#### 7.2.2 API Chat IA

```tsx
// apps/web/src/app/api/chat/route.ts
import { NextResponse } from "next/server"
import OpenAI from "openai"
import { SYSTEM_PROMPT } from "@/lib/ai/prompts"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Fallback para Groq se OpenAI falhar
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

export async function POST(request: Request) {
  try {
    const { messages, context } = await request.json()

    // Adicionar contexto do usuário (unidade, status, etc.)
    const contextualMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...(context ? [{ role: "system", content: `Contexto do usuário: ${JSON.stringify(context)}` }] : []),
      ...messages,
    ]

    // Tenta OpenAI primeiro, fallback para Groq
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: contextualMessages,
        temperature: 0.7,
        max_tokens: 1000,
      })

      return NextResponse.json({
        message: completion.choices[0].message,
      })
    } catch (openaiError) {
      console.warn("OpenAI falhou, tentando Groq:", openaiError)

      const completion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: contextualMessages,
        temperature: 0.7,
        max_tokens: 1000,
      })

      return NextResponse.json({
        message: completion.choices[0].message,
        provider: "groq",
      })
    }
  } catch (error) {
    console.error("Erro no chat:", error)
    return NextResponse.json(
      { error: "Erro ao processar mensagem" },
      { status: 500 }
    )
  }
}
```

#### 7.2.3 Widget de Chat

```tsx
// apps/web/src/components/chat/ChatWidget.tsx
"use client"

import { useState, useRef, useEffect } from "react"
import { Button, Input, Avatar } from "@tranquilin/ui"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Olá! Sou a Tranquilina, assistente virtual do Tranquilin. Como posso ajudar? 🏡",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages
            .concat(userMessage)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      const data = await response.json()

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message.content,
        },
      ])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Desculpe, tive um problema. Pode tentar novamente?",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Chat Button */}
      <Button
        className="fixed bottom-4 right-4 z-50 rounded-full h-14 w-14 shadow-xl"
        onClick={() => setOpen(!open)}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-4 z-50 w-80 sm:w-96 h-[500px] bg-background border rounded-xl shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-tranquilina-500 to-tranquil-blue-500 p-4 text-white">
            <div className="flex items-center gap-3">
              <Bot className="h-6 w-6" />
              <div>
                <p className="font-semibold">Tranquilina IA</p>
                <p className="text-xs text-white/80">Online • Resposta instantânea</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2 max-w-[80%]",
                  msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div
                  className={cn(
                    "p-3 rounded-xl text-sm",
                    msg.role === "user"
                      ? "bg-tranquilina-500 text-white rounded-br-sm"
                      : "bg-muted rounded-bl-sm"
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2">
                <div className="bg-muted p-3 rounded-xl rounded-bl-sm">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 bg-muted-foreground/30 rounded-full animate-bounce" />
                    <div className="h-2 w-2 bg-muted-foreground/30 rounded-full animate-bounce delay-100" />
                    <div className="h-2 w-2 bg-muted-foreground/30 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Digite sua mensagem..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1"
              />
              <Button size="icon" onClick={sendMessage} disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
```

### 7.3 Automações

#### 7.3.1 Lembrete de Pagamento

```tsx
// apps/web/src/lib/automations/payment-reminder.ts
import { createClient } from "@/lib/supabase/server"

export async function checkPaymentReminders() {
  const supabase = createClient()
  const today = new Date()

  // Buscar pagamentos que vencem em 3 dias
  const threeDaysLater = new Date(today)
  threeDaysLater.setDate(threeDaysLater.getDate() + 3)

  const { data: upcomingPayments } = await supabase
    .from("payments")
    .select("*, morador:momentes(*)")
    .eq("status", "pending")
    .lte("due_date", threeDaysLater.toISOString().split("T")[0])
    .gte("due_date", today.toISOString().split("T")[0])

  // Para cada pagamento, enviar notificação
  for (const payment of upcomingPayments || []) {
    await sendNotification({
      type: "payment_reminder",
      userId: payment.morador.user_id,
      title: "Pagamento próximo do vencimento",
      message: `Seu pagamento de R$ ${payment.amount} vence em breve!`,
    })
  }
}

async function sendNotification(notification: {
  type: string
  userId: string
  title: string
  message: string
}) {
  // Implementar: WhatsApp, Email, ou notificação in-app
  console.log(`[NOTIFICATION] ${notification.type} para ${notification.userId}: ${notification.title}`)
}
```

#### 7.3.2 Sugestão de Preço Dinâmico

```tsx
// apps/web/src/lib/automations/pricing-suggestion.ts
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function suggestPrice(unitData: {
  currentPrice: number
  occupancy: number
  cidade: string
  capacity: number
}) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "Você é um analista de precificação imobiliária. Dê apenas o valor numérico sugerido.",
      },
      {
        role: "user",
        content: `Unidade em ${unitData.cidade}, capacidade ${unitData.capacity} pessoas.
        Preço atual: R$ ${unitData.currentPrice}
        Ocupação: ${unitData.occupancy}%
        Qual o preço ideal sugerido?`,
      },
    ],
    temperature: 0.3,
  })

  return completion.choices[0].message.content
}
```

### 7.4 Testes

```bash
# Testar chat IA
pnpm dev
# Abrir /morador/suporte
# Testar perguntas sobre pagamento, manutenção, etc.
# Verificar fallback Groq (remover temporariamente OPENAI_API_KEY)

# Testar automações
curl -X POST http://localhost:3000/api/automations/check-payments
```

---

## 8. Sprint 5 — Motor de Expansão + Partner Network

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Sprint 4  
> **Duração estimada:** 1.5 semanas  
> **Objetivo:** CRM, onboarding de operators e contratos digitais

### 8.1 Arquivos a Criar

```
apps/web/src/app/(public)/tornar-se-operator/page.tsx    # Landing para operators
apps/web/src/app/operator/onboarding/page.tsx             # Fluxo onboarding
apps/web/src/app/operator/onboarding/steps.tsx            # Passos onboarding
apps/web/src/app/operator/kit/page.tsx                    # Tranquilin Kit digital
apps/web/src/app/operator/expansao/page.tsx               # Dashboard expansão
apps/web/src/app/admin/crm/page.tsx                        # CRM (admin)
apps/web/src/app/admin/crm/leads/page.tsx                  # Leads
apps/web/src/app/admin/crm/contracts/page.tsx             # Contratos digitais
apps/web/src/components/operator/OnboardingWizard.tsx      # Wizard onboarding
apps/web/src/components/operator/CitySelector.tsx          # Seletor de cidades
apps/web/src/components/operator/ExpansionMap.tsx          # Mapa de expansão
apps/web/src/components/operator/TranquilinKit.tsx         # Kit digital viewer
apps/web/src/components/admin/LeadTable.tsx                # Tabela de leads
apps/web/src/components/admin/ContractDigital.tsx           # Contrato digital
```

### 8.2 Onboarding Flow

```
1. Landing "Torne-se um City Operator"
   ↓
2. Formulário de interesse (nome, email, cidade, telefone)
   ↓
3. Dashboard de pré-aprovação
   ↓
4. Assinatura de contrato digital
   ↓
5. Acesso ao Tranquilin Kit (docs, vídeos, checklist)
   ↓
6. Primeira unidade cadastrada
   ↓
7. Dashboard operator ativo!
```

#### 8.2.1 Wizard de Onboarding

```tsx
// apps/web/src/components/operator/OnboardingWizard.tsx
"use client"

import { useState } from "react"
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Label, Progress } from "@tranquilin/ui"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"

const steps = [
  { id: 1, title: "Dados Pessoais" },
  { id: 2, title: "Endereço da Unidade" },
  { id: 3, title: "Documentação" },
  { id: 4, title: "Revisão e Contrato" },
  { id: 5, title: "Concluído!" },
]

export function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(1)

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nome completo</Label>
              <Input placeholder="Seu nome" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="seu@email.com" />
            </div>
            <div className="space-y-2">
              <Label>Telefone</Label>
              <Input placeholder="(11) 99999-9999" />
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Cidade</Label>
              <Input placeholder="São Paulo" />
            </div>
            <div className="space-y-2">
              <Label>Endereço da unidade</Label>
              <Input placeholder="Rua, número, bairro" />
            </div>
            <div className="space-y-2">
              <Label>Capacidade</Label>
              <Input type="number" placeholder="Ex: 4 pessoas" />
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Faça upload dos documentos necessários:
            </p>
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-tranquilina-500 transition-colors cursor-pointer">
              <p className="text-sm font-medium">Arraste seus documentos aqui</p>
              <p className="text-xs text-muted-foreground mt-1">
                RG, CPF, Comprovante de residência
              </p>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <p className="font-medium">Resumo do Cadastro</p>
              <div className="text-sm space-y-1">
                <p><strong>Nome:</strong> João Silva</p>
                <p><strong>Email:</strong> joao@email.com</p>
                <p><strong>Cidade:</strong> São Paulo</p>
                <p><strong>Unidade:</strong> 4 pessoas</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms">
                Aceito os{" "}
                <a href="#" className="text-tranquilina-600 hover:underline">
                  termos e condições
                </a>
              </label>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="text-center py-8 space-y-4">
            <div className="h-16 w-16 rounded-full bg-tranquilina-100 dark:bg-tranquilina-900 flex items-center justify-center mx-auto">
              <Check className="h-8 w-8 text-tranquilina-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Cadastro Concluído!</h3>
              <p className="text-muted-foreground">
                Seu acesso ao Tranquilin OS será ativado em até 24h.
              </p>
            </div>
          </div>
        )
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="mb-4">
          <Progress value={(currentStep / steps.length) * 100} className="h-2" />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`text-center ${
                step.id === currentStep ? "text-tranquilina-600 font-medium" : ""
              }`}
            >
              <div
                className={`h-8 w-8 rounded-full mx-auto mb-1 flex items-center justify-center text-xs ${
                  step.id < currentStep
                    ? "bg-tranquilina-500 text-white"
                    : step.id === currentStep
                    ? "bg-tranquilina-100 text-tranquilina-600 border-2 border-tranquilina-500"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step.id < currentStep ? <Check className="h-4 w-4" /> : step.id}
              </div>
              <span className="hidden sm:inline">{step.title}</span>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        {renderStep()}

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
          </Button>
          <Button
            onClick={() => {
              if (currentStep < steps.length) {
                setCurrentStep(currentStep + 1)
              }
            }}
            disabled={currentStep === steps.length}
          >
            {currentStep === steps.length - 1 ? "Finalizar" : "Próximo"}{" "}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
```

### 8.3 Testes

```bash
# Testar onboarding
pnpm dev
# /tornar-se-operator - landing
# /operator/onboarding - wizard completo
# /admin/crm - tabela de leads
```

---

## 9. Sprint 6 — Financeiro, Pagamentos e Métricas

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Sprint 5  
> **Duração estimada:** 1 semana  
> **Objetivo:** Sistema financeiro robusto com PIX recorrente e relatórios

### 9.1 Arquivos a Criar

```
apps/web/src/app/api/payments/webhook/route.ts               # Webhook Mercado Pago
apps/web/src/app/api/payments/subscription/route.ts           # Assinatura recorrente
apps/web/src/app/api/reports/route.ts                         # Relatórios
apps/web/src/app/dashboard/financeiro/page.tsx                # Dashboard financeiro avançado
apps/web/src/app/dashboard/relatorios/page.tsx                # Relatórios
apps/web/src/app/investidor/page.tsx                          # Dashboard investidor
apps/web/src/app/investidor/fracoes/page.tsx                  # Frações de investimento
apps/web/src/components/dashboard/FinancialOverview.tsx       # Visão financeira
apps/web/src/components/dashboard/RevenueByUnit.tsx           # Receita por unidade
apps/web/src/components/dashboard/ProfitChart.tsx             # Gráfico de lucro
apps/web/src/components/dashboard/TransactionHistory.tsx      # Histórico transações
apps/web/src/components/dashboard/InvestmentSimulator.tsx     # Simulador de investimento
apps/web/src/components/dashboard/ExportReport.tsx            # Exportar relatório
apps/web/src/lib/payments/mercado-pago.ts                     # Mercado Pago SDK utils
apps/web/src/lib/payments/webhook-handler.ts                  # Handler webhook
apps/web/src/lib/reports/generator.ts                        # Gerador de relatórios
```

### 9.2 Webhook Mercado Pago

```tsx
// apps/web/src/app/api/payments/webhook/route.ts
import { NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

export async function POST(request: Request) {
  const body = await request.json()
  const supabase = createAdminClient()

  // Verificar tipo de evento
  if (body.type === "payment") {
    const paymentId = body.data.id

    // Buscar detalhes do pagamento no Mercado Pago
    const response = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentId}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
        },
      }
    )
    const payment = await response.json()

    if (payment.status === "approved") {
      // Atualizar status do pagamento no banco
      await supabase
        .from("payments")
        .update({
          status: "paid",
          paid_at: new Date().toISOString(),
          transaction_id: paymentId.toString(),
        })
        .eq("transaction_id", paymentId.toString())

      // Notificar morador
      await supabase.from("notifications").insert({
        user_id: payment.external_reference,
        title: "Pagamento Confirmado!",
        message: `Seu pagamento de R$ ${payment.transaction_amount} foi confirmado.`,
        type: "payment_success",
      })
    }
  }

  return NextResponse.json({ received: true })
}
```

### 9.3 Investment Simulator

```tsx
// apps/web/src/components/dashboard/InvestmentSimulator.tsx
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, Input, Button, Label } from "@tranquilin/ui"
import { TrendingUp, Calculator } from "lucide-react"

export function InvestmentSimulator() {
  const [investment, setInvestment] = useState(10000)
  const [monthlyReturn, setMonthlyReturn] = useState<number | null>(null)

  const simulate = () => {
    // Taxa média de retorno: 0.8% ao mês
    const rate = 0.008
    const result = investment * rate
    setMonthlyReturn(result)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-tranquilina-500" />
          Simulador de Investimento
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Valor do Investimento</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              R$
            </span>
            <Input
              type="number"
              className="pl-8"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
            />
          </div>
        </div>

        <Button className="w-full" onClick={simulate}>
          <TrendingUp className="mr-2 h-4 w-4" /> Simular Retorno
        </Button>

        {monthlyReturn !== null && (
          <div className="bg-gradient-to-r from-tranquilina-50 to-tranquil-blue-50 dark:from-tranquilina-950 dark:to-tranquil-blue-950 p-4 rounded-lg space-y-2">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Retorno Mensal Estimado</p>
              <p className="text-3xl font-bold text-tranquilina-500">
                R$ {monthlyReturn.toFixed(2)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Taxa</p>
                <p className="font-medium">0.8% a.m.</p>
              </div>
              <div>
                <p className="text-muted-foreground">Retorno Anual</p>
                <p className="font-medium">R$ {(monthlyReturn * 12).toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
```

### 9.4 Testes

```bash
# Testar webhook (ngrok + Mercado Pago)
ngrok http 3000
# Configurar webhook no Mercado Pago: https://api.mercadopago.com/webhooks

# Testar simulador
pnpm dev
# /dashboard/financeiro - dashboard financeiro
# /investidor/fracoes - simulador de investimento
```

---

## 10. Sprint 7 — Polimento, Testes e Deploy Final

> **Status:** 🔄 NÃO INICIADO  
> **Dependências:** Todas as sprints anteriores  
> **Duração estimada:** 1 semana  
> **Objetivo:** MVP polido e pronto para investidores

### 10.1 Tarefas

| # | Tarefa | Descrição |
|---|--------|-----------|
| 7.1 | Testes manuais completos | Navegar por todas as rotas, testar todos os fluxos |
| 7.2 | Testes automatizados | Jest + React Testing Library para componentes críticos |
| 7.3 | Responsividade | Verificar mobile, tablet, desktop em todas as páginas |
| 7.4 | Performance | Lighthouse score > 90 (Performance, Accessibility, SEO) |
| 7.5 | Documentação | README completo, instruções de setup, diagramas |
| 7.6 | Modo apresentação | Preparar modo demo para investidores |
| 7.7 | Domínio customizado | Configurar domínio + SSL no Vercel |
| 7.8 | Otimização de imagens | WebP, lazy loading, blur placeholders |
| 7.9 | SEO final | Meta tags, Open Graph, sitemap, robots.txt |
| 7.10 | Analytics | Configurar Google Analytics ou Plausible |

### 10.2 Otimizações de Performance

```tsx
// apps/web/next.config.js - Otimizações finais
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@tranquilin/ui", "@tranquilin/shared"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
}

module.exports = nextConfig
```

### 10.3 Relatório Lighthouse

```bash
# Metas:
# Performance: 90+
# Accessibility: 90+
# Best Practices: 90+
# SEO: 95+

# Verificar localmente
npx lighthouse http://localhost:3000 --view
```

---

## 11. Sprint 8 — Futuro (Backlog)

> **Status:** 📋 BACKLOG  
> **Dependências:** MVP completo

### 11.1 Itens Prioritários

| # | Feature | Descrição | Complexidade |
|---|---------|-----------|--------------|
| 8.1 | Tokenização Blockchain | Frações de imóveis como tokens digitais | Muito Alta |
| 8.2 | IoT (Fechaduras Inteligentes) | Integração com APIs de fechaduras | Alta |
| 8.3 | App Mobile Nativo | React Native / Expo | Alta |
| 8.4 | Multi-idioma | i18n (PT-BR, EN, ES) | Média |
| 8.5 | Admin Central Completo | Gerenciamento global do sistema | Alta |
| 8.6 | Marketplace de Fornecedores | Limpeza, manutenção, reformas | Média |
| 8.7 | Gamificação | Sistema de reputação para moradores | Média |
| 8.8 | API Pública | REST API para parceiros | Alta |
| 8.9 | Dashboard Avançado | Drill-down, forecasting, ML | Alta |
| 8.10 | Smart Contracts | Automação de aluguéis via blockchain | Muito Alta |

---

## 12. Checklists de Qualidade

### 12.1 Checklist por Sprint

```markdown
## Sprint N — Checklist

### Código
- [ ] Tipagem TypeScript correta (strict mode)
- [ ] Componentes "use client" vs Server Components corretos
- [ ] Error boundaries implementados
- [ ] Loading states (skeleton/spinner)
- [ ] Empty states (quando não há dados)
- [ ] Responsivo (mobile-first)
- [ ] Acessibilidade (aria labels, roles, keyboard nav)

### Dados
- [ ] RLS policies configuradas no Supabase
- [ ] Validação de input (Zod)
- [ ] Proteção contra SQL injection (via Supabase client)
- [ ] Cache strategy (Next.js revalidation)

### Testes
- [ ] Teste manual completo
- [ ] Funciona em mobile
- [ ] Funciona em dark mode
- [ ] Build sem erros (`pnpm build`)

### Deploy
- [ ] Variáveis de ambiente configuradas
- [ ] Migration SQL aplicada
- [ ] Domínio configurado
- [ ] SSL ativo
```

### 12.2 Cores e Design System

```css
/* Tema Tranquilin - Referência Rápida */
:root {
  /* Verde Tranquilin (Primary) */
  --tranquilina-500: #10b981;
  
  /* Azul Tranquilin (Secondary) */
  --tranquil-blue-500: #2563eb;
  
  /* Gradiente padrão */
  --gradient-primary: linear-gradient(135deg, #10b981, #2563eb);
  
  /* Bordas */
  --radius: 0.75rem;
  
  /* Sombras */
  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
}
```

---

## 13. Pipeline de CI/CD

### 13.1 GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  quality:
    name: Quality Check
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - uses: pnpm/action-setup@v2
        with:
          version: 11
      
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      
      - run: pnpm install
      
      - run: pnpm lint
      - run: pnpm check-types
      - run: pnpm build

  deploy:
    name: Deploy to Vercel
    needs: quality
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

### 13.2 Comandos de Produção

```bash
# Desenvolvimento
pnpm dev                    # Rodar em dev (http://localhost:3000)
pnpm lint                   # Verificar lint
pnpm check-types            # Verificar tipos TypeScript

# Build
pnpm build                  # Build de produção
pnpm start                  # Rodar build localmente

# Deploy
npx vercel                  # Deploy preview
npx vercel --prod           # Deploy produção

# Supabase
# Aplicar migrations via Supabase Dashboard > SQL Editor
# ou via CLI: supabase db push

# Ambiente
cp .env.example .env.local  # Configurar variáveis de ambiente
```

---

## 🚀 Próximos Passos Imediatos

Para qualquer agente de IDE executar agora:

```bash
# 1. Mover para NTFS (se estiver em exFAT)
mv /d/TRANQUILIN /c/TRANQUILIN

# 2. Instalar dependências
cd /c/TRANQUILIN
pnpm install

# 3. Configurar variáveis de ambiente
cp .env.example .env.local
# Preencher NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY

# 4. Aplicar migration no Supabase (via Dashboard SQL Editor)

# 5. Verificar build
pnpm build

# 6. Deploy
npx vercel

# 7. Iniciar Sprint 0 pendentes (ESLint, Husky, forgot-password)
```

---

> **Documento gerado em:** Julho 2026  
> **Versão:** 1.0.0  
> **Stack:** Next.js 14 + Turborepo + Supabase + Tailwind + shadcn/ui + Leaflet + Mercado Pago  
> **Próxima revisão:** Após conclusão do MVP

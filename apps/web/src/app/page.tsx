"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import type { CSSProperties, ReactNode } from "react"
import {
  ArrowRight,
  BadgeDollarSign,
  Building2,
  CircleDollarSign,
  Clock3,
  LineChart,
  MapPin,
  RadioTower,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  WalletCards,
} from "lucide-react"

const heroVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4"

const useCaseVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4"

const partnerBrands = [
  {
    name: "Supabase",
    style: {
      fontFamily: "Georgia, serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      fontSize: "15px",
    },
  },
  {
    name: "PIX",
    style: {
      fontFamily: "Arial, sans-serif",
      fontWeight: 900,
      letterSpacing: "0.08em",
      fontSize: "13px",
    },
  },
  {
    name: "OpenAI",
    style: {
      fontFamily: "Trebuchet MS, sans-serif",
      fontWeight: 600,
      letterSpacing: "0.01em",
      fontSize: "15px",
      fontStyle: "italic",
    },
  },
  {
    name: "Mercado Pago",
    style: {
      fontFamily: "Courier New, monospace",
      fontWeight: 700,
      letterSpacing: "0.08em",
      fontSize: "13px",
    },
  },
  {
    name: "Timescale",
    style: {
      fontFamily: "Palatino, Book Antiqua, serif",
      fontWeight: 400,
      letterSpacing: "-0.01em",
      fontSize: "16px",
    },
  },
  {
    name: "n8n",
    style: {
      fontFamily: "Impact, Arial Narrow, sans-serif",
      fontWeight: 400,
      letterSpacing: "0.04em",
      fontSize: "14px",
    },
  },
  {
    name: "Vercel",
    style: {
      fontFamily: "Verdana, sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.03em",
      fontSize: "13px",
    },
  },
]

const backerBrands = [
  {
    name: "City Operators",
    style: {
      fontFamily: "Times New Roman, serif",
      fontWeight: 400,
      letterSpacing: "0.02em",
      fontSize: "14px",
    },
  },
  {
    name: "Investidores Tech",
    style: {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontWeight: 900,
      letterSpacing: "0.08em",
      fontSize: "16px",
    },
  },
  {
    name: "Real Estate",
    style: {
      fontFamily: "Impact, Arial Narrow, sans-serif",
      fontWeight: 700,
      letterSpacing: "0.05em",
      fontSize: "18px",
    },
  },
  {
    name: "Coliving",
    style: {
      fontFamily: "Georgia, serif",
      fontWeight: 600,
      letterSpacing: "-0.02em",
      fontSize: "17px",
    },
  },
  {
    name: "Fundos Urbanos",
    style: {
      fontFamily: "Helvetica, Arial, sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.01em",
      fontSize: "15px",
    },
  },
  {
    name: "Proptechs",
    style: {
      fontFamily: "Verdana, sans-serif",
      fontWeight: 700,
      letterSpacing: "0.06em",
      fontSize: "14px",
      textTransform: "uppercase",
    },
  },
  {
    name: "Operacao 24h",
    style: {
      fontFamily: "Courier New, monospace",
      fontWeight: 700,
      letterSpacing: "0.18em",
      fontSize: "14px",
    },
  },
  {
    name: "Comunidade",
    style: {
      fontFamily: "Palatino, serif",
      fontWeight: 500,
      letterSpacing: "0.03em",
      fontSize: "15px",
    },
  },
]

const unitMetrics = [
  { label: "Ocupacao", value: "98%", detail: "42 moradores ativos", icon: Users },
  {
    label: "Receita mensal",
    value: "R$ 34,2k",
    detail: "PIX + recorrencia",
    icon: BadgeDollarSign,
  },
  { label: "Lucro liquido", value: "R$ 18,1k", detail: "52,9% margem", icon: LineChart },
  { label: "Yield alvo", value: "1,62% a.m.", detail: "18,5% ao ano", icon: TrendingUp },
]

const investorFlow = [
  "Mapa digital",
  "Metricas da unidade",
  "Valor minimo R$ 5.000",
  "Contrato digital",
  "PIX confirmado",
  "Digital share",
]

function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 128.005 191.173 C 128.448 156.208 156.93 128 192 128 L 192 64 L 128 64 C 128 99.346 99.346 128 64 128 L 64 192 L 128 192 Z M 192 256 L 64 256 C 28.654 256 0 227.346 0 192 L 0 64 L 64 64 L 64 0 L 192 0 C 227.346 0 256 28.654 256 64 L 256 192 L 192 192 Z" />
    </svg>
  )
}

function ArrowPill({
  children,
  href,
  tone = "dark",
}: {
  children: ReactNode
  href: string
  tone?: "dark" | "light"
}) {
  const isLight = tone === "light"

  return (
    <Link
      className={`inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-base font-semibold transition-colors duration-200 md:text-lg ${
        isLight ? "bg-white text-black hover:bg-zinc-100" : "bg-black text-white hover:bg-zinc-800"
      }`}
      href={href}
    >
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isLight ? "bg-black text-white" : "bg-white text-black"
        }`}
      >
        <ArrowRight className="h-5 w-5" />
      </span>
    </Link>
  )
}

function BrandMarquee({
  brands,
  className = "",
  trackClassName = "tranquilin-marquee-track",
}: {
  brands: typeof partnerBrands
  className?: string
  trackClassName?: string
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={trackClassName}>
        {[...brands, ...brands].map((brand, index) => (
          <span
            className="mx-7 shrink-0 whitespace-nowrap text-black/55"
            key={`${brand.name}-${index}`}
            style={brand.style as CSSProperties}
          >
            {brand.name}
          </span>
        ))}
      </div>
    </div>
  )
}

function PremiumCursor() {
  const arrowRef = useRef<SVGSVGElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return
    }

    document.body.classList.add("tranquilin-custom-cursor")

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    const setVisible = (visible: boolean) => {
      arrowRef.current?.classList.toggle("is-visible", visible)
      glowRef.current?.classList.toggle("is-visible", visible)
    }

    const moveCursor = (event: PointerEvent) => {
      mouseX = event.clientX
      mouseY = event.clientY

      arrowRef.current?.style.setProperty("transform", `translate3d(${mouseX}px, ${mouseY}px, 0)`)
      glowRef.current?.style.setProperty(
        "transform",
        `translate3d(${mouseX + 8}px, ${mouseY + 10}px, 0) translate(-50%, -50%)`
      )

      const target = event.target instanceof Element ? event.target : null
      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, select, label, [role='button']")
      )

      arrowRef.current?.classList.toggle("is-active", isInteractive)
      glowRef.current?.classList.toggle("is-active", isInteractive)
      setVisible(true)
    }

    document.addEventListener("pointermove", moveCursor)
    document.addEventListener("pointerleave", () => setVisible(false))

    return () => {
      document.body.classList.remove("tranquilin-custom-cursor")
      document.removeEventListener("pointermove", moveCursor)
    }
  }, [])

  return (
    <>
      <div aria-hidden="true" className="tranquilin-cursor-glow" ref={glowRef} />
      <svg
        aria-hidden="true"
        className="tranquilin-cursor-arrow"
        fill="none"
        ref={arrowRef}
        viewBox="0 0 32 36"
      >
        <path
          d="M3.2 2.8 27.4 20.1 17.1 22.6 12.8 32.7 3.2 2.8Z"
          fill="#050505"
          stroke="rgba(255,255,255,0.72)"
          strokeLinejoin="round"
          strokeWidth="1.35"
        />
        <path
          d="M2.6 8.1C1.2 6.1 1.1 3.9 2.8 1.8M7.5 2.1C5.2.9 2.9 1.1 1.1 2.8"
          stroke="#050505"
          strokeLinecap="round"
          strokeWidth="1.4"
        />
      </svg>
    </>
  )
}

function CityMap() {
  return (
    <div className="relative min-h-[520px] overflow-hidden rounded-2xl border border-black/10 bg-[#101419] shadow-[0_30px_80px_rgba(0,0,0,0.24)] md:min-h-[620px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/tranquilin-city-blocks.png')" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.1)_48%,rgba(0,0,0,0.56)_100%)]" />

      <div className="absolute left-6 top-6 rounded-full bg-white/92 px-4 py-2 text-xs font-semibold text-black shadow-sm backdrop-blur">
        Tranquilin City
      </div>
      <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-black/74 px-4 py-2 text-xs font-semibold text-white shadow-sm backdrop-blur">
        <RadioTower className="h-4 w-4 text-emerald-300" />
        live data
      </div>

      <div className="absolute left-[42%] top-[23%] rounded-full bg-black px-3 py-1 text-[11px] font-semibold text-white shadow-lg shadow-black/30">
        HOT
      </div>
      <div className="absolute left-[55%] top-[16%] rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-black shadow-lg shadow-black/20">
        100%
      </div>
      <div className="absolute right-[18%] top-[42%] rounded-full bg-black px-3 py-1 text-[11px] font-semibold text-white shadow-lg shadow-black/30">
        NOVO
      </div>
      <div className="absolute bottom-[34%] left-[34%] hidden rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-black shadow-lg md:block">
        98%
      </div>
      <div className="absolute bottom-[31%] right-[30%] hidden rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-black shadow-lg md:block">
        94%
      </div>

      <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {unitMetrics.map((metric) => (
          <div
            className="rounded-xl bg-black/78 p-4 text-white shadow-sm ring-1 ring-white/24 backdrop-blur-md"
            key={metric.label}
          >
            <metric.icon className="mb-3 h-5 w-5 text-emerald-300" />
            <div className="text-lg font-semibold tracking-tight text-white">{metric.value}</div>
            <div className="text-xs text-white/72">{metric.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#F5F5F5] text-black">
      <PremiumCursor />
      <section className="relative flex min-h-[92svh] flex-col overflow-hidden bg-[#F5F5F5]">
        <nav className="absolute left-0 right-0 top-0 z-20 px-5 py-5 md:px-6">
          <div className="mx-auto flex max-w-[88rem] items-center justify-between">
            <Link className="flex items-center gap-3 text-black" href="/">
              <LogoIcon className="h-7 w-7" />
              <span className="text-2xl font-semibold tracking-tight">Tranquilin</span>
            </Link>

            <div className="hidden items-center gap-8 text-base font-semibold text-zinc-700 md:flex">
              <Link className="transition-colors duration-200 hover:text-black" href="#cidade">
                Cidade
              </Link>
              <Link className="transition-colors duration-200 hover:text-black" href="#investir">
                Investir
              </Link>
              <Link className="transition-colors duration-200 hover:text-black" href="#metricas">
                Metricas
              </Link>
              <Link className="transition-colors duration-200 hover:text-black" href="#operacao">
                Operacao
              </Link>
              <Link className="transition-colors duration-200 hover:text-black" href="/login">
                Entrar
              </Link>
            </div>

            <Link
              className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-zinc-800 md:px-7 md:text-base"
              href="/register"
            >
              Abrir conta
            </Link>
          </div>
        </nav>

        <div className="flex flex-1 items-end px-4 pb-4 pt-20 md:px-6 md:pb-6">
          <div
            className="relative mx-auto w-full max-w-[88rem] overflow-hidden rounded-2xl"
            style={{ height: "calc(92svh - 96px)" }}
          >
            <video
              autoPlay
              className="absolute inset-0 h-full w-full object-cover"
              loop
              muted
              playsInline
              src={heroVideo}
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(245,245,245,0.98)_0%,rgba(245,245,245,0.72)_38%,rgba(245,245,245,0.08)_72%),linear-gradient(180deg,rgba(245,245,245,0.36),rgba(245,245,245,0.12))]" />

            <div className="relative z-10 flex h-full flex-col items-start justify-start p-7 pt-24 md:p-12 md:pt-28">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-black/65 backdrop-blur">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                Investimento digital em moradia urbana
              </div>
              <h1
                className="mb-4 max-w-3xl text-5xl font-semibold leading-[0.94] text-black md:text-7xl"
                style={{ letterSpacing: "-0.04em" }}
              >
                Tranquilin City
              </h1>
              <p className="mb-8 max-w-md text-base leading-relaxed text-black/70 md:text-lg">
                Um mapa vivo de unidades reais, receita em tempo real e investimento fracionado para
                transformar predios urbanos em ativos digitais acessiveis.
              </p>
              <ArrowPill href="/register">Investir agora</ArrowPill>

              <BrandMarquee brands={partnerBrands} className="mt-16 w-full max-w-md md:mt-20" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-5 py-8 md:px-6 md:py-8" id="cidade">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-start">
          <div className="md:sticky md:top-8">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
              <Building2 className="h-4 w-4 text-emerald-300" />
              Prototipo Sprint 1
            </div>
            <h2
              className="mb-7 max-w-xl text-4xl font-semibold leading-tight md:text-6xl"
              style={{ letterSpacing: "-0.04em" }}
            >
              A cidade vira um dashboard de investimento.
            </h2>
            <p className="max-w-md text-lg leading-relaxed text-black/62 md:text-xl">
              Cada predio representa uma unidade Tranquilin real. O investidor clica, ve ocupacao,
              receita, lucro, moradores, vagas, meta captada e decide participar.
            </p>
            <div className="mt-8">
              <ArrowPill href="#investir">Ver fluxo</ArrowPill>
            </div>
          </div>

          <CityMap />
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-5 py-10 md:px-6" id="metricas">
        <div className="mx-auto max-w-[88rem]">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {unitMetrics.map((metric) => (
              <div
                className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-black/5"
                key={metric.label}
              >
                <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-full bg-[#E4F8EE] text-emerald-700">
                  <metric.icon className="h-5 w-5" />
                </div>
                <div className="text-3xl font-semibold tracking-tight">{metric.value}</div>
                <div className="mt-2 text-sm font-semibold text-black/62">{metric.label}</div>
                <p className="mt-5 text-sm leading-relaxed text-black/50">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-5 py-24 md:px-6">
        <div className="mx-auto max-w-[88rem]">
          <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start">
            <div>
              <h2
                className="mb-8 text-4xl font-semibold leading-tight md:text-5xl"
                style={{ letterSpacing: "-0.03em" }}
              >
                Conheca o Tranquilin.
              </h2>
              <ArrowPill href="/register">Entrar na lista</ArrowPill>
            </div>
            <p className="text-2xl leading-relaxed text-black/68 md:text-3xl">
              Uma camada operacional para moradia urbana: captacao, contrato digital, PIX, ocupacao,
              atendimento IA e distribuicao de resultados em uma experiencia visual.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div
              className="relative min-h-80 overflow-hidden rounded-2xl bg-cover bg-center p-7 text-black shadow-sm lg:col-span-2"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1280&q=85')",
              }}
            >
              <div className="absolute inset-0 bg-white/62" />
              <div className="relative flex min-h-64 flex-col justify-between">
                <h3
                  className="max-w-xs text-2xl font-semibold leading-snug"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Predios que viram ativos digitais
                </h3>
                <p className="max-w-xs text-base leading-relaxed text-black/68">
                  O mapa mostra demanda, ocupacao e retorno por unidade, conectando capital a
                  moradia urbana com transparencia.
                </p>
              </div>
            </div>

            <div className="flex min-h-80 flex-col justify-between rounded-2xl bg-[#24213B] p-7 text-white shadow-sm">
              <ShieldCheck className="h-7 w-7 text-emerald-300" />
              <div>
                <h3 className="mb-4 whitespace-pre-line text-2xl font-semibold leading-snug">
                  Contrato digital,{"\n"}compliance automatico.
                </h3>
                <p className="text-base leading-relaxed text-white/62">
                  Assinatura eletronica, registro do investidor e trilha operacional para cada
                  aporte.
                </p>
              </div>
            </div>

            <div className="flex min-h-80 flex-col justify-between rounded-2xl bg-[#24213B] p-7 text-white shadow-sm">
              <Clock3 className="h-7 w-7 text-sky-300" />
              <div>
                <h3 className="mb-4 whitespace-pre-line text-2xl font-semibold leading-snug">
                  Dados vivos,{"\n"}sem planilha manual.
                </h3>
                <p className="text-base leading-relaxed text-white/62">
                  Ocupacao, receita, lucro, chamados e vagas atualizados no dashboard do investidor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-5 md:px-6">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 items-center gap-8 md:grid-cols-4">
          <p className="text-base leading-relaxed text-black/62">
            Construido para conectar operadores, investidores e moradores em uma rede urbana
            inteligente.
          </p>
          <BrandMarquee
            brands={backerBrands}
            className="md:col-span-3"
            trackClassName="tranquilin-backers-track"
          />
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-5 py-24 md:px-6" id="investir">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
          <div className="md:pr-12 md:pt-2">
            <p className="mb-2 text-sm text-black/55">Tranquilin City na pratica</p>
            <h2
              className="mb-6 text-5xl font-semibold leading-none md:text-6xl"
              style={{ letterSpacing: "-0.04em" }}
            >
              Fluxo do investidor
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-black/60">
              Da descoberta da unidade ate o acompanhamento em tempo real, o processo fica visual,
              rastreavel e pronto para captacao fracionada.
            </p>

            <div className="mt-10 grid gap-3">
              {investorFlow.map((step, index) => (
                <div
                  className="flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-sm ring-1 ring-black/5"
                  key={step}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-black/72">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[720px] overflow-hidden rounded-2xl">
            <video
              autoPlay
              className="absolute inset-0 h-full w-full object-cover"
              loop
              muted
              playsInline
              src={useCaseVideo}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,245,245,0.92)_0%,rgba(245,245,245,0.48)_45%,rgba(0,0,0,0.72)_100%)]" />
            <div className="relative z-10 flex min-h-[720px] flex-col justify-between p-8 md:p-12">
              <div>
                <h3
                  className="mb-5 text-4xl font-semibold leading-tight md:text-5xl"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  Tranquilin SP - Centro
                </h3>
                <p className="mb-8 max-w-md text-base leading-relaxed text-black/70">
                  Unidade piloto com 42 moradores, 2 vagas abertas e meta de captacao de R$ 500.000
                  para validacao do primeiro ciclo.
                </p>
                <Link
                  className="group inline-flex items-center gap-3 font-semibold text-black"
                  href="/register"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur transition-colors group-hover:bg-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  Comecar aporte
                </Link>
              </div>

              <div className="grid gap-3 rounded-2xl bg-black/72 p-4 text-white backdrop-blur md:grid-cols-2">
                <div className="rounded-xl bg-white/10 p-4">
                  <MapPin className="mb-3 h-5 w-5 text-emerald-300" />
                  <p className="text-xs text-white/55">Captado</p>
                  <p className="text-2xl font-semibold">R$ 326k / R$ 500k</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <WalletCards className="mb-3 h-5 w-5 text-sky-300" />
                  <p className="text-xs text-white/55">Ticket minimo</p>
                  <p className="text-2xl font-semibold">R$ 5.000</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <CircleDollarSign className="mb-3 h-5 w-5 text-amber-300" />
                  <p className="text-xs text-white/55">Distribuicao</p>
                  <p className="text-2xl font-semibold">mensal</p>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <Users className="mb-3 h-5 w-5 text-fuchsia-300" />
                  <p className="text-xs text-white/55">Comunidade</p>
                  <p className="text-2xl font-semibold">18 investidores</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-20 text-white md:px-6" id="operacao">
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">
              Proximas 8 semanas
            </p>
            <h2
              className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl"
              style={{ letterSpacing: "-0.04em" }}
            >
              Do prototipo ao primeiro investidor com dados reais.
            </h2>
          </div>
          <div className="grid gap-3">
            {[
              "Semana 1-2: mapa estatico com 1 unidade real",
              "Semana 3-4: API de ocupacao, receita e moradores",
              "Semana 5-6: abrir captacao fracionada piloto",
              "Semana 7-8: replicar para a segunda unidade",
            ].map((item) => (
              <div
                className="rounded-2xl bg-white/8 p-5 text-base font-semibold text-white/82 ring-1 ring-white/10"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

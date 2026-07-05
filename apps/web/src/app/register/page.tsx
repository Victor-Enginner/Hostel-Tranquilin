"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { UserRole } from "@tranquilin/shared"
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@tranquilin/ui"
import { Building2, Loader2, UserPlus } from "lucide-react"

const roles: { value: UserRole; label: string; description: string }[] = [
  { value: "morador", label: "Morador", description: "Quero alugar um espaço" },
  { value: "operator", label: "City Operator", description: "Quero operar unidades" },
  { value: "investor", label: "Investidor", description: "Quero investir em imóveis" },
]

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<UserRole>("morador")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getSupabaseClient = () => {
    try {
      return createClient()
    } catch {
      setError(
        "Supabase ainda não está configurado. Preencha NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY."
      )
      setLoading(false)
      return null
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = getSupabaseClient()

    if (!supabase) {
      return
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role,
        },
      },
    })

    if (signUpError) {
      setError(
        signUpError.message === "User already registered"
          ? "Este email já está cadastrado"
          : signUpError.message
      )
      setLoading(false)
      return
    }

    if (data.user) {
      router.push("/login?registered=true")
      router.refresh()
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-tranquilina-50 via-white to-tranquil-blue-50 p-4 dark:from-tranquilina-950 dark:via-background dark:to-tranquil-blue-950">
      <Card className="w-full max-w-lg border-0 shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-tranquilina-500 to-tranquil-blue-500 shadow-lg">
              <Building2 className="h-7 w-7 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Criar Conta</CardTitle>
          <CardDescription>Junte-se ao Tranquilin</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleRegister}>
            <div className="space-y-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input
                id="name"
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                required
                value={name}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                type="email"
                value={email}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                minLength={6}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                required
                type="password"
                value={password}
              />
            </div>

            <div className="space-y-2">
              <Label>Tipo de conta</Label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {roles.map((roleOption) => (
                  <button
                    className={`rounded-lg border-2 p-3 text-left transition-all ${
                      role === roleOption.value
                        ? "border-tranquilina-500 bg-tranquilina-50 dark:bg-tranquilina-950"
                        : "border-input hover:border-tranquilina-300"
                    }`}
                    key={roleOption.value}
                    onClick={() => setRole(roleOption.value)}
                    type="button"
                  >
                    <div className="text-sm font-medium">{roleOption.label}</div>
                    <div className="text-xs text-muted-foreground">{roleOption.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <Button className="w-full" disabled={loading} type="submit">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Criando conta...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Criar Conta
                </>
              )}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Já tem conta?{" "}
            <Link className="font-medium text-tranquilina-600 hover:underline" href="/login">
              Faça login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

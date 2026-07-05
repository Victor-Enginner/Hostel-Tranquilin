import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./globals.css"
import { Providers } from "./providers"

export const metadata: Metadata = {
  title: "Tranquilin City - Investimento Digital em Moradia Urbana",
  description:
    "Mapa digital de unidades Tranquilin com dados em tempo real, captacao fracionada, contratos digitais e dashboard para investidores.",
  keywords: ["moradia", "coliving", "investimento fracionado", "tranquilin city", "tranquilin"],
  openGraph: {
    title: "Tranquilin City",
    description: "Investimento digital em moradia urbana com dados em tempo real.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

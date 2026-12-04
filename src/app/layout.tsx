import type { Metadata } from "next"
import { Inter, Outfit } from "next/font/google"
import "./globals.css"

const display = Outfit({ subsets: ["latin"], variable: "--font-display", weight: ["300", "400", "500", "600"] })
const body = Inter({ subsets: ["latin"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "Bianca Evaristo | Imóveis em Goiânia",
  description: "Bianca Evaristo, especialista em negócios imobiliários em Goiânia: compra, venda e investimento com atendimento próximo.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  )
}

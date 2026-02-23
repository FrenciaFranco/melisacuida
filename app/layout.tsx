import type { Metadata } from "next"
import { Lora, Nunito } from "next/font/google"
import "./globals.css"

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-title",
  weight: ["500", "600", "700"]
})

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
})

export const metadata: Metadata = {
  title: "Melisa Cuida | Acompanamiento en Resistencia",
  description:
    "Acompanamiento humano y profesional para personas mayores en Resistencia, Chaco."
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${lora.variable} ${nunito.variable} antialiased`}>{children}</body>
    </html>
  )
}

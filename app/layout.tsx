import React from "react"
import type { Metadata } from 'next'
import { Lora, JetBrains_Mono } from 'next/font/google'
import { AppThemeProvider } from "@/components/theme-provider"

import './globals.css'

const lora = Lora({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-lora',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Letras Vivas - Biblioteca Social Literaria',
  description:
    'Plataforma social donde los lectores comparten extractos, obtienen interpretaciones con IA y participan en debates literarios.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${lora.variable} ${jetbrains.variable}`} data-color-theme="calido">
      <body className="font-sans antialiased font-size-normal">
        <AppThemeProvider>{children}</AppThemeProvider>
      </body>
    </html>
  )
}

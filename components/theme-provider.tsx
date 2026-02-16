"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type ColorTheme = "calido" | "oceano" | "bosque" | "noche" | "lavanda"
type FontSize = "normal" | "grande" | "muy-grande"

interface ThemeState {
  colorTheme: ColorTheme
  fontSize: FontSize
  setColorTheme: (t: ColorTheme) => void
  setFontSize: (s: FontSize) => void
}

const ThemeContext = createContext<ThemeState | null>(null)

export function useAppTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useAppTheme must be inside AppThemeProvider")
  return ctx
}

export const colorThemes: { key: ColorTheme; label: string; preview: [string, string, string] }[] = [
  { key: "calido", label: "Calido", preview: ["#8B4513", "#F5F0E8", "#D4A853"] },
  { key: "oceano", label: "Oceano", preview: ["#2563EB", "#EFF6FF", "#0EA5E9"] },
  { key: "bosque", label: "Bosque", preview: ["#166534", "#F0FDF4", "#4ADE80"] },
  { key: "noche", label: "Noche", preview: ["#C9B458", "#1A1A2E", "#E2E8F0"] },
  { key: "lavanda", label: "Lavanda", preview: ["#7C3AED", "#FAF5FF", "#A78BFA"] },
]

export const fontSizeOptions: { key: FontSize; label: string; desc: string }[] = [
  { key: "normal", label: "Normal", desc: "16px base" },
  { key: "grande", label: "Grande", desc: "18px base" },
  { key: "muy-grande", label: "Muy grande", desc: "20px base" },
]

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [colorTheme, setColorTheme] = useState<ColorTheme>("calido")
  const [fontSize, setFontSize] = useState<FontSize>("normal")

  useEffect(() => {
    document.documentElement.setAttribute("data-color-theme", colorTheme)
  }, [colorTheme])

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove("font-size-normal", "font-size-grande", "font-size-muy-grande")
    root.classList.add(`font-size-${fontSize}`)
  }, [fontSize])

  return (
    <ThemeContext.Provider value={{ colorTheme, fontSize, setColorTheme, setFontSize }}>
      {children}
    </ThemeContext.Provider>
  )
}

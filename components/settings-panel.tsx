"use client"

import { useState } from "react"
import { Settings, Palette, Type, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppTheme, colorThemes, fontSizeOptions } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

export function SettingsPanel() {
  const [open, setOpen] = useState(false)
  const { colorTheme, fontSize, setColorTheme, setFontSize } = useAppTheme()

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
        aria-label="Abrir ajustes de apariencia"
      >
        <Settings className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            role="button"
            tabIndex={0}
            aria-label="Cerrar ajustes"
          />
          <div className="relative w-full max-w-md rounded-t-2xl border border-border bg-background p-6 shadow-xl sm:rounded-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">Apariencia</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Color Theme */}
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Palette className="h-4 w-4 text-primary" />
                Color de la pagina
              </div>
              <div className="grid grid-cols-5 gap-2">
                {colorThemes.map((theme) => (
                  <button
                    key={theme.key}
                    type="button"
                    onClick={() => setColorTheme(theme.key)}
                    className={cn(
                      "group flex flex-col items-center gap-1.5 rounded-xl border-2 p-3 transition-all",
                      colorTheme === theme.key
                        ? "border-primary bg-primary/5"
                        : "border-transparent hover:border-border hover:bg-muted/50"
                    )}
                  >
                    <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-background"
                      style={{ background: theme.preview[0], ringColor: colorTheme === theme.key ? theme.preview[0] : "transparent" }}
                    >
                      <div className="h-3 w-3 rounded-full" style={{ background: theme.preview[2] }} />
                    </div>
                    <span className={cn(
                      "text-[11px] font-medium",
                      colorTheme === theme.key ? "text-primary" : "text-muted-foreground"
                    )}>
                      {theme.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div className="mb-6">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Type className="h-4 w-4 text-primary" />
                Tamano de letra
              </div>
              <div className="flex gap-2">
                {fontSizeOptions.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setFontSize(opt.key)}
                    className={cn(
                      "flex-1 rounded-xl border-2 px-3 py-3 text-center transition-all",
                      fontSize === opt.key
                        ? "border-primary bg-primary/5"
                        : "border-transparent bg-muted/50 hover:border-border"
                    )}
                  >
                    <span className={cn(
                      "block font-bold",
                      opt.key === "normal" && "text-base",
                      opt.key === "grande" && "text-lg",
                      opt.key === "muy-grande" && "text-xl",
                      fontSize === opt.key ? "text-primary" : "text-foreground"
                    )}>
                      Aa
                    </span>
                    <span className={cn(
                      "mt-1 block text-[11px]",
                      fontSize === opt.key ? "text-primary" : "text-muted-foreground"
                    )}>
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-muted/50 p-3 text-center text-xs text-muted-foreground">
              Los cambios se aplican al instante
            </div>
          </div>
        </div>
      )}
    </>
  )
}

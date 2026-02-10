"use client"

import { useState } from "react"
import {
  Clock,
  Sparkles,
  Landmark,
  Palette,
  UserCircle,
  BookText,
  ChevronDown,
  ThumbsUp,
  Flag,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScoreDisplay } from "@/components/score-display"
import type { Interpretation } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const sections = [
  { key: "historicalContext", label: "Contexto Historico", icon: Landmark },
  { key: "thematicAnalysis", label: "Analisis Tematico", icon: BookText },
  { key: "authorProfile", label: "Perfil del Autor", icon: UserCircle },
  { key: "styleAnalysis", label: "Analisis de Estilo", icon: Palette },
] as const

export function InterpretationPanel({
  interpretation,
}: {
  interpretation: Interpretation
}) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["historicalContext", "thematicAnalysis", "authorProfile", "styleAnalysis"])
  )
  const [userVote, setUserVote] = useState<"up" | null>(null)

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">Interpretacion IA</h2>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{interpretation.aiModel}</span>
              <span className="text-border">|</span>
              <Clock className="h-3 w-3" />
              <span>{interpretation.generatedAt}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {interpretation.featured && (
            <Badge className="bg-primary text-primary-foreground text-[10px] uppercase tracking-wider">
              Destacada
            </Badge>
          )}
          <ScoreDisplay
            communityScore={interpretation.communityScore}
            curatorScore={interpretation.curatorScore}
            size="sm"
          />
        </div>
      </div>

      <div className="divide-y divide-border">
        {sections.map(({ key, label, icon: Icon }) => {
          const isExpanded = expandedSections.has(key)
          const content = interpretation[key]

          return (
            <div key={key}>
              <button
                type="button"
                onClick={() => toggleSection(key)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-muted/50"
              >
                <Icon className="h-4 w-4 shrink-0 text-primary" />
                <span className="flex-1 text-sm font-semibold text-foreground">
                  {label}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted-foreground transition-transform",
                    isExpanded && "rotate-180"
                  )}
                />
              </button>
              {isExpanded && (
                <div className="px-5 pb-5 pl-12">
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {content}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "gap-1.5 text-xs",
              userVote === "up" && "text-primary"
            )}
            onClick={() => setUserVote(userVote === "up" ? null : "up")}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            Util
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground">
            <Flag className="h-3.5 w-3.5" />
            Reportar
          </Button>
        </div>
        <span className="text-[11px] text-muted-foreground">
          Generada automaticamente. Verifica siempre con fuentes primarias.
        </span>
      </div>
    </div>
  )
}

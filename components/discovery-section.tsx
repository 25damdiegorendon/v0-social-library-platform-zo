"use client"

import { useState } from "react"
import { Search, SlidersHorizontal, TrendingUp, Clock, Star } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExcerptCard } from "@/components/excerpt-card"
import { mockExcerpts, genreLabels, type Excerpt } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const genres = ["todos", "poesia", "narrativa", "ensayo", "teatro"] as const
const sortOptions = [
  { key: "trending", label: "Tendencia", icon: TrendingUp },
  { key: "recent", label: "Recientes", icon: Clock },
  { key: "top", label: "Mejor puntuados", icon: Star },
] as const

export function DiscoverySection() {
  const [activeGenre, setActiveGenre] = useState<string>("todos")
  const [activeSort, setActiveSort] = useState<string>("trending")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredExcerpts = mockExcerpts.filter((e) => {
    const matchesGenre = activeGenre === "todos" || e.genre === activeGenre
    const matchesSearch =
      !searchQuery ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesGenre && matchesSearch
  })

  const sortedExcerpts = [...filteredExcerpts].sort((a, b) => {
    if (activeSort === "top") return (b.communityScore + b.curatorScore) - (a.communityScore + a.curatorScore)
    if (activeSort === "recent") return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    return b.commentsCount - a.commentsCount
  })

  return (
    <section id="descubrir" className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Descubrir Extractos</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Explora la coleccion de la comunidad y encuentra tu proxima lectura
          </p>
        </div>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por titulo, autor o etiqueta..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setActiveGenre(g)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                activeGenre === g
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {g === "todos" ? "Todos" : genreLabels[g as Excerpt["genre"]]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
          {sortOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setActiveSort(opt.key)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                activeSort === opt.key
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <opt.icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {sortedExcerpts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sortedExcerpts.map((excerpt) => (
            <ExcerptCard key={excerpt.id} excerpt={excerpt} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
          <Search className="mb-3 h-8 w-8 text-muted-foreground/50" />
          <p className="text-sm font-medium text-muted-foreground">
            No se encontraron extractos
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            Intenta con otros filtros o terminos de busqueda
          </p>
        </div>
      )}
    </section>
  )
}

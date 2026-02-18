"use client"

import { useState } from "react"
import { Search, SlidersHorizontal, TrendingUp, Clock, Star, X, Tag, ChevronDown, ChevronRight } from "lucide-react"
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

// Hierarchical tag tree
type TagNode = { label: string; children?: TagNode[] }
const tagTree: TagNode[] = [
  {
    label: "Movimientos literarios",
    children: [
      {
        label: "Clasicos",
        children: [
          { label: "renacimiento" },
          { label: "barroco" },
          { label: "neoclasicismo" },
        ],
      },
      {
        label: "Modernos (s. XIX)",
        children: [
          { label: "romanticismo" },
          { label: "realismo" },
          { label: "naturalismo" },
          { label: "modernismo" },
        ],
      },
      {
        label: "Contemporaneos (s. XX-XXI)",
        children: [
          { label: "generacion del 27" },
          { label: "boom latinoamericano" },
          { label: "realismo magico" },
          { label: "surrealismo" },
          { label: "existencialismo" },
          { label: "postmodernismo" },
        ],
      },
    ],
  },
  {
    label: "Temas",
    children: [
      {
        label: "Emociones",
        children: [
          { label: "amor" },
          { label: "soledad" },
          { label: "melancolia" },
          { label: "esperanza" },
          { label: "nostalgia" },
        ],
      },
      {
        label: "Sociedad",
        children: [
          { label: "opresion" },
          { label: "identidad mexicana" },
          { label: "guerra" },
          { label: "clases sociales" },
          { label: "feminismo" },
          { label: "exilio" },
        ],
      },
      {
        label: "Existencia",
        children: [
          { label: "muerte" },
          { label: "memoria" },
          { label: "tiempo" },
          { label: "destino" },
          { label: "libertad" },
        ],
      },
      {
        label: "Naturaleza y cosmos",
        children: [
          { label: "paisaje" },
          { label: "mar" },
          { label: "noche" },
          { label: "estaciones" },
        ],
      },
    ],
  },
  {
    label: "Epoca",
    children: [
      {
        label: "Antes del s. XIX",
        children: [
          { label: "siglo XV" },
          { label: "siglo XVI" },
          { label: "siglo XVII" },
          { label: "siglo XVIII" },
        ],
      },
      {
        label: "Siglos XIX - XXI",
        children: [
          { label: "siglo XIX" },
          { label: "siglo XX" },
          { label: "siglo XXI" },
        ],
      },
    ],
  },
  {
    label: "Region",
    children: [
      {
        label: "Espana",
        children: [
          { label: "castilla" },
          { label: "andalucia" },
          { label: "cataluna" },
          { label: "galicia" },
        ],
      },
      {
        label: "Latinoamerica",
        children: [
          { label: "mexico" },
          { label: "colombia" },
          { label: "argentina" },
          { label: "chile" },
          { label: "peru" },
          { label: "cuba" },
        ],
      },
    ],
  },
  {
    label: "Formas y estilos",
    children: [
      {
        label: "Verso",
        children: [
          { label: "soneto" },
          { label: "poesia lirica" },
          { label: "verso libre" },
          { label: "haiku" },
          { label: "romance" },
          { label: "oda" },
        ],
      },
      {
        label: "Prosa",
        children: [
          { label: "apertura memorable" },
          { label: "ensayo filosofico" },
          { label: "cronica" },
          { label: "experimental" },
          { label: "epistolar" },
        ],
      },
      {
        label: "Dramatica",
        children: [
          { label: "tragedia" },
          { label: "comedia" },
          { label: "auto sacramental" },
          { label: "monologo" },
        ],
      },
    ],
  },
  {
    label: "Premios y reconocimientos",
    children: [
      { label: "premio nobel" },
      { label: "premio cervantes" },
      { label: "premio nadal" },
      { label: "premio romulo gallegos" },
    ],
  },
]

// Unique authors from excerpts
const uniqueAuthors = [...new Set(mockExcerpts.map((e) => e.author))]

function TagBranch({
  node,
  selectedTags,
  onToggle,
}: {
  node: TagNode
  selectedTags: string[]
  onToggle: (tag: string) => void
}) {
  const [open, setOpen] = useState(false)
  if (!node.children) {
    const isActive = selectedTags.includes(node.label)
    return (
      <button
        type="button"
        onClick={() => onToggle(node.label)}
        className={cn(
          "rounded-full px-2.5 py-1 text-xs font-medium transition-all",
          isActive
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
        )}
      >
        {node.label}
      </button>
    )
  }
  const activeCount = node.children.filter((c) => selectedTags.includes(c.label)).length
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
      >
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        {node.label}
        {activeCount > 0 && (
          <Badge className="ml-auto h-4 min-w-4 px-1 text-[9px] bg-primary text-primary-foreground">
            {activeCount}
          </Badge>
        )}
      </button>
      {open && (
        <div className="ml-4 mt-1 flex flex-wrap gap-1.5 pb-2">
          {node.children.map((child) => (
            <TagBranch key={child.label} node={child} selectedTags={selectedTags} onToggle={onToggle} />
          ))}
        </div>
      )}
    </div>
  )
}

export function DiscoverySection() {
  const [activeGenre, setActiveGenre] = useState<string>("todos")
  const [activeSort, setActiveSort] = useState<string>("trending")
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedAuthor, setSelectedAuthor] = useState<string>("todos")
  const [minScore, setMinScore] = useState<number>(0)
  const [onlyFeatured, setOnlyFeatured] = useState(false)

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSelectedTags([])
    setSelectedAuthor("todos")
    setMinScore(0)
    setOnlyFeatured(false)
    setSearchQuery("")
    setActiveGenre("todos")
  }

  const activeFilterCount =
    selectedTags.length +
    (selectedAuthor !== "todos" ? 1 : 0) +
    (minScore > 0 ? 1 : 0) +
    (onlyFeatured ? 1 : 0)

  const filteredExcerpts = mockExcerpts.filter((e) => {
    const matchesGenre = activeGenre === "todos" || e.genre === activeGenre
    const matchesSearch =
      !searchQuery ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => e.tags.some((t) => t.toLowerCase().includes(tag.toLowerCase())))
    const matchesAuthor = selectedAuthor === "todos" || e.author === selectedAuthor
    const avgScore = (e.communityScore + e.curatorScore) / 2
    const matchesScore = avgScore >= minScore
    const matchesFeatured = !onlyFeatured || e.featured
    return matchesGenre && matchesSearch && matchesTags && matchesAuthor && matchesScore && matchesFeatured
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
        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar titulo, autor, etiqueta..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button
            variant={showFilters ? "default" : "outline"}
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            className={cn("relative shrink-0", !showFilters && "bg-transparent")}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold text-destructive-foreground">
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Advanced filters panel */}
      {showFilters && (
        <div className="mb-6 rounded-xl border border-border bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <SlidersHorizontal className="h-4 w-4 text-primary" />
              Filtros avanzados
            </h3>
            {activeFilterCount > 0 && (
              <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs text-muted-foreground" onClick={clearFilters}>
                <X className="h-3 w-3" />
                Limpiar filtros
              </Button>
            )}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
            {/* Tag tree */}
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <Tag className="h-3 w-3" />
                Etiquetas por categoria
              </p>
              <div className="rounded-lg border border-border bg-background p-3 space-y-1">
                {tagTree.map((node) => (
                  <TagBranch key={node.label} node={node} selectedTags={selectedTags} onToggle={toggleTag} />
                ))}
              </div>
              {selectedTags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="cursor-pointer gap-1 hover:bg-destructive/10 hover:text-destructive transition-colors"
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                      <X className="h-3 w-3" />
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Right column filters */}
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Autor</p>
                <select
                  value={selectedAuthor}
                  onChange={(e) => setSelectedAuthor(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
                >
                  <option value="todos">Todos los autores</option>
                  {uniqueAuthors.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Puntuacion minima</p>
                  <span className="text-xs font-bold text-primary">{minScore.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="0.5"
                  value={minScore}
                  onChange={(e) => setMinScore(Number(e.target.value))}
                  className="w-full accent-[hsl(var(--primary))]"
                />
                <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                  <span>0</span>
                  <span>5.0</span>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 transition-colors hover:bg-muted/50">
                <input
                  type="checkbox"
                  checked={onlyFeatured}
                  onChange={(e) => setOnlyFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-border accent-[hsl(var(--primary))]"
                />
                <span className="text-sm text-foreground">Solo destacados</span>
              </label>
            </div>
          </div>
        </div>
      )}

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

        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            {sortedExcerpts.length} resultado{sortedExcerpts.length !== 1 && "s"}
          </span>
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
          {activeFilterCount > 0 && (
            <Button variant="outline" size="sm" className="mt-4 gap-1.5 text-xs bg-transparent" onClick={clearFilters}>
              <X className="h-3.5 w-3.5" />
              Limpiar todos los filtros
            </Button>
          )}
        </div>
      )}
    </section>
  )
}

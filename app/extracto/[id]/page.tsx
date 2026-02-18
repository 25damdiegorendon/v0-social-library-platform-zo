"use client"

import { use } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  BookmarkPlus,
  Share2,
  Calendar,
  User,
  Tag,
  Lightbulb,
  BookOpen,
  Sparkles,
  ChevronRight,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
import { InterpretationPanel } from "@/components/interpretation-panel"
import { ForumThread } from "@/components/forum-thread"
import { ScoreDisplay } from "@/components/score-display"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  mockExcerpts,
  mockInterpretation,
  mockComments,
  genreLabels,
  genreColors,
  excerptCuriosities,
} from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function ExcerptDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const excerpt = mockExcerpts.find((e) => e.id === id) || mockExcerpts[0]
  const curiosities = excerptCuriosities[excerpt.id] || []

  // Smart related: score by shared tags, same genre, same author
  const relatedExcerpts = mockExcerpts
    .filter((e) => e.id !== excerpt.id)
    .map((e) => {
      let score = 0
      const sharedTags = e.tags.filter((t) =>
        excerpt.tags.some((et) => et.toLowerCase() === t.toLowerCase())
      )
      score += sharedTags.length * 3
      if (e.genre === excerpt.genre) score += 2
      if (e.author === excerpt.author) score += 4
      return { excerpt: e, score, sharedTags }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <SettingsPanel />

      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Descubrir
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            {/* Excerpt header */}
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-[11px] font-medium",
                    genreColors[excerpt.genre]
                  )}
                >
                  {genreLabels[excerpt.genre]}
                </Badge>
                {excerpt.featured && (
                  <Badge className="bg-primary text-primary-foreground text-[10px] uppercase tracking-wider">
                    Destacado
                  </Badge>
                )}
              </div>

              <h1 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl text-balance">
                {excerpt.title}
              </h1>

              <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {excerpt.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {excerpt.year}
                </span>
                <ScoreDisplay
                  communityScore={excerpt.communityScore}
                  curatorScore={excerpt.curatorScore}
                  size="sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-1.5 text-xs bg-transparent">
                  <BookmarkPlus className="h-3.5 w-3.5" />
                  Guardar
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs bg-transparent">
                  <Share2 className="h-3.5 w-3.5" />
                  Compartir
                </Button>
              </div>
            </div>

            {/* Excerpt text */}
            <div className="rounded-xl border border-border bg-card p-6 lg:p-8">
              <blockquote className="text-base italic leading-relaxed text-foreground literary-highlight rounded-lg p-4 lg:text-lg">
                {excerpt.text}
              </blockquote>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  Subido por{" "}
                  <strong className="text-foreground">{excerpt.submittedBy}</strong> el{" "}
                  {excerpt.submittedAt}
                </span>
              </div>
            </div>

            {/* Curiosities */}
            {curiosities.length > 0 && (
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
                <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-foreground">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Curiosidades de este extracto
                </h3>
                <div className="space-y-4">
                  {curiosities.map((c, i) => (
                    <div key={i} className="rounded-lg border border-border bg-card p-4">
                      <p className="text-sm leading-relaxed text-foreground">
                        {c.fact}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground italic">
                        Fuente: {c.source}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tabs for interpretation and forum */}
            <Tabs defaultValue="interpretacion" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="interpretacion">
                  Interpretacion IA
                </TabsTrigger>
                <TabsTrigger value="foro">
                  Foro ({mockComments.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="interpretacion" className="mt-4">
                <InterpretationPanel interpretation={mockInterpretation} />
              </TabsContent>

              <TabsContent value="foro" className="mt-4">
                <ForumThread comments={mockComments} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* Tags */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-3 text-sm font-semibold text-foreground flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" />
                Etiquetas
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {excerpt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Score breakdown */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">
                Puntuacion
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Comunidad</span>
                    <span className="font-semibold text-foreground">
                      {excerpt.communityScore}/5.0
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{
                        width: `${(excerpt.communityScore / 5) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Gestores</span>
                    <span className="font-semibold text-foreground">
                      {excerpt.curatorScore}/5.0
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-accent transition-all"
                      style={{
                        width: `${(excerpt.curatorScore / 5) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Smart related excerpts */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-1 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                Te puede interesar
              </h3>
              <p className="mb-4 text-xs text-muted-foreground">
                Basado en temas, genero y autor
              </p>
              {relatedExcerpts.length > 0 ? (
                <div className="space-y-3">
                  {relatedExcerpts.map((r) => (
                    <Link
                      key={r.excerpt.id}
                      href={`/extracto/${r.excerpt.id}`}
                      className="group block rounded-lg border border-border p-3 transition-colors hover:border-primary/30 hover:bg-primary/5"
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {r.excerpt.title}
                        </p>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {r.excerpt.author} - {r.excerpt.year}
                      </p>
                      {r.sharedTags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {r.sharedTags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-border py-6 text-center">
                  <BookOpen className="mx-auto mb-2 h-5 w-5 text-muted-foreground/50" />
                  <p className="text-xs text-muted-foreground">
                    No hay extractos relacionados aun
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

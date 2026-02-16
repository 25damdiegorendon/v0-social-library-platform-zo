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
} from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function ExcerptDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const excerpt = mockExcerpts.find((e) => e.id === id) || mockExcerpts[0]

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

            {/* Related excerpts */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                Extractos relacionados
              </h3>
              <div className="space-y-3">
                {mockExcerpts
                  .filter((e) => e.id !== excerpt.id)
                  .slice(0, 3)
                  .map((e) => (
                    <Link
                      key={e.id}
                      href={`/extracto/${e.id}`}
                      className="group block rounded-lg border border-transparent p-2.5 transition-colors hover:border-border hover:bg-muted/50"
                    >
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
                        {e.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {e.author} - {e.year}
                      </p>
                    </Link>
                  ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

'use client';

import Link from "next/link"
import { Star, MessageSquare, Sparkles, BookmarkPlus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Excerpt } from "@/lib/mock-data"
import { genreLabels, genreColors } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export function ExcerptCard({ excerpt }: { excerpt: Excerpt }) {
  const avgScore = ((excerpt.communityScore + excerpt.curatorScore) / 2).toFixed(1)

  return (
    <Link href={`/extracto/${excerpt.id}`} className="group block">
      <article className="relative flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-md">
        {excerpt.featured && (
          <div className="absolute -top-2.5 right-4">
            <Badge className="bg-primary text-primary-foreground text-[10px] uppercase tracking-wider px-2 py-0.5">
              Destacado
            </Badge>
          </div>
        )}

        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className={cn("text-[11px] font-medium", genreColors[excerpt.genre])}
            >
              {genreLabels[excerpt.genre]}
            </Badge>
            <span className="text-xs text-muted-foreground">{excerpt.year}</span>
          </div>
          <button
            type="button"
            className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-primary"
            aria-label="Guardar extracto"
            onClick={(e) => e.preventDefault()}
          >
            <BookmarkPlus className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mb-1 text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2 text-balance">
          {excerpt.title}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">{excerpt.author}</p>

        <blockquote className="mb-4 flex-1 border-l-2 border-primary/20 pl-3 text-sm italic leading-relaxed text-foreground/80 line-clamp-4">
          {excerpt.text}
        </blockquote>

        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {excerpt.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
          {excerpt.tags.length > 3 && (
            <span className="text-[11px] text-muted-foreground">
              +{excerpt.tags.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-primary" fill="hsl(var(--primary))" />
              {avgScore}
            </span>
            <span className="flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              {excerpt.interpretationsCount}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {excerpt.commentsCount}
            </span>
          </div>
          <span>por {excerpt.submittedBy}</span>
        </div>
      </article>
    </Link>
  )
}

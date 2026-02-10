"use client"

import { useState } from "react"
import { Heart, Reply, MoreHorizontal, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { Comment } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function CommentItem({
  comment,
  depth = 0,
}: {
  comment: Comment
  depth?: number
}) {
  const [showReplyBox, setShowReplyBox] = useState(false)
  const [liked, setLiked] = useState(false)

  return (
    <div className={cn("group", depth > 0 && "ml-8 border-l-2 border-border pl-4")}>
      <div className="flex gap-3 py-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
          {comment.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{comment.author}</span>
            <span className="text-xs text-muted-foreground">{comment.createdAt}</span>
          </div>
          <p className="text-sm leading-relaxed text-foreground/85">{comment.text}</p>
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLiked(!liked)}
              className={cn(
                "flex items-center gap-1 text-xs transition-colors",
                liked ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
              {comment.likes + (liked ? 1 : 0)}
            </button>
            <button
              type="button"
              onClick={() => setShowReplyBox(!showReplyBox)}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Reply className="h-3.5 w-3.5" />
              Responder
            </button>
            <button
              type="button"
              className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity hover:text-foreground"
              aria-label="Mas opciones"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>

          {showReplyBox && (
            <div className="mt-3 flex gap-2">
              <Textarea
                placeholder="Escribe tu respuesta..."
                className="min-h-[60px] text-sm resize-none"
                rows={2}
              />
              <Button size="icon" className="shrink-0 self-end h-9 w-9">
                <Send className="h-4 w-4" />
                <span className="sr-only">Enviar respuesta</span>
              </Button>
            </div>
          )}
        </div>
      </div>

      {comment.replies.map((reply) => (
        <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
      ))}
    </div>
  )
}

export function ForumThread({ comments }: { comments: Comment[] }) {
  const [newComment, setNewComment] = useState("")

  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-lg font-bold text-foreground">
          Foro de Debate
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {comments.length} comentarios principales
        </p>
      </div>

      <div className="p-5">
        <div className="mb-6 flex gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            CR
          </div>
          <div className="flex-1">
            <Textarea
              placeholder="Comparte tu perspectiva sobre este extracto..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="mb-2 min-h-[80px] text-sm resize-none"
              rows={3}
            />
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground">
                Se respetuoso y fundamenta tus argumentos
              </span>
              <Button size="sm" className="gap-1.5" disabled={!newComment.trim()}>
                <Send className="h-3.5 w-3.5" />
                Publicar
              </Button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      </div>
    </div>
  )
}

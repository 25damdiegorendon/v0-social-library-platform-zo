"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Send,
  Sparkles,
  BookOpen,
  User,
  Loader2,
  Lightbulb,
  RotateCcw,
} from "lucide-react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const suggestedPrompts = [
  {
    label: "Analizar un fragmento",
    prompt: "Analiza el inicio de Cien anos de soledad de Garcia Marquez: el uso del tiempo, el tono narrativo y las figuras literarias presentes.",
    icon: BookOpen,
  },
  {
    label: "Contexto historico",
    prompt: "Explicame el contexto historico y cultural de la Generacion del 27 en Espana y su impacto en la poesia en espanol.",
    icon: Lightbulb,
  },
  {
    label: "Comparar autores",
    prompt: "Compara el estilo narrativo de Julio Cortazar y Gabriel Garcia Marquez. Que tienen en comun y en que se diferencian?",
    icon: Sparkles,
  },
  {
    label: "Recomendar lecturas",
    prompt: "Me encanta la poesia de Becquer y Neruda. Que otros poetas en espanol me recomendarias y por que?",
    icon: BookOpen,
  },
]

function MessageBubble({ role, parts }: { role: string; parts: Array<{ type: string; text?: string }> }) {
  const isUser = role === "user"
  const text = parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")

  return (
    <div className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-accent text-accent-foreground"
        )}
      >
        {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
      </div>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-primary text-primary-foreground rounded-tr-md"
            : "bg-card border border-border text-foreground rounded-tl-md"
        )}
      >
        <div className="whitespace-pre-wrap">{text}</div>
      </div>
    </div>
  )
}

export default function ChatIAPage() {
  const [input, setInput] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput("")
  }

  const handleSuggestion = (prompt: string) => {
    if (isLoading) return
    sendMessage({ text: prompt })
  }

  const handleReset = () => {
    setMessages([])
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <SettingsPanel />

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-4 lg:px-8">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15">
                  <Sparkles className="h-4 w-4 text-accent" />
                </div>
                Letras IA
              </h1>
              <p className="text-xs text-muted-foreground">
                Tu asistente literario con inteligencia artificial
              </p>
            </div>
          </div>
          {messages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="gap-1.5 text-xs text-muted-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Nueva conversacion
            </Button>
          )}
        </div>

        {/* Chat area */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto rounded-xl border border-border bg-background p-4"
          style={{ minHeight: "0" }}
        >
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
                <Sparkles className="h-8 w-8 text-accent" />
              </div>
              <h2 className="mb-1 text-lg font-bold text-foreground">
                Hola, soy Letras IA
              </h2>
              <p className="mb-8 max-w-md text-center text-sm text-muted-foreground">
                Puedo ayudarte con analisis literarios, contexto historico, recomendaciones de
                lectura y mucho mas. Pregunta lo que quieras.
              </p>

              <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
                {suggestedPrompts.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSuggestion(item.prompt)}
                    className="group flex flex-col gap-2 rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary/30 hover:bg-primary/5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                    <span className="line-clamp-2 text-xs text-muted-foreground">
                      {item.prompt}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  role={message.role}
                  parts={message.parts as Array<{ type: string; text?: string }>}
                />
              ))}
              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-border bg-card px-4 py-3">
                    <Loader2 className="h-4 w-4 animate-spin text-accent" />
                    <span className="text-sm text-muted-foreground">Pensando...</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input area */}
        <form
          onSubmit={handleSubmit}
          className="mt-3 flex items-end gap-2"
        >
          <div className="relative flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
              placeholder="Pregunta sobre literatura..."
              rows={1}
              className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
              style={{ minHeight: "48px", maxHeight: "120px" }}
              disabled={isLoading}
            />
          </div>
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !input.trim()}
            className="h-12 w-12 shrink-0 rounded-xl"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            <span className="sr-only">Enviar mensaje</span>
          </Button>
        </form>

        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Letras IA puede cometer errores. Verifica la informacion importante.
        </p>
      </div>
    </div>
  )
}

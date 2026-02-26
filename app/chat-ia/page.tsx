"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import {
  Send,
  Sparkles,
  BookOpen,
  User,
  Loader2,
  Lightbulb,
  RotateCcw,
  ChevronLeft,
  MoreVertical,
  Search,
  Paperclip,
  Smile,
  Mic,
  Check,
  CheckCheck,
  Clock,
  MessageCircle,
  Plus,
  Settings,
  Archive,
  Star,
  Trash2,
} from "lucide-react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Conversation = {
  id: string
  title: string
  preview: string
  timestamp: Date
  unread: boolean
  starred: boolean
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    title: "Analisis de Cien Anos de Soledad",
    preview: "El realismo magico en la apertura muestra...",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    unread: false,
    starred: true,
  },
  {
    id: "2",
    title: "Poesia de Neruda",
    preview: "Los Veinte poemas de amor representan...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unread: false,
    starred: false,
  },
  {
    id: "3",
    title: "Generacion del 27",
    preview: "Lorca, Alberti y Cernuda compartian...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    unread: false,
    starred: false,
  },
]

const suggestedPrompts = [
  {
    label: "Analizar un fragmento",
    prompt: "Analiza el inicio de Cien anos de soledad de Garcia Marquez.",
    icon: BookOpen,
  },
  {
    label: "Contexto historico",
    prompt: "Explicame la Generacion del 27 en Espana.",
    icon: Lightbulb,
  },
  {
    label: "Comparar autores",
    prompt: "Compara a Cortazar y Garcia Marquez.",
    icon: Sparkles,
  },
  {
    label: "Recomendar lecturas",
    prompt: "Recomiendame poetas similares a Neruda.",
    icon: BookOpen,
  },
]

function formatTime(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (mins < 1) return "Ahora"
  if (mins < 60) return `${mins} min`
  if (hours < 24) return `${hours}h`
  if (days === 1) return "Ayer"
  return date.toLocaleDateString("es", { day: "numeric", month: "short" })
}

function formatMessageTime(date: Date): string {
  return date.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })
}

function MessageBubble({
  role,
  parts,
  time,
  status,
}: {
  role: string
  parts: Array<{ type: string; text?: string }>
  time: Date
  status?: "sent" | "delivered" | "read"
}) {
  const isUser = role === "user"
  const text = parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("")

  return (
    <div className={cn("flex flex-col gap-0.5", isUser ? "items-end" : "items-start")}>
      <div
        className={cn(
          "relative max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "bg-card border border-border text-foreground rounded-bl-md"
        )}
      >
        <div className="whitespace-pre-wrap break-words">{text}</div>
        <div
          className={cn(
            "mt-1 flex items-center justify-end gap-1",
            isUser ? "text-primary-foreground/70" : "text-muted-foreground"
          )}
        >
          <span className="text-[10px]">{formatMessageTime(time)}</span>
          {isUser && status && (
            <span>
              {status === "read" ? (
                <CheckCheck className="h-3.5 w-3.5" />
              ) : status === "delivered" ? (
                <CheckCheck className="h-3.5 w-3.5 opacity-50" />
              ) : (
                <Check className="h-3.5 w-3.5 opacity-50" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ChatIAPage() {
  const [input, setInput] = useState("")
  const [showSidebar, setShowSidebar] = useState(true)
  const [activeConversation, setActiveConversation] = useState<string | null>(null)
  const [conversations, setConversations] = useState(mockConversations)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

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

  const handleNewChat = () => {
    setMessages([])
    setActiveConversation(null)
  }

  const toggleStar = (id: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, starred: !c.starred } : c))
    )
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Sidebar - Conversation list */}
      <aside
        className={cn(
          "flex h-full flex-col border-r border-border bg-card transition-all duration-300",
          showSidebar ? "w-80" : "w-0 opacity-0 pointer-events-none",
          "max-md:absolute max-md:z-50 max-md:left-0 max-md:top-0"
        )}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground">Letras IA</h1>
              <p className="text-xs text-muted-foreground">Asistente literario</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* New chat button */}
        <div className="p-3">
          <Button
            onClick={handleNewChat}
            className="w-full gap-2 justify-start"
            variant="outline"
          >
            <Plus className="h-4 w-4" />
            Nueva conversacion
          </Button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {conversations.length > 0 && (
            <div className="px-2">
              <p className="px-2 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Conversaciones recientes
              </p>
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveConversation(conv.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors",
                    activeConversation === conv.id
                      ? "bg-primary/10"
                      : "hover:bg-muted/50"
                  )}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                    <MessageCircle className="h-5 w-5 text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-foreground">
                        {conv.title}
                      </span>
                      <span className="shrink-0 text-[10px] text-muted-foreground">
                        {formatTime(conv.timestamp)}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {conv.preview}
                    </p>
                  </div>
                  {conv.starred && (
                    <Star className="h-3.5 w-3.5 shrink-0 fill-primary text-primary" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar footer */}
        <div className="border-t border-border p-3">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a Letras Vivas
          </Link>
        </div>
      </aside>

      {/* Main chat area */}
      <main className="flex flex-1 flex-col">
        {/* Chat header */}
        <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 md:hidden"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              {showSidebar ? <ChevronLeft className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
            </Button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15">
              <Sparkles className="h-5 w-5 text-accent" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Letras IA</h2>
              <p className="text-xs text-muted-foreground">
                {isLoading ? (
                  <span className="flex items-center gap-1">
                    <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                    Escribiendo...
                  </span>
                ) : (
                  "En linea"
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
              <Search className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground"
              onClick={handleNewChat}
              title="Nueva conversacion"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Messages area */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto bg-[hsl(var(--muted)/0.3)] p-4"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        >
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-4 py-8">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
                <Sparkles className="h-10 w-10 text-accent" />
              </div>
              <h2 className="mb-1 text-xl font-bold text-foreground">Hola, soy Letras IA</h2>
              <p className="mb-8 max-w-sm text-center text-sm text-muted-foreground">
                Tu asistente literario. Preguntame sobre analisis, autores, recomendaciones o cualquier duda literaria.
              </p>

              <div className="w-full max-w-md space-y-2">
                {suggestedPrompts.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSuggestion(item.prompt)}
                    className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-primary/30 hover:bg-primary/5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">{item.label}</p>
                      <p className="truncate text-xs text-muted-foreground">{item.prompt}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl space-y-3">
              {/* Date divider */}
              <div className="flex items-center justify-center py-2">
                <span className="rounded-full bg-card px-3 py-1 text-[10px] font-medium text-muted-foreground shadow-sm">
                  Hoy
                </span>
              </div>

              {messages.map((message, idx) => (
                <MessageBubble
                  key={message.id}
                  role={message.role}
                  parts={message.parts as Array<{ type: string; text?: string }>}
                  time={new Date()}
                  status={idx === messages.length - 1 && message.role === "user" ? "read" : undefined}
                />
              ))}

              {isLoading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex items-start gap-2">
                  <div className="rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: "0ms" }} />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: "150ms" }} />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="border-t border-border bg-card p-3">
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-2xl items-end gap-2"
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 shrink-0 text-muted-foreground"
            >
              <Paperclip className="h-5 w-5" />
            </Button>
            <div className="relative flex-1">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value)
                  e.target.style.height = "auto"
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px"
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSubmit(e)
                  }
                }}
                placeholder="Escribe un mensaje..."
                rows={1}
                className="w-full resize-none rounded-2xl border border-border bg-background px-4 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/30"
                style={{ minHeight: "42px", maxHeight: "120px" }}
                disabled={isLoading}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-muted-foreground"
              >
                <Smile className="h-5 w-5" />
              </Button>
            </div>
            {input.trim() ? (
              <Button
                type="submit"
                size="icon"
                disabled={isLoading}
                className="h-10 w-10 shrink-0 rounded-full"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </Button>
            ) : (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-10 w-10 shrink-0 text-muted-foreground"
              >
                <Mic className="h-5 w-5" />
              </Button>
            )}
          </form>
        </div>
      </main>
    </div>
  )
}

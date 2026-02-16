"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  UserPlus,
  UserCheck,
  UserX,
  MessageSquare,
  BookOpen,
  Star,
  Clock,
  Filter,
  ArrowLeft,
  Users,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type Friend = {
  id: string
  name: string
  avatar: string
  role: "lector" | "contribuidor" | "gestor"
  excerptCount: number
  commentCount: number
  favoriteGenre: string
  status: "amigo" | "pendiente" | "sugerido"
  lastActive: string
  mutualFriends: number
}

const mockFriends: Friend[] = [
  { id: "f1", name: "Maria Elena", avatar: "ME", role: "contribuidor", excerptCount: 12, commentCount: 45, favoriteGenre: "Narrativa", status: "amigo", lastActive: "Hace 2h", mutualFriends: 0 },
  { id: "f2", name: "Ana Gutierrez", avatar: "AG", role: "contribuidor", excerptCount: 8, commentCount: 67, favoriteGenre: "Teatro", status: "amigo", lastActive: "Hace 1d", mutualFriends: 0 },
  { id: "f3", name: "Roberto Fernandez", avatar: "RF", role: "lector", excerptCount: 3, commentCount: 22, favoriteGenre: "Ensayo", status: "amigo", lastActive: "Hace 3d", mutualFriends: 0 },
  { id: "f4", name: "Sofia Morales", avatar: "SM", role: "lector", excerptCount: 5, commentCount: 31, favoriteGenre: "Poesia", status: "amigo", lastActive: "Hace 5h", mutualFriends: 0 },
  { id: "f5", name: "Lucia Vega", avatar: "LV", role: "contribuidor", excerptCount: 15, commentCount: 89, favoriteGenre: "Narrativa", status: "amigo", lastActive: "Ahora", mutualFriends: 0 },
  { id: "f6", name: "Pablo Mendez", avatar: "PM", role: "lector", excerptCount: 7, commentCount: 19, favoriteGenre: "Poesia", status: "pendiente", lastActive: "Hace 1h", mutualFriends: 3 },
  { id: "f7", name: "Carmen Ruiz", avatar: "CR", role: "gestor", excerptCount: 32, commentCount: 156, favoriteGenre: "Narrativa", status: "pendiente", lastActive: "Hace 4h", mutualFriends: 5 },
  { id: "f8", name: "Martin Rios", avatar: "MR", role: "contribuidor", excerptCount: 11, commentCount: 43, favoriteGenre: "Ensayo", status: "sugerido", lastActive: "Hace 6h", mutualFriends: 4 },
  { id: "f9", name: "Isabel Torres", avatar: "IT", role: "lector", excerptCount: 4, commentCount: 16, favoriteGenre: "Poesia", status: "sugerido", lastActive: "Hace 2d", mutualFriends: 2 },
  { id: "f10", name: "Carlos Delgado", avatar: "CD", role: "gestor", excerptCount: 25, commentCount: 120, favoriteGenre: "Teatro", status: "sugerido", lastActive: "Hace 1d", mutualFriends: 6 },
]

const roleLabels: Record<string, string> = {
  lector: "Lector",
  contribuidor: "Contribuidor",
  gestor: "Gestor",
}

function FriendCard({ friend, onAction }: { friend: Friend; onAction: (id: string, action: string) => void }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/20 hover:shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
        {friend.avatar}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-foreground">{friend.name}</h3>
            <div className="mt-0.5 flex items-center gap-2">
              <Badge variant="secondary" className="text-[10px]">{roleLabels[friend.role]}</Badge>
              <span className="text-[11px] text-muted-foreground">{friend.lastActive}</span>
            </div>
          </div>
          <div className="flex shrink-0 gap-1.5">
            {friend.status === "amigo" && (
              <>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                  <MessageSquare className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => onAction(friend.id, "remove")}
                >
                  <UserX className="h-4 w-4" />
                </Button>
              </>
            )}
            {friend.status === "pendiente" && (
              <>
                <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => onAction(friend.id, "accept")}>
                  <UserCheck className="h-3.5 w-3.5" />
                  Aceptar
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-xs bg-transparent" onClick={() => onAction(friend.id, "reject")}>
                  Rechazar
                </Button>
              </>
            )}
            {friend.status === "sugerido" && (
              <Button variant="outline" size="sm" className="h-8 gap-1 text-xs bg-transparent" onClick={() => onAction(friend.id, "add")}>
                <UserPlus className="h-3.5 w-3.5" />
                Agregar
              </Button>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            {friend.excerptCount} extractos
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3 w-3" />
            {friend.commentCount} comentarios
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            {friend.favoriteGenre}
          </span>
          {friend.mutualFriends > 0 && (
            <span className="flex items-center gap-1 text-primary">
              <Users className="h-3 w-3" />
              {friend.mutualFriends} amigos en comun
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AmigosPage() {
  const [friends, setFriends] = useState(mockFriends)
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<string>("todos")

  const handleAction = (id: string, action: string) => {
    setFriends((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f
        if (action === "accept" || action === "add") return { ...f, status: "amigo" as const }
        if (action === "remove" || action === "reject") return { ...f, status: "sugerido" as const }
        return f
      })
    )
  }

  const filterFriends = (status: Friend["status"]) =>
    friends
      .filter((f) => f.status === status)
      .filter((f) =>
        !searchQuery ||
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.favoriteGenre.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter((f) => roleFilter === "todos" || f.role === roleFilter)

  const amigos = filterFriends("amigo")
  const pendientes = filterFriends("pendiente")
  const sugeridos = filterFriends("sugerido")

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al dashboard
        </Link>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Amigos</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Conecta con otros lectores y comparte descubrimientos literarios
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4 text-primary" />
            <span><strong className="text-foreground">{friends.filter((f) => f.status === "amigo").length}</strong> amigos</span>
          </div>
        </div>

        {/* Search and filters */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre o genero favorito..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            <Filter className="ml-2 h-3.5 w-3.5 text-muted-foreground" />
            {["todos", "lector", "contribuidor", "gestor"].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  roleFilter === role
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {role === "todos" ? "Todos" : roleLabels[role]}
              </button>
            ))}
          </div>
        </div>

        <Tabs defaultValue="amigos">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="amigos" className="gap-1.5">
              Amigos ({amigos.length})
            </TabsTrigger>
            <TabsTrigger value="pendientes" className="gap-1.5">
              Pendientes ({pendientes.length})
            </TabsTrigger>
            <TabsTrigger value="sugeridos" className="gap-1.5">
              Sugeridos ({sugeridos.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="amigos" className="mt-4">
            {amigos.length > 0 ? (
              <div className="space-y-3">
                {amigos.map((f) => (
                  <FriendCard key={f.id} friend={f} onAction={handleAction} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
                <Users className="mb-3 h-8 w-8 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">No se encontraron amigos</p>
                <p className="mt-1 text-xs text-muted-foreground/70">Prueba con otros filtros de busqueda</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="pendientes" className="mt-4">
            {pendientes.length > 0 ? (
              <div className="space-y-3">
                {pendientes.map((f) => (
                  <FriendCard key={f.id} friend={f} onAction={handleAction} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
                <Clock className="mb-3 h-8 w-8 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">No hay solicitudes pendientes</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="sugeridos" className="mt-4">
            {sugeridos.length > 0 ? (
              <div className="space-y-3">
                {sugeridos.map((f) => (
                  <FriendCard key={f.id} friend={f} onAction={handleAction} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16 text-center">
                <UserPlus className="mb-3 h-8 w-8 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">No hay sugerencias disponibles</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <SettingsPanel />
    </div>
  )
}

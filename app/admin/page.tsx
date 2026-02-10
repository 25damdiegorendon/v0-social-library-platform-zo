"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Shield,
  BookOpen,
  Users,
  MessageSquare,
  Star,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
  Sparkles,
  Flag,
  Clock,
  ChevronRight,
  Search,
  MoreHorizontal,
  ArrowUpDown,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { mockExcerpts, mockUsers, genreLabels } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const pendingReviews = [
  {
    id: "p1",
    title: "Veinte poemas de amor - Poema 15",
    author: "Pablo Neruda",
    submittedBy: "Laura Martinez",
    submittedAt: "2026-02-09",
    status: "pendiente" as const,
    flagged: false,
  },
  {
    id: "p2",
    title: "Don Quijote - Cap. VIII",
    author: "Miguel de Cervantes",
    submittedBy: "Jorge Blanco",
    submittedAt: "2026-02-08",
    status: "pendiente" as const,
    flagged: false,
  },
  {
    id: "p3",
    title: "Fragmento sin atribucion",
    author: "Desconocido",
    submittedBy: "Usuario anon.",
    submittedAt: "2026-02-07",
    status: "pendiente" as const,
    flagged: true,
  },
]

const reportedContent = [
  {
    id: "r1",
    type: "Comentario",
    reason: "Lenguaje inapropiado",
    reportedBy: "Sofia Morales",
    date: "2026-02-10",
    content: 'Comentario en "Cien anos de soledad"',
  },
  {
    id: "r2",
    type: "Extracto",
    reason: "Contenido duplicado",
    reportedBy: "Diego Ramirez",
    date: "2026-02-09",
    content: '"Rima XXI" (posible duplicado)',
  },
]

const adminStats = [
  { label: "Pendientes de revision", value: "3", icon: Clock, color: "text-primary" },
  { label: "Publicados esta semana", value: "14", icon: CheckCircle2, color: "text-accent" },
  { label: "Reportes activos", value: "2", icon: AlertTriangle, color: "text-destructive" },
  { label: "Usuarios activos", value: "89", icon: Users, color: "text-muted-foreground" },
]

const statusStyles = {
  pendiente: "bg-primary/10 text-primary",
  aprobado: "bg-accent/10 text-accent",
  rechazado: "bg-destructive/10 text-destructive",
}

export default function AdminPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">
                Panel de Gestion
              </h1>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Modera, cura y destaca el mejor contenido literario
            </p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar contenido..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {adminStats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg bg-muted", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <Tabs defaultValue="revision">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="revision">
              Revision
              <Badge variant="secondary" className="ml-1.5 text-[10px]">
                3
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="contenido">Contenido</TabsTrigger>
            <TabsTrigger value="reportes">
              Reportes
              <Badge variant="destructive" className="ml-1.5 text-[10px]">
                2
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
          </TabsList>

          {/* Review Tab */}
          <TabsContent value="revision" className="mt-6">
            <div className="space-y-4">
              {pendingReviews.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "rounded-xl border bg-card p-5 transition-colors",
                    item.flagged ? "border-destructive/30" : "border-border"
                  )}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      {item.flagged && (
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      )}
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.author} - Subido por {item.submittedBy} el{" "}
                          {item.submittedAt}
                        </p>
                        {item.flagged && (
                          <p className="mt-1 text-xs text-destructive">
                            Marcado: Contenido sin atribucion verificable
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1 text-xs text-muted-foreground"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Ver
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/30 bg-transparent"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Rechazar
                      </Button>
                      <Button size="sm" className="gap-1 text-xs">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Aprobar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="contenido" className="mt-6">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">
                      <button type="button" className="flex items-center gap-1 text-xs">
                        Titulo <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead>Autor</TableHead>
                    <TableHead>Genero</TableHead>
                    <TableHead>
                      <button type="button" className="flex items-center gap-1 text-xs">
                        Puntuacion <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockExcerpts.map((excerpt) => (
                    <TableRow key={excerpt.id}>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium text-foreground line-clamp-1">
                            {excerpt.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            por {excerpt.submittedBy}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-foreground">
                        {excerpt.author}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-[11px]">
                          {genreLabels[excerpt.genre]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star
                            className="h-3.5 w-3.5 text-primary"
                            fill="hsl(var(--primary))"
                          />
                          <span className="text-sm font-medium text-foreground">
                            {((excerpt.communityScore + excerpt.curatorScore) / 2).toFixed(1)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-[10px] uppercase tracking-wider",
                            excerpt.featured
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          {excerpt.featured ? "Destacado" : "Publicado"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Acciones</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2 text-sm">
                              <Eye className="h-3.5 w-3.5" />
                              Ver detalle
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-sm">
                              <Star className="h-3.5 w-3.5" />
                              {excerpt.featured ? "Quitar destacado" : "Destacar"}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-sm">
                              <Sparkles className="h-3.5 w-3.5" />
                              Regenerar interpretacion
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2 text-sm text-destructive">
                              <XCircle className="h-3.5 w-3.5" />
                              Retirar publicacion
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reportes" className="mt-6">
            <div className="space-y-4">
              {reportedContent.map((report) => (
                <div
                  key={report.id}
                  className="rounded-xl border border-destructive/20 bg-card p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <Flag className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className="text-[10px] uppercase tracking-wider"
                          >
                            {report.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {report.date}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-foreground">
                          {report.content}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Motivo: {report.reason} - Reportado por{" "}
                          {report.reportedBy}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 text-xs bg-transparent"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Revisar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1 text-xs text-muted-foreground bg-transparent"
                      >
                        Desestimar
                      </Button>
                      <Button
                        size="sm"
                        className="gap-1 text-xs bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Moderar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="usuarios" className="mt-6">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Extractos</TableHead>
                    <TableHead>Comentarios</TableHead>
                    <TableHead>Miembro desde</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                            {user.avatar}
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            {user.name}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-[10px] uppercase tracking-wider",
                            user.role === "gestor" && "bg-primary/10 text-primary",
                            user.role === "contribuidor" && "bg-accent/10 text-accent",
                            user.role === "lector" && "bg-muted text-muted-foreground"
                          )}
                        >
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-foreground">
                        {user.excerptCount}
                      </TableCell>
                      <TableCell className="text-sm text-foreground">
                        {user.commentCount}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {user.joinedAt}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Acciones</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2 text-sm">
                              <Eye className="h-3.5 w-3.5" />
                              Ver perfil
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-sm">
                              <Shield className="h-3.5 w-3.5" />
                              Cambiar rol
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2 text-sm text-destructive">
                              <XCircle className="h-3.5 w-3.5" />
                              Suspender cuenta
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

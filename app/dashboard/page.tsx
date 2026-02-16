"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  Sparkles,
  MessageSquare,
  Star,
  Clock,
  TrendingUp,
  Bookmark,
  PenLine,
  Settings,
  ChevronRight,
  Eye,
  Trophy,
  Zap,
  Flame,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
import { ExcerptCard } from "@/components/excerpt-card"
import { ScoreDisplay } from "@/components/score-display"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockExcerpts } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Extractos subidos", value: "12", icon: BookOpen, trend: "+2 este mes" },
  { label: "Interpretaciones", value: "28", icon: Sparkles, trend: "+5 este mes" },
  { label: "Comentarios", value: "134", icon: MessageSquare, trend: "+18 este mes" },
  { label: "Puntuacion media", value: "4.6", icon: Star, trend: "+0.2" },
]

const recentActivity = [
  {
    type: "comment" as const,
    message: 'Sofia Morales comento en tu extracto "Cien anos de soledad"',
    time: "Hace 2h",
  },
  {
    type: "score" as const,
    message: 'Tu interpretacion de "Rima XXI" recibio una puntuacion de 4.8',
    time: "Hace 5h",
  },
  {
    type: "featured" as const,
    message: 'Tu extracto "El laberinto de la soledad" fue destacado por un gestor',
    time: "Hace 1d",
  },
  {
    type: "reply" as const,
    message: 'Martin Rios respondio a tu comentario en "La casa de Bernarda Alba"',
    time: "Hace 2d",
  },
]

const savedExcerpts = mockExcerpts.slice(0, 4)

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <SettingsPanel />

      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {/* User profile header */}
        <div className="mb-8 flex flex-col gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
              DR
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Diego Rendon</h1>
              <div className="mt-0.5 flex items-center gap-2">
                <Badge className="bg-accent text-accent-foreground text-[10px] uppercase tracking-wider">
                  Gestor
                </Badge>
                <span className="text-xs text-muted-foreground">
                  Miembro desde marzo 2025
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" className="gap-1.5 bg-transparent">
              <Link href="/subir">
                <PenLine className="h-3.5 w-3.5" />
                Nuevo extracto
              </Link>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
              <Settings className="h-3.5 w-3.5" />
              Ajustes
            </Button>
          </div>
        </div>

        {/* Stats grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <stat.icon className="h-5 w-5 text-primary" />
                <span className="flex items-center gap-1 text-[11px] text-accent">
                  <TrendingUp className="h-3 w-3" />
                  {stat.trend}
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Main content */}
          <div>
            <Tabs defaultValue="mis-extractos">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="mis-extractos">Mis Extractos</TabsTrigger>
                <TabsTrigger value="guardados">Guardados</TabsTrigger>
                <TabsTrigger value="puntuados">Puntuados</TabsTrigger>
              </TabsList>

              <TabsContent value="mis-extractos" className="mt-4">
                <div className="grid gap-5 sm:grid-cols-2">
                  {mockExcerpts.slice(0, 4).map((excerpt) => (
                    <ExcerptCard key={excerpt.id} excerpt={excerpt} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="guardados" className="mt-4">
                <div className="grid gap-5 sm:grid-cols-2">
                  {savedExcerpts.map((excerpt) => (
                    <ExcerptCard key={excerpt.id} excerpt={excerpt} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="puntuados" className="mt-4">
                <div className="grid gap-5 sm:grid-cols-2">
                  {mockExcerpts.slice(2, 6).map((excerpt) => (
                    <ExcerptCard key={excerpt.id} excerpt={excerpt} />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* Recent Activity */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Clock className="h-4 w-4 text-primary" />
                Actividad Reciente
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div
                    key={i}
                    className="group flex cursor-pointer items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted/50"
                  >
                    <div
                      className={cn(
                        "mt-1 h-2 w-2 shrink-0 rounded-full",
                        activity.type === "comment" && "bg-accent",
                        activity.type === "score" && "bg-primary",
                        activity.type === "featured" && "bg-primary",
                        activity.type === "reply" && "bg-muted-foreground"
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug text-foreground/85 line-clamp-2">
                        {activity.message}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="mt-2 w-full gap-1 text-xs text-muted-foreground">
                Ver toda la actividad
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            {/* Reading stats */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                <Eye className="h-4 w-4 text-primary" />
                Resumen de Lectura
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Extractos leidos</span>
                  <span className="font-semibold text-foreground">87</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Interpretaciones vistas</span>
                  <span className="font-semibold text-foreground">156</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Debates participados</span>
                  <span className="font-semibold text-foreground">42</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Genero favorito</span>
                  <Badge variant="secondary" className="text-[11px]">
                    Narrativa
                  </Badge>
                </div>
              </div>
            </div>

            {/* Rewards quick card */}
            <Link href="/recompensas" className="block">
              <div className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/30 hover:bg-primary/5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Trophy className="h-4 w-4 text-primary" />
                    Recompensas
                  </h3>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="text-lg font-bold text-foreground">Nivel 6</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Maestro Literario</p>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Flame className="h-4 w-4 text-destructive" />
                      <span className="text-lg font-bold text-foreground">22 dias</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Racha actual</p>
                  </div>
                </div>
              </div>
            </Link>

            {/* AI Chat quick access */}
            <Link href="/chat-ia" className="block">
              <div className="rounded-xl border border-dashed border-accent/30 bg-accent/5 p-5 text-center transition-colors hover:border-accent/50 hover:bg-accent/10">
                <Sparkles className="mx-auto mb-2 h-6 w-6 text-accent" />
                <p className="text-sm font-medium text-foreground">
                  Letras IA
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Chatea con la IA sobre literatura
                </p>
                <Button size="sm" variant="outline" className="mt-3 text-xs bg-transparent">
                  Iniciar conversacion
                </Button>
              </div>
            </Link>

            {/* Quick proposal */}
            <div className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-5 text-center">
              <Bookmark className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium text-foreground">
                Propuesta de la semana
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {"\"El amor en la literatura del Siglo de Oro\""}
              </p>
              <Button size="sm" variant="outline" className="mt-3 text-xs bg-transparent">
                Participar
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

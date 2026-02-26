"use client"

import Link from "next/link"
import {
  BookOpen,
  PenLine,
  LayoutDashboard,
  Trophy,
  Users,
  Shield,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  Star,
  MessageSquare,
  Zap,
  Flame,
  BookMarked,
  Search,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const mainNavigation = [
  {
    name: "Descubrir",
    href: "/",
    icon: BookOpen,
    description: "Explora extractos literarios de todas las epocas y generos",
    color: "bg-primary/10 text-primary border-primary/20",
    stats: { label: "Extractos", value: "2,847" },
  },
  {
    name: "Subir Extracto",
    href: "/subir",
    icon: PenLine,
    description: "Comparte tus fragmentos favoritos con la comunidad",
    color: "bg-accent/10 text-accent border-accent/20",
    stats: { label: "Subidos hoy", value: "34" },
  },
  {
    name: "Mi Biblioteca",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Tu espacio personal con extractos guardados y actividad",
    color: "bg-chart-1/10 text-chart-1 border-chart-1/20",
    stats: { label: "Tus extractos", value: "12" },
  },
  {
    name: "Recompensas",
    href: "/recompensas",
    icon: Trophy,
    description: "Sistema de logros, insignias y niveles por tu participacion",
    color: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    stats: { label: "Tu nivel", value: "6" },
  },
  {
    name: "Amigos",
    href: "/amigos",
    icon: Users,
    description: "Conecta con otros amantes de la literatura",
    color: "bg-chart-3/10 text-chart-3 border-chart-3/20",
    stats: { label: "Conexiones", value: "48" },
  },
  {
    name: "Letras IA",
    href: "/chat-ia",
    icon: Sparkles,
    description: "Chatea con inteligencia artificial sobre literatura",
    color: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    stats: { label: "Conversaciones", value: "156" },
  },
]

const adminSection = {
  name: "Panel de Administracion",
  href: "/admin",
  icon: Shield,
  description: "Gestiona contenido, usuarios y moderacion de la plataforma",
  color: "bg-destructive/10 text-destructive border-destructive/20",
}

const quickStats = [
  { label: "Usuarios activos", value: "12.4K", icon: Users, trend: "+8%" },
  { label: "Extractos totales", value: "2,847", icon: BookMarked, trend: "+124" },
  { label: "Interpretaciones", value: "8,932", icon: MessageSquare, trend: "+342" },
  { label: "Puntuacion promedio", value: "4.7", icon: Star, trend: "+0.1" },
]

const recentActivity = [
  { text: "Nuevo extracto de Garcia Marquez subido", time: "Hace 5 min" },
  { text: "Sofia Morales alcanzo el nivel 8", time: "Hace 12 min" },
  { text: "Debate activo sobre Neruda", time: "Hace 30 min" },
  { text: "Nueva interpretacion destacada", time: "Hace 1h" },
]

export default function InicioPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <SettingsPanel />

      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Welcome header */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
              DR
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Bienvenido de nuevo</p>
              <h1 className="text-2xl font-bold text-foreground">Diego Rendon</h1>
              <div className="mt-1 flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground">Nivel 6</span>
                </div>
                <div className="h-4 w-px bg-border" />
                <div className="flex items-center gap-1 text-sm">
                  <Flame className="h-4 w-4 text-destructive" />
                  <span className="font-medium text-foreground">22 dias de racha</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Search className="h-4 w-4" />
              Buscar
            </Button>
            <Button asChild className="gap-2">
              <Link href="/subir">
                <PenLine className="h-4 w-4" />
                Nuevo extracto
              </Link>
            </Button>
          </div>
        </div>

        {/* Quick stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center justify-between">
                <stat.icon className="h-5 w-5 text-muted-foreground" />
                <span className="flex items-center gap-1 text-xs text-accent">
                  <TrendingUp className="h-3 w-3" />
                  {stat.trend}
                </span>
              </div>
              <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Main navigation grid */}
        <div className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Navegacion Principal</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mainNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl border",
                      item.color
                    )}
                  >
                    <item.icon className="h-6 w-6" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                </div>
                <h3 className="mb-1 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">{item.stats.label}</span>
                  <Badge variant="secondary" className="text-xs font-semibold">
                    {item.stats.value}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Admin section */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Administracion</h2>
            <Link
              href={adminSection.href}
              className="group flex items-center gap-5 rounded-xl border border-border bg-card p-5 transition-all hover:border-destructive/30 hover:shadow-lg"
            >
              <div
                className={cn(
                  "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border",
                  adminSection.color
                )}
              >
                <adminSection.icon className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-base font-semibold text-foreground group-hover:text-destructive transition-colors">
                  {adminSection.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {adminSection.description}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
            </Link>

            {/* Shortcuts */}
            <h2 className="mb-4 mt-8 text-lg font-semibold text-foreground">Accesos Rapidos</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50"
              >
                <BookOpen className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">Explorar Narrativa</p>
                  <p className="text-xs text-muted-foreground">847 extractos</p>
                </div>
              </Link>
              <Link
                href="/"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50"
              >
                <BookOpen className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">Explorar Poesia</p>
                  <p className="text-xs text-muted-foreground">1,234 extractos</p>
                </div>
              </Link>
              <Link
                href="/recompensas"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50"
              >
                <Trophy className="h-5 w-5 text-chart-2" />
                <div>
                  <p className="text-sm font-medium text-foreground">Ver Insignias</p>
                  <p className="text-xs text-muted-foreground">8 desbloqueadas</p>
                </div>
              </Link>
              <Link
                href="/chat-ia"
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-muted/50"
              >
                <Sparkles className="h-5 w-5 text-chart-4" />
                <div>
                  <p className="text-sm font-medium text-foreground">Nueva conversacion IA</p>
                  <p className="text-xs text-muted-foreground">Habla de literatura</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Activity sidebar */}
          <aside>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Actividad Reciente</h2>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <div>
                      <p className="text-sm text-foreground">{activity.text}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="mt-4 w-full gap-1 text-xs text-muted-foreground">
                Ver toda la actividad
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            {/* Quick tip */}
            <div className="mt-5 rounded-xl border border-dashed border-primary/30 bg-primary/5 p-5">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Consejo del dia</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Sube al menos un extracto al dia para mantener tu racha activa y ganar puntos de experiencia adicionales.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

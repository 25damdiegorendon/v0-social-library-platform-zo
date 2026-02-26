"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  BookOpen,
  Search,
  Menu,
  X,
  User,
  PenLine,
  LayoutDashboard,
  Shield,
  MessageSquare,
  Users,
  Trophy,
  Sparkles,
  Home,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { AuthModal } from "@/components/auth-modal"

const navigation = [
  { name: "Inicio", href: "/inicio", icon: Home },
  { name: "Descubrir", href: "/", icon: BookOpen },
  { name: "Subir Extracto", href: "/subir", icon: PenLine },
  { name: "Mi Biblioteca", href: "/dashboard", icon: LayoutDashboard },
  { name: "Recompensas", href: "/recompensas", icon: Trophy },
  { name: "Amigos", href: "/amigos", icon: Users },
  { name: "Administrar", href: "/admin", icon: Shield },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authTab, setAuthTab] = useState<"login" | "register">("register")

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-none tracking-tight text-foreground">
              Letras Vivas
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Biblioteca Social
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Search className="h-5 w-5" />
            <span className="sr-only">Buscar</span>
          </Button>
          <Button
            variant="ghost"
            className="gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            onClick={() => { setAuthTab("login"); setAuthOpen(true) }}
          >
            <User className="h-4 w-4" />
            Entrar
          </Button>
          <Button
            size="sm"
            className="gap-1.5"
            onClick={() => { setAuthTab("register"); setAuthOpen(true) }}
          >
            Registrarse
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <div className="mt-3 flex items-center gap-3 border-t border-border pt-3">
            <Button
              variant="outline"
              className="flex-1 gap-1.5 bg-transparent"
              onClick={() => { setAuthTab("login"); setAuthOpen(true); setMobileOpen(false) }}
            >
              <User className="h-4 w-4" />
              Entrar
            </Button>
            <Button
              className="flex-1"
              onClick={() => { setAuthTab("register"); setAuthOpen(true); setMobileOpen(false) }}
            >
              Registrarse
            </Button>
          </div>
        </div>
      )}
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} defaultTab={authTab} />
    </header>
  )
}

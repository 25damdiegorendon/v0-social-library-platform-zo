"use client"

import React from "react"

import { useState, useEffect } from "react"
import { BookOpen, Eye, EyeOff, Mail, Lock, User, Feather } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type AuthTab = "login" | "register"

interface AuthModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultTab?: AuthTab
}

export function AuthModal({ open, onOpenChange, defaultTab = "register" }: AuthModalProps) {
  const [tab, setTab] = useState<AuthTab>(defaultTab)

  useEffect(() => {
    if (open) setTab(defaultTab)
  }, [open, defaultTab])

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [submitted, setSubmitted] = useState(false)

  function resetForm() {
    setFormState({ name: "", email: "", password: "", confirmPassword: "" })
    setShowPassword(false)
    setShowConfirmPassword(false)
    setSubmitted(false)
  }

  function handleTabChange(newTab: AuthTab) {
    setTab(newTab)
    resetForm()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) resetForm() }}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15">
              <Feather className="h-8 w-8 text-accent" />
            </div>
            <DialogHeader className="items-center">
              <DialogTitle className="text-xl text-foreground">
                {tab === "register" ? "Bienvenido a Letras Vivas" : "Bienvenido de vuelta"}
              </DialogTitle>
              <DialogDescription className="max-w-xs">
                {tab === "register"
                  ? "Tu cuenta ha sido creada. Ya puedes explorar, subir extractos y participar en debates literarios."
                  : "Has iniciado sesion correctamente. Continua explorando la biblioteca."}
              </DialogDescription>
            </DialogHeader>
            <Button
              className="mt-2 gap-2"
              onClick={() => { onOpenChange(false); resetForm() }}
            >
              <BookOpen className="h-4 w-4" />
              Explorar la biblioteca
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) resetForm() }}>
      <DialogContent className="sm:max-w-md p-0 gap-0 overflow-hidden">
        <div className="border-b border-border bg-card/50 px-6 pt-6 pb-4">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              Letras Vivas
            </span>
          </div>

          <div className="flex rounded-lg bg-muted p-1">
            <button
              type="button"
              onClick={() => handleTabChange("login")}
              className={cn(
                "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-all",
                tab === "login"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Iniciar sesion
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("register")}
              className={cn(
                "flex-1 rounded-md px-3 py-2 text-sm font-medium transition-all",
                tab === "register"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Registrarse
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          <DialogHeader className="sr-only">
            <DialogTitle>
              {tab === "register" ? "Crear cuenta" : "Iniciar sesion"}
            </DialogTitle>
            <DialogDescription>
              {tab === "register"
                ? "Crea tu cuenta para participar en la comunidad literaria."
                : "Inicia sesion para acceder a tu biblioteca."}
            </DialogDescription>
          </DialogHeader>

          {tab === "register" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="auth-name" className="text-sm font-medium text-foreground">
                Nombre completo
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="auth-name"
                  type="text"
                  placeholder="Tu nombre"
                  className="pl-10"
                  value={formState.name}
                  onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                  required
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Label htmlFor="auth-email" className="text-sm font-medium text-foreground">
              Correo electronico
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="auth-email"
                type="email"
                placeholder="tu@correo.com"
                className="pl-10"
                value={formState.email}
                onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="auth-password" className="text-sm font-medium text-foreground">
                Contrasena
              </Label>
              {tab === "login" && (
                <button
                  type="button"
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Olvidaste tu contrasena?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                placeholder="Min. 8 caracteres"
                className="pl-10 pr-10"
                value={formState.password}
                onChange={(e) => setFormState((p) => ({ ...p, password: e.target.value }))}
                required
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Ocultar contrasena" : "Mostrar contrasena"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {tab === "register" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="auth-confirm-password" className="text-sm font-medium text-foreground">
                Confirmar contrasena
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="auth-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repite tu contrasena"
                  className="pl-10 pr-10"
                  value={formState.confirmPassword}
                  onChange={(e) => setFormState((p) => ({ ...p, confirmPassword: e.target.value }))}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showConfirmPassword ? "Ocultar contrasena" : "Mostrar contrasena"}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          {tab === "register" && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              Al registrarte, aceptas nuestros{" "}
              <button type="button" className="font-medium text-primary hover:underline">
                Terminos de uso
              </button>{" "}
              y{" "}
              <button type="button" className="font-medium text-primary hover:underline">
                Politica de privacidad
              </button>
              .
            </p>
          )}

          <Button type="submit" size="lg" className="mt-1 w-full text-base">
            {tab === "register" ? "Crear mi cuenta" : "Iniciar sesion"}
          </Button>

          <div className="relative my-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-xs text-muted-foreground">
                o continua con
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" className="flex-1 gap-2 bg-transparent">
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
            <Button type="button" variant="outline" className="flex-1 gap-2 bg-transparent">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            {tab === "register" ? (
              <>
                Ya tienes cuenta?{" "}
                <button
                  type="button"
                  onClick={() => handleTabChange("login")}
                  className="font-semibold text-primary hover:underline"
                >
                  Inicia sesion
                </button>
              </>
            ) : (
              <>
                No tienes cuenta?{" "}
                <button
                  type="button"
                  onClick={() => handleTabChange("register")}
                  className="font-semibold text-primary hover:underline"
                >
                  Registrate gratis
                </button>
              </>
            )}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  )
}

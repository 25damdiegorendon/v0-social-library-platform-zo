"use client"

import Link from "next/link"
import { ArrowRight, Sparkles, BookOpen, Users, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onOpenRegister?: () => void
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Interpretaciones potenciadas por Inteligencia Artificial
          </div>

          <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-foreground lg:text-5xl xl:text-6xl text-balance">
            Donde la literatura cobra{" "}
            <span className="literary-highlight italic">vida</span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
            Comparte extractos de tus libros favoritos, descubre interpretaciones
            generadas por IA y participa en debates literarios con una comunidad
            apasionada por las letras.
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              className="gap-2 text-base"
              onClick={onOpenRegister}
            >
              <UserPlus className="h-4 w-4" />
              Registrate gratis
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 text-base bg-transparent">
              <Link href="#descubrir">
                Explorar la biblioteca
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <span><strong className="text-foreground">248</strong> extractos</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span><strong className="text-foreground">512</strong> interpretaciones</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span><strong className="text-foreground">1.2k</strong> lectores</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

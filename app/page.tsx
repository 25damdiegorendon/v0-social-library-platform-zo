"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { DiscoverySection } from "@/components/discovery-section"
import { AuthModal } from "@/components/auth-modal"
import { BookOpen, Sparkles, MessageSquare, Star } from "lucide-react"

function HowItWorks() {
  const steps = [
    {
      icon: BookOpen,
      title: "Sube un extracto",
      description: "Comparte un fragmento de tu libro o poema favorito con la comunidad.",
    },
    {
      icon: Sparkles,
      title: "Recibe una interpretacion",
      description: "La IA analiza contexto historico, tematica, estilo y perfil del autor.",
    },
    {
      icon: MessageSquare,
      title: "Debatid juntos",
      description: "Participa en foros ligados a cada extracto y enriquece la lectura.",
    },
    {
      icon: Star,
      title: "Destaca lo mejor",
      description: "Puntua interpretaciones y ayuda a curar el mejor contenido literario.",
    },
  ]

  return (
    <section className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-foreground">Como funciona</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            De la lectura al analisis en cuatro pasos
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-primary/40">
                Paso {i + 1}
              </span>
              <h3 className="mb-2 text-base font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 text-center text-sm text-muted-foreground lg:flex-row lg:justify-between lg:px-8 lg:text-left">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">Letras Vivas</span>
          <span className="text-xs">Biblioteca Social Literaria</span>
        </div>
        <p>Donde cada texto abre una conversacion.</p>
      </div>
    </footer>
  )
}

export default function HomePage() {
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <HeroSection onOpenRegister={() => setAuthOpen(true)} />
        <DiscoverySection />
        <HowItWorks />
      </main>
      <Footer />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} defaultTab="register" />
    </div>
  )
}

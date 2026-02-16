"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { DiscoverySection } from "@/components/discovery-section"
import { AuthModal } from "@/components/auth-modal"
import { SettingsPanel } from "@/components/settings-panel"
import { BookOpen, Sparkles, MessageSquare, Star, Lightbulb, RefreshCw, Github, Twitter, Mail, Heart, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const curiosidades = [
  "Garcia Marquez escribio 'Cien anos de soledad' en 18 meses, fumando 6 paquetes de cigarrillos al dia y empenando el coche de su esposa para financiarse.",
  "Borges nunca gano el Premio Nobel de Literatura pese a ser candidato durante mas de 30 anos. Se dice que su postura politica influyo en la decision.",
  "Sor Juana Ines de la Cruz aprendio a leer a los 3 anos escondiendose en la biblioteca de su abuelo. Quiso vestirse de hombre para poder ir a la universidad.",
  "Julio Cortazar era tan alto (1,93 m) que en Paris caminaba agachado por miedo a golpearse con los dinteles de las puertas antiguas.",
  "Pablo Neruda coleccionaba mascarones de proa. Tenia mas de 30 en sus casas de Chile, y les ponia nombres como si fueran personas.",
  "Octavio Paz escribio 'El laberinto de la soledad' a los 36 anos mientras vivia en Paris como diplomatico mexicano, lejos de su tierra.",
  "Lorca escribio 'Bodas de Sangre' inspirado por una noticia real de un periodico andaluz sobre una novia que huyo el dia de su boda.",
  "Garcilaso de la Vega murio a los 33 anos asaltando una fortaleza en Francia. Era soldado ademas de poeta renacentista.",
  "Becquer publico sus 'Rimas' de memoria tras perder el manuscrito original en un incendio. Un amigo las recopilo tras su muerte.",
  "Cervantes escribio gran parte del Quijote estando en prision. La primera parte se publico en 1605 y fue un exito inmediato.",
]

function Curiosidades() {
  const [current, setCurrent] = useState(0)
  const [fade, setFade] = useState(true)

  const next = () => {
    setFade(false)
    setTimeout(() => {
      setCurrent((c) => (c + 1) % curiosidades.length)
      setFade(true)
    }, 200)
  }

  useEffect(() => {
    const interval = setInterval(next, 12000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
            <Lightbulb className="h-3.5 w-3.5" />
            Curiosidades literarias
          </div>
          <blockquote
            className={`min-h-[80px] text-base italic leading-relaxed text-foreground transition-opacity duration-200 lg:text-lg ${fade ? "opacity-100" : "opacity-0"}`}
          >
            {`"${curiosidades[current]}"`}
          </blockquote>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="flex gap-1.5">
              {curiosidades.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => { setFade(false); setTimeout(() => { setCurrent(i); setFade(true) }, 200) }}
                  className={`h-1.5 rounded-full transition-all ${i === current ? "w-6 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground"}`}
                  aria-label={`Curiosidad ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Siguiente curiosidad"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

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
  const footerLinks = {
    Plataforma: [
      { label: "Descubrir", href: "/" },
      { label: "Subir extracto", href: "/subir" },
      { label: "Mi biblioteca", href: "/dashboard" },
      { label: "Amigos", href: "/amigos" },
    ],
    Recursos: [
      { label: "Como funciona", href: "/#como-funciona" },
      { label: "Curiosidades", href: "/#curiosidades" },
      { label: "Guia de estilo", href: "#" },
      { label: "Preguntas frecuentes", href: "#" },
    ],
    Legal: [
      { label: "Terminos de uso", href: "#" },
      { label: "Privacidad", href: "#" },
      { label: "Cookies", href: "#" },
      { label: "Licencias", href: "#" },
    ],
  }

  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <span className="text-base font-bold text-foreground">Letras Vivas</span>
              </div>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Donde cada texto abre una conversacion. La plataforma social para amantes de la literatura.
            </p>
            <div className="flex items-center gap-2">
              <a href="#" className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-3 text-sm font-semibold text-foreground">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            Hecho con <Heart className="h-3 w-3 text-destructive" /> por la comunidad literaria
          </p>
          <p className="text-xs text-muted-foreground">
            2026 Letras Vivas. Todos los derechos reservados.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Volver arriba"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>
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
        <Curiosidades />
        <HowItWorks />
      </main>
      <Footer />
      <SettingsPanel />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} defaultTab="register" />
    </div>
  )
}

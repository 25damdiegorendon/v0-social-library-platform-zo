"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  Upload,
  Eye,
  Info,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function SubirPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [year, setYear] = useState("")
  const [genre, setGenre] = useState("")
  const [text, setText] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")

  const addTag = () => {
    if (tagInput.trim() && tags.length < 6) {
      setTags([...tags, tagInput.trim().toLowerCase()])
      setTagInput("")
    }
  }

  const removeTag = (idx: number) => {
    setTags(tags.filter((_, i) => i !== idx))
  }

  const canProceed1 = title && author && year && genre
  const canProceed2 = text.length >= 20
  const wordCount = text.split(/\s+/).filter(Boolean).length

  const steps = [
    { num: 1 as const, label: "Metadatos" },
    { num: 2 as const, label: "Texto" },
    { num: 3 as const, label: "Vista previa" },
  ]

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <div className="mx-auto max-w-3xl px-4 py-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Subir Extracto</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Comparte un fragmento literario y obtendras una interpretacion generada por IA
          </p>
        </div>

        {/* Step indicator */}
        <div className="mb-8 flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (s.num === 1) setStep(1)
                  else if (s.num === 2 && canProceed1) setStep(2)
                  else if (s.num === 3 && canProceed1 && canProceed2) setStep(3)
                }}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors",
                  step >= s.num
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {s.num}
              </button>
              <span
                className={cn(
                  "text-sm font-medium",
                  step >= s.num ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {s.label}
              </span>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-px w-8 sm:w-16",
                    step > s.num ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Metadata */}
        {step === 1 && (
          <div className="rounded-xl border border-border bg-card p-6 space-y-5">
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/10 px-4 py-3 text-sm text-foreground">
              <Info className="h-4 w-4 shrink-0 text-primary" />
              Ingresa la informacion basica del extracto. Esto ayuda a la IA a contextualizar mejor su interpretacion.
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="title">Titulo del extracto o la obra</Label>
              <Input
                id="title"
                placeholder='Ej: "Cien anos de soledad - Apertura"'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="author">Autor</Label>
                <Input
                  id="author"
                  placeholder="Ej: Gabriel Garcia Marquez"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="year">Ano de publicacion</Label>
                <Input
                  id="year"
                  placeholder="Ej: 1967"
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Genero literario</Label>
              <Select value={genre} onValueChange={setGenre}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un genero" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="poesia">Poesia</SelectItem>
                  <SelectItem value="narrativa">Narrativa</SelectItem>
                  <SelectItem value="ensayo">Ensayo</SelectItem>
                  <SelectItem value="teatro">Teatro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>Etiquetas (opcional, max. 6)</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Ej: realismo magico"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addTag()
                    }
                  }}
                />
                <Button
                  variant="outline"
                  onClick={addTag}
                  disabled={!tagInput.trim() || tags.length >= 6}
                >
                  Anadir
                </Button>
              </div>
              {tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tags.map((tag, i) => (
                    <Badge
                      key={`${tag}-${i}`}
                      variant="secondary"
                      className="cursor-pointer hover:bg-destructive/10 hover:text-destructive transition-colors"
                      onClick={() => removeTag(i)}
                    >
                      {tag} x
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button
                onClick={() => setStep(2)}
                disabled={!canProceed1}
                className="gap-1.5"
              >
                Siguiente
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Text */}
        {step === 2 && (
          <div className="rounded-xl border border-border bg-card p-6 space-y-5">
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/10 px-4 py-3 text-sm text-foreground">
              <BookOpen className="h-4 w-4 shrink-0 text-primary" />
              Pega o escribe el extracto literario. Minimo 20 caracteres para obtener una interpretacion precisa.
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="excerpt-text">Texto del extracto</Label>
                <span className="text-xs text-muted-foreground">
                  {wordCount} palabras - {text.length} caracteres
                </span>
              </div>
              <Textarea
                id="excerpt-text"
                placeholder="Pega aqui el fragmento literario..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[200px] font-serif text-base leading-relaxed resize-none"
                rows={8}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                Anterior
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!canProceed2}
                className="gap-1.5"
              >
                Vista previa
                <Eye className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Preview */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="text-[11px] font-medium capitalize">
                  {genre}
                </Badge>
                <span className="text-xs text-muted-foreground">{year}</span>
              </div>
              <h2 className="mb-1 text-xl font-bold text-foreground">{title}</h2>
              <p className="mb-4 text-sm text-muted-foreground">{author}</p>
              <blockquote className="literary-highlight rounded-lg border-l-2 border-primary/20 p-4 text-base italic leading-relaxed text-foreground/85">
                {text}
              </blockquote>
              {tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((tag, i) => (
                    <span
                      key={`${tag}-${i}`}
                      className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-6 text-center">
              <Sparkles className="mx-auto mb-3 h-8 w-8 text-primary" />
              <p className="text-sm font-medium text-foreground">
                Al publicar, la IA generara automaticamente una interpretacion
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Contexto historico, analisis tematico, perfil del autor y estilo literario
              </p>
            </div>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                Editar texto
              </Button>
              <Button className="gap-1.5">
                <Upload className="h-4 w-4" />
                Publicar extracto
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

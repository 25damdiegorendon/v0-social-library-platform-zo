"use client"

import { useState, useRef, useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  BookOpen,
  Sparkles,
  Upload,
  Eye,
  Info,
  FileText,
  X,
  Check,
  GitBranch,
  Plus,
  Trash2,
  Copy,
  Scissors,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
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

type ExcerptBranch = {
  id: string
  label: string
  text: string
  note: string
}

export default function SubirPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [year, setYear] = useState("")
  const [genre, setGenre] = useState("")
  const [text, setText] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")

  // PDF state
  const [pdfFileName, setPdfFileName] = useState("")
  const [pdfLoading, setPdfLoading] = useState(false)
  const [pdfError, setPdfError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Editor branching state
  const [branches, setBranches] = useState<ExcerptBranch[]>([])
  const [activeBranch, setActiveBranch] = useState<string | null>(null)

  const addTag = () => {
    if (tagInput.trim() && tags.length < 6) {
      setTags([...tags, tagInput.trim().toLowerCase()])
      setTagInput("")
    }
  }

  const removeTag = (idx: number) => {
    setTags(tags.filter((_, i) => i !== idx))
  }

  // PDF upload handler
  const handlePdfUpload = useCallback(async (file: File) => {
    if (file.type !== "application/pdf") {
      setPdfError("Solo se permiten archivos PDF")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setPdfError("El archivo no puede exceder 10MB")
      return
    }

    setPdfLoading(true)
    setPdfError("")
    setPdfFileName(file.name)

    try {
      // Use the browser's FileReader to extract text from the PDF
      // For a real app, this would use a server-side PDF parser
      const arrayBuffer = await file.arrayBuffer()
      // Simple text extraction - decode as text
      const decoder = new TextDecoder("utf-8", { fatal: false })
      let rawText = decoder.decode(arrayBuffer)

      // Extract readable text patterns from the PDF binary
      const textMatches: string[] = []
      const streamRegex = /stream\s*([\s\S]*?)\s*endstream/g
      let match
      while ((match = streamRegex.exec(rawText)) !== null) {
        const content = match[1]
        // Filter to readable characters
        const readable = content.replace(/[^\x20-\x7E\xA0-\xFF\n\r\t]/g, "")
        if (readable.trim().length > 20) {
          textMatches.push(readable.trim())
        }
      }

      // Also try extracting parenthesized text (common PDF text format)
      const parenRegex = /\(([^)]{3,})\)/g
      while ((match = parenRegex.exec(rawText)) !== null) {
        const content = match[1].replace(/\\/g, "")
        if (content.trim().length > 3) {
          textMatches.push(content.trim())
        }
      }

      const extractedText = textMatches.length > 0
        ? textMatches.join("\n").substring(0, 5000)
        : "No se pudo extraer texto del PDF. Por favor, pega el texto manualmente en el editor."

      setText(extractedText)
      setPdfLoading(false)
    } catch {
      setPdfError("Error al procesar el PDF. Intenta pegar el texto manualmente.")
      setPdfLoading(false)
    }
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handlePdfUpload(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) handlePdfUpload(file)
  }

  // Branching functions
  const createBranch = () => {
    const id = `branch-${Date.now()}`
    const selectedText = window.getSelection()?.toString() || ""
    const newBranch: ExcerptBranch = {
      id,
      label: `Ramificacion ${branches.length + 1}`,
      text: selectedText || text,
      note: "",
    }
    setBranches([...branches, newBranch])
    setActiveBranch(id)
  }

  const createBranchFromSelection = () => {
    const selectedText = window.getSelection()?.toString()
    if (!selectedText || selectedText.trim().length < 5) return
    const id = `branch-${Date.now()}`
    const newBranch: ExcerptBranch = {
      id,
      label: `"${selectedText.substring(0, 30)}..."`,
      text: selectedText,
      note: "",
    }
    setBranches([...branches, newBranch])
    setActiveBranch(id)
  }

  const updateBranch = (id: string, updates: Partial<ExcerptBranch>) => {
    setBranches(branches.map((b) => (b.id === id ? { ...b, ...updates } : b)))
  }

  const removeBranch = (id: string) => {
    setBranches(branches.filter((b) => b.id !== id))
    if (activeBranch === id) setActiveBranch(null)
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

        {/* Step 2: Text + PDF Upload + Branching */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-border bg-card p-6 space-y-5">
              <div className="flex items-center gap-2 rounded-lg bg-primary/5 border border-primary/10 px-4 py-3 text-sm text-foreground">
                <BookOpen className="h-4 w-4 shrink-0 text-primary" />
                Pega el texto, escribelo directamente, o sube un PDF para extraer el contenido.
              </div>

              {/* PDF Upload Zone */}
              <div>
                <Label className="mb-2 block">Subir desde PDF</Label>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  className={cn(
                    "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors",
                    pdfLoading
                      ? "border-primary/30 bg-primary/5"
                      : pdfFileName
                        ? "border-accent/30 bg-accent/5"
                        : "border-border hover:border-primary/30 hover:bg-muted/50"
                  )}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="pdf-upload"
                  />
                  {pdfLoading ? (
                    <>
                      <div className="mb-2 h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      <p className="text-sm font-medium text-foreground">Procesando PDF...</p>
                    </>
                  ) : pdfFileName ? (
                    <>
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                        <Check className="h-5 w-5 text-accent" />
                      </div>
                      <p className="text-sm font-medium text-foreground">{pdfFileName}</p>
                      <p className="mt-1 text-xs text-muted-foreground">Texto extraido correctamente</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 gap-1 text-xs text-muted-foreground"
                        onClick={() => { setPdfFileName(""); if (fileInputRef.current) fileInputRef.current.value = "" }}
                      >
                        <X className="h-3 w-3" />
                        Quitar PDF
                      </Button>
                    </>
                  ) : (
                    <>
                      <FileText className="mb-2 h-8 w-8 text-muted-foreground" />
                      <p className="text-sm font-medium text-foreground">
                        Arrastra un PDF aqui o{" "}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-primary underline underline-offset-2 hover:text-primary/80"
                        >
                          selecciona un archivo
                        </button>
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">PDF hasta 10MB</p>
                    </>
                  )}
                </div>
                {pdfError && (
                  <p className="mt-2 text-xs text-destructive">{pdfError}</p>
                )}
              </div>

              {/* Text editor */}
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

              {/* Editor toolbar for branching */}
              {text.length >= 20 && (
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
                  <span className="text-xs font-medium text-muted-foreground">Herramientas:</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 text-xs"
                    onClick={createBranch}
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    Nueva ramificacion
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 text-xs"
                    onClick={createBranchFromSelection}
                  >
                    <Scissors className="h-3.5 w-3.5" />
                    Ramificar seleccion
                  </Button>
                </div>
              )}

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

            {/* Branches panel */}
            {branches.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <GitBranch className="h-4 w-4 text-primary" />
                    Ramificaciones del extracto ({branches.length})
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 text-xs"
                    onClick={createBranch}
                  >
                    <Plus className="h-3 w-3" />
                    Agregar
                  </Button>
                </div>
                <div className="space-y-3">
                  {branches.map((branch) => (
                    <div
                      key={branch.id}
                      className={cn(
                        "rounded-lg border p-4 transition-all",
                        activeBranch === branch.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/20"
                      )}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setActiveBranch(activeBranch === branch.id ? null : branch.id)}
                          className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {branch.label}
                        </button>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-muted-foreground hover:text-foreground"
                            onClick={() => {
                              setText(branch.text)
                              setActiveBranch(null)
                            }}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-muted-foreground hover:text-destructive"
                            onClick={() => removeBranch(branch.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      {activeBranch === branch.id && (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <Label className="text-xs">Nombre</Label>
                            <Input
                              value={branch.label}
                              onChange={(e) => updateBranch(branch.id, { label: e.target.value })}
                              className="h-8 text-sm"
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Texto de la ramificacion</Label>
                            <Textarea
                              value={branch.text}
                              onChange={(e) => updateBranch(branch.id, { text: e.target.value })}
                              className="min-h-[80px] font-serif text-sm leading-relaxed resize-none"
                              rows={3}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label className="text-xs">Nota personal (opcional)</Label>
                            <Input
                              value={branch.note}
                              onChange={(e) => updateBranch(branch.id, { note: e.target.value })}
                              placeholder="Ej: Version alternativa del parrafo..."
                              className="h-8 text-sm"
                            />
                          </div>
                        </div>
                      )}
                      {activeBranch !== branch.id && (
                        <p className="text-xs italic text-muted-foreground line-clamp-2">
                          {branch.text.substring(0, 120)}...
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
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
                {pdfFileName && (
                  <Badge variant="outline" className="gap-1 text-[10px]">
                    <FileText className="h-3 w-3" />
                    PDF
                  </Badge>
                )}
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

            {/* Show branches in preview */}
            {branches.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <GitBranch className="h-4 w-4 text-primary" />
                  {branches.length} ramificacion{branches.length !== 1 && "es"} incluidas
                </h3>
                <div className="space-y-2">
                  {branches.map((b) => (
                    <div key={b.id} className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xs font-medium text-foreground">{b.label}</p>
                      <p className="mt-1 text-xs italic text-muted-foreground line-clamp-2">{b.text}</p>
                      {b.note && <p className="mt-1 text-[11px] text-primary">{b.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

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

      <SettingsPanel />
    </div>
  )
}

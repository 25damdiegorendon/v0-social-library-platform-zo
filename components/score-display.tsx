import { Star, Users, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

interface ScoreDisplayProps {
  communityScore: number
  curatorScore: number
  size?: "sm" | "md" | "lg"
  className?: string
}

export function ScoreDisplay({
  communityScore,
  curatorScore,
  size = "md",
  className,
}: ScoreDisplayProps) {
  const avgScore = ((communityScore + curatorScore) / 2).toFixed(1)
  const sizes = {
    sm: { wrapper: "gap-2 text-xs", star: "h-3 w-3", score: "text-sm" },
    md: { wrapper: "gap-3 text-sm", star: "h-4 w-4", score: "text-lg" },
    lg: { wrapper: "gap-4 text-base", star: "h-5 w-5", score: "text-2xl" },
  }
  const s = sizes[size]

  return (
    <div className={cn("flex items-center", s.wrapper, className)}>
      <div className="flex items-center gap-1.5">
        <Star className={cn(s.star, "text-primary")} fill="hsl(var(--primary))" />
        <span className={cn("font-bold text-foreground", s.score)}>{avgScore}</span>
      </div>
      <div className="h-4 w-px bg-border" />
      <div className="flex items-center gap-1 text-muted-foreground" title="Puntuacion comunidad">
        <Users className={s.star} />
        <span>{communityScore.toFixed(1)}</span>
      </div>
      <div className="flex items-center gap-1 text-muted-foreground" title="Puntuacion gestores">
        <Shield className={s.star} />
        <span>{curatorScore.toFixed(1)}</span>
      </div>
    </div>
  )
}

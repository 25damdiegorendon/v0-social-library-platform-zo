"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Trophy,
  Flame,
  Star,
  Zap,
  BookOpen,
  MessageSquare,
  Upload,
  Sparkles,
  Award,
  Target,
  TrendingUp,
  ChevronRight,
  Crown,
  Medal,
  Compass,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SettingsPanel } from "@/components/settings-panel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  badges as allBadges,
  xpActions,
  leaderboard,
  currentUserRewards,
  recentXPHistory,
  levels,
  type Badge as BadgeType,
} from "@/lib/rewards-data"
import { cn } from "@/lib/utils"

function fmtNum(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

const iconMap: Record<string, React.ElementType> = {
  "book-open": BookOpen,
  "message-square": MessageSquare,
  upload: Upload,
  star: Star,
  compass: Compass,
  award: Award,
  flame: Flame,
  sparkles: Sparkles,
  trophy: Trophy,
  library: BookOpen,
}

const tierColors: Record<BadgeType["tier"], string> = {
  bronce: "border-amber-700/30 bg-amber-900/10 text-amber-700",
  plata: "border-slate-400/30 bg-slate-200/20 text-slate-500",
  oro: "border-yellow-500/30 bg-yellow-400/10 text-yellow-600",
  diamante: "border-sky-400/30 bg-sky-100/20 text-sky-500",
}

const tierBg: Record<BadgeType["tier"], string> = {
  bronce: "bg-amber-700/15",
  plata: "bg-slate-400/15",
  oro: "bg-yellow-500/15",
  diamante: "bg-sky-400/15",
}

function BadgeCard({ badge }: { badge: BadgeType }) {
  const Icon = iconMap[badge.icon] || Star
  return (
    <div
      className={cn(
        "relative rounded-xl border-2 p-4 transition-all",
        badge.earned
          ? tierColors[badge.tier]
          : "border-border bg-muted/30 text-muted-foreground opacity-70"
      )}
    >
      {badge.earned && (
        <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
          &#10003;
        </div>
      )}
      <div className={cn("mb-3 flex h-10 w-10 items-center justify-center rounded-xl", badge.earned ? tierBg[badge.tier] : "bg-muted")}>
        <Icon className="h-5 w-5" />
      </div>
      <h4 className={cn("text-sm font-semibold", badge.earned ? "text-foreground" : "text-muted-foreground")}>
        {badge.name}
      </h4>
      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{badge.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <Badge variant="outline" className={cn("text-[9px] uppercase tracking-wider", badge.earned && tierColors[badge.tier])}>
          {badge.tier}
        </Badge>
        {badge.earned && badge.earnedAt && (
          <span className="text-[10px] text-muted-foreground">{badge.earnedAt}</span>
        )}
      </div>
      {!badge.earned && badge.progress !== undefined && badge.maxProgress !== undefined && (
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-[10px] text-muted-foreground">
            <span>Progreso</span>
            <span>{badge.progress}/{badge.maxProgress}</span>
          </div>
          <Progress value={(badge.progress / badge.maxProgress) * 100} className="h-1.5" />
        </div>
      )}
    </div>
  )
}

function LeaderboardRow({
  entry,
  isCurrentUser,
}: {
  entry: (typeof leaderboard)[0]
  isCurrentUser: boolean
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl px-4 py-3 transition-colors",
        isCurrentUser
          ? "border-2 border-primary/20 bg-primary/5"
          : "border border-transparent hover:bg-muted/50"
      )}
    >
      <div className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
        entry.rank === 1 && "bg-yellow-500/15 text-yellow-600",
        entry.rank === 2 && "bg-slate-400/15 text-slate-500",
        entry.rank === 3 && "bg-amber-700/15 text-amber-700",
        entry.rank > 3 && "bg-muted text-muted-foreground"
      )}>
        {entry.rank <= 3 ? (
          entry.rank === 1 ? <Crown className="h-4 w-4" /> : <Medal className="h-4 w-4" />
        ) : (
          entry.rank
        )}
      </div>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
        {entry.avatar}
      </div>
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm font-medium", isCurrentUser ? "text-primary" : "text-foreground")}>
          {entry.name}
          {isCurrentUser && <span className="ml-1.5 text-[10px] text-primary/70">(Tu)</span>}
        </p>
        <p className="text-xs text-muted-foreground">
          Nivel {entry.level} - {entry.badges} insignias
        </p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-foreground">{fmtNum(entry.xp)}</p>
        <p className="text-[10px] text-muted-foreground">XP</p>
      </div>
    </div>
  )
}

export default function RecompensasPage() {
  const [badgeFilter, setBadgeFilter] = useState<"todas" | "ganadas" | "pendientes">("todas")
  const r = currentUserRewards
  const progressPct = (r.xpInCurrentLevel / r.xpNeededForLevel) * 100

  const filteredBadges = allBadges.filter((b) => {
    if (badgeFilter === "ganadas") return b.earned
    if (badgeFilter === "pendientes") return !b.earned
    return true
  })

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <SettingsPanel />

      <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Mi Biblioteca
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Sistema de Recompensas</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Gana experiencia, desbloquea insignias y sube en el ranking de la comunidad
          </p>
        </div>

        {/* Hero stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Level card */}
          <div className="col-span-full rounded-xl border border-border bg-card p-6 sm:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Tu Nivel</p>
                <p className="text-3xl font-bold text-foreground">{r.level}</p>
                <p className="text-sm font-medium text-primary">{r.levelName}</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <Zap className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{fmtNum(r.totalXP)} XP total</span>
                <span>{fmtNum(r.xpToNextLevel)} XP para nivel {r.level + 1}</span>
              </div>
              <Progress value={progressPct} className="h-2.5" />
              <p className="text-[11px] text-muted-foreground">
                Faltan {fmtNum(r.xpNeededForLevel - r.xpInCurrentLevel)} XP para{" "}
                <span className="font-medium text-foreground">{levels[r.level]?.name || "siguiente nivel"}</span>
              </p>
            </div>
          </div>

          {/* Streak */}
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-2 flex items-center justify-between">
              <Flame className="h-5 w-5 text-destructive" />
              <span className="text-[10px] font-medium text-muted-foreground">Mejor: {r.longestStreak}d</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{r.streak} dias</p>
            <p className="text-xs text-muted-foreground">Racha actual</p>
          </div>

          {/* Badges earned */}
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-2 flex items-center justify-between">
              <Award className="h-5 w-5 text-primary" />
              <span className="text-[10px] font-medium text-muted-foreground">{r.totalBadges} total</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{r.earnedBadges}</p>
            <p className="text-xs text-muted-foreground">Insignias ganadas</p>
          </div>
        </div>

        <Tabs defaultValue="insignias" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="insignias">Insignias</TabsTrigger>
            <TabsTrigger value="ranking">Ranking</TabsTrigger>
            <TabsTrigger value="historial">Historial XP</TabsTrigger>
            <TabsTrigger value="niveles">Niveles</TabsTrigger>
          </TabsList>

          {/* Badges tab */}
          <TabsContent value="insignias">
            <div className="mb-4 flex items-center gap-2">
              {(["todas", "ganadas", "pendientes"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setBadgeFilter(f)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors capitalize",
                    badgeFilter === f
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBadges.map((badge) => (
                <BadgeCard key={badge.id} badge={badge} />
              ))}
            </div>
          </TabsContent>

          {/* Leaderboard tab */}
          <TabsContent value="ranking">
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Trophy className="h-4 w-4 text-primary" />
                  Ranking Global
                </h3>
                <span className="text-xs text-muted-foreground">
                  Tu posicion: #{r.rank} de {fmtNum(r.totalUsers)}
                </span>
              </div>
              <div className="space-y-1">
                {leaderboard.map((entry) => (
                  <LeaderboardRow
                    key={entry.rank}
                    entry={entry}
                    isCurrentUser={entry.name === "Diego Rendon"}
                  />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* XP History tab */}
          <TabsContent value="historial">
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Historial Reciente
                </h3>
                <div className="space-y-1">
                  {recentXPHistory.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted/50"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                        <Zap className="h-4 w-4 text-accent" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-foreground">{item.action}</p>
                        <p className="text-[11px] text-muted-foreground">{item.date}</p>
                      </div>
                      <span className="text-sm font-bold text-accent">+{item.xp} XP</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Target className="h-4 w-4 text-primary" />
                  Como ganar XP
                </h3>
                <div className="grid gap-2 sm:grid-cols-2">
                  {xpActions.map((item) => (
                    <div
                      key={item.action}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3"
                    >
                      <span className="text-sm text-foreground">{item.action}</span>
                      <Badge variant="secondary" className="font-mono text-xs">
                        +{item.xp} XP
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Levels tab */}
          <TabsContent value="niveles">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="mb-4 text-sm font-semibold text-foreground">Todos los niveles</h3>
              <div className="space-y-2">
                {levels.map((level) => {
                  const isCurrent = level.level === r.level
                  const isCompleted = level.level < r.level
                  return (
                    <div
                      key={level.level}
                      className={cn(
                        "flex items-center gap-4 rounded-xl px-4 py-3 transition-colors",
                        isCurrent
                          ? "border-2 border-primary/20 bg-primary/5"
                          : isCompleted
                            ? "bg-muted/30"
                            : "opacity-50"
                      )}
                    >
                      <div className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold",
                        isCurrent
                          ? "bg-primary text-primary-foreground"
                          : isCompleted
                            ? "bg-accent/15 text-accent"
                            : "bg-muted text-muted-foreground"
                      )}>
                        {level.level}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm font-medium", isCurrent ? "text-primary" : "text-foreground")}>
                          {level.name}
                          {isCurrent && <span className="ml-2 text-[10px] text-primary/70">-- Nivel actual</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {fmtNum(level.minXP)} - {level.maxXP < 99999 ? fmtNum(level.maxXP) : "Infinito"} XP
                        </p>
                      </div>
                      {isCompleted && (
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 text-[10px] font-bold text-accent">
                          &#10003;
                        </div>
                      )}
                      {isCurrent && (
                        <ChevronRight className="h-4 w-4 text-primary" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

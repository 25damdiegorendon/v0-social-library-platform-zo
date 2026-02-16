export type Badge = {
  id: string
  name: string
  description: string
  icon: string
  tier: "bronce" | "plata" | "oro" | "diamante"
  earned: boolean
  earnedAt?: string
  progress?: number
  maxProgress?: number
}

export type Level = {
  level: number
  name: string
  minXP: number
  maxXP: number
}

export type RewardStats = {
  totalXP: number
  level: number
  levelName: string
  xpToNextLevel: number
  xpInCurrentLevel: number
  xpNeededForLevel: number
  streak: number
  longestStreak: number
  totalBadges: number
  earnedBadges: number
  rank: number
  totalUsers: number
}

export const levels: Level[] = [
  { level: 1, name: "Lector Curioso", minXP: 0, maxXP: 100 },
  { level: 2, name: "Explorador Literario", minXP: 100, maxXP: 300 },
  { level: 3, name: "Critico Emergente", minXP: 300, maxXP: 600 },
  { level: 4, name: "Bibliofilo Avanzado", minXP: 600, maxXP: 1000 },
  { level: 5, name: "Erudito de las Letras", minXP: 1000, maxXP: 1500 },
  { level: 6, name: "Maestro Literario", minXP: 1500, maxXP: 2200 },
  { level: 7, name: "Sabio de la Palabra", minXP: 2200, maxXP: 3000 },
  { level: 8, name: "Guardian de la Biblioteca", minXP: 3000, maxXP: 4000 },
  { level: 9, name: "Leyenda Literaria", minXP: 4000, maxXP: 5500 },
  { level: 10, name: "Inmortal de las Letras", minXP: 5500, maxXP: 99999 },
]

export const badges: Badge[] = [
  {
    id: "b1",
    name: "Primera Lectura",
    description: "Lee tu primer extracto en la plataforma",
    icon: "book-open",
    tier: "bronce",
    earned: true,
    earnedAt: "2025-03-16",
  },
  {
    id: "b2",
    name: "Voz Activa",
    description: "Escribe 10 comentarios en foros de debate",
    icon: "message-square",
    tier: "bronce",
    earned: true,
    earnedAt: "2025-04-02",
  },
  {
    id: "b3",
    name: "Contribuidor",
    description: "Sube 5 extractos a la biblioteca",
    icon: "upload",
    tier: "plata",
    earned: true,
    earnedAt: "2025-05-10",
  },
  {
    id: "b4",
    name: "Critico Estrella",
    description: "Recibe una puntuacion promedio de 4.5 o mas",
    icon: "star",
    tier: "plata",
    earned: true,
    earnedAt: "2025-06-20",
  },
  {
    id: "b5",
    name: "Explorador de Generos",
    description: "Lee extractos de los 4 generos literarios",
    icon: "compass",
    tier: "plata",
    earned: true,
    earnedAt: "2025-07-15",
  },
  {
    id: "b6",
    name: "Curador de Elite",
    description: "Que un gestor destaque 3 de tus extractos",
    icon: "award",
    tier: "oro",
    earned: true,
    earnedAt: "2025-09-01",
  },
  {
    id: "b7",
    name: "Racha Imparable",
    description: "Mantiene una racha de actividad de 30 dias",
    icon: "flame",
    tier: "oro",
    earned: false,
    progress: 22,
    maxProgress: 30,
  },
  {
    id: "b8",
    name: "Interprete Maestro",
    description: "Genera 50 interpretaciones con IA",
    icon: "sparkles",
    tier: "oro",
    earned: false,
    progress: 28,
    maxProgress: 50,
  },
  {
    id: "b9",
    name: "Lider Comunitario",
    description: "Alcanza el top 10 del ranking general",
    icon: "trophy",
    tier: "diamante",
    earned: false,
    progress: 14,
    maxProgress: 10,
  },
  {
    id: "b10",
    name: "Enciclopedia Viviente",
    description: "Lee y comenta 200 extractos diferentes",
    icon: "library",
    tier: "diamante",
    earned: false,
    progress: 87,
    maxProgress: 200,
  },
]

export const xpActions = [
  { action: "Leer un extracto", xp: 5 },
  { action: "Comentar en un foro", xp: 10 },
  { action: "Subir un extracto", xp: 25 },
  { action: "Recibir un voto positivo", xp: 3 },
  { action: "Extracto destacado por gestor", xp: 50 },
  { action: "Completar una insignia", xp: 100 },
  { action: "Racha diaria", xp: 15 },
  { action: "Usar el chat de IA", xp: 8 },
]

export const leaderboard = [
  { rank: 1, name: "Isabel Torres", avatar: "IT", xp: 4850, level: 9, badges: 15 },
  { rank: 2, name: "Pablo Mendez", avatar: "PM", xp: 3920, level: 8, badges: 13 },
  { rank: 3, name: "Sofia Morales", avatar: "SM", xp: 3100, level: 7, badges: 12 },
  { rank: 4, name: "Diego Rendon", avatar: "DR", xp: 2640, level: 6, badges: 10 },
  { rank: 5, name: "Ana Gutierrez", avatar: "AG", xp: 2100, level: 5, badges: 9 },
  { rank: 6, name: "Martin Rios", avatar: "MR", xp: 1750, level: 5, badges: 8 },
  { rank: 7, name: "Lucia Vega", avatar: "LV", xp: 1200, level: 4, badges: 7 },
  { rank: 8, name: "Maria Elena", avatar: "ME", xp: 980, level: 4, badges: 6 },
  { rank: 9, name: "Roberto Fernandez", avatar: "RF", xp: 620, level: 3, badges: 5 },
  { rank: 10, name: "Laura Garcia", avatar: "LG", xp: 340, level: 2, badges: 3 },
]

export const currentUserRewards: RewardStats = {
  totalXP: 2640,
  level: 6,
  levelName: "Maestro Literario",
  xpToNextLevel: 2200,
  xpInCurrentLevel: 2640 - 1500,
  xpNeededForLevel: 2200 - 1500,
  streak: 22,
  longestStreak: 35,
  totalBadges: 10,
  earnedBadges: 6,
  rank: 4,
  totalUsers: 1247,
}

export const recentXPHistory = [
  { action: "Subio extracto: Rima XXI", xp: 25, date: "Hoy" },
  { action: "Comentario en Cien anos de soledad", xp: 10, date: "Hoy" },
  { action: "Racha diaria (dia 22)", xp: 15, date: "Hoy" },
  { action: "Voto positivo recibido x3", xp: 9, date: "Ayer" },
  { action: "Extracto destacado por gestor", xp: 50, date: "Ayer" },
  { action: "Leyo 3 extractos nuevos", xp: 15, date: "Hace 2d" },
  { action: "Uso el chat de IA", xp: 8, date: "Hace 2d" },
  { action: "Completada insignia: Curador de Elite", xp: 100, date: "Hace 3d" },
]

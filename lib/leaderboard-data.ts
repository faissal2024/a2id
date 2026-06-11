export type LeaderboardPlayer = {
  id: string
  name: string
  xp: number
  weeklyXp: number
  monthlyXp: number
  level: number
  isYou?: boolean
}

export const leaderboard: LeaderboardPlayer[] = [
  { id: "1", name: "Yasmine B.", xp: 6240, weeklyXp: 920, monthlyXp: 3100, level: 25 },
  { id: "2", name: "Omar K.", xp: 5880, weeklyXp: 1040, monthlyXp: 2780, level: 24 },
  { id: "3", name: "Lina E.", xp: 5210, weeklyXp: 760, monthlyXp: 2540, level: 21 },
  { id: "you", name: "You", xp: 420, weeklyXp: 420, monthlyXp: 420, level: 2, isYou: true },
  { id: "4", name: "Adam R.", xp: 4830, weeklyXp: 680, monthlyXp: 2210, level: 20 },
  { id: "5", name: "Salma T.", xp: 4520, weeklyXp: 880, monthlyXp: 1980, level: 19 },
  { id: "6", name: "Mehdi A.", xp: 4100, weeklyXp: 540, monthlyXp: 1760, level: 17 },
  { id: "7", name: "Nour H.", xp: 3760, weeklyXp: 610, monthlyXp: 1620, level: 16 },
  { id: "8", name: "Ayman D.", xp: 3320, weeklyXp: 470, monthlyXp: 1410, level: 14 },
  { id: "9", name: "Hiba M.", xp: 2980, weeklyXp: 520, monthlyXp: 1290, level: 12 },
  { id: "10", name: "Zakaria L.", xp: 2640, weeklyXp: 390, monthlyXp: 1100, level: 11 },
]

export function rankedBy(period: "weekly" | "monthly" | "allTime", youXp?: number) {
  const list = leaderboard.map((p) =>
    p.isYou && youXp != null ? { ...p, xp: youXp, weeklyXp: youXp, monthlyXp: youXp } : p,
  )
  const key = period === "weekly" ? "weeklyXp" : period === "monthly" ? "monthlyXp" : "xp"
  return [...list].sort((a, b) => (b[key] as number) - (a[key] as number))
}

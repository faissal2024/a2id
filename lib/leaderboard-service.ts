import { levelFromXp } from "./gamification"
import { leaderboard, type LeaderboardPlayer } from "./leaderboard-data"

type Period = "weekly" | "monthly" | "allTime"

type LeaderboardSubmission = {
  id?: string
  name?: string
  xp?: unknown
}

const submittedPlayers = new Map<string, LeaderboardPlayer>()

export function getLeaderboard(period: Period) {
  const players = [...leaderboard.filter((p) => !p.isYou), ...submittedPlayers.values()]
  const key = period === "weekly" ? "weeklyXp" : period === "monthly" ? "monthlyXp" : "xp"
  return players.sort((a, b) => (b[key] as number) - (a[key] as number))
}

export function submitLeaderboardScore(input: LeaderboardSubmission) {
  const xp = Number(input.xp)
  if (!Number.isFinite(xp) || xp < 0 || xp > 200000) {
    return { ok: false, error: "Invalid XP value" }
  }

  const id = normalizeId(input.id)
  const name = normalizeName(input.name)
  const safeXp = Math.floor(xp)

  const existing = submittedPlayers.get(id)
  const bestXp = Math.max(existing?.xp ?? 0, safeXp)
  const player: LeaderboardPlayer = {
    id,
    name,
    xp: bestXp,
    weeklyXp: bestXp,
    monthlyXp: bestXp,
    level: levelFromXp(bestXp),
    isYou: id === "local-player",
  }

  submittedPlayers.set(id, player)
  return { ok: true, player }
}

function normalizeId(id: unknown) {
  if (typeof id !== "string") return "local-player"
  const clean = id.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48)
  return clean || "local-player"
}

function normalizeName(name: unknown) {
  if (typeof name !== "string") return "You"
  return name.replace(/[<>]/g, "").trim().slice(0, 32) || "You"
}


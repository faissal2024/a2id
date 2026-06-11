"use client"

import type { SubjectId } from "./catalog"

export type ActivityEntry = {
  subject: SubjectId
  difficulty: string
  xp: number
  accuracy: number
  date: number
}

export type PlayerProgress = {
  totalXp: number
  streakDays: number
  questsPlayed: number
  bestStreak: number
  lastQuestDate: string | null
  unlockedBadges: string[]
  subjectXp: Partial<Record<SubjectId, number>>
  activity: ActivityEntry[]
}

const KEY = "a2id-progress"

const empty: PlayerProgress = {
  totalXp: 420,
  streakDays: 3,
  questsPlayed: 6,
  bestStreak: 7,
  lastQuestDate: null,
  unlockedBadges: ["first-quest", "streak5"],
  subjectXp: { math: 180, english: 120, svt: 120 },
  activity: [],
}

export function loadProgress(): PlayerProgress {
  if (typeof window === "undefined") return empty
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    return { ...empty, ...JSON.parse(raw) }
  } catch {
    return empty
  }
}

export function saveProgress(p: PlayerProgress) {
  if (typeof window === "undefined") return
  localStorage.setItem(KEY, JSON.stringify(p))
}

export function recordQuest(args: {
  subject: SubjectId
  difficulty: string
  xp: number
  accuracy: number
  bestStreak: number
  newBadges: string[]
}): PlayerProgress {
  const p = loadProgress()
  const today = dateKey(Date.now())
  const yesterday = dateKey(Date.now() - 24 * 60 * 60 * 1000)
  const streakDays =
    p.lastQuestDate === today ? p.streakDays : p.lastQuestDate === yesterday ? p.streakDays + 1 : 1

  const next: PlayerProgress = {
    ...p,
    totalXp: p.totalXp + args.xp,
    streakDays,
    questsPlayed: p.questsPlayed + 1,
    bestStreak: Math.max(p.bestStreak, args.bestStreak),
    lastQuestDate: today,
    unlockedBadges: Array.from(new Set([...p.unlockedBadges, ...args.newBadges])),
    subjectXp: {
      ...p.subjectXp,
      [args.subject]: (p.subjectXp[args.subject] ?? 0) + args.xp,
    },
    activity: [
      { subject: args.subject, difficulty: args.difficulty, xp: args.xp, accuracy: args.accuracy, date: Date.now() },
      ...p.activity,
    ].slice(0, 12),
  }
  saveProgress(next)
  return next
}

function dateKey(timestamp: number) {
  return new Date(timestamp).toISOString().slice(0, 10)
}

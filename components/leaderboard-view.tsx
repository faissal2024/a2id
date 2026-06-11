"use client"

import { useState, useEffect } from "react"
import { Trophy, Crown, Medal } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"
import { rankedBy, type LeaderboardPlayer } from "@/lib/leaderboard-data"
import { loadProgress } from "@/lib/progress-store"
import { levelFromXp } from "@/lib/gamification"
import { cn } from "@/lib/utils"

type Period = "weekly" | "monthly" | "allTime"

export function LeaderboardView() {
  const { t } = useI18n()
  const [period, setPeriod] = useState<Period>("weekly")
  const [youXp, setYouXp] = useState<number | undefined>(undefined)
  const [remoteRanked, setRemoteRanked] = useState<LeaderboardPlayer[] | null>(null)

  useEffect(() => {
    const p = loadProgress()
    setYouXp(p.totalXp)
  }, [])

  useEffect(() => {
    let active = true

    fetch(`/api/leaderboard?period=${period}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (active && Array.isArray(data.players)) setRemoteRanked(data.players)
      })
      .catch(() => {
        if (active) setRemoteRanked(null)
      })

    return () => {
      active = false
    }
  }, [period])

  const key = period === "weekly" ? "weeklyXp" : period === "monthly" ? "monthlyXp" : "xp"
  const ranked = remoteRanked ?? rankedBy(period, youXp)
  const top3 = ranked.slice(0, 3)
  const rest = ranked.slice(3)

  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gold/15">
          <Trophy className="size-7 text-gold" />
        </div>
        <h1 className="mt-4 font-heading text-3xl font-extrabold text-balance md:text-4xl">
          {t("lb.title")}
        </h1>
        <p className="mt-2 font-medium text-muted-foreground">{t("lb.subtitle")}</p>
      </div>

      {/* Period tabs */}
      <div className="mx-auto mt-6 flex w-fit rounded-full border border-border bg-card p-1">
        {(["weekly", "monthly", "allTime"] as Period[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-bold transition-colors",
              period === p ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t(`lb.${p}`)}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div className="mt-8 grid grid-cols-3 items-end gap-3">
        {podiumOrder.map((p) => {
          const rank = ranked.indexOf(p) + 1
          const heights = { 1: "h-32", 2: "h-24", 3: "h-20" } as Record<number, string>
          const colors = {
            1: "from-gold to-accent",
            2: "from-primary to-primary/70",
            3: "from-accent to-accent/70",
          } as Record<number, string>
          return (
            <div key={p.id} className="flex flex-col items-center">
              {rank === 1 && <Crown className="mb-1 size-6 text-gold" />}
              <div
                className={cn(
                  "flex size-14 items-center justify-center rounded-full bg-gradient-to-br font-heading text-lg font-extrabold text-white",
                  colors[rank],
                )}
              >
                {p.name.charAt(0)}
              </div>
              <p className={cn("mt-2 max-w-full truncate text-sm font-bold", p.isYou && "text-primary")}>
                {p.isYou ? t("lb.you") : p.name}
              </p>
              <p className="font-heading text-sm font-extrabold text-gold-foreground">
                {(p[key] as number).toLocaleString()}
              </p>
              <div
                className={cn(
                  "mt-2 flex w-full items-start justify-center rounded-t-xl bg-gradient-to-b pt-2 font-heading text-2xl font-black text-white/90",
                  heights[rank],
                  colors[rank],
                )}
              >
                {rank}
              </div>
            </div>
          )
        })}
      </div>

      {/* Rest of list */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
        {rest.map((p) => {
          const rank = ranked.indexOf(p) + 1
          return (
            <div
              key={p.id}
              className={cn(
                "flex items-center gap-3 border-b border-border px-4 py-3 last:border-0",
                p.isYou && "bg-primary/10",
              )}
            >
              <span className="w-6 text-center font-heading text-sm font-extrabold text-muted-foreground">
                {rank}
              </span>
              <div className="flex size-9 items-center justify-center rounded-full bg-secondary font-heading text-sm font-bold">
                {p.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <p className={cn("truncate text-sm font-bold", p.isYou && "text-primary")}>
                  {p.isYou ? t("lb.you") : p.name}
                </p>
                <p className="text-xs font-semibold text-muted-foreground">
                  {t("lb.level")} {p.isYou && youXp != null ? levelFromXp(youXp) : p.level}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-heading text-sm font-extrabold text-gold-foreground">
                {rank <= 3 && <Medal className="size-4 text-gold" />}
                {(p[key] as number).toLocaleString()} XP
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

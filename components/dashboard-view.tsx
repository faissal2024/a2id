"use client"

import { useState, useEffect } from "react"
import { Sparkles, Flame, Swords, Trophy, Lock } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"
import { loadProgress, type PlayerProgress } from "@/lib/progress-store"
import { levelFromXp, levelProgress, tierKeyFromXp, badges } from "@/lib/gamification"
import { subjects, getSubject, type SubjectId } from "@/lib/catalog"
import { SubjectIcon } from "@/components/subject-icon"
import { BadgeIcon } from "@/components/badge-icon"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function DashboardView() {
  const { t, locale } = useI18n()
  const [p, setP] = useState<PlayerProgress | null>(null)

  useEffect(() => {
    setP(loadProgress())
  }, [])

  if (!p) {
    return <div className="mx-auto max-w-4xl px-4 py-16 text-center text-muted-foreground">…</div>
  }

  const level = levelFromXp(p.totalXp)
  const prog = levelProgress(p.totalXp)
  const tier = t(tierKeyFromXp(p.totalXp))

  const maxSubjectXp = Math.max(1, ...subjects.map((s) => p.subjectXp[s.id as SubjectId] ?? 0))

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-heading text-3xl font-extrabold text-balance md:text-4xl">{t("prog.title")}</h1>
      <p className="mt-2 font-medium text-muted-foreground">{t("prog.subtitle")}</p>

      {/* Level card */}
      <div className="mt-6 rounded-3xl border border-border bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-white/15 font-heading text-2xl font-black backdrop-blur">
              {level}
            </div>
            <div>
              <p className="text-sm font-semibold opacity-80">
                {t("prog.level")} {level}
              </p>
              <p className="font-heading text-2xl font-extrabold">{tier}</p>
            </div>
          </div>
          <div className="text-end">
            <p className="inline-flex items-center gap-1.5 font-heading text-3xl font-black">
              <Sparkles className="size-6 text-gold" />
              {p.totalXp.toLocaleString()}
            </p>
            <p className="text-sm font-semibold opacity-80">{t("prog.totalXp")}</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-1.5 flex justify-between text-xs font-bold opacity-90">
            <span>
              {t("prog.level")} {level}
            </span>
            <span>
              {prog.toNext} XP {t("prog.nextLevel")}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gold transition-all duration-700"
              style={{ width: `${prog.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <StatTile icon={<Swords className="size-5 text-primary" />} value={p.questsPlayed} label={t("prog.quests")} />
        <StatTile icon={<Flame className="size-5 text-accent" />} value={p.bestStreak} label={t("prog.bestStreak")} />
        <StatTile icon={<Trophy className="size-5 text-gold" />} value={p.unlockedBadges.length} label={t("prog.badges")} />
      </div>

      {/* Subject mastery */}
      <h2 className="mt-9 font-heading text-xl font-extrabold">{t("prog.bySubject")}</h2>
      <div className="mt-4 space-y-3">
        {subjects.map((s) => {
          const xp = p.subjectXp[s.id as SubjectId] ?? 0
          const pct = Math.round((xp / maxSubjectXp) * 100)
          return (
            <div key={s.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5">
              <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", s.tint)}>
                <SubjectIcon name={s.icon} className={cn("size-5", s.color)} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold">{s.name[locale]}</span>
                  <span className="font-heading text-sm font-extrabold text-gold-foreground">{xp} XP</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div className={cn("h-full rounded-full", s.bar)} style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Badge collection */}
      <h2 className="mt-9 font-heading text-xl font-extrabold">{t("prog.collection")}</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {badges.map((b) => {
          const unlocked = p.unlockedBadges.includes(b.id)
          return (
            <div
              key={b.id}
              className={cn(
                "flex flex-col items-center rounded-2xl border p-4 text-center",
                unlocked ? "border-gold/40 bg-gold/5" : "border-border bg-card",
              )}
            >
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl",
                  unlocked ? "bg-gradient-to-br from-gold to-accent" : "bg-secondary",
                )}
              >
                {unlocked ? (
                  <BadgeIcon name={b.icon} className="size-6 text-white" />
                ) : (
                  <Lock className="size-5 text-muted-foreground" />
                )}
              </div>
              <p className="mt-2 text-sm font-bold">{b.name[locale]}</p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground text-pretty">{b.desc[locale]}</p>
            </div>
          )
        })}
      </div>

      {/* Recent activity */}
      {p.activity.length > 0 && (
        <>
          <h2 className="mt-9 font-heading text-xl font-extrabold">{t("prog.recent")}</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
            {p.activity.map((a, i) => {
              const s = getSubject(a.subject)!
              return (
                <div key={i} className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-0">
                  <div className={cn("flex size-9 items-center justify-center rounded-lg", s.tint)}>
                    <SubjectIcon name={s.icon} className={cn("size-4", s.color)} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{s.name[locale]}</p>
                    <p className="text-xs font-semibold text-muted-foreground">
                      {t(`diff.${a.difficulty}`)} · {a.accuracy}%
                    </p>
                  </div>
                  <span className="font-heading text-sm font-extrabold text-gold-foreground">+{a.xp}</span>
                </div>
              )
            })}
          </div>
        </>
      )}

      <div className="mt-8 text-center">
        <Button render={<Link href="/play" />} size="lg" className="rounded-full px-8 font-bold">
          {t("prog.keepPlaying")}
        </Button>
      </div>
    </div>
  )
}

function StatTile({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 text-center">
      <div className="flex justify-center">{icon}</div>
      <p className="mt-2 font-heading text-2xl font-extrabold">{value}</p>
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
    </div>
  )
}

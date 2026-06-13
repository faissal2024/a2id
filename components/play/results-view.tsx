"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Sparkles, Flame, Target, RotateCcw, Trophy, Home, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"
import { getSubject, isDifficulty, isGradeId, isSubjectId, type Difficulty, type SubjectId } from "@/lib/catalog"
import { badges } from "@/lib/gamification"
import { SubjectIcon } from "@/components/subject-icon"
import { BadgeIcon } from "@/components/badge-icon"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function ResultsView() {
  const { t, locale } = useI18n()
  const router = useRouter()
  const params = useSearchParams()

  const subjectParam = params.get("subject")
  const difficultyParam = params.get("difficulty")
  const gradeParam = params.get("grade")

  const subjectId: SubjectId = isSubjectId(subjectParam) ? subjectParam : "math"
  const gradeId = isGradeId(gradeParam) ? gradeParam : "g1"
  const difficultyId: Difficulty = isDifficulty(difficultyParam) ? difficultyParam : "easy"
  const xp = Number(params.get("xp") ?? 0)
  const correct = Number(params.get("correct") ?? 0)
  const total = Number(params.get("total") ?? 1)
  const bestStreak = Number(params.get("streak") ?? 0)
  const earnedIds = (params.get("badges") ?? "").split(",").filter(Boolean)

  const subject = getSubject(subjectId)

  if (!subject) {
    return null
  }
  const accuracy = Math.round((correct / total) * 100)
  const earnedBadges = badges.filter((b) => earnedIds.includes(b.id))
  const isEnglishSchoolActivity = subjectId === "english"

  const [displayXp, setDisplayXp] = useState(0)
  const raf = useRef<number>(0)
  useEffect(() => {
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 900, 1)
      setDisplayXp(Math.round(xp * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [xp])

  const passed = accuracy >= 60

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="animate-pop-in rounded-3xl border border-border bg-card p-7 text-center md:p-10">
        <div
          className={cn(
            "mx-auto flex size-20 items-center justify-center rounded-2xl",
            passed ? "bg-success/15" : "bg-secondary",
          )}
        >
          {passed ? (
            <Trophy className="size-10 text-gold" />
          ) : (
            <SubjectIcon name={subject.icon} className={cn("size-10", subject.color)} />
          )}
        </div>

        <h1 className="mt-5 font-heading text-3xl font-extrabold text-balance">
          {passed ? t("results.win") : t("results.tryAgain")}
        </h1>
        <p className="mt-1 font-semibold text-muted-foreground">
          {subject.name[locale]} · {isEnglishSchoolActivity ? "School activity" : t(`diff.${difficultyId}`)}
        </p>

        {/* XP counter */}
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold/15 px-6 py-3">
          <Sparkles className="size-6 text-gold" />
          <span className="font-heading text-3xl font-extrabold text-gold-foreground">+{displayXp}</span>
          <span className="font-heading text-lg font-bold text-muted-foreground">XP</span>
        </div>

        {/* Stats */}
        <div className="mt-7 grid grid-cols-3 gap-3">
          <StatCard icon={<Check className="size-5 text-success" />} value={`${correct}/${total}`} label={t("results.correct")} />
          <StatCard icon={<Target className="size-5 text-primary" />} value={`${accuracy}%`} label={t("results.accuracy")} />
          <StatCard icon={<Flame className="size-5 text-accent" />} value={String(bestStreak)} label={t("results.streak")} />
        </div>

        {/* Badges */}
        {earnedBadges.length > 0 && (
          <div className="mt-7 rounded-2xl border border-gold/30 bg-gold/5 p-5">
            <p className="font-heading text-sm font-bold uppercase tracking-wide text-gold-foreground">
              {t("results.badgesEarned")}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {earnedBadges.map((b, i) => (
                <div
                  key={b.id}
                  className="animate-pop-in flex flex-col items-center gap-1.5"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-accent">
                    <BadgeIcon name={b.icon} className="size-7 text-white" />
                  </div>
                  <span className="max-w-20 text-xs font-bold leading-tight">{b.name[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            size="lg"
            onClick={() =>
              router.push(`/quiz?subject=${subjectId}&grade=${gradeId}&difficulty=${difficultyId}`)
            }
            className="rounded-full px-7 font-bold"
          >
            <RotateCcw className="size-4" /> {t("results.playAgain")}
          </Button>
          <Button render={<Link href="/dashboard" />} size="lg" variant="secondary" className="rounded-full px-7 font-bold">
            <Trophy className="size-4" /> {t("results.viewProgress")}
          </Button>
          <Button render={<Link href="/play" />} size="lg" variant="ghost" className="rounded-full px-7 font-bold">
            <Home className="size-4" /> {t("results.newQuest")}
          </Button>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-4">
      <div className="flex justify-center">{icon}</div>
      <p className="mt-2 font-heading text-xl font-extrabold">{value}</p>
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
    </div>
  )
}

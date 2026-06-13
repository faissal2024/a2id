"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Sparkles, Flame, Check, X, Clock, Bot, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useI18n } from "@/lib/i18n/context"
import {
  getSubject,
  getDifficulty,
  isDifficulty,
  isGradeId,
  isSubjectId,
  type SubjectId,
  type Difficulty,
} from "@/lib/catalog"
import { getQuestionExplanation, getQuestions } from "@/lib/questions"
import { loadProgress, recordQuest } from "@/lib/progress-store"
import { SubjectIcon } from "@/components/subject-icon"
import { cn } from "@/lib/utils"

export function QuizGame() {
  const { t, locale } = useI18n()
  const router = useRouter()
  const params = useSearchParams()

  const subjectParam = params.get("subject")
  const difficultyParam = params.get("difficulty")
  const gradeParam = params.get("grade")

  const subjectId: SubjectId = isSubjectId(subjectParam) ? subjectParam : "math"
  const difficultyId: Difficulty = isDifficulty(difficultyParam) ? difficultyParam : "easy"
  const gradeId = isGradeId(gradeParam) ? gradeParam : "g1"

  const subject = getSubject(subjectId)
  const diff = getDifficulty(difficultyId)
  const isEnglishSchoolActivity = subjectId === "english"

  if (!subject || !diff) {
    return null
  }

  const questionsRef = useRef(getQuestions(subjectId, difficultyId, diff.questionCount))
  const questions = questionsRef.current

  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [locked, setLocked] = useState(false)
  const [score, setScore] = useState(0)
  const [xp, setXp] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [timeLeft, setTimeLeft] = useState(diff.timePerQuestion)
  const [showHint, setShowHint] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)
  const [usedSpeed, setUsedSpeed] = useState(true)

  const q = questions[index]
  const isLast = index === questions.length - 1

  const handleAnswer = useCallback(
    (choice: number | null) => {
      if (locked) return
      setLocked(true)
      setSelected(choice)
      const correct = choice === q.answer
      const fastBonus = timeLeft > diff.timePerQuestion / 2
      if (!fastBonus) setUsedSpeed(false)
      if (correct) {
        const newStreak = streak + 1
        const multiplier = 1 + Math.min(newStreak - 1, 4) * 0.25
        const gained = Math.round(diff.xpPerQuestion * multiplier)
        setXp((v) => v + gained)
        setScore((v) => v + 1)
        setCorrectCount((v) => v + 1)
        setStreak(newStreak)
        setBestStreak((v) => Math.max(v, newStreak))
      } else {
        setStreak(0)
      }
    },
    [locked, q, streak, timeLeft, diff],
  )

  // Timer
  useEffect(() => {
    if (locked) return
    if (timeLeft <= 0) {
      handleAnswer(null)
      return
    }
    const id = setTimeout(() => setTimeLeft((v) => v - 1), 1000)
    return () => clearTimeout(id)
  }, [timeLeft, locked, handleAnswer])

  const next = () => {
    if (isLast) {
      finish()
      return
    }
    setIndex((v) => v + 1)
    setSelected(null)
    setLocked(false)
    setShowHint(false)
    setShowExplanation(false)
    setTimeLeft(diff.timePerQuestion)
  }

  const finish = () => {
    const total = questions.length
    const accuracy = Math.round((correctCount / total) * 100)
    // determine badges
    const progressBeforeQuest = loadProgress()
    const newBadges: string[] = ["first-quest"]
    if (accuracy === 100) newBadges.push("perfect")
    if (bestStreak >= 5) newBadges.push("streak5")
    if (usedSpeed && correctCount > 0) newBadges.push("speed")
    if (difficultyId === "expert") newBadges.push("expert")
    if (progressBeforeQuest.totalXp + xp >= 800) newBadges.push("scholar")

    const updated = recordQuest({
      subject: subjectId,
      difficulty: difficultyId,
      xp,
      accuracy,
      bestStreak,
      newBadges,
    })

    fetch("/api/leaderboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: "local-player",
        name: "You",
        xp: updated.totalXp,
      }),
    }).catch(() => undefined)

    const qp = new URLSearchParams({
      subject: subjectId,
      grade: gradeId,
      difficulty: difficultyId,
      xp: String(xp),
      correct: String(correctCount),
      total: String(total),
      streak: String(bestStreak),
      badges: newBadges.join(","),
    })
    router.push(`/play/results?${qp.toString()}`)
  }

  const timePercent = (timeLeft / diff.timePerQuestion) * 100

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 md:py-10">
      {/* HUD */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={cn("flex size-10 items-center justify-center rounded-xl", subject.tint)}>
            <SubjectIcon name={subject.icon} className={cn("size-5", subject.color)} />
          </div>
          <div className="leading-tight">
            <p className="font-heading text-sm font-bold">{subject.name[locale]}</p>
            <p className="text-xs font-semibold text-muted-foreground">
              {isEnglishSchoolActivity ? "School activity" : t(`diff.${difficultyId}`)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Stat icon={<Sparkles className="size-4 text-gold" />} value={xp} />
          <Stat
            icon={<Flame className={cn("size-4", streak > 0 ? "text-accent" : "text-muted-foreground")} />}
            value={streak}
          />
        </div>
      </div>

      {/* progress + timer */}
      <div className="mb-5 space-y-2">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>
            {t("quiz.question")} {index + 1} {t("quiz.of")} {questions.length}
          </span>
          <span className={cn("inline-flex items-center gap-1.5", timeLeft <= 5 && !locked && "text-destructive")}>
            <Clock className="size-4" /> {timeLeft}s
          </span>
        </div>
        <Progress value={((index + (locked ? 1 : 0)) / questions.length) * 100} className="h-2" />
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-1000 ease-linear",
              timePercent > 50 ? "bg-success" : timePercent > 25 ? "bg-gold" : "bg-destructive",
            )}
            style={{ width: `${timePercent}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div key={index} className="animate-pop-in rounded-3xl border border-border bg-card p-6 md:p-8">
        <h2 className="font-heading text-xl font-bold leading-snug text-balance md:text-2xl">
          {q.prompt[locale]}
        </h2>

        {streak >= 2 && !locked && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
            <Flame className="size-4" /> {t("quiz.combo")} x{Math.min(streak, 5)}
          </p>
        )}

        <div className="mt-6 grid gap-3">
          {q.options[locale].map((opt, i) => {
            const isCorrect = i === q.answer
            const isChosen = selected === i
            let state = "idle"
            if (locked) {
              if (isCorrect) state = "correct"
              else if (isChosen) state = "wrong"
              else state = "dim"
            }
            return (
              <button
                key={i}
                disabled={locked}
                onClick={() => handleAnswer(i)}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-start font-semibold transition-all",
                  state === "idle" && "border-border bg-background hover:-translate-y-0.5 hover:border-primary/50",
                  state === "correct" && "border-success bg-success/15 text-success",
                  state === "wrong" && "border-destructive bg-destructive/10 text-destructive",
                  state === "dim" && "border-border bg-background opacity-50",
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold",
                      state === "correct"
                        ? "bg-success text-success-foreground"
                        : state === "wrong"
                          ? "bg-destructive text-white"
                          : "bg-secondary text-secondary-foreground",
                    )}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </span>
                {state === "correct" && <Check className="size-5" />}
                {state === "wrong" && <X className="size-5" />}
              </button>
            )
          })}
        </div>

        {/* AI tutor hint */}
        {!locked && (
          <button
            onClick={() => setShowHint(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary/10"
          >
            <Bot className="size-4" /> {t("quiz.hint")}
          </button>
        )}
        {showHint && !locked && (
          <div className="mt-4 flex gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <Lightbulb className="size-5 shrink-0 text-gold" />
            <div>
              <p className="font-heading text-sm font-bold text-primary">{t("quiz.hintTitle")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{q.hint[locale]}</p>
            </div>
          </div>
        )}

        {/* Feedback + next */}
        {locked && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span
                className={cn(
                  "font-heading text-lg font-extrabold",
                  selected === q.answer ? "text-success" : "text-destructive",
                )}
              >
                {selected === null ? t("quiz.timeUp") : selected === q.answer ? t("quiz.correct") : t("quiz.wrong")}
              </span>
              <div className="flex flex-wrap justify-end gap-2">
                {selected !== q.answer && (
                  <Button
                    variant="secondary"
                    onClick={() => setShowExplanation((v) => !v)}
                    className="rounded-full font-bold"
                  >
                    <Bot className="size-4" /> {t("quiz.explain")}
                  </Button>
                )}
                <Button onClick={next} size="lg" className="rounded-full px-7 font-bold">
                  {isLast ? t("quiz.finish") : t("quiz.next")}
                </Button>
              </div>
            </div>

            {showExplanation && selected !== q.answer && (
              <div className="flex gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-start">
                <Lightbulb className="size-5 shrink-0 text-gold" />
                <div>
                  <p className="font-heading text-sm font-bold text-primary">{t("quiz.explainTitle")}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t("quiz.correctAnswer")} {q.options[locale][q.answer]}. {getQuestionExplanation(q, locale)}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Stat({ icon, value }: { icon: React.ReactNode; value: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 font-heading text-sm font-extrabold">
      {icon}
      {value}
    </span>
  )
}

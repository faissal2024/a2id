"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, Sparkles, Clock, ListChecks } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"
import {
  subjects,
  grades,
  difficulties,
  isSubjectId,
  type SubjectId,
  type GradeId,
  type Difficulty,
} from "@/lib/catalog"
import { SubjectIcon } from "@/components/subject-icon"
import { cn } from "@/lib/utils"

const diffStyles: Record<Difficulty, string> = {
  easy: "border-success/50 bg-success/10 text-success",
  medium: "border-primary/50 bg-primary/10 text-primary",
  hard: "border-accent/50 bg-accent/10 text-accent",
  expert: "border-destructive/50 bg-destructive/10 text-destructive",
}

export function PlayFlow() {
  const { t, locale } = useI18n()
  const router = useRouter()
  const params = useSearchParams()
  const subjectParam = params.get("subject")
  const initialSubject = isSubjectId(subjectParam) ? subjectParam : null

  const [step, setStep] = useState(initialSubject ? 1 : 0)
  const [subject, setSubject] = useState<SubjectId | null>(initialSubject)
  const [grade, setGrade] = useState<GradeId | null>(null)
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)

  const stepLabels = [t("play.title"), t("play.grade.title"), t("play.difficulty.title")]

  useEffect(() => {
    if (initialSubject === "english") {
      router.replace("/quiz?subject=english&grade=g1&difficulty=easy")
    }
  }, [initialSubject, router])

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      {/* Stepper */}
      <div className="mb-10 flex items-center justify-center gap-2">
        {stepLabels.map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-sm font-bold transition-colors",
                i < step
                  ? "bg-success text-success-foreground"
                  : i === step
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground",
              )}
            >
              {i < step ? <Check className="size-4" /> : i + 1}
            </div>
            {i < stepLabels.length - 1 && (
              <div className={cn("h-1 w-10 rounded-full", i < step ? "bg-success" : "bg-secondary")} />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: subject */}
      {step === 0 && (
        <div className="animate-pop-in">
          <Header title={t("play.title")} subtitle={t("play.subtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  if (s.id === "english") {
                    router.push("/quiz?subject=english&grade=g1&difficulty=easy")
                    return
                  }
                  setSubject(s.id)
                  setStep(1)
                }}
                className={cn(
                  "group flex items-center gap-4 rounded-2xl border-2 bg-card p-5 text-start transition-all hover:-translate-y-1 hover:shadow-md",
                  subject === s.id ? "border-primary" : "border-border hover:border-primary/40",
                )}
              >
                <div className={cn("flex size-14 shrink-0 items-center justify-center rounded-xl", s.tint)}>
                  <SubjectIcon name={s.icon} className={cn("size-7", s.color)} />
                </div>
                <span className="font-heading text-base font-bold">{s.name[locale]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 1: grade */}
      {step === 1 && (
        <div className="animate-pop-in">
          <Header title={t("play.grade.title")} subtitle={t("play.grade.subtitle")} />
          <div className="grid gap-4 sm:grid-cols-3">
            {grades.map((g) => (
              <button
                key={g.id}
                onClick={() => {
                  setGrade(g.id)
                  setStep(2)
                }}
                className={cn(
                  "flex flex-col items-center gap-3 rounded-2xl border-2 bg-card p-8 text-center transition-all hover:-translate-y-1 hover:shadow-md",
                  grade === g.id ? "border-primary" : "border-border hover:border-primary/40",
                )}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-gold/20 font-heading text-xl font-extrabold text-gold-foreground">
                  {g.id.replace("g", "")}
                </span>
                <span className="font-heading text-base font-bold leading-tight">{g.name[locale]}</span>
              </button>
            ))}
          </div>
          <BackBtn onClick={() => setStep(0)} label={t("play.back")} />
        </div>
      )}

      {/* Step 2: difficulty */}
      {step === 2 && (
        <div className="animate-pop-in">
          <Header title={t("play.difficulty.title")} subtitle={t("play.difficulty.subtitle")} />
          <div className="grid gap-4 sm:grid-cols-2">
            {difficulties.map((d) => (
              <button
                key={d.id}
                onClick={() => setDifficulty(d.id)}
                className={cn(
                  "flex flex-col gap-3 rounded-2xl border-2 bg-card p-6 text-start transition-all hover:-translate-y-1 hover:shadow-md",
                  difficulty === d.id ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/40",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("rounded-full border px-3 py-1 font-heading text-sm font-extrabold", diffStyles[d.id])}>
                    {t(`diff.${d.id}`)}
                  </span>
                  {difficulty === d.id && <Check className="size-5 text-primary" />}
                </div>
                <p className="text-sm text-muted-foreground">{t(`diff.${d.id}.desc`)}</p>
                <div className="flex gap-4 text-xs font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <ListChecks className="size-3.5" /> {d.questionCount} {t("play.questions")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" /> {d.timePerQuestion}s
                  </span>
                  <span className="inline-flex items-center gap-1 text-gold-foreground">
                    <Sparkles className="size-3.5 text-gold" /> {d.xpPerQuestion} {t("play.xpReward")}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <BackBtn onClick={() => setStep(1)} label={t("play.back")} inline />
            <Button
              render={<Link href={`/quiz?subject=${subject}&grade=${grade}&difficulty=${difficulty}`} />}
              size="lg"
              disabled={!difficulty}
              className={cn("rounded-full px-8 font-bold", !difficulty && "pointer-events-none opacity-50")}
            >
              {t("play.start")}
              <ArrowRight className="size-5 ltr-flip" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 text-center">
      <h1 className="font-heading text-3xl font-extrabold tracking-tight text-balance">{title}</h1>
      <p className="mt-2 text-muted-foreground">{subtitle}</p>
    </div>
  )
}

function BackBtn({ onClick, label, inline }: { onClick: () => void; label: string; inline?: boolean }) {
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className={cn("gap-2 rounded-full font-semibold", !inline && "mt-6")}
    >
      <ArrowLeft className="size-4 ltr-flip" />
      {label}
    </Button>
  )
}

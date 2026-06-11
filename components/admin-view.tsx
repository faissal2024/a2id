"use client"

import { useEffect, useMemo, useState } from "react"
import { BarChart3, BookOpen, Edit3, Plus, Save, Trash2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { subjects, grades, difficulties, type Difficulty, type GradeId, type SubjectId } from "@/lib/catalog"
import { loadCustomQuestions, saveCustomQuestions, type CustomQuestion } from "@/lib/admin-store"
import { loadProgress, type PlayerProgress } from "@/lib/progress-store"
import { rankedBy } from "@/lib/leaderboard-data"
import { levelFromXp } from "@/lib/gamification"

type Draft = {
  subject: SubjectId
  grade: GradeId
  difficulty: Difficulty
  promptEn: string
  promptFr: string
  promptAr: string
  options: string[]
  answer: number
  hintEn: string
  hintFr: string
  hintAr: string
}

const emptyDraft: Draft = {
  subject: "math",
  grade: "g1",
  difficulty: "easy",
  promptEn: "",
  promptFr: "",
  promptAr: "",
  options: ["", "", "", ""],
  answer: 0,
  hintEn: "",
  hintFr: "",
  hintAr: "",
}

export function AdminView() {
  const [questions, setQuestions] = useState<CustomQuestion[]>([])
  const [progress, setProgress] = useState<PlayerProgress | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Draft>(emptyDraft)

  useEffect(() => {
    setQuestions(loadCustomQuestions())
    setProgress(loadProgress())
  }, [])

  const stats = useMemo(() => {
    const totalXp = progress?.totalXp ?? 0
    return {
      users: 1,
      questions: questions.length,
      quests: progress?.questsPlayed ?? 0,
      level: levelFromXp(totalXp),
    }
  }, [progress, questions.length])

  const saveQuestion = () => {
    if (!draft.promptEn.trim() || draft.options.some((o) => !o.trim())) return

    const nextQuestion: CustomQuestion = {
      id: editingId ?? `custom-${Date.now()}`,
      subject: draft.subject,
      grade: draft.grade,
      difficulty: draft.difficulty,
      prompt: {
        en: draft.promptEn.trim(),
        fr: draft.promptFr.trim() || draft.promptEn.trim(),
        ar: draft.promptAr.trim() || draft.promptEn.trim(),
      },
      options: {
        en: draft.options.map((o) => o.trim()),
        fr: draft.options.map((o) => o.trim()),
        ar: draft.options.map((o) => o.trim()),
      },
      answer: draft.answer,
      hint: {
        en: draft.hintEn.trim() || "Review the key rule and try again.",
        fr: draft.hintFr.trim() || draft.hintEn.trim() || "Révise la règle clé et réessaie.",
        ar: draft.hintAr.trim() || draft.hintEn.trim() || "راجع القاعدة الأساسية وحاول من جديد.",
      },
    }

    const next = editingId
      ? questions.map((q) => (q.id === editingId ? nextQuestion : q))
      : [nextQuestion, ...questions]

    setQuestions(next)
    saveCustomQuestions(next)
    setEditingId(null)
    setDraft(emptyDraft)
  }

  const editQuestion = (q: CustomQuestion) => {
    setEditingId(q.id)
    setDraft({
      subject: q.subject,
      grade: q.grade,
      difficulty: q.difficulty,
      promptEn: q.prompt.en,
      promptFr: q.prompt.fr,
      promptAr: q.prompt.ar,
      options: q.options.en,
      answer: q.answer,
      hintEn: q.hint.en,
      hintFr: q.hint.fr,
      hintAr: q.hint.ar,
    })
  }

  const deleteQuestion = (id: string) => {
    const next = questions.filter((q) => q.id !== id)
    setQuestions(next)
    saveCustomQuestions(next)
    if (editingId === id) {
      setEditingId(null)
      setDraft(emptyDraft)
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-primary">A²ID Admin</p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Control center</h1>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Stat icon={<Users className="size-4" />} label="Users" value={stats.users} />
          <Stat icon={<BookOpen className="size-4" />} label="Questions" value={stats.questions} />
          <Stat icon={<BarChart3 className="size-4" />} label="Quests" value={stats.quests} />
          <Stat icon={<Save className="size-4" />} label="Level" value={stats.level} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-heading text-xl font-extrabold">Question editor</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Select label="Subject" value={draft.subject} onChange={(v) => setDraft({ ...draft, subject: v as SubjectId })}>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name.en}
                </option>
              ))}
            </Select>
            <Select label="Grade" value={draft.grade} onChange={(v) => setDraft({ ...draft, grade: v as GradeId })}>
              {grades.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name.en}
                </option>
              ))}
            </Select>
            <Select
              label="Difficulty"
              value={draft.difficulty}
              onChange={(v) => setDraft({ ...draft, difficulty: v as Difficulty })}
            >
              {difficulties.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.id}
                </option>
              ))}
            </Select>
          </div>

          <div className="mt-4 grid gap-3">
            <Input label="Prompt EN" value={draft.promptEn} onChange={(v) => setDraft({ ...draft, promptEn: v })} />
            <Input label="Prompt FR" value={draft.promptFr} onChange={(v) => setDraft({ ...draft, promptFr: v })} />
            <Input label="Prompt AR" value={draft.promptAr} onChange={(v) => setDraft({ ...draft, promptAr: v })} />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {draft.options.map((option, index) => (
              <Input
                key={index}
                label={`Option ${String.fromCharCode(65 + index)}`}
                value={option}
                onChange={(v) => {
                  const options = [...draft.options]
                  options[index] = v
                  setDraft({ ...draft, options })
                }}
              />
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[160px_1fr]">
            <Select label="Correct" value={String(draft.answer)} onChange={(v) => setDraft({ ...draft, answer: Number(v) })}>
              {[0, 1, 2, 3].map((i) => (
                <option key={i} value={i}>
                  {String.fromCharCode(65 + i)}
                </option>
              ))}
            </Select>
            <Input label="Hint EN" value={draft.hintEn} onChange={(v) => setDraft({ ...draft, hintEn: v })} />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Input label="Hint FR" value={draft.hintFr} onChange={(v) => setDraft({ ...draft, hintFr: v })} />
            <Input label="Hint AR" value={draft.hintAr} onChange={(v) => setDraft({ ...draft, hintAr: v })} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Button onClick={saveQuestion} className="rounded-full font-bold">
              {editingId ? <Save className="size-4" /> : <Plus className="size-4" />}
              {editingId ? "Save changes" : "Add question"}
            </Button>
            {editingId && (
              <Button variant="secondary" onClick={() => { setEditingId(null); setDraft(emptyDraft) }} className="rounded-full font-bold">
                Cancel
              </Button>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <Panel title="Subjects">
            <div className="grid gap-2">
              {subjects.map((s) => (
                <Row key={s.id} label={s.name.en} value={s.id} />
              ))}
            </div>
          </Panel>
          <Panel title="Levels and difficulties">
            <div className="grid gap-2">
              {grades.map((g) => <Row key={g.id} label={g.name.en} value={g.id} />)}
              {difficulties.map((d) => <Row key={d.id} label={d.id} value={`${d.questionCount} questions`} />)}
            </div>
          </Panel>
          <Panel title="Leaderboard monitor">
            <div className="grid gap-2">
              {rankedBy("allTime", progress?.totalXp).slice(0, 5).map((p, i) => (
                <Row key={p.id} label={`${i + 1}. ${p.isYou ? "You" : p.name}`} value={`${p.xp} XP`} />
              ))}
            </div>
          </Panel>
        </aside>
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-heading text-xl font-extrabold">Custom questions</h2>
        <div className="mt-4 grid gap-3">
          {questions.length === 0 && <p className="text-sm font-semibold text-muted-foreground">No custom questions yet.</p>}
          {questions.map((q) => (
            <div key={q.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background p-3">
              <div className="min-w-0">
                <p className="truncate font-bold">{q.prompt.en}</p>
                <p className="text-xs font-semibold text-muted-foreground">
                  {q.subject} · {q.grade} · {q.difficulty}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => editQuestion(q)} className="rounded-full font-bold">
                  <Edit3 className="size-4" /> Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={() => deleteQuestion(q.id)} className="rounded-full font-bold">
                  <Trash2 className="size-4" /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2">
      <p className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">{icon}{label}</p>
      <p className="font-heading text-xl font-extrabold">{value}</p>
    </div>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4">
      <h2 className="font-heading text-base font-extrabold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-secondary px-3 py-2 text-sm">
      <span className="truncate font-bold">{label}</span>
      <span className="shrink-0 font-semibold text-muted-foreground">{value}</span>
    </div>
  )
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-xl border border-border bg-background px-3 font-medium outline-none transition-colors focus:border-primary"
      />
    </label>
  )
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-xl border border-border bg-background px-3 font-medium outline-none transition-colors focus:border-primary"
      >
        {children}
      </select>
    </label>
  )
}

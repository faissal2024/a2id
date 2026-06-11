import type { Difficulty, GradeId, SubjectId } from "./catalog"
import type { Question } from "./questions"

export type CustomQuestion = Question & {
  subject: SubjectId
  difficulty: Difficulty
  grade: GradeId
}

const CUSTOM_QUESTIONS_KEY = "a2id-custom-questions"

export function loadCustomQuestions(): CustomQuestion[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(CUSTOM_QUESTIONS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isCustomQuestion) : []
  } catch {
    return []
  }
}

export function saveCustomQuestions(questions: CustomQuestion[]) {
  if (typeof window === "undefined") return
  localStorage.setItem(CUSTOM_QUESTIONS_KEY, JSON.stringify(questions))
}

function isCustomQuestion(value: unknown): value is CustomQuestion {
  const q = value as CustomQuestion
  return Boolean(
    q &&
      typeof q.id === "string" &&
      typeof q.subject === "string" &&
      typeof q.difficulty === "string" &&
      typeof q.grade === "string" &&
      q.prompt &&
      q.options &&
      typeof q.answer === "number" &&
      q.hint,
  )
}


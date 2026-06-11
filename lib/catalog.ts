import type { Locale } from "./i18n/translations"

export type SubjectId =
  | "math"
  | "physics"
  | "arabic"
  | "french"
  | "english"
  | "informatics"
  | "svt"
  | "history"
  | "islamic"

export type Difficulty = "easy" | "medium" | "hard" | "expert"
export type GradeId = "g1" | "g2" | "g3"

export type Subject = {
  id: SubjectId
  name: Record<Locale, string>
  icon: string // lucide icon name
  color: string // tailwind class for accent
  tint: string // soft bg class
  bar: string // solid bg class for progress bars
}

export const subjects: Subject[] = [
  {
    id: "math",
    name: { en: "Mathematics", fr: "Mathématiques", ar: "الرياضيات" },
    icon: "Calculator",
    color: "text-[oklch(0.48_0.19_262)]",
    tint: "bg-[oklch(0.94_0.03_262)]",
    bar: "bg-[oklch(0.48_0.19_262)]",
  },
  {
    id: "physics",
    name: { en: "Physics & Chemistry", fr: "Physique-Chimie", ar: "الفيزياء والكيمياء" },
    icon: "Atom",
    color: "text-[oklch(0.55_0.2_25)]",
    tint: "bg-[oklch(0.94_0.04_25)]",
    bar: "bg-[oklch(0.55_0.2_25)]",
  },
  {
    id: "arabic",
    name: { en: "Arabic Language", fr: "Langue Arabe", ar: "اللغة العربية" },
    icon: "PenLine",
    color: "text-[oklch(0.5_0.16_35)]",
    tint: "bg-[oklch(0.95_0.04_35)]",
    bar: "bg-[oklch(0.5_0.16_35)]",
  },
  {
    id: "french",
    name: { en: "French", fr: "Français", ar: "الفرنسية" },
    icon: "BookOpen",
    color: "text-[oklch(0.5_0.18_295)]",
    tint: "bg-[oklch(0.94_0.04_295)]",
    bar: "bg-[oklch(0.5_0.18_295)]",
  },
  {
    id: "english",
    name: { en: "English", fr: "Anglais", ar: "الإنجليزية" },
    icon: "Languages",
    color: "text-[oklch(0.55_0.16_200)]",
    tint: "bg-[oklch(0.94_0.04_200)]",
    bar: "bg-[oklch(0.55_0.16_200)]",
  },
  {
    id: "informatics",
    name: { en: "Informatics", fr: "Informatique", ar: "المعلوميات" },
    icon: "Laptop",
    color: "text-[oklch(0.48_0.16_230)]",
    tint: "bg-[oklch(0.94_0.04_230)]",
    bar: "bg-[oklch(0.48_0.16_230)]",
  },
  {
    id: "svt",
    name: { en: "Life & Earth Sciences", fr: "Sciences de la Vie et de la Terre", ar: "علوم الحياة والأرض" },
    icon: "Leaf",
    color: "text-[oklch(0.55_0.16_150)]",
    tint: "bg-[oklch(0.94_0.05_150)]",
    bar: "bg-[oklch(0.55_0.16_150)]",
  },
  {
    id: "history",
    name: { en: "History & Geography", fr: "Histoire-Géographie", ar: "التاريخ والجغرافيا" },
    icon: "Globe2",
    color: "text-[oklch(0.55_0.14_60)]",
    tint: "bg-[oklch(0.94_0.05_70)]",
    bar: "bg-[oklch(0.55_0.14_60)]",
  },
  {
    id: "islamic",
    name: { en: "Islamic Education", fr: "Éducation Islamique", ar: "التربية الإسلامية" },
    icon: "Moon",
    color: "text-[oklch(0.5_0.13_175)]",
    tint: "bg-[oklch(0.94_0.04_175)]",
    bar: "bg-[oklch(0.5_0.13_175)]",
  },
]

export const grades: { id: GradeId; name: Record<Locale, string> }[] = [
  { id: "g1", name: { en: "1st year collège", fr: "1ère année collège", ar: "السنة الأولى إعدادي" } },
  { id: "g2", name: { en: "2nd year collège", fr: "2ème année collège", ar: "السنة الثانية إعدادي" } },
  { id: "g3", name: { en: "3rd year collège", fr: "3ème année collège", ar: "السنة الثالثة إعدادي" } },
]

export const difficulties: {
  id: Difficulty
  xpPerQuestion: number
  timePerQuestion: number
  questionCount: number
}[] = [
  { id: "easy", xpPerQuestion: 10, timePerQuestion: 25, questionCount: 5 },
  { id: "medium", xpPerQuestion: 20, timePerQuestion: 20, questionCount: 5 },
  { id: "hard", xpPerQuestion: 35, timePerQuestion: 15, questionCount: 5 },
  { id: "expert", xpPerQuestion: 50, timePerQuestion: 12, questionCount: 5 },
]

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id)
}
export function getDifficulty(id: string) {
  return difficulties.find((d) => d.id === id)
}

export function isSubjectId(id: string | null): id is SubjectId {
  return Boolean(id && subjects.some((s) => s.id === id))
}

export function isDifficulty(id: string | null): id is Difficulty {
  return Boolean(id && difficulties.some((d) => d.id === id))
}

export function isGradeId(id: string | null): id is GradeId {
  return Boolean(id && grades.some((g) => g.id === id))
}

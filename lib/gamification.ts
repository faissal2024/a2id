import type { Locale } from "./i18n/translations"

export const levelTiers: { min: number; key: string }[] = [
  { min: 0, key: "level.rookie" },
  { min: 300, key: "level.explorer" },
  { min: 800, key: "level.scholar" },
  { min: 1600, key: "level.expert" },
  { min: 3000, key: "level.master" },
  { min: 5000, key: "level.legend" },
]

// Each level needs 250 XP, simple linear curve for a clear progression bar.
const XP_PER_LEVEL = 250

export function levelFromXp(xp: number) {
  return Math.floor(xp / XP_PER_LEVEL) + 1
}

export function levelProgress(xp: number) {
  const into = xp % XP_PER_LEVEL
  return {
    current: into,
    needed: XP_PER_LEVEL,
    percent: Math.round((into / XP_PER_LEVEL) * 100),
    toNext: XP_PER_LEVEL - into,
  }
}

export function tierKeyFromXp(xp: number) {
  let key = levelTiers[0].key
  for (const tier of levelTiers) {
    if (xp >= tier.min) key = tier.key
  }
  return key
}

export type Badge = {
  id: string
  icon: string
  name: Record<Locale, string>
  desc: Record<Locale, string>
}

export const badges: Badge[] = [
  {
    id: "first-quest",
    icon: "Sparkles",
    name: { en: "First Quest", fr: "Première Quête", ar: "أول مهمة" },
    desc: { en: "Complete your first game.", fr: "Termine ton premier jeu.", ar: "أكمل أول لعبة." },
  },
  {
    id: "perfect",
    icon: "Target",
    name: { en: "Flawless", fr: "Sans Faute", ar: "بلا خطأ" },
    desc: { en: "Score 100% in a quest.", fr: "Obtiens 100 % dans une quête.", ar: "احصل على 100% في مهمة." },
  },
  {
    id: "streak5",
    icon: "Flame",
    name: { en: "On Fire", fr: "En Feu", ar: "مشتعل" },
    desc: { en: "Reach a 5-answer streak.", fr: "Atteins une série de 5 réponses.", ar: "حقق سلسلة من 5 إجابات." },
  },
  {
    id: "speed",
    icon: "Zap",
    name: { en: "Speedster", fr: "Éclair", ar: "السريع" },
    desc: { en: "Answer before the timer hits half.", fr: "Réponds avant la moitié du temps.", ar: "أجب قبل منتصف الوقت." },
  },
  {
    id: "expert",
    icon: "Crown",
    name: { en: "Expert Slayer", fr: "Maître Expert", ar: "قاهر الخبير" },
    desc: { en: "Finish an Expert quest.", fr: "Termine une quête Expert.", ar: "أنهِ مهمة بمستوى خبير." },
  },
  {
    id: "scholar",
    icon: "GraduationCap",
    name: { en: "Rising Scholar", fr: "Érudit Montant", ar: "دارس صاعد" },
    desc: { en: "Reach 800 total XP.", fr: "Atteins 800 XP au total.", ar: "اجمع 800 نقطة خبرة." },
  },
]

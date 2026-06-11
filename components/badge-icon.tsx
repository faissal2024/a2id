"use client"

import { Sparkles, Target, Flame, Zap, Crown, GraduationCap, Award } from "lucide-react"

const map: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Target,
  Flame,
  Zap,
  Crown,
  GraduationCap,
}

export function BadgeIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? Award
  return <Icon className={className} />
}

"use client"

import {
  Calculator,
  Atom,
  BookOpen,
  Languages,
  Leaf,
  Globe2,
  Laptop,
  Moon,
  PenLine,
  type LucideIcon,
} from "lucide-react"

const map: Record<string, LucideIcon> = {
  Calculator,
  Atom,
  BookOpen,
  Languages,
  Leaf,
  Globe2,
  Laptop,
  Moon,
  PenLine,
}

export function SubjectIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? BookOpen
  return <Icon className={className} />
}

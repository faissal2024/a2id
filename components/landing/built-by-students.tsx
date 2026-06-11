"use client"

import { Code2, Cpu, Gamepad2, ClipboardCheck, Quote } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"

export function BuiltByStudents() {
  const { t } = useI18n()
  const roles = [
    { icon: Code2, label: t("students.role1") },
    { icon: Cpu, label: t("students.role2") },
    { icon: Gamepad2, label: t("students.role3") },
    { icon: ClipboardCheck, label: t("students.role4") },
  ]

  return (
    <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-24">
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-30">
        <div className="absolute -left-20 top-10 size-64 rounded-full bg-gold/30 blur-3xl" />
        <div className="absolute -right-10 bottom-0 size-72 rounded-full bg-accent/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-sm font-extrabold uppercase tracking-wide text-gold-foreground">
          {t("students.eyebrow")}
        </span>
        <h2 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
          {t("students.title")}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty">
          {t("students.body")}
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <div
              key={r.label}
              className="flex flex-col items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-5 backdrop-blur-sm"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-gold text-gold-foreground">
                <r.icon className="size-6" />
              </div>
              <span className="text-sm font-bold">{r.label}</span>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Pill text={t("students.quote1")} />
          <Pill text={t("students.quote2")} />
        </div>
      </div>
    </section>
  )
}

function Pill({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-5 py-2.5 font-heading text-sm font-bold">
      <Quote className="size-4 text-gold" />
      {text}
    </span>
  )
}

"use client"

import { MousePointerClick, SlidersHorizontal, Gamepad2, TrendingUp } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"

export function HowItWorks() {
  const { t } = useI18n()
  const steps = [
    { icon: MousePointerClick, title: t("how.step1.title"), desc: t("how.step1.desc") },
    { icon: SlidersHorizontal, title: t("how.step2.title"), desc: t("how.step2.desc") },
    { icon: Gamepad2, title: t("how.step3.title"), desc: t("how.step3.desc") },
    { icon: TrendingUp, title: t("how.step4.title"), desc: t("how.step4.desc") },
  ]

  return (
    <section id="how" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
          {t("how.title")}
        </h2>
        <p className="mt-3 text-muted-foreground text-pretty">{t("how.subtitle")}</p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="relative rounded-2xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
          >
            <span className="absolute right-5 top-5 font-heading text-4xl font-extrabold text-secondary">
              {i + 1}
            </span>
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <s.icon className="size-6" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

"use client"

import { Sparkles, Flame, Award, Trophy, Bot, LineChart } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"

export function GameFeatures() {
  const { t } = useI18n()
  const features = [
    { icon: Sparkles, title: t("feat.xp.title"), desc: t("feat.xp.desc"), color: "text-gold bg-gold/15" },
    { icon: Flame, title: t("feat.streak.title"), desc: t("feat.streak.desc"), color: "text-accent bg-accent/15" },
    { icon: Award, title: t("feat.badges.title"), desc: t("feat.badges.desc"), color: "text-primary bg-primary/10" },
    { icon: Trophy, title: t("feat.leaderboard.title"), desc: t("feat.leaderboard.desc"), color: "text-success bg-success/15" },
    { icon: Bot, title: t("feat.tutor.title"), desc: t("feat.tutor.desc"), color: "text-primary bg-primary/10" },
    { icon: LineChart, title: t("feat.progress.title"), desc: t("feat.progress.desc"), color: "text-accent bg-accent/15" },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
          {t("game.heading")}
        </h2>
        <p className="mt-3 text-muted-foreground text-pretty">{t("game.subtitle")}</p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
            <div className={`flex size-12 items-center justify-center rounded-xl ${f.color}`}>
              <f.icon className="size-6" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

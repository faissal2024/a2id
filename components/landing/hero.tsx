"use client"

import Link from "next/link"
import { ArrowRight, Sparkles, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"
import { Mascot3D } from "@/components/mascot-3d"
import { subjects } from "@/lib/catalog"

export function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative overflow-hidden">
      {/* soft decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-0 top-32 size-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-72 rounded-full bg-gold/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-sm font-bold text-gold-foreground">
            <Sparkles className="size-4" />
            {t("hero.badge")}
          </span>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            {t("hero.subtitle")}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button render={<Link href="/play" />} size="lg" className="rounded-full px-7 text-base font-bold">
              {t("hero.cta")}
              <ArrowRight className="size-5 ltr-flip" />
            </Button>
            <Button
              render={<Link href="#how" />}
              size="lg"
              variant="outline"
              className="rounded-full px-7 text-base font-bold"
            >
              <Play className="size-4" />
              {t("hero.secondary")}
            </Button>
          </div>

          <div className="mt-2 flex gap-8">
            <Stat value={String(subjects.length)} label={t("hero.stat1")} />
            <Stat value="500+" label={t("hero.stat2")} />
            <Stat value="2.4k" label={t("hero.stat3")} />
          </div>
        </div>

        <Mascot3D />
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-heading text-2xl font-extrabold">{value}</div>
      <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</div>
    </div>
  )
}

"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"

export function FinalCta() {
  const { t } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-br from-gold/20 via-card to-accent/10 p-10 text-center md:p-16">
        <h2 className="mx-auto max-w-2xl font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
          {t("cta.title")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-pretty">{t("cta.subtitle")}</p>
        <Button render={<Link href="/play" />} size="lg" className="mt-8 rounded-full px-8 text-base font-bold">
          {t("cta.button")}
          <ArrowRight className="size-5 ltr-flip" />
        </Button>
      </div>
    </section>
  )
}

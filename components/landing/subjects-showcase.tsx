"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n/context"
import { subjects } from "@/lib/catalog"
import { SubjectIcon } from "@/components/subject-icon"

export function SubjectsShowcase() {
  const { t, locale } = useI18n()

  return (
    <section className="bg-card py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            {t("subjects.title")}
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">{t("subjects.subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => (
            <Link
              key={s.id}
              href={`/play?subject=${s.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-background p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <div className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${s.tint}`}>
                <SubjectIcon name={s.icon} className={`size-7 ${s.color}`} />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-heading text-base font-bold">{s.name[locale]}</h3>
                <p className="text-sm font-semibold text-muted-foreground">
                  {t("play.start")} →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

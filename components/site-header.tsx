"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n/context"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const { t } = useI18n()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/play", label: t("nav.play") },
    { href: "/leaderboard", label: t("nav.leaderboard") },
    { href: "/dashboard", label: t("nav.progress") },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo size={38} />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-lg font-extrabold tracking-tight">{t("brand.name")}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Quest</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                pathname === l.href
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button render={<Link href="/play" />} className="hidden rounded-full font-bold sm:inline-flex">
            {t("nav.start")}
          </Button>
          <button
            className="inline-flex size-9 items-center justify-center rounded-full border border-border md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-semibold",
                  pathname === l.href ? "bg-secondary text-secondary-foreground" : "text-muted-foreground",
                )}
              >
                {l.label}
              </Link>
            ))}
            <Button render={<Link href="/play" onClick={() => setOpen(false)} />} className="mt-2 rounded-full font-bold">
              {t("nav.start")}
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

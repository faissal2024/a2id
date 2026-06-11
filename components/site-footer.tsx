"use client"

import { Logo } from "@/components/logo"
import { useI18n } from "@/lib/i18n/context"

export function SiteFooter() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <Logo size={48} />
          <div>
            <p className="font-heading text-lg font-extrabold">{t("brand.name")}</p>
            <p className="text-sm text-muted-foreground">{t("brand.full")}</p>
          </div>
          <p className="max-w-md text-sm font-semibold text-primary">{t("footer.built")}</p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t("brand.name")}. {t("footer.rights")} — {t("footer.tagline")}
          </p>
        </div>
      </div>
    </footer>
  )
}

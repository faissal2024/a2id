"use client"

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react"
import { type Locale, translations, localeMeta, locales } from "./translations"

type I18nContextType = {
  locale: Locale
  dir: "ltr" | "rtl"
  setLocale: (l: Locale) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | null>(null)

const STORAGE_KEY = "a2id-locale"

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem(STORAGE_KEY) as Locale | null) : null
    if (stored && locales.includes(stored)) {
      setLocaleState(stored)
    }
  }, [])

  useEffect(() => {
    const dir = localeMeta[locale].dir
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [locale])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, l)
  }, [])

  const t = useCallback(
    (key: string) => {
      return translations[locale][key] ?? translations.en[key] ?? key
    },
    [locale],
  )

  return (
    <I18nContext.Provider value={{ locale, dir: localeMeta[locale].dir, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}

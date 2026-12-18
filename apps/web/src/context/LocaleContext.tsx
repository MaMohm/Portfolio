import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LOCALE_DIR, type Dir, type Locale, type LocalizedText } from '@data/portfolio'

interface LocaleContextValue {
  locale: Locale
  dir: Dir
  setLocale: (next: Locale) => void
  t: (text: LocalizedText) => string
}

const STORAGE_KEY = 'portfolio_locale'
const LocaleContext = createContext<LocaleContextValue | null>(null)

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'fr'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en' || saved === 'ar') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'fr'
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)
  const dir = LOCALE_DIR[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // Ignore storage quota errors
    }
  }, [locale, dir])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
  }, [])

  const t = useCallback((text: LocalizedText) => text[locale], [locale])

  const value = useMemo(
    () => ({ locale, dir, setLocale, t }),
    [locale, dir, setLocale, t],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider')
  return ctx
}

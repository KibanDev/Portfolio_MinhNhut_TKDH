import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, type Dictionary } from '@/i18n/en'
import { vi } from '@/i18n/vi'
import type { Lang, Localized } from '@/data/types'

type Theme = 'dark' | 'light'

interface Preferences {
  lang: Lang
  theme: Theme
  t: Dictionary
  /** Pick the current-language string from a bilingual data field. */
  l: (value: Localized) => string
  toggleLang: () => void
  toggleTheme: () => void
}

const dictionaries: Record<Lang, Dictionary> = { en, vi }
const PreferencesContext = createContext<Preferences | null>(null)

const read = <T extends string>(key: string, allowed: readonly T[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key)
    return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback
  } catch {
    return fallback
  }
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => read('kd-lang', ['en', 'vi'] as const, 'en'))
  const [theme, setTheme] = useState<Theme>(() => read('kd-theme', ['dark', 'light'] as const, 'dark'))

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('kd-lang', lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#050B14' : '#F6F8FB')
    try {
      localStorage.setItem('kd-theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  const toggleLang = useCallback(() => setLang((v) => (v === 'en' ? 'vi' : 'en')), [])
  const toggleTheme = useCallback(() => setTheme((v) => (v === 'dark' ? 'light' : 'dark')), [])

  const value = useMemo<Preferences>(
    () => ({ lang, theme, t: dictionaries[lang], l: (v) => v[lang], toggleLang, toggleTheme }),
    [lang, theme, toggleLang, toggleTheme],
  )
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used inside PreferencesProvider')
  return ctx
}

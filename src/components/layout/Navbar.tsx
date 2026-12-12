import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { usePreferences } from '@/context/preferences'
import { useActiveSection } from '@/hooks/useActiveSection'
import { CvButton } from '@/components/common/CvButton'
import { cn } from '@/utils'

const NAV_SECTIONS = ['home', 'about', 'skills', 'projects', 'education', 'contact'] as const

export function Logo() {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight"
    >
      <span
        aria-hidden
        className="frame-corners grid size-8 place-items-center font-mono text-sm text-accent [--fs:7px]"
      >
        K
      </span>
      <span>
        Kiban<span className="text-accent">Dev</span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const { t, lang, theme, toggleLang, toggleTheme } = usePreferences()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection([...NAV_SECTIONS], isHome)
  const [scrolled, setScrolled] = useState(false)
  // Menu is tied to the path it was opened on, so navigating closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const setOpen = (v: boolean | ((prev: boolean) => boolean)) =>
    setOpenPath((typeof v === 'function' ? v(open) : v) ? pathname : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenPath(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const current = isHome ? active : pathname.startsWith('/projects') ? 'projects' : ''
  const links = NAV_SECTIONS.map((id) => ({ id, label: t.nav[id], to: id === 'home' ? '/#home' : `/#${id}` }))

  const controls = (
    <>
      <button
        type="button"
        onClick={toggleLang}
        aria-label={`EN / VI — ${t.nav.toggleLang}`}
        className="grid h-9 min-w-11 place-items-center rounded-lg border border-line px-2 font-mono text-xs font-medium text-muted transition-colors hover:border-accent/60 hover:text-fg"
      >
        <span>
          <span className={cn(lang === 'en' && 'text-fg')}>EN</span>
          <span className="mx-1 opacity-40">/</span>
          <span className={cn(lang === 'vi' && 'text-fg')}>VI</span>
        </span>
      </button>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t.nav.toggleTheme}
        aria-pressed={theme === 'light'}
        className="grid size-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/60 hover:text-fg"
      >
        {theme === 'dark' ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
      </button>
    </>
  )

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open ? 'border-line bg-bg/80 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-primary px-3 py-2 text-sm text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        {t.nav.skip}
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label={t.nav.primary} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.to}
                  aria-current={current === link.id ? 'location' : undefined}
                  className={cn(
                    'relative block rounded-md px-3 py-2 text-sm transition-colors',
                    current === link.id ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  {current === link.id && (
                    <m.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-3 -bottom-px h-px bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">{controls}</div>
          <CvButton size="sm" variant="primary" className="hidden lg:inline-flex" />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label={t.nav.primary}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <div className="container-page py-4">
              <ul className="grid gap-1">
                {links.map((link, i) => (
                  <li key={link.id}>
                    <Link
                      to={link.to}
                      onClick={() => setOpen(false)}
                      aria-current={current === link.id ? 'location' : undefined}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-3 text-base',
                        current === link.id ? 'bg-bg-2 text-fg' : 'text-muted',
                      )}
                    >
                      <span className="font-mono text-xs text-accent">{String(i).padStart(2, '0')}</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 border-t border-line pt-4">
                <div className="flex items-center gap-2 sm:hidden">{controls}</div>
                <CvButton size="sm" variant="primary" className="ml-auto" />
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

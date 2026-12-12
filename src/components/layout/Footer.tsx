import { ArrowUp, Mail } from 'lucide-react'
import { usePreferences } from '@/context/preferences'
import { profile } from '@/data/profile'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { Logo } from './Navbar'

export function Footer() {
  const { t, l } = usePreferences()
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="text-sm text-muted">{t.footer.built}</p>
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {l(profile.name)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-fg"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label={t.contact.email}
            className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-fg"
          >
            <Mail className="size-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label={t.footer.backToTop}
            className="grid size-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-fg"
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}

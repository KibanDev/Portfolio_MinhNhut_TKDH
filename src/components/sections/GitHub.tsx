import { m, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { usePreferences } from '@/context/preferences'
import { profile } from '@/data/profile'
import { useGithubRepos } from '@/hooks/useGithubRepos'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, staggerChild, useRevealProps } from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { GithubIcon } from '@/components/ui/GithubIcon'

export function GitHub() {
  const { t, lang } = usePreferences()
  const reveal = useRevealProps()
  // Only call the GitHub API when the section is about to be seen (saves rate limit and initial load).
  const ref = useRef<HTMLElement>(null)
  const near = useInView(ref, { once: true, margin: '600px 0px' })
  const state = useGithubRepos(profile.github.username, near)
  const fmt = new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', { year: 'numeric', month: 'short' })

  return (
    <section ref={ref} id="github" aria-labelledby="github-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="github-title"
            index="05"
            eyebrow={t.github.eyebrow}
            title={t.github.title}
            lead={t.github.lead}
          />
          <Reveal wrapperClassName="shrink-0" className="mb-10 sm:mb-14">
            <ButtonLink href={profile.github.url} external variant="secondary">
              <GithubIcon className="size-4" />
              {t.github.viewProfile}
              <span className="font-mono text-xs text-muted">@{profile.github.username}</span>
            </ButtonLink>
          </Reveal>
        </div>

        {state.status === 'loading' && (
          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            role="status"
            aria-busy="true"
            aria-label={t.github.loading}
          >
            {[0, 1, 2].map((i) => (
              <div key={i} className="card h-36 animate-pulse bg-card/60" />
            ))}
          </div>
        )}

        {state.status === 'error' && (
          <p className="card p-6 text-muted">
            {t.github.error}{' '}
            <a
              className="text-accent underline underline-offset-4"
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/{profile.github.username}
            </a>
          </p>
        )}

        {state.status === 'ok' &&
          (state.repos.length === 0 ? (
            <p className="card p-6 text-muted">{t.github.empty}</p>
          ) : (
            <m.ul {...reveal} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {state.repos.map((repo) => (
                <m.li key={repo.id} className="h-full" variants={staggerChild}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card group flex h-full flex-col p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-2 font-mono text-sm text-fg">
                        <FolderGit2 className="size-4 shrink-0 text-accent" aria-hidden />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-muted">
                      {repo.description ?? t.github.noDescription}
                    </p>
                    <div className="mt-auto flex items-center gap-4 pt-5 font-mono text-[11px] text-muted">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-accent" aria-hidden />
                          {repo.language}
                        </span>
                      )}
                      <span>
                        {t.github.updated} {fmt.format(new Date(repo.pushed_at))}
                      </span>
                    </div>
                  </a>
                </m.li>
              ))}
            </m.ul>
          ))}
      </div>
    </section>
  )
}

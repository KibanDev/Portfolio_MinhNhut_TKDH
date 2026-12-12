import { ArrowUpRight, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePreferences } from '@/context/preferences'
import { projects } from '@/data/projects'
import type { Project } from '@/data/types'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { ButtonLink } from '@/components/ui/Button'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { ProjectVisual } from '@/components/ui/ProjectVisual'
import { StatusBadge } from '@/components/common/StatusBadge'
import { cn } from '@/utils'

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const { t, l } = usePreferences()
  const to = `/projects/${project.slug}`
  const list = project.status === 'verified' ? project.highlights : project.features

  return (
    <Reveal>
      <article
        aria-labelledby={`p-${project.slug}`}
        className="card group grid overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_20px_60px_-30px_var(--c-primary)] lg:grid-cols-2"
      >
        <Link to={to} tabIndex={-1} aria-hidden className={cn('block', flip && 'lg:order-2')}>
          <ProjectVisual
            project={project}
            src={project.cover}
            alt={l(project.title)}
            label={t.projects.screenshotSoon}
            className="aspect-[16/10] h-full min-h-full lg:aspect-auto lg:min-h-[420px]"
          />
        </Link>

        <div className="flex flex-col p-6 sm:p-9">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-accent">/{project.index}</span>
            <StatusBadge project={project} />
          </div>
          <p className="font-mono text-xs tracking-wider text-muted uppercase">{l(project.subtitle)}</p>
          <h3
            id={`p-${project.slug}`}
            className="mt-2 text-2xl font-semibold sm:text-[1.7rem] sm:leading-tight"
          >
            <Link to={to} className="transition-colors hover:text-accent">
              {l(project.title)}
            </Link>
          </h3>
          <p className="mt-4 leading-relaxed text-muted">{l(project.summary)}</p>

          <ul className="mt-6 space-y-2 text-sm">
            {list.slice(0, 4).map((item) => (
              <li key={item.en} className="flex gap-3 text-fg/90">
                <span className="mt-[0.55rem] size-1 shrink-0 bg-accent" aria-hidden />
                {l(item)}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.detail.stack}>
            {project.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <ButtonLink href={to} size="sm">
              {t.projects.details}
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
            {project.repoUrl && (
              <ButtonLink href={project.repoUrl} external size="sm" variant="secondary">
                <GithubIcon className="size-4" />
                {t.projects.repo}
              </ButtonLink>
            )}
            {project.demoVideoUrl && (
              <ButtonLink href={project.demoVideoUrl} external size="sm" variant="secondary">
                <PlayCircle className="size-4" aria-hidden />
                {t.projects.video}
              </ButtonLink>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  const { t } = usePreferences()
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          lead={t.projects.lead}
        />
        <div className="grid gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { ArrowLeft, ArrowRight, ChevronRight, Info, PlayCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { usePreferences } from '@/context/preferences'
import { getProject, projects } from '@/data/projects'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { PageTransition } from '@/components/common/PageTransition'
import { StatusBadge } from '@/components/common/StatusBadge'
import { ButtonLink } from '@/components/ui/Button'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { ProjectVisual } from '@/components/ui/ProjectVisual'
import { Reveal } from '@/components/ui/Reveal'
import { ResultGrid } from '@/components/common/ResultGrid'
import NotFoundPage from './NotFoundPage'

function Block({
  id,
  index,
  title,
  children,
}: {
  id: string
  index: number
  title: string
  children: ReactNode
}) {
  return (
    <Reveal>
      <section
        id={id}
        aria-labelledby={`${id}-h`}
        className="scroll-mt-24 border-t border-line py-10 sm:py-12"
      >
        <h2 id={`${id}-h`} className="mb-6 flex items-baseline gap-3 text-2xl font-semibold sm:text-[1.7rem]">
          <span className="font-mono text-sm font-normal text-accent">{String(index).padStart(2, '0')}</span>
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  )
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <li key={item} className="card flex gap-3 p-4 text-sm leading-relaxed text-fg/90">
        <span className="mt-2 size-1 shrink-0 bg-accent" aria-hidden />
        {item}
      </li>
    ))}
  </ul>
)

function PendingNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-3 rounded-lg border border-dashed border-line bg-bg-2/60 p-4 text-sm leading-relaxed text-muted">
      <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
      <span>{children}</span>
    </p>
  )
}

export default function ProjectDetailPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  const { t, l } = usePreferences()
  useDocumentTitle(
    project ? `${l(project.title)} · KibanDev` : 'KibanDev',
    project ? l(project.summary) : undefined,
  )

  if (!project) return <NotFoundPage title={t.detail.notFound} />

  const d = project.details
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  const sections: { id: string; title: string; body: ReactNode }[] = [
    {
      id: 'problem',
      title: t.detail.problem,
      body: <p className="max-w-3xl text-lg leading-relaxed text-fg/90">{l(d.problem)}</p>,
    },
    { id: 'objectives', title: t.detail.objectives, body: <Bullets items={d.objectives.map(l)} /> },
    {
      id: 'features',
      title: t.detail.features,
      body: (
        <div className="space-y-4">
          {project.status === 'pending' && <PendingNote>{t.detail.pendingNote}</PendingNote>}
          <ul className="flex flex-wrap gap-2">
            {project.features.map((f) => (
              <li key={f.en} className="chip text-[13px] text-fg/90">
                {l(f)}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'architecture',
      title: t.detail.architecture,
      body: (
        <ol className="grid gap-3 md:grid-cols-5 md:gap-0">
          {d.architecture.map((node, i) => (
            <li key={node.label.en} className="relative flex md:flex-col">
              <div className="card frame-corners flex-1 p-4 [--fs:8px] md:mr-6">
                <p className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-1 font-display font-semibold">{l(node.label)}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{l(node.detail)}</p>
              </div>
              {i < d.architecture.length - 1 && (
                <ChevronRight
                  aria-hidden
                  className="absolute top-1/2 right-0.5 hidden size-5 -translate-y-1/2 text-accent md:block"
                />
              )}
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'dataset',
      title: t.detail.dataset,
      body: <p className="max-w-3xl leading-relaxed text-fg/90">{l(d.dataset)}</p>,
    },
    {
      id: 'models',
      title: t.detail.models,
      body: <p className="max-w-3xl leading-relaxed text-fg/90">{l(d.models)}</p>,
    },
    {
      id: 'pipeline',
      title: t.detail.pipeline,
      body: (
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {d.pipeline.map((step, i) => (
            <li key={step.en} className="card flex items-center gap-4 p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-bg-2 font-mono text-xs text-accent">
                {i + 1}
              </span>
              <span className="text-sm text-fg/90">{l(step)}</span>
            </li>
          ))}
        </ol>
      ),
    },
    {
      id: 'metrics',
      title: t.detail.metrics,
      body: (
        <div className="space-y-6">
          <h3 className="font-display text-lg font-semibold">{t.detail.results}</h3>
          {d.results.length ? (
            <ResultGrid results={d.results} />
          ) : (
            <PendingNote>{t.detail.resultsPending}</PendingNote>
          )}
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.metrics.map((m) => (
              <div key={m.name} className="card p-4">
                <dt className="font-mono text-sm text-accent">{m.name}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">{l(m.description)}</dd>
              </div>
            ))}
          </dl>
        </div>
      ),
    },
    {
      id: 'screenshots',
      title: t.detail.screenshots,
      body: (
        <ul className="grid gap-4 sm:grid-cols-2">
          {d.screenshots.map((s) => (
            <li key={s.caption.en}>
              <figure className="card group overflow-hidden">
                <ProjectVisual
                  project={project}
                  src={s.src}
                  alt={l(s.caption)}
                  label={t.projects.screenshotSoon}
                  className="aspect-video"
                />
                <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">
                  {l(s.caption)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ),
    },
    { id: 'challenges', title: t.detail.challenges, body: <Bullets items={d.challenges.map(l)} /> },
    { id: 'future', title: t.detail.future, body: <Bullets items={d.future.map(l)} /> },
  ]

  return (
    <PageTransition>
      <article className="relative pt-24 sm:pt-28">
        <div
          aria-hidden
          className="bg-grid absolute inset-x-0 top-0 h-[520px] [mask-image:linear-gradient(black,transparent)]"
        />
        <div className="container-page relative">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {t.detail.back}
          </Link>

          <header className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm text-accent">/{project.index}</span>
                <StatusBadge project={project} />
              </div>
              <p className="font-mono text-xs tracking-wider text-muted uppercase">{l(project.subtitle)}</p>
              <h1 className="mt-3 text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-bold">
                {l(project.title)}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{l(project.summary)}</p>
              <div className="mt-6">
                <p className="mb-2 font-mono text-[11px] text-muted uppercase">{t.detail.stack}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.repoUrl && (
                  <ButtonLink href={project.repoUrl} external variant="secondary" size="sm">
                    <GithubIcon className="size-4" />
                    {t.projects.repo}
                  </ButtonLink>
                )}
                {project.demoVideoUrl && (
                  <ButtonLink href={project.demoVideoUrl} external variant="secondary" size="sm">
                    <PlayCircle className="size-4" aria-hidden />
                    {t.projects.video}
                  </ButtonLink>
                )}
                {!project.repoUrl && !project.demoVideoUrl && (
                  <p className="font-mono text-xs text-muted">{t.detail.noLinks}</p>
                )}
              </div>
            </div>
            <div className="card group overflow-hidden">
              <ProjectVisual
                project={project}
                src={project.cover}
                alt={l(project.title)}
                label={t.projects.screenshotSoon}
                className="aspect-[16/10]"
                eager
              />
            </div>
          </header>

          {project.status === 'verified' && (
            <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.highlights.map((h) => (
                <li key={h.en} className="border-l-2 border-accent pl-4 text-sm leading-relaxed text-fg/90">
                  {l(h)}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-14 grid gap-10 lg:grid-cols-[200px_1fr]">
            <nav aria-label={t.projects.details} className="hidden lg:block">
              <ol className="sticky top-28 space-y-1 border-l border-line">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l border-transparent py-1 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
                    >
                      <span className="mr-2 font-mono text-[11px] text-accent/70">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="min-w-0">
              {sections.map((s, i) => (
                <Block key={s.id} id={s.id} index={i + 1} title={s.title}>
                  {s.body}
                </Block>
              ))}
            </div>
          </div>

          {next.slug !== project.slug && (
            <Link
              to={`/projects/${next.slug}`}
              className="card group my-16 flex items-center justify-between gap-6 p-6 transition-colors hover:border-accent/50 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs text-muted uppercase">{t.detail.next}</p>
                <p className="mt-2 font-display text-xl font-semibold sm:text-2xl">{l(next.title)}</p>
              </div>
              <ArrowRight
                className="size-6 shrink-0 text-accent transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          )}
        </div>
      </article>
    </PageTransition>
  )
}

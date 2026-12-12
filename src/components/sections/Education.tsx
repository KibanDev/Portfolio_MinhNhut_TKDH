import { m } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { usePreferences } from '@/context/preferences'
import { education, journey } from '@/data/education'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Icon } from '@/components/ui/Icon'
import { Reveal, staggerChild, useRevealProps } from '@/components/ui/Reveal'

export function Education() {
  const { t, l } = usePreferences()
  const reveal = useRevealProps()
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative border-y border-line bg-bg-2/50 py-24 sm:py-32"
    >
      <div className="container-page">
        <SectionHeading
          id="education-title"
          index="04"
          eyebrow={t.education.eyebrow}
          title={t.education.title}
        />

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            {education.map((item) => (
              <Reveal key={item.school.en}>
                <article className="card frame-corners relative p-7 [--fc:var(--c-primary)] [--fs:16px]">
                  <span className="mb-6 grid size-12 place-items-center rounded-lg border border-line bg-bg-2 text-accent">
                    <GraduationCap className="size-6" aria-hidden />
                  </span>
                  {item.period && <p className="mb-2 font-mono text-xs text-muted">{l(item.period)}</p>}
                  <h3 className="text-2xl font-semibold">{l(item.school)}</h3>
                  <p className="mt-1 text-accent">{l(item.major)}</p>
                  <p className="mt-4 font-mono text-xs text-muted">{l(item.focus)}</p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm leading-relaxed text-fg/90">
                    {item.notes.map((n) => (
                      <li key={n.en} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 bg-accent" aria-hidden />
                        {l(n)}
                      </li>
                    ))}
                  </ul>
                  {item.coursework && (
                    <div className="mt-6 border-t border-line pt-6">
                      <h4 className="mb-3 font-mono text-[11px] tracking-wider text-muted uppercase">
                        {t.education.coursework}
                      </h4>
                      <ul className="flex flex-wrap gap-1.5">
                        {item.coursework.map((c) => (
                          <li key={c.en} className="chip text-[12px] text-fg/90">
                            {l(c)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal className="mb-8">
              <h3 className="text-xl font-semibold">{t.education.journeyTitle}</h3>
              <p className="mt-1 text-sm text-muted">{t.education.journeyLead}</p>
            </Reveal>
            <m.ol {...reveal} className="relative">
              <span
                aria-hidden
                className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-accent/60 via-line to-line"
              />
              {journey.map((step, i) => (
                <m.li
                  key={step.title.en}
                  variants={staggerChild}
                  className="group relative grid grid-cols-[40px_1fr] gap-5 pb-8 last:pb-0"
                >
                  <span className="relative z-10 grid size-10 place-items-center rounded-lg border border-line bg-card text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                    <Icon name={step.icon} className="size-[18px]" />
                  </span>
                  <div className="pt-1.5">
                    <p className="font-mono text-[11px] text-accent">STEP {String(i + 1).padStart(2, '0')}</p>
                    <h4 className="mt-1 text-lg font-semibold">{l(step.title)}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{l(step.detail)}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {step.tags.map((tag) => (
                        <li key={tag} className="chip text-[11px]">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </m.li>
              ))}
            </m.ol>
          </div>
        </div>
      </div>
    </section>
  )
}

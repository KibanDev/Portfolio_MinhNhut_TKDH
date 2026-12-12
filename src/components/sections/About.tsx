import { m } from 'framer-motion'
import { Compass, Flame, Sparkles, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import { usePreferences } from '@/context/preferences'
import { interests, profile } from '@/data/profile'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { staggerChild, useRevealProps } from '@/components/ui/Reveal'
import { cn } from '@/utils'

function Tile({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <m.div
      variants={staggerChild}
      className={cn('card p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7', className)}
    >
      {children}
    </m.div>
  )
}

function TileTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2.5 font-mono text-xs font-medium tracking-wider text-accent uppercase">
      {icon}
      {children}
    </h3>
  )
}

export function About() {
  const { t, l } = usePreferences()
  const reveal = useRevealProps()
  const rows: [string, string][] = [
    [t.about.name, l(profile.name)],
    [t.about.level, l(profile.level)],
    [t.about.university, l(profile.university)],
    [t.about.major, l(profile.major)],
    [t.about.location, l(profile.location)],
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading id="about-title" index="01" eyebrow={t.about.eyebrow} title={t.about.title} />

        <m.div {...reveal} className="grid gap-4 md:grid-cols-6">
          <Tile className="md:col-span-4">
            <p className="font-display text-xl leading-snug font-medium text-fg sm:text-2xl">
              {t.about.lead}
            </p>
            <p className="mt-5 leading-relaxed text-muted">{t.about.body}</p>
          </Tile>

          <Tile className="md:col-span-2">
            <TileTitle icon={<span className="size-1.5 rounded-full bg-accent" />}>
              {t.about.profileTitle}
            </TileTitle>
            <dl className="space-y-3 text-sm">
              {rows.map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-col gap-0.5 border-b border-line/70 pb-3 last:border-0 last:pb-0"
                >
                  <dt className="font-mono text-[11px] text-muted uppercase">{k}</dt>
                  <dd className="text-fg">{v}</dd>
                </div>
              ))}
            </dl>
          </Tile>

          <Tile className="md:col-span-3">
            <TileTitle icon={<Compass className="size-4" aria-hidden />}>{t.about.goalTitle}</TileTitle>
            <p className="leading-relaxed text-fg/90">{l(profile.careerGoal)}</p>
          </Tile>

          <Tile className="md:col-span-3">
            <TileTitle icon={<Flame className="size-4" aria-hidden />}>{t.about.passionTitle}</TileTitle>
            <p className="leading-relaxed text-fg/90">{t.about.passion}</p>
          </Tile>

          <Tile className="md:col-span-4">
            <TileTitle icon={<Sparkles className="size-4" aria-hidden />}>{t.about.interestsTitle}</TileTitle>
            <ul className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <li key={item.en} className="chip text-[13px] text-fg/90">
                  {l(item)}
                </li>
              ))}
            </ul>
          </Tile>

          <Tile className="md:col-span-2">
            <TileTitle icon={<Target className="size-4" aria-hidden />}>{t.about.nextTitle}</TileTitle>
            <ul className="space-y-2.5 text-sm text-fg/90">
              {t.about.next.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Tile>
        </m.div>
      </div>
    </section>
  )
}

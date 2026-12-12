import { m } from 'framer-motion'
import { usePreferences } from '@/context/preferences'
import { skillGroups } from '@/data/skills'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Icon } from '@/components/ui/Icon'
import { staggerChild, useRevealProps } from '@/components/ui/Reveal'
import { cn } from '@/utils'

/** Bento placement per group id; unknown groups fall back to a single column. */
const layout: Record<string, string> = {
  languages: 'md:col-span-1',
  'ai-cv': 'md:col-span-2',
  backend: 'md:col-span-2',
  database: 'md:col-span-1',
  tools: 'md:col-span-3',
}

export function Skills() {
  const { t, l } = usePreferences()
  const reveal = useRevealProps()
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative border-y border-line bg-bg-2/50 py-24 sm:py-32"
    >
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          lead={t.skills.lead}
        />
        <m.div {...reveal} className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <m.article
              key={group.id}
              variants={staggerChild}
              className={cn(
                'card group relative p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 sm:p-7',
                layout[group.id],
              )}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-lg border border-line bg-bg-2 text-accent transition-colors group-hover:border-accent/40">
                  <Icon name={group.icon} className="size-5" />
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mb-4 text-lg font-semibold">{l(group.title)}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="chip text-[13px] text-fg/90 transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  )
}

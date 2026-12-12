import { m, useReducedMotion } from 'framer-motion'
import { usePreferences } from '@/context/preferences'
import { profile } from '@/data/profile'

/** Decorative terminal summarising the profile. Content comes from data/i18n — nothing invented. */
export function Terminal({ className }: { className?: string }) {
  const { t, l } = usePreferences()
  const reduce = useReducedMotion()
  const lines: { cmd: string; out: string }[] = [
    { cmd: 'whoami', out: `${l(profile.name)} (${profile.brand})` },
    { cmd: 'cat focus.txt', out: 'Python · AI · Computer Vision' },
    { cmd: 'ls stack/', out: 'pytorch/  opencv/  yolo/' },
    { cmd: 'echo $STATUS', out: t.terminal.statusValue },
  ]
  return (
    <div
      className={`card overflow-hidden font-mono text-[12.5px] leading-relaxed shadow-2xl shadow-black/30 ${className ?? ''}`}
      aria-hidden
    >
      <div className="flex items-center gap-2 border-b border-line bg-bg-2 px-3 py-2">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-2 text-[11px] text-muted">{t.terminal.title}</span>
      </div>
      <div className="space-y-1.5 p-4">
        {lines.map((line, i) => (
          <m.div
            key={line.cmd}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.35, duration: 0.3 }}
          >
            <p>
              <span className="text-accent">~</span> <span className="text-muted">$</span>{' '}
              <span className="text-fg">{line.cmd}</span>
            </p>
            <p className="text-highlight">{line.out}</p>
          </m.div>
        ))}
        <p className="text-muted">
          <span className="text-accent">~</span> ${' '}
          <span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-accent" />
        </p>
      </div>
    </div>
  )
}

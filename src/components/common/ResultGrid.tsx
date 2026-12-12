import type { KeyResult } from '@/data/types'
import { usePreferences } from '@/context/preferences'
import { cn } from '@/utils'
import { CountUp } from './CountUp'

/** Verified results, shown exactly as confirmed. Context is only displayed when the source states it. */
export function ResultGrid({ results, compact }: { results: KeyResult[]; compact?: boolean }) {
  const { l } = usePreferences()
  return (
    <div className={cn('grid gap-3', compact ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-4')}>
      {results.map((r) => (
        <div
          key={r.metric + r.value}
          className={cn('frame-corners rounded-md bg-bg-2/60 [--fs:8px]', compact ? 'p-3' : 'p-4')}
        >
          <p className={cn('font-display font-semibold text-fg', compact ? 'text-xl' : 'text-3xl')}>
            <CountUp value={r.value} />
          </p>
          <p className="mt-1 font-mono text-xs text-accent">{r.metric}</p>
          {r.context && <p className="mt-1 font-mono text-[11px] leading-snug text-muted">{l(r.context)}</p>}
        </div>
      ))}
    </div>
  )
}

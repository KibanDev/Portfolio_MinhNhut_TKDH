import { CalendarDays, CircleDot, UserRound } from 'lucide-react'
import type { Project } from '@/data/types'
import { usePreferences } from '@/context/preferences'

/** Role + period for verified projects; a "being verified" marker otherwise. */
export function StatusBadge({ project }: { project: Project }) {
  const { t, l } = usePreferences()
  if (project.status === 'pending')
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 px-2 py-0.5 font-mono text-[11px] text-amber-600 dark:text-amber-300">
        <CircleDot className="size-3" aria-hidden />
        {t.projects.pendingBadge}
      </span>
    )
  return (
    <>
      {project.role && (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/30 px-2 py-0.5 font-mono text-[11px] text-accent">
          <UserRound className="size-3" aria-hidden />
          {l(project.role)}
        </span>
      )}
      {project.period && (
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
          <CalendarDays className="size-3" aria-hidden />
          {l(project.period)}
        </span>
      )}
    </>
  )
}

import { ImageOff } from 'lucide-react'
import type { Project } from '@/data/types'
import { asset, cn } from '@/utils'

/**
 * Shows the project's real screenshot when `src` is provided; otherwise a schematic
 * "detection frame" placeholder (clearly labelled — never a fake screenshot).
 */
export function ProjectVisual({
  project,
  src,
  alt,
  label,
  className,
  eager,
}: {
  project: Project
  src?: string
  alt: string
  label: string
  className?: string
  eager?: boolean
}) {
  if (src)
    return (
      <div className={cn('relative overflow-hidden bg-bg-2', className)}>
        <img
          src={asset(src)}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    )

  const fire = project.accent === 'fire'
  return (
    <div
      role="img"
      aria-label={`${alt} — ${label}`}
      className={cn('bg-grid relative overflow-hidden bg-bg-2', className)}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: fire
            ? 'radial-gradient(60% 55% at 38% 62%, rgb(249 115 22 / 0.16), transparent 70%)'
            : 'radial-gradient(60% 55% at 50% 60%, rgb(56 189 248 / 0.14), transparent 70%)',
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 400 240"
        className="absolute inset-0 size-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {fire ? (
          <>
            <g className="transition-transform duration-500 group-hover:-translate-y-1">
              <rect x="92" y="92" width="118" height="104" fill="none" stroke="#f97316" strokeWidth="1.5" />
              <rect x="92" y="78" width="40" height="14" fill="#f97316" />
              <text
                x="97"
                y="88.5"
                fontFamily="JetBrains Mono Variable, monospace"
                fontSize="9"
                fill="#0b1424"
              >
                fire
              </text>
              <path
                d="M151 182c-22 0-34-14-30-33 3-14 14-20 16-34 9 9 10 18 9 26 6-6 9-14 8-23 15 12 23 27 20 41-3 14-12 23-23 23Z"
                fill="#f97316"
                opacity="0.55"
              />
            </g>
            <g className="transition-transform duration-500 group-hover:translate-x-1">
              <rect
                x="206"
                y="44"
                width="124"
                height="90"
                fill="none"
                stroke="var(--c-muted)"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <rect x="206" y="30" width="48" height="14" fill="var(--c-muted)" />
              <text
                x="211"
                y="40.5"
                fontFamily="JetBrains Mono Variable, monospace"
                fontSize="9"
                fill="var(--c-bg)"
              >
                smoke
              </text>
              <path
                d="M222 120c-6-18 10-22 6-38 14 4 18-12 32-10 12-12 30-4 30 10 16 2 22 18 12 30-10 14-62 18-80 8Z"
                fill="var(--c-muted)"
                opacity="0.18"
              />
            </g>
          </>
        ) : (
          <g
            className="transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ transformOrigin: '200px 130px' }}
          >
            <rect
              x="96"
              y="88"
              width="208"
              height="92"
              rx="8"
              fill="none"
              stroke="var(--c-border)"
              strokeWidth="1.5"
            />
            <rect
              x="140"
              y="122"
              width="120"
              height="34"
              rx="3"
              fill="var(--c-card)"
              stroke="var(--c-accent)"
              strokeWidth="1.5"
            />
            <text
              x="200"
              y="145"
              textAnchor="middle"
              fontFamily="JetBrains Mono Variable, monospace"
              fontSize="15"
              fill="var(--c-fg)"
              letterSpacing="2"
            >
              ??-???.??
            </text>
            <rect x="140" y="108" width="40" height="14" fill="var(--c-accent)" />
            <text
              x="145"
              y="118.5"
              fontFamily="JetBrains Mono Variable, monospace"
              fontSize="9"
              fill="var(--c-bg)"
            >
              plate
            </text>
          </g>
        )}
        <line
          x1="0"
          x2="400"
          y1="0"
          y2="0"
          stroke="var(--c-highlight)"
          strokeOpacity="0.5"
          className="scanline"
        />
      </svg>
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-line bg-bg/80 px-2 py-1 font-mono text-[11px] text-muted backdrop-blur-sm">
        <ImageOff className="size-3" aria-hidden />
        {label}
      </span>
    </div>
  )
}

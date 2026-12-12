import { useEffect, useRef, useSyncExternalStore } from 'react'
import { useReducedMotion } from 'framer-motion'
import { isLowPowerDevice } from '@/utils'

const noopSubscribe = () => () => {}

/** Soft light that follows the pointer. Skipped on touch, low-power devices and reduced motion. */
export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  // Client-only check; the server snapshot (false) keeps hydration consistent.
  const enabled = useSyncExternalStore(
    noopSubscribe,
    () => window.matchMedia('(hover: hover) and (pointer: fine)').matches && !isLowPowerDevice(),
    () => false,
  )

  useEffect(() => {
    if (!enabled || reduce) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty(
          'transform',
          `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`,
        )
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [enabled, reduce])

  if (!enabled || reduce) return null
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-0 size-[600px] rounded-full opacity-70 will-change-transform"
      style={{
        background: 'radial-gradient(closest-side, var(--c-glow), transparent)',
        transform: 'translate3d(-600px,-600px,0)',
      }}
    />
  )
}

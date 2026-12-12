import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

/**
 * Counts a value such as "92.44%" up from 0 the first time it scrolls into view.
 * The final value is rendered on the server and kept for screen readers; only the visible digits animate.
 */
export function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    const match = value.match(/^([\d.]+)(.*)$/)
    if (!el || reduce || !match) return
    const target = parseFloat(match[1])
    const decimals = match[1].split('.')[1]?.length ?? 0
    const suffix = match[2]
    // Before it is seen, show the starting value so the count never jumps backwards.
    if (!inView) {
      el.textContent = (0).toFixed(decimals) + suffix
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      el.textContent = (target * eased).toFixed(decimals) + suffix
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      el.textContent = value
    }
  }, [inView, reduce, value, duration])

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  )
}

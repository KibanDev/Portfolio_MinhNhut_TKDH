import { m, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { useRef } from 'react'

/**
 * Scroll reveal as a "scan" wipe (clip-path + slight rise).
 * Text is never faded, so it keeps full contrast and stays readable/focusable before it animates.
 *
 * Note: Chrome's IntersectionObserver honours an element's own clip-path, so a fully clipped element
 * may never report as visible. Visibility is therefore always observed on an UNCLIPPED element:
 * a wrapper (Reveal) or the parent of staggered children (useRevealProps(true)).
 */
const ease = [0.22, 1, 0.36, 1] as const
const viewport = { once: true, margin: '0px 0px -8% 0px' } as const
export const revealHidden = { y: 18, clipPath: 'inset(0% 0% 100% 0%)' }
export const revealShown = { y: 0, clipPath: 'inset(0% 0% 0% 0%)', transitionEnd: { clipPath: 'none' } }

export const staggerParent = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
export const staggerChild = {
  hidden: revealHidden,
  show: { ...revealShown, transition: { duration: 0.6, ease } },
}

/** Spread on a container (not clipped itself) whose children use `variants={staggerChild}`. */
export function useRevealProps() {
  const reduce = useReducedMotion()
  return {
    variants: staggerParent,
    initial: reduce ? false : 'hidden',
    whileInView: 'show',
    viewport,
  } as const
}

export function Reveal({
  delay = 0,
  wrapperClassName,
  ...props
}: HTMLMotionProps<'div'> & { delay?: number; wrapperClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, viewport)
  const reduce = useReducedMotion()
  return (
    <div ref={ref} className={wrapperClassName}>
      <m.div
        initial={reduce ? false : revealHidden}
        animate={inView ? revealShown : undefined}
        transition={{ duration: 0.7, delay, ease }}
        {...props}
      />
    </div>
  )
}

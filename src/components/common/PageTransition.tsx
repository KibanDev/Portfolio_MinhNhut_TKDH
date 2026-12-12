import { m, useReducedMotion } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'

// The first page is prerendered HTML: show it immediately. Later client-side navigations animate in.
let firstPage = true

export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const animate = !firstPage && !reduce
  useEffect(() => {
    firstPage = false
  }, [])
  return (
    <m.div
      initial={animate ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}

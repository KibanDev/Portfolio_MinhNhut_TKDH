import { useEffect, useState } from 'react'
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { usePreferences } from '@/context/preferences'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
    />
  )
}

export function BackToTop() {
  const { t } = usePreferences()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.2)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label={t.footer.backToTop}
          className="fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-lg border border-line bg-card/90 text-fg shadow-lg shadow-black/20 backdrop-blur transition-colors hover:border-accent/60 hover:text-accent"
        >
          <ArrowUp className="size-4" aria-hidden />
        </m.button>
      )}
    </AnimatePresence>
  )
}

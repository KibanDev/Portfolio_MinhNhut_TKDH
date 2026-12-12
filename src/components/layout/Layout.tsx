import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { BackToTop, ScrollProgress } from './ScrollUi'
import { MouseGlow } from './MouseGlow'

/** Handles "/#section" links (also from other pages) and resets scroll on page change. */
function useHashScroll() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    const id = decodeURIComponent(hash.slice(1))
    // Wait a frame so lazily rendered pages are in the DOM.
    const raf = requestAnimationFrame(() => {
      if (id === 'home') window.scrollTo({ top: 0 })
      else document.getElementById(id)?.scrollIntoView()
    })
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash, key])
}

export function Layout() {
  useHashScroll()
  // Marks the app as interactive (after hydration). Used by E2E tests; harmless otherwise.
  useEffect(() => {
    document.documentElement.dataset.ready = 'true'
  }, [])
  return (
    <>
      <ScrollProgress />
      <MouseGlow />
      <Navbar />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

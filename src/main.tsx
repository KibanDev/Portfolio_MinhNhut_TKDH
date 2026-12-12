import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@/styles/index.css'
import App from './App'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

/**
 * Pages are prerendered at build time in the default state (English, dark theme, motion on).
 * Hydrate only when the visitor's state matches; otherwise render fresh to avoid mismatches.
 */
const trim = (p: string) => p.replace(/\/+$/, '') || '/'
const stored = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const canHydrate =
  container.dataset.prerendered !== undefined &&
  trim(container.dataset.prerendered) === trim(window.location.pathname) &&
  stored('kd-lang') !== 'vi' &&
  stored('kd-theme') !== 'light' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (canHydrate) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}

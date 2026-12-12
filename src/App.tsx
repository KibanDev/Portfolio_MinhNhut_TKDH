import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LazyMotion, MotionConfig } from 'framer-motion'
import { PreferencesProvider } from '@/context/preferences'
import { ToastProvider } from '@/context/toast'
import { Layout } from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'

const loadMotionFeatures = () => import('./motion-features').then((mod) => mod.default)
const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

// eslint-disable-next-line react-refresh/only-export-components -- shared with the prerenderer
export const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Providers shared by the browser app and the build-time prerenderer. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <PreferencesProvider>
      <LazyMotion features={loadMotionFeatures} strict>
        <MotionConfig reducedMotion="user">
          <ToastProvider>{children}</ToastProvider>
        </MotionConfig>
      </LazyMotion>
    </PreferencesProvider>
  )
}

export function AppRoutes() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <AppShell>
      <BrowserRouter basename={basename}>
        <AppRoutes />
      </BrowserRouter>
    </AppShell>
  )
}

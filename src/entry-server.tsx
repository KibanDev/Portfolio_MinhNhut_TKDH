// Build-time prerendering entry (used by scripts/prerender.mjs, never shipped to the browser).
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes, AppShell, basename } from './App'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { en } from './i18n/en'

export const routes = [
  { path: '/', title: en.meta.homeTitle, description: profile.intro.en },
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    title: `${p.title.en} · KibanDev`,
    description: p.summary.en,
  })),
]

export async function render(path: string): Promise<string> {
  const { prelude } = await prerender(
    <AppShell>
      <StaticRouter location={basename + path} basename={basename}>
        <AppRoutes />
      </StaticRouter>
    </AppShell>,
  )
  return new Response(prelude).text()
}

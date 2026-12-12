// Prerenders each route into static HTML (dist/<route>/index.html) for fast first paint and SEO.
// Runs after `vite build` as part of `npm run build`. Needs no browser, so it works on Vercel/Netlify.
import { build } from 'vite'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const outDir = resolve('node_modules/.prerender')
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '')
await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir, emptyOutDir: true, copyPublicDir: false } })
const { render, routes } = await import(pathToFileURL(join(outDir, 'entry-server.js')).href)

// Inline the stylesheet: removes a render-blocking request on slow mobile networks.
const template = readFileSync('dist/index.html', 'utf8').replace(
  /<link rel="stylesheet" crossorigin href="([^"]+)">/,
  (_, href) => `<style>${readFileSync(join('dist', href.slice(base.length)), 'utf8')}</style>`,
)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Start the app bundle right after the first paint: the prerendered HTML is already usable,
// so JavaScript should not compete with it for bandwidth on slow connections.
const bootTemplate = template.replace(
  /<script type="module" crossorigin src="([^"]+)"><\/script>/,
  (_, src) =>
    `<script type="module">requestAnimationFrame(() => setTimeout(() => import('${src}'), 0))</script>`,
)
if (bootTemplate === template) throw new Error('prerender: entry <script> tag not found')

for (const route of routes) {
  const body = await render(route.path)
  const full = base + route.path
  const html = bootTemplate
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${full}">${body}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
    .replace(/(<link rel="canonical" href="[^"]*?)\/(")/, `$1${route.path === '/' ? '/' : route.path}$2`)
    .replace(/(<meta property="og:url" content="[^"]*?)\/(")/, `$1${route.path === '/' ? '/' : route.path}$2`)
  const dir = join('dist', route.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  console.log('prerendered', route.path)
}
// Static hosts without rewrites (GitHub Pages) serve 404.html for unknown paths; the app then renders the right route.
writeFileSync('dist/404.html', readFileSync('dist/index.html', 'utf8'))
rmSync(outDir, { recursive: true, force: true })

import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

/**
 * SITE_URL: public domain of the deployed site (used by sitemap, robots, canonical, Open Graph).
 * BASE_PATH: sub-path when hosted under a folder (e.g. GitHub Pages project site: "/Portfolio/").
 */
const SITE_URL = (process.env.SITE_URL ?? 'https://kibandev.vercel.app').replace(/\/$/, '')
const BASE_PATH = process.env.BASE_PATH ?? '/'
const ROUTES = ['/', '/projects/fire-detection', '/projects/license-plate']

function seoFiles(): Plugin {
  return {
    name: 'kibandev-seo-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL + BASE_PATH.replace(/\/$/, '')),
    generateBundle() {
      const root = SITE_URL + BASE_PATH.replace(/\/$/, '')
      const urls = ROUTES.map((r) => `  <url><loc>${root}${r === '/' ? '/' : r}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${root}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), tailwindcss(), seoFiles()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    // HTML is prerendered, so JS is not needed for first paint: let it load without competing preloads.
    modulePreload: false,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})

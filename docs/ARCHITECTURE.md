# Architecture

```
src/
├── App.tsx               AppShell (providers) + AppRoutes; BrowserRouter for the browser
├── main.tsx              hydrate-or-render decision
├── entry-server.tsx      build-time prerender entry (routes + render())
├── motion-features.ts    lazily loaded Framer Motion features (domMax)
├── context/              preferences (lang/theme, localStorage) · toast
├── data/                 profile · skills · projects · education · types   ← edit content here
├── i18n/                 en.ts (source of the Dictionary type) · vi.ts
├── hooks/                useActiveSection · useCopy · useGithubRepos · useDocumentTitle
├── components/
│   ├── layout/           Layout (hash scrolling) · Navbar · Footer · ScrollUi · MouseGlow
│   ├── sections/         Hero · About · Skills · Projects · Education · GitHub · Contact
│   ├── common/           CvButton · Terminal · StatusBadge · PageTransition
│   └── ui/               Button · Reveal · SectionHeading · ProjectVisual · Icon · GithubIcon
├── pages/                HomePage · ProjectDetailPage (lazy) · NotFoundPage (lazy)
├── styles/               index.css (tokens, theme vars) · fonts.css (latin + vietnamese subsets)
└── utils/                cn · asset · formatPhone · isLowPowerDevice
scripts/                  prerender · optimize-images · generate-og · screenshots
tests/                    Playwright E2E (desktop + mobile projects)
legacy/                   previous single-file portfolio (kept for reference, not built)
```

## Rendering pipeline
1. `vite build` → client bundle; a Vite plugin emits `sitemap.xml` + `robots.txt` from `SITE_URL`/`BASE_PATH`.
2. `scripts/prerender.mjs` SSR-builds `entry-server.tsx`, renders each route with `react-dom/static` `prerender`, inlines CSS, replaces the entry script with a post-first-paint `import()`, sets per-route `<title>`, description, canonical, og tags, writes `dist/<route>/index.html` and `404.html`.
3. In the browser `main.tsx` hydrates when the prerendered path and visitor preferences match, else clears and renders.

## Routing
`/` (sections are anchors `#about`, `#skills`, …), `/projects/:slug`, `*` → 404. `Layout` scrolls to `location.hash` on every navigation (keyed by `location.key`).

## Data flow
`usePreferences()` returns `t` (dictionary) and `l()` (pick language from a `{ en, vi }` field). GitHub repos are fetched from the public API only when the section nears the viewport, cached in `sessionStorage`; failure shows a profile link.

# KibanDev Portfolio — CLAUDE.md

Personal portfolio of Đỗ Minh Nhựt (KibanDev). Static site, no backend.

## Tech stack
React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · Framer Motion (`m` + `LazyMotion`) · Lucide · React Router 7 · ESLint · Prettier · Playwright.

## Architecture (see docs/ARCHITECTURE.md)
- Content lives in `src/data/*` (bilingual `{ en, vi }` fields) and UI strings in `src/i18n/{en,vi}.ts`. Components never hardcode content.
- `src/components/{layout,sections,common,ui}`, pages in `src/pages`. Detail page is lazy-loaded.
- Build = `vite build` + `scripts/prerender.mjs` (React `prerender` → static HTML per route, inline CSS, deferred JS boot). `main.tsx` hydrates only when visitor state matches the prerender (en, dark, motion on); otherwise renders fresh.

## Mandatory rules
- Never invent facts: no fake metrics, years, GPA, results, repo/demo URLs. Use `status: 'pending'`, empty `results`, undefined `repoUrl` until confirmed.
- Every user-facing string needs both EN and VI.
- Use `m.*` (not `motion.*`) — `LazyMotion strict` throws otherwise.
- Reveal animations: use `<Reveal>` or `useRevealProps()` + `staggerChild`. Never put a clip-path reveal on the element that is observed (Chrome IO ignores clipped elements).
- Code that reads `window`/`localStorage` during render must be hydration-safe (state in effects or `useSyncExternalStore`).
- Asset paths from data go through `asset()` (base-path support).
- No percentage skill bars, no emoji icons, no WebGL decoration.

## Commands
- `npm run dev` · `npm run build` · `npm run preview`
- `npm run typecheck` · `npm run lint` · `npm run format`
- `npm run test:e2e` (builds must exist; starts preview on :4173)
- `npm run images` (WebP variants) · `npm run og` (OG image) · `npm run screenshots` (needs preview running)

## Context hygiene
Don't scan `node_modules`, `dist`, `legacy/`, `test-results`, `screenshots`. Read only files relevant to the task. Update `docs/PROJECT_STATUS.md` after significant changes.

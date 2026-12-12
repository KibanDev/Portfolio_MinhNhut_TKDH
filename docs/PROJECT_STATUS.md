# Project Status — 2026-12-12

## Done
- All sections: Navbar (active indicator, VI/EN, dark/light, CV), Hero (avatar, terminal), About (bento), Skills (bento), Projects (2 cards), Education + Development Journey, GitHub (live API), Contact (copy/mailto/tel), Footer, scroll progress, back-to-top.
- Project detail pages `/projects/fire-detection`, `/projects/license-plate` with all requested sections; results table renders only verified numbers.
- i18n EN (default) / VI persisted in localStorage; theme persisted.
- SEO: per-route prerendered HTML, titles, descriptions, canonical, Open Graph image, favicon, sitemap, robots.
- 25 Playwright E2E tests (desktop + mobile) passing; tsc + ESLint clean.

## Last measured (local `vite preview`, Lighthouse 12)
| Page | Mobile P/A/BP/SEO | Desktop P/A/BP/SEO |
|---|---|---|
| / | 87–88 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /projects/fire-detection | 87–88 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| /projects/license-plate | 88 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
Mobile performance is below the 90 target; the remaining cost is mostly the three web fonts (~137 KB). Swapping JetBrains Mono for a system monospace stack is the next lever. Re-measure on the real production domain.

## Content source
Project, education and skill facts come from the owner's CV (received 2026-12-12). Both projects are `status: 'verified'`.

## Waiting on owner
- CV PDF → `public/documents/`, then `profile.cv.available = true` (only an image of the CV was provided).
- Real screenshots for both projects (+ `cover`).
- Fire detection: which model/dataset the 89.85% Precision and 86.42% Recall belong to (CV does not say; shown without context). Results for the other models/datasets if wanted.
- Repo / demo video URLs if public.
- Production domain → `SITE_URL` env var on Vercel.

## Not verified
- Deployment on Vercel itself (config prepared, not deployed).
- Real devices / Safari / Firefox (tests ran on Chromium only).

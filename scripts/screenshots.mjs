// Captures full-page screenshots at common widths from a running preview (npm run preview -- --port 4173).
import { chromium } from '@playwright/test'

// Scroll through the page so scroll-reveal content is rendered before the full-page capture.
async function revealAll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(800)
}
const base = 'http://localhost:4173'
const browser = await chromium.launch()
const errors = []
for (const w of [360, 390, 768, 1024, 1440, 1920]) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 800 ? 800 : 900 }, reducedMotion: 'reduce' })
  page.on('console', (m) => m.type() === 'error' && errors.push(`${w}: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`${w}: ${e.message}`))
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  await revealAll(page)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(w, 'horizontal overflow px:', overflow)
  await page.screenshot({ path: `screenshots/home-${w}.png`, fullPage: true })
  await page.close()
}
const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
p.on('pageerror', (e) => errors.push(`detail: ${e.message}`))
await p.goto(base + '/projects/fire-detection', { waitUntil: 'networkidle' })
await revealAll(p)
await p.screenshot({ path: 'screenshots/detail-fire-1440.png', fullPage: true })
for (const [name, w, storage] of [['light-1440', 1440, { 'kd-theme': 'light' }], ['vi-390', 390, { 'kd-lang': 'vi' }], ['light-vi-390', 390, { 'kd-theme': 'light', 'kd-lang': 'vi' }]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 800 ? 844 : 900 }, reducedMotion: 'reduce' })
  await ctx.addInitScript((st) => Object.entries(st).forEach(([k, v]) => localStorage.setItem(k, v)), storage)
  const pg = await ctx.newPage()
  pg.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  await pg.goto(base + '/', { waitUntil: 'networkidle' })
  await revealAll(pg)
  await pg.screenshot({ path: `screenshots/${name}.png`, fullPage: true })
  await ctx.close()
}
await browser.close()
console.log('errors:', errors)

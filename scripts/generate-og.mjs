// Renders public/og-image.png (1200x630) and public/icons/apple-touch-icon.png with Playwright.
// Run: node scripts/generate-og.mjs  (after editing the HTML below if your title changes)
import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'

const favicon = readFileSync('public/favicon.svg', 'utf8')
const og = `<html><body style="margin:0;width:1200px;height:630px;background:#050B14;color:#F8FAFC;font-family:'Segoe UI',system-ui,sans-serif;position:relative;overflow:hidden">
<div style="position:absolute;inset:0;background-image:linear-gradient(to right,rgba(56,189,248,.07) 1px,transparent 1px),linear-gradient(to bottom,rgba(56,189,248,.07) 1px,transparent 1px);background-size:56px 56px"></div>
<div style="position:absolute;top:-220px;left:200px;width:900px;height:500px;border-radius:50%;background:rgba(37,99,235,.28);filter:blur(120px)"></div>
<div style="position:absolute;left:80px;top:90px;right:80px">
  <div style="display:flex;align-items:center;gap:16px;font-size:30px;font-weight:600"><div style="width:56px;height:56px">${favicon}</div>Kiban<span style="color:#38BDF8;margin-left:-16px">Dev</span></div>
  <div style="margin-top:70px;font-size:92px;font-weight:800;letter-spacing:-3px;line-height:1">DO MINH NHUT</div>
  <div style="margin-top:26px;font-family:Consolas,monospace;font-size:30px;color:#38BDF8">&gt; Python Developer &amp; Computer Vision Enthusiast</div>
  <div style="margin-top:18px;font-size:30px;color:#94A3B8">Building intelligent solutions for real-world problems.</div>
</div></body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(og)
await page.screenshot({ path: 'public/og-image.png' })
await page.setViewportSize({ width: 180, height: 180 })
await page.setContent(`<html><body style="margin:0;width:180px;height:180px">${favicon.replace('<svg ', '<svg width="180" height="180" ')}</body></html>`)
await page.screenshot({ path: 'public/icons/apple-touch-icon.png' })
await browser.close()
console.log('generated og-image.png and apple-touch-icon.png')

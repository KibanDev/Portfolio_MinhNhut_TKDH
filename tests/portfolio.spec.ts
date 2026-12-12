import { expect, test } from '@playwright/test'

/** On small screens the language/theme controls live in the mobile menu. */
async function control(page: import('@playwright/test').Page, name: string, isMobile: boolean) {
  if (isMobile && !(await page.locator('#mobile-menu').isVisible()))
    await page.getByRole('button', { name: /^(Open menu|Mở menu)$/ }).click()
  return page.getByRole('button', { name }).locator('visible=true').first()
}

/** Navigate and wait until the prerendered page has hydrated (clicks before that are not handled yet). */
async function open(page: import('@playwright/test').Page, path: string) {
  const res = await page.goto(path)
  await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
  return res
}

/** Reload and wait for hydration again. */
async function reload(page: import('@playwright/test').Page) {
  await page.reload()
  await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
}

test.beforeEach(async ({ context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
})

for (const path of ['/projects/fire-detection', '/projects/license-plate']) {
  test(`prerendered ${path} hydrates without errors`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    const res = await open(page, path)
    expect(await res!.text()).toContain('data-prerendered')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.waitForLoadState('networkidle')
    expect(errors).toEqual([])
  })
}

test('home renders without console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await open(page, '/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('MINH NHUT')
  for (const id of ['about', 'skills', 'projects', 'education', 'github', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
  await page.waitForLoadState('networkidle')
  expect(errors).toEqual([])
})

test('language switch persists across reloads', async ({ page, isMobile }) => {
  await open(page, '/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await (await control(page, 'Chuyển sang tiếng Việt', isMobile)).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
  await expect(page.locator('#about h2')).toHaveText('Biến hình ảnh thành quyết định.')
  await reload(page)
  await expect(page.locator('#about h2')).toHaveText('Biến hình ảnh thành quyết định.')
  await (await control(page, 'Switch to English', isMobile)).click()
  await expect(page.locator('#about h2')).toHaveText('Turning images into decisions.')
})

test('theme toggle switches and persists', async ({ page, isMobile }) => {
  await open(page, '/')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await (await control(page, 'Toggle color theme', isMobile)).click()
  await expect(page.locator('html')).toHaveClass(/light/)
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
  expect(bg).toBe('rgb(246, 248, 251)')
  await reload(page)
  await expect(page.locator('html')).toHaveClass(/light/)
})

test('navigation scrolls to sections and highlights active link', async ({ page, isMobile }) => {
  await open(page, '/')
  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
  const nav = page.getByRole('navigation', { name: 'Primary navigation' }).locator('visible=true')
  await nav.getByRole('link', { name: /Projects/ }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.locator('#projects')).toBeInViewport()
  if (!isMobile)
    await expect(nav.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'location')
})

test('project details pages open and render all sections', async ({ page }) => {
  await open(page, '/')
  await page.locator('#projects').getByRole('link', { name: 'Project details' }).first().click()
  await expect(page).toHaveURL(/\/projects\/fire-detection$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fire Detection and Early Warning System')
  for (const h of [
    'Problem Statement',
    'System Architecture',
    'Dataset Overview',
    'Evaluation Metrics',
    'Future Improvements',
  ]) {
    await expect(page.getByRole('heading', { name: h })).toBeVisible()
  }
  await page.getByRole('link', { name: /Automatic License Plate Recognition System/ }).click()
  await expect(page).toHaveURL(/\/projects\/license-plate$/)
  await expect(page.getByText('89.64%').first()).toBeVisible()
  await reload(page) // deep link works on the static server
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Automatic License Plate Recognition System',
  )
  await page.getByRole('link', { name: 'Back to projects' }).click()
  await expect(page.locator('#projects')).toBeInViewport()
})

test('unknown routes show 404', async ({ page }) => {
  await open(page, '/does-not-exist')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await open(page, '/projects/nope')
  await expect(page.getByRole('heading', { name: 'Project not found' })).toBeVisible()
})

test('contact actions: copy, mailto, tel, github', async ({ page, browserName }) => {
  await open(page, '/#contact')
  const contact = page.locator('#contact')
  await contact.getByRole('button', { name: 'Copy Email' }).click()
  await expect(page.locator('#toast')).toContainText('Email copied')
  if (browserName === 'chromium')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('mnhut.dark@gmail.com')
  await contact.getByRole('button', { name: 'Copy Phone' }).click()
  await expect(page.locator('#toast')).toContainText('Phone number copied')
  await expect(contact.getByRole('link', { name: 'Send Email' })).toHaveAttribute(
    'href',
    'mailto:mnhut.dark@gmail.com',
  )
  await expect(contact.getByRole('link', { name: '0939 718 578' })).toHaveAttribute(
    'href',
    'tel:+84939718578',
  )
  const gh = contact.getByRole('link', { name: 'Open GitHub' })
  await expect(gh).toHaveAttribute('href', 'https://github.com/KibanDev')
  await expect(gh).toHaveAttribute('rel', /noopener/)
})

test('download CV shows notice while no CV is configured', async ({ page }) => {
  await open(page, '/')
  await page.locator('#home').getByRole('button', { name: 'Download CV' }).click()
  await expect(page.locator('#toast')).toContainText('CV is being updated')
})

test('images load and internal assets resolve', async ({ page, request }) => {
  await open(page, '/')
  const avatar = page.getByRole('img', { name: 'Portrait of Do Minh Nhut' })
  await expect(avatar).toBeVisible()
  expect(await avatar.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  for (const path of [
    '/favicon.svg',
    '/og-image.png',
    '/robots.txt',
    '/sitemap.xml',
    '/icons/apple-touch-icon.png',
  ]) {
    expect((await request.get(path)).status(), path).toBe(200)
  }
})

test('every link has a valid target and no placeholder hrefs', async ({ page }) => {
  await open(page, '/')
  const hrefs = await page.locator('a').evaluateAll((as) => as.map((a) => a.getAttribute('href') ?? ''))
  for (const href of hrefs) expect(href, 'link href').not.toMatch(/^(#|javascript:)?$/)
})

test('mobile menu opens and closes with Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile)
  await open(page, '/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.locator('#mobile-menu')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('#mobile-menu')).toBeHidden()
})

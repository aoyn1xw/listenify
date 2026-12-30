import { expect, test } from '@playwright/test'

test('production assets, SEO and downloads work under the Pages subpath', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })

  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your music,on repeat.')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://dylans2010.github.io/listenify/')
  const preview = await page.locator('meta[property="og:image"]').getAttribute('content')
  expect(preview).toBe('https://dylans2010.github.io/listenify/assets/listenify-social.jpg')
  expect((await page.request.get('./assets/listenify-social.jpg')).ok()).toBe(true)

  await page.getByRole('link', { name: 'Get Listenify' }).last().click()
  await expect(page).toHaveURL(/#download$/)
  const ios = page.getByRole('article', { name: 'iPhone & iPad' })
  const mac = page.getByRole('article', { name: 'Mac' })
  await expect(ios.getByText('iOS or iPadOS 26+')).toBeVisible()
  await expect(ios.getByText('requires signing', { exact: false })).toBeVisible()
  await expect(mac.getByText('macOS 26+')).toBeVisible()
  await expect(ios.getByRole('link', { name: 'Download iPhone & iPad IPA' })).toHaveAttribute('href',
    'https://github.com/dylans2010/Opentune/releases/download/v2.0.2/Listenify-2.0.2.ipa')
  await expect(mac.getByRole('link', { name: 'Download Mac ZIP' })).toHaveAttribute('href',
    'https://github.com/dylans2010/Opentune/releases/download/v2.0.2/Listenify-2.0.2-macOS.zip')
  await page.getByRole('link', { name: 'Mac installation' }).click()
  await expect(page).toHaveURL(/#install-mac$/)
  expect(errors).toEqual([])
})

test('mobile menu follows keyboard focus and the reduced-motion preference', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.focus()
  await page.keyboard.press('Space')
  const close = page.getByRole('button', { name: 'Close' })
  await expect(close).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Features' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Enter')
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Get Listenify' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#download')).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})

test('a release link is available with JavaScript disabled', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false })
  try {
    await page.goto('./')
    await expect(page.getByRole('link', { name: 'View Listenify releases on GitHub' })).toHaveAttribute('href',
      'https://github.com/dylans2010/Opentune/releases')
  } finally {
    await page.close()
  }
})

test('icon previews, feature details and section layouts stay usable across viewport widths', async ({ page }) => {
  for (const width of [320, 390, 700, 701, 768, 940, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('./')
    const clipped = await page.locator('main :is(h1, h2, h3, a, button, .hero-media)').evaluateAll(elements => {
      const viewport = document.documentElement.clientWidth
      return elements.flatMap(element => {
        if (!element.getClientRects().length) return []
        const { left, right } = element.getBoundingClientRect()
        return left < -1 || right > viewport + 1 || element.scrollWidth > element.clientWidth + 2 && getComputedStyle(element).display !== 'inline'
          ? [element.textContent?.trim() || element.className]
          : []
      })
    })
    expect(clipped, `Visible content outside its layout at ${width}px`).toEqual([])
  }

  const aurora = page.getByRole('button', { name: 'Aurora' })
  await aurora.focus()
  await page.keyboard.press('Enter')
  await expect(aurora).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('Previewing Aurora.')).toBeVisible()
  await page.getByText('More ways to listen').click()
  await expect(page.getByText('Library and playlists')).toBeVisible()
})

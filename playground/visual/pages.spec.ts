import { expect, test } from '@playwright/test'

// One page per kind of screen. Add a page only when none of these shows the change you worry about.
const pages = [
  { id: 'colors', height: 2300 },
  { id: 'table', height: 900 },
  { id: 'dashboard', height: 1100 },
  { id: 'form', height: 900 },
  { id: 'detail', height: 900 },
  { id: 'sectioned', height: 900 },
]

for (const { id, height } of pages) {
  for (const theme of ['light', 'dark']) {
    test(`${id} ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height })
      await page.clock.setFixedTime(new Date('2026-01-15T12:00:00Z'))
      // Demos draw random metrics; a fixed sequence keeps the picture the same on every run.
      await page.addInitScript(() => {
        let seed = 1
        Math.random = () => {
          seed = (seed * 16807) % 2147483647
          return seed / 2147483647
        }
      })

      await page.goto(`/sidebar/${id}`)
      await expect(page).toHaveURL(new RegExp(`/sidebar/${id}$`))
      if (theme === 'dark') await page.locator('button:has(.lucide-moon)').click()
      await expect(page.locator('html')).toHaveClass(
        theme === 'dark' ? /\bdark\b/ : /^(?!.*\bdark\b)/,
      )
      await page.mouse.move(0, 0)
      await page.evaluate(() => document.fonts.ready)

      await expect(page).toHaveScreenshot(`${id}-${theme}.png`)
    })
  }
}

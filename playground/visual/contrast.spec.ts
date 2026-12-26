import { expect, test } from '@playwright/test'

// Token tests cannot see opacity, or a fill colour used as text. This measures the text on screen.
const pages = [
  'table',
  'dashboard',
  'form',
  'form-stacked',
  'detail',
  'sectioned',
  'login',
  'panel',
  'list-detail',
  'browse',
  'workbench-panel-editor',
  'colors',
  'kubernetes-workspace-guide',
  'databody-managed-table-guide/new',
]

for (const id of pages) {
  for (const theme of ['light', 'dark']) {
    test(`text contrast: ${id} ${theme}`, async ({ page }) => {
      await page.goto(`/sidebar/${id}`)
      await expect(page).toHaveURL(new RegExp(`/sidebar/${id}$`))
      if (theme === 'dark') await page.locator('button:has(.lucide-moon)').click()
      await expect(page.locator('main').first()).toBeVisible()
      await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' })
      await page.waitForTimeout(600)

      const texts = await page.evaluate(measureTexts)
      expect(texts.length).toBeGreaterThan(20)
      // 4.5:1 is WCAG AA. It is lenient on dark surfaces, so Lc 45 is checked as well.
      expect(texts.filter(({ ratio, lc }) => ratio < 4.5 || lc < 45)).toEqual([])
    })
  }
}

/** Runs in the page: contrast of every enabled text against the backgrounds painted behind it. */
function measureTexts() {
  type Rgb = number[]
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  const read = (color: string): Rgb => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return [r, g, b, a / 255]
  }
  const over = (top: Rgb, bottom: Rgb) =>
    [0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3]))
  const weigh = (rgb: Rgb, linear: (v: number) => number) =>
    0.2126 * linear(rgb[0] / 255) + 0.7152 * linear(rgb[1] / 255) + 0.0722 * linear(rgb[2] / 255)
  const wcag = (a: Rgb, b: Rgb) => {
    const [x, y] = [a, b].map((c) =>
      weigh(c, (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)),
    )
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
  }
  // Same APCA formula as src/lib/contrast.ts, without the sign.
  const apca = (text: Rgb, background: Rgb) => {
    const [t, b] = [text, background].map((c) => {
      const y = weigh(c, (v) => v ** 2.4)
      return y >= 0.022 ? y : y + (0.022 - y) ** 1.414
    })
    const contrast = b > t ? b ** 0.56 - t ** 0.57 : t ** 0.62 - b ** 0.65
    return Math.max(0, contrast * 1.14 - 0.027) * 100
  }

  const results: { text: string; ratio: number; lc: number }[] = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent?.trim()
    const element = walker.currentNode.parentElement
    if (!text || !element || element.closest('script, style, noscript, :disabled, [data-disabled]'))
      continue
    const { width, height } = element.getBoundingClientRect()
    const style = getComputedStyle(element)
    if (width < 3 || height < 3 || style.visibility === 'hidden') continue

    let opacity = 1
    const layers: string[] = []
    for (let node: Element | null = element; node; node = node.parentElement) {
      const nodeStyle = getComputedStyle(node)
      opacity *= Number(nodeStyle.opacity)
      layers.unshift(nodeStyle.backgroundColor)
    }
    // Shown on hover only.
    if (opacity < 0.05) continue
    const background = layers.reduce((below, layer) => over(read(layer), below), [255, 255, 255])
    const color = read(style.color)
    color[3] *= opacity
    const painted = over(color, background)
    results.push({
      text: text.slice(0, 40),
      ratio: Math.round(wcag(painted, background) * 100) / 100,
      lc: Math.round(apca(painted, background)),
    })
  }
  return results
}

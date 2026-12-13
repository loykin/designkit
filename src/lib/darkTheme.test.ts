import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { apcaContrast, srgbToOklch, wcagContrast, type OklchColor } from './contrast'
import {
  buildDarkPalette,
  DARK_TEXT_CONTRAST,
  formatOklch,
  PUBLISHED_DARK_TOKENS,
  type DarkPalette,
  type DarkTokenName,
} from './darkTheme'

const hex = (value: string): OklchColor => {
  const n = Number.parseInt(value.slice(1), 16)
  return srgbToOklch(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

function darkBlock(path: string) {
  const css = readFileSync(resolve(__dirname, path), 'utf8')
  const block = css.match(/\n\.dark \{([^}]*)\}/)?.[1]
  if (!block) throw new Error(`no .dark block in ${path}`)
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  )
}

describe('apcaContrast', () => {
  it.each([
    ['#000000', '#ffffff', 106.04],
    ['#ffffff', '#000000', -107.88],
    ['#888888', '#ffffff', 63.06],
    ['#ffffff', '#888888', -68.54],
  ])('%s on %s', (text, background, lc) => {
    expect(apcaContrast(hex(text), hex(background))).toBeCloseTo(lc, 0)
  })
})

describe('CSS copies of the neutral dark palette', () => {
  const neutral = buildDarkPalette(0, 0)

  it('src/styles/index.css .dark equals the generator', () => {
    const block = darkBlock('../styles/index.css')
    for (const name of PUBLISHED_DARK_TOKENS) {
      expect({ name, value: block[`--designkit-${name}`] }).toEqual({
        name,
        value: formatOklch(neutral[name]),
      })
    }
  })

  it('playground/src/index.css .dark equals the generator', () => {
    const block = darkBlock('../../playground/src/index.css')
    for (const [name, color] of Object.entries(neutral)) {
      expect({ name, value: block[`--${name}`] }).toEqual({ name, value: formatOklch(color) })
    }
  })
})

describe('buildDarkPalette', () => {
  const hues = [0, 120, 220, 280, 359.9]
  const chromas = [0, 0.01, 0.15, 0.3]
  const cases = hues.flatMap((h) => chromas.map((c) => [h, c] as const))

  const lc = (p: DarkPalette, text: DarkTokenName, bg: DarkTokenName) =>
    Math.abs(apcaContrast(p[text], p[bg]))
  const ratio = (p: DarkPalette, a: DarkTokenName, b: DarkTokenName) => wcagContrast(p[a], p[b])

  it.each(cases)('body text reads at |Lc| 85–95 and WCAG ≥ 7 (hue %s, chroma %s)', (h, c) => {
    const p = buildDarkPalette(h, c)
    const pairs: [DarkTokenName, DarkTokenName][] = [
      ['foreground', 'background'],
      ['foreground', 'card'],
      ['foreground', 'muted'],
      ['card-foreground', 'card'],
      ['popover-foreground', 'popover'],
      ['secondary-foreground', 'secondary'],
      ['accent-foreground', 'accent'],
      ['sidebar-accent-foreground', 'sidebar-accent'],
    ]
    for (const [text, bg] of pairs) {
      const value = lc(p, text, bg)
      expect({ text, bg, ok: value >= 85 && value <= 95 && ratio(p, text, bg) >= 7 }).toEqual({
        text,
        bg,
        ok: true,
      })
    }
  })

  it.each(cases)('muted and sidebar text meet their targets (hue %s, chroma %s)', (h, c) => {
    const p = buildDarkPalette(h, c)
    for (const bg of ['background', 'card', 'muted'] as const) {
      const ok =
        lc(p, 'muted-foreground', bg) >= 60 &&
        ratio(p, 'muted-foreground', bg) >= DARK_TEXT_CONTRAST.muted.wcag
      expect({ bg, ok }).toEqual({ bg, ok: true })
    }
    expect(lc(p, 'sidebar-foreground', 'sidebar')).toBeGreaterThanOrEqual(
      DARK_TEXT_CONTRAST.sidebar.lc,
    )
  })

  it.each(cases)('surfaces stay layered and borders stay visible (hue %s, chroma %s)', (h, c) => {
    const p = buildDarkPalette(h, c)
    const order: DarkTokenName[] = ['sidebar', 'background', 'card', 'muted']
    for (let i = 1; i < order.length; i += 1) {
      const step = p[order[i]].l - p[order[i - 1]].l
      expect({ pair: `${order[i - 1]}→${order[i]}`, ok: step >= 0.0149 }).toEqual({
        pair: `${order[i - 1]}→${order[i]}`,
        ok: true,
      })
    }
    expect(p.card.l - p.sidebar.l).toBeGreaterThanOrEqual(0.04)
    expect(ratio(p, 'border', 'card')).toBeGreaterThanOrEqual(1.4)
  })
})

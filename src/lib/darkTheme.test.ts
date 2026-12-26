import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { apcaContrast, srgbToOklch, wcagContrast, type OklchColor } from './contrast'
import {
  buildDarkAccentScale,
  buildDarkPalette,
  buildDarkPrimary,
  DARK_NEUTRAL_SCALE,
  formatOklch,
  PUBLISHED_DARK_TOKENS,
  SCALE_STEP_USES,
  type DarkTokenName,
} from './darkTheme'

const hex = (value: string): OklchColor => {
  const n = Number.parseInt(value.slice(1), 16)
  return srgbToOklch(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

function darkBlock(path: string) {
  const css = readFileSync(resolve(__dirname, path), 'utf8')
  const block = css.match(/\n\s*\.dark \{([^}]*)\}/)?.[1]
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

describe('CSS copies of the dark palette', () => {
  const neutral = buildDarkPalette()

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

describe('neutral scale contract', () => {
  const at = (position: number) => DARK_NEUTRAL_SCALE[position - 1]
  const lc = (text: number, bg: number) => Math.abs(apcaContrast(at(text), at(bg)))

  it('has one use per step and gets lighter with every step', () => {
    expect(DARK_NEUTRAL_SCALE).toHaveLength(SCALE_STEP_USES.length)
    for (let i = 1; i < DARK_NEUTRAL_SCALE.length; i += 1) {
      expect(DARK_NEUTRAL_SCALE[i].l).toBeGreaterThan(DARK_NEUTRAL_SCALE[i - 1].l)
    }
  })

  it('stays one hue family', () => {
    for (const { h } of DARK_NEUTRAL_SCALE) {
      expect(h).toBeGreaterThanOrEqual(245)
      expect(h).toBeLessThanOrEqual(290)
    }
  })

  it('keeps 14px body text between Lc 80 and Lc 90 on every text surface', () => {
    for (const surface of [1, 2, 3, 4]) {
      expect(lc(12, surface)).toBeGreaterThanOrEqual(80)
      expect(lc(12, surface)).toBeLessThanOrEqual(90)
    }
  })

  it('keeps secondary text at Lc 60 on page and card, and clearly below body text', () => {
    for (const surface of [1, 2]) {
      expect(lc(11, surface)).toBeGreaterThanOrEqual(60)
      expect(lc(12, surface) - lc(11, surface)).toBeGreaterThanOrEqual(24)
    }
  })

  it.each([3, 4])('keeps text readable on fill step %s', (fill) => {
    expect(wcagContrast(at(12), at(fill))).toBeGreaterThanOrEqual(7)
    expect(wcagContrast(at(11), at(fill))).toBeGreaterThanOrEqual(4.5)
  })
})

describe('dark token roles', () => {
  it('raises each layer above the one it sits on', () => {
    const p = buildDarkPalette()
    const order: DarkTokenName[] = ['background', 'card', 'popover', 'accent', 'border', 'input']
    for (let i = 1; i < order.length; i += 1) {
      expect(p[order[i]].l).toBeGreaterThan(p[order[i - 1]].l)
    }
  })

  const hues = Array.from({ length: 24 }, (_, i) => i * 15)
  const chromas = [0, 0.05, 0.15, 0.3]
  const cases = hues.flatMap((h) => chromas.map((c) => [h, c] as const))

  it.each(cases)('keeps the accent readable (hue %s, chroma %s)', (h, c) => {
    const p = buildDarkPalette()
    const primary = buildDarkPrimary(h, c)
    expect(wcagContrast(primary['primary-foreground'], primary.primary)).toBeGreaterThanOrEqual(4.5)
    expect(wcagContrast(primary.primary, p.card)).toBeGreaterThanOrEqual(4.5)
    expect(wcagContrast(primary.ring, p.card)).toBeGreaterThanOrEqual(3)
    expect(Math.abs(apcaContrast(primary.link, p.card))).toBeGreaterThanOrEqual(55)
    expect(buildDarkAccentScale(h, c)).toHaveLength(SCALE_STEP_USES.length)
  })
})

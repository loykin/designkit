import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { apcaContrast, wcagContrast, type OklchColor } from '@/lib/contrast'

const css = readFileSync(resolve(__dirname, 'index.css'), 'utf8')

function readBlock(selector: string) {
  const start = css.indexOf(`\n  ${selector} {\n    --designkit`)
  const block = css.slice(start, css.indexOf('\n  }', start))
  return Object.fromEntries(
    [...block.matchAll(/--designkit-([\w-]+):\s*oklch\(([\d.]+) ([\d.]+) ([\d.]+)\);/g)].map(
      ([, name, l, c, h]): [string, OklchColor] => [name, { l: +l, c: +c, h: +h }],
    ),
  )
}

const light = readBlock(':root')
const themes = { light, dark: { ...light, ...readBlock('.dark') } }

describe.each(Object.entries(themes))('status and chart colours (%s)', (_theme, tokens) => {
  it.each(['success', 'warning', 'info', 'destructive'])('%s text is readable', (name) => {
    // Text uses the hue of Radix step 11, darkened in light mode to reach 4.5:1 on its own fill.
    expect(wcagContrast(tokens[name], tokens.card)).toBeGreaterThanOrEqual(4.5)
    expect(wcagContrast(tokens[name], tokens[`${name}-muted`])).toBeGreaterThanOrEqual(4.5)
    expect(Math.abs(apcaContrast(tokens[name], tokens[`${name}-muted`]))).toBeGreaterThanOrEqual(55)
  })

  it('keeps secondary text readable on every grey surface', () => {
    for (const surface of ['background', 'card', 'secondary', 'muted', 'accent']) {
      expect(wcagContrast(tokens['muted-foreground'], tokens[surface])).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each([1, 2, 3, 4, 5])('chart-%s stands out from a card', (slot) => {
    // Orange is 2.97:1 on white; charts pair it with a legend.
    expect(wcagContrast(tokens[`chart-${slot}`], tokens.card)).toBeGreaterThanOrEqual(2.9)
  })
})

it('keeps macOS from thickening text', () => {
  expect(css).toContain('-webkit-font-smoothing: antialiased')
})

it('keeps default tokens in the base layer so useStyleInjector can override them', () => {
  const defaults = css.slice(css.indexOf('/* Defaults.'))
  expect(defaults).toMatch(/^\/\*[^]*?\*\/\n@layer base \{\n {2}:root \{\n {4}--designkit-radius/)
  expect(css).not.toMatch(/\n(:root|\.dark) \{\n {2}--(designkit-|primary)/)
})

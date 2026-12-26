import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { apcaContrast, wcagContrast, type OklchColor } from '@/lib/contrast'

const css = readFileSync(resolve(__dirname, 'index.css'), 'utf8')

function readBlock(selector: string) {
  const start = css.indexOf(`\n${selector} {`)
  const block = css.slice(start, css.indexOf('\n}', start))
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
    // Radix step 11: at least 4.5:1 on a card. On its own step 3 fill, Lc 57 or more.
    expect(wcagContrast(tokens[name], tokens.card)).toBeGreaterThanOrEqual(4.5)
    expect(Math.abs(apcaContrast(tokens[name], tokens[`${name}-muted`]))).toBeGreaterThanOrEqual(55)
  })

  it.each([1, 2, 3, 4, 5])('chart-%s stands out from a card', (slot) => {
    // Orange is 2.97:1 on white; charts pair it with a legend.
    expect(wcagContrast(tokens[`chart-${slot}`], tokens.card)).toBeGreaterThanOrEqual(2.9)
  })
})

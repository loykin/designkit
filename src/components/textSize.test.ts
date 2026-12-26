import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// The shadcn primitives in ui/ are not edited, so they are not held to these rules.
const files = readdirSync(resolve(__dirname), { recursive: true, encoding: 'utf8' }).filter(
  (file) => file.endsWith('.tsx') && !/^ui[\\/]/.test(file),
)
const matches = (pattern: RegExp) =>
  files.flatMap((file) =>
    [...readFileSync(join(__dirname, file), 'utf8').matchAll(pattern)].map(
      ([text]) => `${file}: ${text.trim()}`,
    ),
  )

describe('text size rules', () => {
  it('finds the component files', () => expect(files.length).toBeGreaterThan(10))

  it('uses no text below 12px', () => {
    expect(matches(/text-\[(?:\d|1[01])(?:\.\d+)?px\]/g)).toEqual([])
  })

  it('writes descriptions and field messages at 14px', () => {
    expect(
      matches(/text-xs[^"'`>]*["'`][^>]*>\s*\{(?:\w+\.)?(?:description|helperText|error)\}/g),
    ).toEqual([])
  })
})

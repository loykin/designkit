import type { OklchColor } from './contrast'

/** A 12-step colour scale; index 0 is step 1. */
export type ColorScale = readonly OklchColor[]

/** What each step is for. A token takes its colour from the step with its use, never from a new value. */
export const SCALE_STEP_USES = [
  'App background',
  'Card, table and sidebar surface',
  'Popover, muted and secondary fill',
  'Hover and selected fill',
  'Pressed fill',
  'Separator and card border',
  'Input border',
  'Strong border and focus ring',
  'Solid fill',
  'Solid fill, hover',
  'Secondary text',
  'Body text',
] as const

const step = (l: number, c: number, h: number): OklchColor => ({ l, c, h })

/**
 * Radix Colors `slateDark` (MIT), converted to OKLCH. Steps 1 to 10 are as published. The text steps
 * are darker: each is the lowest lightness that keeps its APCA level on every surface text sits on,
 * steps 1 to 4. Step 11 keeps Lc 50 (0.769 in Radix), step 12 keeps Lc 75 (0.949 in Radix).
 * See docs/decisions/0008.
 */
export const DARK_NEUTRAL_SCALE: ColorScale = [
  step(0.179, 0.0041, 286),
  step(0.213, 0.0042, 264),
  step(0.252, 0.0058, 271),
  step(0.283, 0.007, 248),
  step(0.312, 0.0083, 256),
  step(0.347, 0.0103, 254),
  step(0.399, 0.0121, 253),
  step(0.489, 0.0155, 252),
  step(0.537, 0.0153, 262),
  step(0.583, 0.0145, 267),
  step(0.724, 0.0096, 258),
  step(0.862, 0.0029, 265),
]

/** Lightness, and chroma as a share of step 9, of Radix Colors `blueDark`. */
const DARK_ACCENT_STEPS = [
  [0.194, 0.13],
  [0.213, 0.16],
  [0.274, 0.34],
  [0.32, 0.5],
  [0.367, 0.55],
  [0.416, 0.59],
  [0.474, 0.63],
  [0.541, 0.72],
  [0.649, 1],
  [0.688, 0.88],
  [0.764, 0.65],
  [0.907, 0.26],
] as const

/** Peak chroma of `blueDark`. Above it, red and violet hues drop below 4.5:1. */
const MAX_ACCENT_CHROMA = 0.193

/** The accent scale for the configured primary hue; `chroma` is the chroma of step 9. */
export function buildDarkAccentScale(hue: number, chroma: number): ColorScale {
  const peak = Math.min(chroma, MAX_ACCENT_CHROMA)
  return DARK_ACCENT_STEPS.map(([l, share]) => step(l, peak * share, hue))
}

/** Step of the neutral scale behind each dark token. */
export const DARK_NEUTRAL_ROLES = {
  background: 1,
  foreground: 12,
  card: 2,
  'card-foreground': 12,
  popover: 3,
  'popover-foreground': 12,
  secondary: 3,
  'secondary-foreground': 12,
  muted: 3,
  'muted-foreground': 11,
  accent: 4,
  'accent-foreground': 12,
  border: 6,
  input: 7,
  sidebar: 2,
  'sidebar-foreground': 11,
  'sidebar-accent': 4,
  'sidebar-accent-foreground': 12,
  'sidebar-border': 6,
} as const

/** Step of the accent scale behind each dark token. */
export const DARK_ACCENT_ROLES = {
  primary: 9,
  ring: 8,
  'sidebar-primary': 9,
  'sidebar-ring': 8,
} as const

export type DarkTokenName = keyof typeof DARK_NEUTRAL_ROLES
export type DarkPalette = Record<DarkTokenName, OklchColor>
export type DarkPrimaryTokenName =
  keyof typeof DARK_ACCENT_ROLES | 'primary-foreground' | 'sidebar-primary-foreground'

function pickSteps<Name extends string>(scale: ColorScale, roles: Record<Name, number>) {
  return Object.fromEntries(
    Object.entries<number>(roles).map(([name, position]) => [name, scale[position - 1]]),
  ) as Record<Name, OklchColor>
}

/** Surfaces, borders and text. The same for every primary hue. */
export function buildDarkPalette(): DarkPalette {
  return pickSteps(DARK_NEUTRAL_SCALE, DARK_NEUTRAL_ROLES)
}

/** Accent tokens. Step 9 is too light for white text at AA, so solid fills carry neutral step 1. */
export function buildDarkPrimary(
  hue: number,
  chroma: number,
): Record<DarkPrimaryTokenName, OklchColor> {
  const onSolid = DARK_NEUTRAL_SCALE[0]
  return {
    ...pickSteps(buildDarkAccentScale(hue, chroma), DARK_ACCENT_ROLES),
    'primary-foreground': onSolid,
    'sidebar-primary-foreground': onSolid,
  }
}

export function formatOklch({ l, c, h }: OklchColor) {
  return `oklch(${l.toFixed(3)} ${c === 0 ? 0 : c.toFixed(4)} ${c === 0 ? 0 : h})`
}

/** Tokens with a `--designkit-*` default in the published stylesheet. */
export const PUBLISHED_DARK_TOKENS = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'border',
  'input',
] as const satisfies readonly DarkTokenName[]

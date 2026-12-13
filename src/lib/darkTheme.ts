import { apcaContrast, wcagContrast, type OklchColor } from './contrast'

/**
 * Dark surface lightness, shared by every hue. Matches the Pharos dark table so
 * DesignKit defaults and Pharos render the same layers.
 */
export const DARK_SURFACE_LIGHTNESS = {
  sidebar: 0.165,
  background: 0.2,
  card: 0.225,
  muted: 0.27,
  border: 0.34,
} as const

/** Target |Lc| per text role; WCAG 2 ratios stay as a floor. */
export const DARK_TEXT_CONTRAST = {
  body: { lc: 90, wcag: 7 },
  sidebar: { lc: 85, wcag: 7 },
  muted: { lc: 65, wcag: 4.8 },
} as const

const SIDEBAR_ACCENT_STEP = 0.65
/** Keeps the target after rounding the lightness to three decimals. */
const ROUNDING_MARGIN = 0.5

export type DarkTokenName =
  | 'background'
  | 'foreground'
  | 'card'
  | 'card-foreground'
  | 'popover'
  | 'popover-foreground'
  | 'secondary'
  | 'secondary-foreground'
  | 'muted'
  | 'muted-foreground'
  | 'accent'
  | 'accent-foreground'
  | 'border'
  | 'input'
  | 'sidebar'
  | 'sidebar-foreground'
  | 'sidebar-accent'
  | 'sidebar-accent-foreground'
  | 'sidebar-border'

export type DarkPalette = Record<DarkTokenName, OklchColor>

/** Lowest lightness that reaches both the APCA target and the WCAG floor on `background`. */
function darkTextColor(
  hue: number,
  chroma: number,
  background: OklchColor,
  role: keyof typeof DARK_TEXT_CONTRAST,
): OklchColor {
  const { lc, wcag } = DARK_TEXT_CONTRAST[role]
  const passes = (l: number) => {
    const text = { l: round3(l), c: chroma, h: hue }
    return (
      Math.abs(apcaContrast(text, background)) >= lc + ROUNDING_MARGIN &&
      wcagContrast(text, background) >= wcag
    )
  }
  let low = background.l
  let high = 1
  for (let i = 0; i < 24; i += 1) {
    const mid = (low + high) / 2
    if (passes(mid)) high = mid
    else low = mid
  }
  let l = round3(high)
  while (!passes(l) && l < 1) l = round3(l + 0.001)
  return { l, c: chroma, h: hue }
}

const round3 = (v: number) => Math.round(v * 1000) / 1000

/**
 * Builds the dark palette from the primary hue. Surfaces take a fixed lightness
 * and a small share of the primary chroma; text is solved per surface.
 */
export function buildDarkPalette(primaryHue: number, primaryChroma: number): DarkPalette {
  const tint = (l: number, factor: number): OklchColor => ({
    l,
    c: Number((primaryChroma * factor).toFixed(4)),
    h: primaryHue,
  })
  const text = (bg: OklchColor, role: keyof typeof DARK_TEXT_CONTRAST) =>
    darkTextColor(primaryHue, Number((primaryChroma * 0.02).toFixed(4)), bg, role)

  const S = DARK_SURFACE_LIGHTNESS
  const background = tint(S.background, 0.02)
  const card = tint(S.card, 0.02)
  const muted = tint(S.muted, 0.03)
  const secondary = tint(S.muted, 0.02)
  const accent = tint(S.muted, 0.04)
  const sidebar = tint(S.sidebar, 0.02)
  const sidebarAccent = tint(round3(S.sidebar + (S.muted - S.sidebar) * SIDEBAR_ACCENT_STEP), 0.04)
  const border = tint(S.border, 0.06)

  return {
    background,
    foreground: text(background, 'body'),
    card,
    'card-foreground': text(card, 'body'),
    popover: card,
    'popover-foreground': text(card, 'body'),
    secondary,
    'secondary-foreground': text(secondary, 'body'),
    muted,
    'muted-foreground': text(muted, 'muted'),
    accent,
    'accent-foreground': text(accent, 'body'),
    border,
    input: border,
    sidebar,
    'sidebar-foreground': text(sidebar, 'sidebar'),
    'sidebar-accent': sidebarAccent,
    'sidebar-accent-foreground': text(sidebarAccent, 'body'),
    'sidebar-border': border,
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
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'border',
  'input',
] as const satisfies readonly DarkTokenName[]

import { useEffect } from 'react'
import { useThemeStore } from '@/store/themeStore'
import type { DensityId } from '@/store/types'
import { buildDarkPalette, buildDarkPrimary, formatOklch, PUBLISHED_DARK_TOKENS } from './darkTheme'

const STYLE_ID = 'designkit-vars'

interface DesignTokenInput {
  radius: number
  primaryHue: number
  primaryChroma: number
  fontScale: number
  lineHeight: number
  density?: DensityId
  pagePaddingY?: string
  panelGap?: string
  toolbarHeight?: string
}

type TokenMap = Record<`--${string}`, string | number>

export interface StyleInjectorOptions {
  /**
   * CSS selector that receives the generated DesignKit variables.
   * Defaults to `:root`. Use this when embedding DesignKit inside a scoped host.
   */
  scope?: string
}

function buildTokenMap({
  radius,
  primaryHue,
  primaryChroma,
  fontScale,
  lineHeight,
  density = 'default',
  pagePaddingY,
  panelGap,
  toolbarHeight,
}: DesignTokenInput): TokenMap {
  const densityValues = {
    compact: {
      density: 0.85,
      pagePaddingY: '0.75rem',
      panelGap: '0.75rem',
      toolbarHeight: '2.5rem',
    },
    default: {
      density: 1,
      pagePaddingY: '1rem',
      panelGap: '1rem',
      toolbarHeight: '2.75rem',
    },
    comfortable: {
      density: 1.15,
      pagePaddingY: '1.25rem',
      panelGap: '1.25rem',
      toolbarHeight: '3rem',
    },
  }[density]

  const c = (factor: number) => (primaryChroma * factor).toFixed(4)

  return {
    '--designkit-radius': `${radius}rem`,
    '--radius': `${radius}rem`,
    '--radius-sm': `${(radius * 0.6).toFixed(4)}rem`,
    '--radius-md': `${(radius * 0.8).toFixed(4)}rem`,
    '--radius-lg': `${radius}rem`,
    '--radius-xl': `${(radius * 1.4).toFixed(4)}rem`,
    '--radius-2xl': `${(radius * 1.8).toFixed(4)}rem`,

    // primary — fully controlled
    '--designkit-primary': `oklch(0.52 ${primaryChroma} ${primaryHue})`,
    '--designkit-primary-foreground': 'oklch(0.985 0 0)',
    '--designkit-ring': `oklch(0.50 ${primaryChroma} ${primaryHue})`,
    '--primary': `oklch(0.52 ${primaryChroma} ${primaryHue})`,
    '--primary-foreground': 'oklch(0.985 0 0)',
    '--color-primary': `oklch(0.52 ${primaryChroma} ${primaryHue})`,
    '--color-primary-foreground': 'oklch(0.985 0 0)',
    '--link': `oklch(0.52 ${primaryChroma} ${primaryHue})`,
    '--color-link': `oklch(0.52 ${primaryChroma} ${primaryHue})`,
    '--ring': `oklch(0.50 ${primaryChroma} ${primaryHue})`,
    '--color-ring': `oklch(0.50 ${primaryChroma} ${primaryHue})`,
    '--sidebar-primary': `oklch(0.488 ${primaryChroma} ${primaryHue})`,
    '--color-sidebar-primary': `oklch(0.488 ${primaryChroma} ${primaryHue})`,

    // tonal surface — same hue, heavily reduced chroma
    '--border': `oklch(0.922 ${c(0.04)} ${primaryHue})`,
    '--input': `oklch(0.922 ${c(0.04)} ${primaryHue})`,
    '--muted': `oklch(0.970 ${c(0.02)} ${primaryHue})`,
    '--secondary': `oklch(0.970 ${c(0.02)} ${primaryHue})`,
    '--accent': `oklch(0.970 ${c(0.04)} ${primaryHue})`,
    '--color-border': `oklch(0.922 ${c(0.04)} ${primaryHue})`,
    '--color-input': `oklch(0.922 ${c(0.04)} ${primaryHue})`,
    '--color-muted': `oklch(0.970 ${c(0.02)} ${primaryHue})`,
    '--color-secondary': `oklch(0.970 ${c(0.02)} ${primaryHue})`,
    '--color-accent': `oklch(0.970 ${c(0.04)} ${primaryHue})`,
    '--designkit-border': `oklch(0.922 ${c(0.04)} ${primaryHue})`,
    '--designkit-input': `oklch(0.922 ${c(0.04)} ${primaryHue})`,
    '--designkit-muted': `oklch(0.970 ${c(0.02)} ${primaryHue})`,

    '--designkit-font-scale': fontScale,
    '--designkit-line-height': lineHeight,
    '--designkit-density': densityValues.density,
    '--designkit-page-padding-y': pagePaddingY ?? densityValues.pagePaddingY,
    '--designkit-panel-gap': panelGap ?? densityValues.panelGap,
    '--designkit-toolbar-height': toolbarHeight ?? densityValues.toolbarHeight,
    '--designkit-text-xs': `calc(0.75rem * ${fontScale})`,
    '--designkit-text-sm': `calc(0.875rem * ${fontScale})`,
    '--designkit-text-base': `calc(1rem * ${fontScale})`,
    '--designkit-text-lg': `calc(1.125rem * ${fontScale})`,
    '--designkit-text-xl': `calc(1.25rem * ${fontScale})`,
    '--designkit-leading-xs': `calc(1rem * ${lineHeight})`,
    '--designkit-leading-sm': `calc(1.25rem * ${lineHeight})`,
    '--designkit-leading-base': `calc(1.5rem * ${lineHeight})`,
    '--designkit-leading-lg': `calc(1.75rem * ${lineHeight})`,
    '--designkit-leading-xl': `calc(1.75rem * ${lineHeight})`,
    '--text-xs': 'var(--designkit-text-xs)',
    '--text-sm': 'var(--designkit-text-sm)',
    '--text-base': 'var(--designkit-text-base)',
    '--text-lg': 'var(--designkit-text-lg)',
    '--text-xl': 'var(--designkit-text-xl)',
    '--text-xs--line-height': 'var(--designkit-leading-xs)',
    '--text-sm--line-height': 'var(--designkit-leading-sm)',
    '--text-base--line-height': 'var(--designkit-leading-base)',
    '--text-lg--line-height': 'var(--designkit-leading-lg)',
    '--text-xl--line-height': 'var(--designkit-leading-xl)',
  }
}

function buildDarkTokens(primaryHue: number, primaryChroma: number): TokenMap {
  const palette = buildDarkPalette()
  const primary = buildDarkPrimary(primaryHue, primaryChroma)
  const tokens: TokenMap = {}
  for (const [name, color] of Object.entries({ ...palette, ...primary })) {
    const value = formatOklch(color)
    tokens[`--${name}`] = value
    tokens[`--color-${name}`] = value
  }
  for (const name of PUBLISHED_DARK_TOKENS) {
    tokens[`--designkit-${name}`] = formatOklch(palette[name])
  }
  for (const name of ['primary', 'primary-foreground', 'ring'] as const) {
    tokens[`--designkit-${name}`] = formatOklch(primary[name])
  }
  return tokens
}

function tokenMapToCss(tokens: TokenMap) {
  return Object.entries(tokens)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n')
}

function getScopedTarget(scopeSelector: string) {
  if (scopeSelector === ':root') return document.documentElement
  return document.querySelector<HTMLElement>(scopeSelector)
}

function getDarkSelector(scopeSelector: string) {
  if (scopeSelector === ':root') return '.dark'
  return `${scopeSelector}.dark, .dark ${scopeSelector}`
}

function getLayoutSelector(scopeSelector: string, layoutClassName: string) {
  if (scopeSelector === ':root') return `.${layoutClassName}`
  return `${scopeSelector}.${layoutClassName}, ${scopeSelector} .${layoutClassName}`
}

function getDarkLayoutSelector(scopeSelector: string, layoutClassName: string) {
  if (scopeSelector === ':root') return `.dark .${layoutClassName}`
  return [
    `${scopeSelector}.dark.${layoutClassName}`,
    `${scopeSelector}.dark .${layoutClassName}`,
    `.dark ${scopeSelector}.${layoutClassName}`,
    `.dark ${scopeSelector} .${layoutClassName}`,
  ].join(', ')
}

export function useStyleInjector(options: StyleInjectorOptions = {}) {
  const g = useThemeStore((s) => s.global)
  const ov = useThemeStore((s) => s.overrides)
  const scopeSelector = options.scope?.trim() || ':root'

  useEffect(() => {
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
    if (!el) {
      el = document.createElement('style')
      el.id = STYLE_ID
      document.head.appendChild(el)
    }

    const rootBlock = `${scopeSelector} {\n${tokenMapToCss(buildTokenMap(g))}\n}`
    const darkBlock = `${getDarkSelector(scopeSelector)} {\n${tokenMapToCss(buildDarkTokens(g.primaryHue, g.primaryChroma))}\n}`

    const tmplBlocks = Object.entries(ov)
      .map(([id, o]) => {
        if (
          o.radius === undefined &&
          o.primaryChroma === undefined &&
          o.density === undefined &&
          o.pagePaddingY === undefined &&
          o.panelGap === undefined &&
          o.toolbarHeight === undefined
        )
          return ''
        const tokens = buildTokenMap({
          ...g,
          radius: o.radius ?? g.radius,
          primaryChroma: o.primaryChroma ?? g.primaryChroma,
          density: o.density ?? g.density,
          pagePaddingY: o.pagePaddingY,
          panelGap: o.panelGap,
          toolbarHeight: o.toolbarHeight,
        })
        const layoutClassName = `layout-${id}`
        const darkTokens = buildDarkTokens(g.primaryHue, o.primaryChroma ?? g.primaryChroma)
        return [
          `${getLayoutSelector(scopeSelector, layoutClassName)} {\n${tokenMapToCss(tokens)}\n}`,
          `${getDarkLayoutSelector(scopeSelector, layoutClassName)} {\n${tokenMapToCss(darkTokens)}\n}`,
        ].join('\n\n')
      })
      .filter(Boolean)

    const layerBody = [rootBlock, darkBlock, ...tmplBlocks].join('\n\n')
    el.textContent = `@layer designkit {\n${layerBody}\n}`
  }, [g, ov, scopeSelector])

  useEffect(() => {
    getScopedTarget(scopeSelector)?.classList.toggle('dark', g.darkMode)
  }, [g.darkMode, scopeSelector])

  useEffect(() => {
    const target = getScopedTarget(scopeSelector)
    if (!target) return

    if (g.density === 'default') {
      target.removeAttribute('data-designkit-density')
      return
    }
    target.dataset.designkitDensity = g.density
  }, [g.density, scopeSelector])
}

/** Returns CSS custom properties for a template — used as inline style for external usage */
export function buildTemplateTheme(
  g: {
    radius: number
    primaryHue: number
    primaryChroma: number
    darkMode?: boolean
    density?: DensityId
    fontScale?: number
    lineHeight?: number
  },
  ov: {
    radius?: number
    primaryChroma?: number
    density?: DensityId
    pagePaddingY?: string
    panelGap?: string
    toolbarHeight?: string
  } = {},
): React.CSSProperties {
  const tokens = buildTokenMap({
    radius: ov.radius ?? g.radius,
    primaryHue: g.primaryHue,
    primaryChroma: ov.primaryChroma ?? g.primaryChroma,
    density: ov.density ?? g.density,
    pagePaddingY: ov.pagePaddingY,
    panelGap: ov.panelGap,
    toolbarHeight: ov.toolbarHeight,
    fontScale: g.fontScale ?? 1,
    lineHeight: g.lineHeight ?? 1,
  })

  if (g.darkMode) {
    Object.assign(tokens, buildDarkTokens(g.primaryHue, ov.primaryChroma ?? g.primaryChroma))
  }

  return tokens as React.CSSProperties
}

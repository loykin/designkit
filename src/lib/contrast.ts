export interface OklchColor {
  l: number
  c: number
  h: number
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

function oklchToLinearSrgb({ l, c, h }: OklchColor): [number, number, number] {
  const radians = (h * Math.PI) / 180
  const a = c * Math.cos(radians)
  const b = c * Math.sin(radians)
  const lp = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const mp = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const sp = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    clamp01(4.0767416621 * lp - 3.3077115913 * mp + 0.2309699292 * sp),
    clamp01(-1.2684380046 * lp + 2.6097574011 * mp - 0.3413193965 * sp),
    clamp01(-0.0041960863 * lp - 0.7034186147 * mp + 1.707614701 * sp),
  ]
}

const linearToSrgb = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)

export function srgbToOklch(r: number, g: number, b: number): OklchColor {
  const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)]
  const lp = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const mp = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const sp = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  const l = 0.2104542553 * lp + 0.793617785 * mp - 0.0040720468 * sp
  const a = 1.9779984951 * lp - 2.428592205 * mp + 0.4505937099 * sp
  const bb = 0.0259040371 * lp + 0.7827717662 * mp - 0.808675766 * sp
  return { l, c: Math.hypot(a, bb), h: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360 }
}

function relativeLuminance(color: OklchColor) {
  const [r, g, b] = oklchToLinearSrgb(color)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 2 contrast ratio, 1–21. */
export function wcagContrast(a: OklchColor, b: OklchColor) {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/**
 * APCA 0.0.98G-4g lightness contrast (Lc). Positive: dark text on a light background;
 * negative: light text on a dark background.
 */
export function apcaContrast(text: OklchColor, background: OklchColor) {
  const screenLuminance = (color: OklchColor) => {
    const [r, g, b] = oklchToLinearSrgb(color).map(linearToSrgb)
    return 0.2126729 * r ** 2.4 + 0.7151522 * g ** 2.4 + 0.072175 * b ** 2.4
  }
  const softClamp = (y: number) => (y >= 0.022 ? y : y + (0.022 - y) ** 1.414)
  const textY = softClamp(screenLuminance(text))
  const backgroundY = softClamp(screenLuminance(background))
  if (Math.abs(backgroundY - textY) < 0.0005) return 0
  const contrast =
    backgroundY > textY
      ? (backgroundY ** 0.56 - textY ** 0.57) * 1.14
      : (backgroundY ** 0.65 - textY ** 0.62) * 1.14
  if (Math.abs(contrast) < 0.1) return 0
  return (contrast > 0 ? contrast - 0.027 : contrast + 0.027) * 100
}

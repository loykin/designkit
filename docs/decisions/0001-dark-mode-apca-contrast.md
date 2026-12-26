# 0001. Dark mode uses APCA targets with a WCAG 2 floor, fixed surface lightness and a generated palette

- Status: Superseded by [0006](0006-dark-colour-scales.md)
- Date: 2026-12-13

## Context

The dark defaults solved every text token to exactly WCAG 2 7:1 (body) or about 4.6:1 (secondary) on
near-black surfaces. WCAG 2 ratios overstate contrast near black: a 4.8:1 pair reads at about APCA
Lc 70 on a light surface and Lc 33–40 on a dark one. Measured on the previous defaults:

| Pair | WCAG 2 | APCA Lc |
|---|---|---|
| `foreground` 0.685 on `background` 0.145 | 7.00 | −47 |
| `card-foreground` 0.712 on `card` 0.205 | 7.01 | −51 |
| `muted-foreground` 0.58 on `card` 0.205 | 4.18 | −31 |

APCA asks for Lc 75 minimum (90 preferred) for body text and Lc 60 for other text. The secondary pair
also failed WCAG 2 4.5:1. Surfaces sat at L 0.145–0.205, darker than Grafana, Radix and Material
(L 0.18–0.24), so layer steps vanished under screen glare. The published CSS used a translucent
border while `useStyleInjector` used an opaque L 0.32 border that measured 1.19:1 on `muted`.

Pharos, which consumes DesignKit and sets the shared variables itself, measured the same problem and
adopted the rules below. DesignKit follows the same table so both render the same dark layers.

## Decision

- Dark text targets APCA |Lc| 90 (body), 85 (sidebar) and 65 (secondary), with WCAG 2 7:1 and 4.8:1
  kept as floors. Each token takes the lowest lightness that meets both.
- Dark surfaces take fixed lightness for every hue: sidebar 0.165, background 0.200, card and popover
  0.225, muted, secondary and accent 0.270, borders and inputs 0.340 (opaque). The primary hue tints
  them with a small share of its chroma.
- `buildDarkPalette()` in `src/lib/darkTheme.ts` is the only definition. The `.dark` blocks of the
  published and playground stylesheets are tested copies of its neutral output.
- Light mode is unchanged; it already sits in the reference range (body about Lc 105).

## Alternatives considered

- **Raise the WCAG 2 ratios.** The ratio is still miscalibrated near black, so the gap between body
  and secondary text stays uneven.
- **Keep hand-written dark CSS and fix the values.** The previous CSS and injector had already drifted
  apart; a second definition drifts again.
- **Keep translucent borders.** Their contrast depends on the surface below and cannot be tested.

## Consequences

- Body text reads at about Lc 90, secondary text at Lc 65–68, borders at 1.45:1 on `card`.
- Dark surfaces are lighter than before. Apps that relied on DesignKit's dark defaults see a visible
  change; apps that set their own shared variables (`--background`, `--foreground`, …) are unaffected.
- Opaque borders make shadcn fills such as `dark:bg-input/30` lighter.
- Open: reducing primary chroma in dark mode, and dark tuning of chart and status colours.

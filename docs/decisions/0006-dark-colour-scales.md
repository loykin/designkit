# 0006. Dark colours come from 12-step scales with one use per step

- Status: Accepted
- Date: 2026-12-26
- Supersedes: [0001](0001-dark-mode-apca-contrast.md)

## Context

[0001](0001-dark-mode-apca-contrast.md) solved each dark text token to a contrast target. Every pair
passed, and the screens still looked flat and hard to read:

- Body text read at Lc 90 and secondary text at Lc 67, so labels, navigation and values looked equally
  important. Grafana, GitHub, VS Code and Insomnia measure 41 to 47 for secondary text.
- Surfaces and text were chosen one value at a time. Nothing said which grey a new element should use.
- The primary colour had the light-mode lightness (0.52) in dark mode.

shadcn/ui's dark defaults have related gaps: body text at Lc 104 on card, zero chroma, a white
`--primary`, and no stated use per grey.

Radix Colors, Material, USWDS and Carbon share another method: build a scale per colour, give each step
a use, and map semantic tokens to steps.

## Decision

- The dark neutral scale is Radix Colors `slateDark` as published. Radix documents a use for each of
  its 12 steps, with steps 11 and 12 reaching Lc 60 and Lc 90 on step 2.
- The accent scale keeps the lightness curve and relative chroma of Radix `blueDark` and takes its hue
  and peak chroma from the configured primary, capped at `blueDark`'s peak (0.193). Above the cap, red
  and violet fills drop below 4.5:1.
- Semantic tokens map to a step number. A token never holds a colour that is not in a scale.
- The neutral scale is the same for every primary hue, so a shell and the templates inside it match.
- Solid accent fills carry dark text (neutral step 1). Step 9 with white text is about 3.3:1.
- Status colours use steps 11 and 3 of Radix `green`, `amber`, `red` and `blue`. Chart series use steps
  9 and 10 of `blue`, `orange`, `teal`, `violet` and `pink`, in an order checked for colour blindness.
  Both have light and dark values and ignore the primary hue.
- Existing light values are unchanged.

## Alternatives considered

- **Tune the 0001 values.** Fixes today's screens and leaves the next token to be guessed again.
- **Material tonal palettes.** A tone difference guarantees contrast, but the roles are Material's and
  map poorly to shadcn token names.
- **Our own 12 steps.** Needs the design validation that Radix has already done.

## Consequences

- Secondary text drops from Lc 67 to 60 and body rises from 90 to 95, on card. The gap grows from 23
  to 35.
- Body text is brighter than Grafana's (Lc 75). If it reads as harsh, change the role mapping or the
  scale in a new decision, not a single token.
- Accent chroma can exceed sRGB for some hues; browsers then reduce it.
- Status badge text in light mode is about 4.2:1 on its tint (Lc 61 to 66), below WCAG AA 4.5:1. This
  is Radix's own pairing.
- ChartKit draws the trend arrow of a stat with its own green and red.

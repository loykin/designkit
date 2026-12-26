# Theming and colour rules

> Read this when: changing a colour token in `src/styles/index.css` or `playground/src/index.css`,
> `src/lib/darkTheme.ts`, `src/lib/styleInjector.ts`, or any colour class in `src/`.
> Parent: [styling.md](styling.md)

## Dark colours come from two scales

`src/lib/darkTheme.ts` holds a neutral scale (Radix `slateDark`, with a darker step 12) and an accent scale built from the
configured primary hue. Each has 12 steps, and each step has one use.

| Step | Use | Neutral tokens | Accent tokens |
|---|---|---|---|
| 1 | App background | `background` | text on solid fills uses neutral 1 |
| 2 | Card, table and sidebar surface | `card`, `sidebar` | |
| 3 | Popover, muted and secondary fill | `popover`, `muted`, `secondary` | |
| 4 | Hover and selected fill | `accent`, `sidebar-accent` | |
| 5 | Pressed fill | | |
| 6 | Separator and card border | `border`, `sidebar-border` | |
| 7 | Input border | `input` | |
| 8 | Strong border and focus ring | | `ring`, `sidebar-ring` |
| 9 | Solid fill | | `primary`, `sidebar-primary` |
| 10 | Solid fill, hover | | |
| 11 | Secondary text, links | `muted-foreground`, `sidebar-foreground` | `link` |
| 12 | Body text | `foreground` and every other `*-foreground` | |

To colour something new in dark mode:

1. Find its use in the table and take that step.
2. If a token already has that step, use the token. Otherwise add a token to `DARK_NEUTRAL_ROLES` or
   `DARK_ACCENT_ROLES`.
3. If no step fits, stop and write a decision. **Don't** add a colour outside the scales.

- **Don't** change one step to fix one screen. **Because** every token on that step moves, and the
  steps are only validated as a set.
- **Do** raise a layer by moving up a step: page 1, card 2, popover 3. **Because** shadows are hard to
  see on dark surfaces.
- **Do** put tables on `card`. GridKit defaults to `background`; the override is in
  [consumer-guide.md](../consumer-guide.md) "Shared Token Contract".
- **Do** keep step 12 between Lc 80 and Lc 90 on steps 1 to 4. **Because** 14px text needs about 80, and
  dark mode should not go above 90. Make text stand out with size or weight, not brightness.
- **Do** keep step 11 at Lc 60 or more on steps 1 and 2. If the two text steps look too alike, move step
  12, not step 11. **Because** step 11 is also used for small text, which needs more contrast.
- **Do** keep `-webkit-font-smoothing: antialiased` in `src/styles/index.css`. **Because** without it macOS
  thickens the strokes, and the same dark-mode colours give off about 20% more light and look blurred.
  Check it before changing a text colour that "glows".
- **Do** use `text-link` for accent-coloured text on a surface. **Don't** use `text-primary`: it is the
  fill of a button, and reads at about Lc 45 on a dark card.
- **Do** use step 11 for text that supports other text and step 12 for text people came to read.
  **Because** the gap between them carries the hierarchy.
- **Do** keep the `.dark` blocks of `src/styles/index.css` and `playground/src/index.css` as copies of
  `buildDarkPalette()`. **Because** they paint before the injector runs and serve consumers that never
  call it.
- **Do** emit dark tokens next to every light token block, including per-template `.layout-<id>`
  overrides. **Because** a light-only block declared after the `.dark` block wins and paints light
  surfaces in dark mode.

The playground's Colors page shows both scales, the tokens on each step and the status meanings below. Why:
[decisions/0006](../decisions/0006-dark-colour-scales.md),
[0007](../decisions/0007-dense-screen-text-and-tables.md) and
[0009](../decisions/0009-text-contrast-follows-size-and-role.md).

Check: `src/lib/darkTheme.test.ts` asserts the step order, one hue family, text contrast on steps 1–4,
the gap between steps 11 and 12, accent contrast across hues, and the CSS copies.

## Light text

- **Do** keep `--muted-foreground` at 4.5:1 or more on every grey surface, not only on white.
- **Do** keep `--destructive` at 4.5:1 or more on a 10% tint of itself. **Because** `Badge` and `Button`
  draw it that way. **Don't** put them on a second tint; mark a danger area with its border.
- Body text has no upper limit in light mode. The Lc 90 limit is for light text on dark.

Check: `src/styles/statusColors.test.ts` for the tokens, and `playground/visual/contrast.spec.ts` for the
text on screen in both themes. The second one also catches opacity and a fill colour used as text.

## Status and chart colours

Defined once in `src/styles/index.css` for light and dark, from Radix Colors scales. They do not follow
the primary hue. The playground does not redefine them.

| Meaning | Text and icon (step 11) | Fill (step 3) | `StatusBadge` tone |
|---|---|---|---|
| Healthy, active, done | `success` | `success-muted` | `success` |
| Needs attention, pending | `warning` | `warning-muted` | `warning` |
| Failed, critical | `destructive` | `destructive-muted` | `danger` |
| In progress, invited | `info` | `info-muted` | `info` |
| Inactive, closed, unknown | `secondary-foreground` | `secondary` | `neutral` |

- **Do** keep status text at 4.5:1 or more on its own fill. In light mode that is slightly darker than
  Radix step 11, which reaches about 4.2:1.
- **Do** show a state with `StatusBadge` and pick the tone by meaning. **Don't** use `Badge`'s
  `default` variant for a state. **Because** it is the primary colour, which marks actions and links.
- **Do** keep a text label next to a status colour. **Because** colour alone does not reach
  colour-blind readers.
- **Do** change `statusMeanings` in `ColorsBodyTemplate.tsx` together with this table.
- **Do** use `chart-1` to `chart-5` in that order (blue, orange, teal, violet, pink) and keep a series
  on its colour when others are filtered out. **Because** the order is what separates neighbours for
  colour-blind readers; teal next to pink fails.
- **Don't** use a status colour for a series, or add a sixth colour. Group the rest as "Other" or
  split the chart.
- **Do** give a multi-series chart a legend. Orange is 2.97:1 on white.
- **Do** colour a change by whether it is good (`better: 'down'` for an error rate), and leave it neutral
  when neither direction is. `StatChart`'s own trend always paints a fall red, so the playground draws it
  in `StatPanel.tsx`.
- **Do** draw a normal metric value in `foreground`, and use a status colour only past a threshold.
- Canvas cannot read `var(--chart-1)`. Resolve the token first, as
  `playground/src/hooks/useColorToken.ts` does.

Check: `src/styles/statusColors.test.ts`. After changing a chart colour or the order, recheck
neighbouring pairs for colour blindness.

## Colour classes in `src/`

- **Do** use semantic tokens: `text-foreground`, `text-muted-foreground`, `border-border`, `bg-muted`,
  `bg-card`.
- **Don't** use neutral palette classes (`text-gray-500`, `bg-white`, `dark:text-slate-300`) or
  opacity on a text token (`text-muted-foreground/60`). **Because** they bypass the contrast the
  scales guarantee.
- `bg-black/N` scrims are allowed. A colour that is fixed in both modes on purpose gets a comment with
  the reason and `// eslint-disable-next-line no-restricted-syntax`.
- `src/components/ui/**` is excluded: the shadcn primitives are not edited to satisfy a call site or a
  rule ([composition.md](composition.md)).
- **Do** use the status tokens instead of `text-emerald-500` and similar. The lint rule does not catch
  chromatic classes; decorative gradients and product colour swatches may keep them.

Check: `no-restricted-syntax` in `eslint.config.js` (`pnpm lint`).

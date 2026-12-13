# Theming and colour rules

> Read this when: changing a colour token in `src/styles/index.css` or `playground/src/index.css`,
> `src/lib/darkTheme.ts`, `src/lib/styleInjector.ts`, or any colour class in `src/`.
> Parent: [styling.md](styling.md)

## The dark palette has one source

- **Do** change dark surfaces, text and borders in `buildDarkPalette()` (`src/lib/darkTheme.ts`).
  `useStyleInjector` and `buildTemplateTheme` emit its output for the current primary hue.
- **Do** keep the `.dark` blocks of `src/styles/index.css` and `playground/src/index.css` as copies of
  `buildDarkPalette(0, 0)`. **Because** they paint before the injector runs and serve consumers that
  never call it; hand-edited values drift from the generator.
- **Don't** add a dark text token the generator does not solve. **Because** a surface change silently
  breaks the contrast of any token outside the generator.
- **Do** emit dark tokens next to every light token block, including per-template `.layout-<id>`
  overrides. **Because** a light-only block declared after the `.dark` block wins and paints light
  surfaces in dark mode.

Check: `src/lib/darkTheme.test.ts` compares both CSS copies with the generator.

## Dark contrast targets

Light and dark share token names and layer order; their lightness tables and contrast rules differ
([decisions/0001](../decisions/0001-dark-mode-apca-contrast.md)). Light values are unchanged.

| Role | Tokens | APCA \|Lc\| | WCAG 2 floor |
|---|---|---|---|
| Body | `foreground` and every `*-foreground` on `card`, `popover`, `secondary`, `accent`, `sidebar-accent` | 90 (85–95 on every surface it is used on) | 7:1 |
| Navigation | `sidebar-foreground` | 85 | 7:1 |
| Secondary | `muted-foreground` | 65, solved on `muted` (≥ 60 on `background`, `card`, `muted`) | 4.8:1 |

- **Do** solve text as the lowest lightness that meets both the APCA target and the WCAG floor.
  **Because** a near-white body text reads harsher than the secondary text beside it.
- **Do** keep surfaces at the fixed lightness of `DARK_SURFACE_LIGHTNESS`; the primary hue only tints
  them. Order: `sidebar` < `background` < `card` < `muted`, adjacent steps ≥ 0.015, `sidebar`→`card`
  ≥ 0.04. **Because** smaller steps disappear under screen glare on some monitors.
- **Do** keep borders opaque, ≥ 1.4:1 on `card`. **Because** a translucent border's contrast changes
  with the surface under it and cannot be checked.
- Borders on `muted` reach about 1.28:1. Check table headers and other borders drawn on `muted` on
  screen.

Check: `src/lib/darkTheme.test.ts` asserts every pair above across hue 0–359.9 and chroma 0–0.3, and
the APCA reference values from apca-w3.

## Colour classes in `src/`

- **Do** use semantic tokens: `text-foreground`, `text-muted-foreground`, `border-border`, `bg-muted`,
  `bg-card`.
- **Don't** use neutral palette classes (`text-gray-500`, `bg-white`, `dark:text-slate-300`) or
  opacity on a text token (`text-muted-foreground/60`). **Because** they bypass the contrast the
  generator guarantees.
- `bg-black/N` scrims are allowed. A colour that is fixed in both modes on purpose gets a comment with
  the reason and `// eslint-disable-next-line no-restricted-syntax`.
- `src/components/ui/**` is excluded: the shadcn primitives are not edited to satisfy a call site or a
  rule ([composition.md](composition.md)).
- Chromatic status and chart colours (`green-500`) are out of scope for this rule.

Check: `no-restricted-syntax` in `eslint.config.js` (`pnpm lint`).

# Changelog

All notable changes to `@loykin/designkit` are documented here.

## Unreleased

- Added status tokens (`--success`, `--warning`, `--info`, each with a `-muted`
  fill, and `--destructive-muted`), chart tokens (`--chart-1` to `--chart-5`),
  and `StatusBadge` for states. Chart colours are ordered to stay distinct for
  colour-blind readers. See `docs/playbooks/theming.md`.
- Added `FormFields`, the column that owns the spacing (24px) and width (672px) of
  form fields. `FormActions` has the same width. Wrap existing fields in it.
- `FormField` labels are 14px instead of 12px, and `FormActions` buttons use the
  default button size.
- Dimmed dark body text (`--foreground` and the other `*-foreground` tokens) to
  `oklch(0.900 0.0029 265)`, about APCA Lc 85 on `--card`. See
  `docs/decisions/0009-text-contrast-follows-size-and-role.md`.
- Descriptions, field messages, dashboard panel titles and `PanelTemplate.Row` are
  14px instead of 12px or less. No component text is below 12px.
- Darkened light-mode `--destructive` to `oklch(0.515 0.245 27.325)`. Status text
  now reaches 4.5:1 on its own fill in both modes, including `Badge` and `Button`.
- Darkened light-mode `--muted-foreground` to `oklch(0.530 0 0)`, which reaches 4.5:1
  on grey surfaces as well as on white.
- Default tokens moved into `@layer base`, so `useStyleInjector` colours now apply to
  the whole page, including side panels. Unlayered app CSS still wins.
- Text is antialiased on macOS (`-webkit-font-smoothing`), so light text on dark no
  longer looks thick and blurred.
- Added `--link` (`text-link`) for accent-coloured text. In dark mode it is lighter
  than `--primary`; without a value it equals `--primary`.
- Sidebar group labels are brighter in dark mode.
- Rebuilt the dark theme on 12-step colour scales with one use per step: Radix
  `slateDark` for surfaces, borders and text, and an accent scale generated from
  the primary hue. Secondary text is now clearly dimmer than body text, surfaces
  and text share one hue family, and dark mode has its own lifted `--primary`,
  `--ring` and `--primary-foreground`. Solid primary fills carry dark text in
  dark mode. The primary hue no longer tints dark surfaces. The Colors page shows
  both scales. See `docs/decisions/0006-dark-colour-scales.md`; upgrade notes in
  `docs/migration/dark-palette.md`.
- `BrowseBodyTemplate` no longer styles `@loykin/gridkit` internal class
  names (`.gridkit-shell`, `.gridkit-table-stack`, `.gridkit-frame`) in its
  results pane. Those rules did not size the grid; the results pane already
  owned the scroll and still does. Embedded GridKit views grow to their
  content; see `docs/guides/commerce-workflow.md`.
- Raised the minimum versions of runtime dependencies to the current releases
  within their existing major: `@base-ui/react` ^1.10.0, `lucide-react`
  ^1.96.0, `tailwind-merge` ^3.7.3, `zustand` ^5.1.1. Peer dependency ranges
  (`react` ^19, `react-dom` ^19, `tailwindcss` ^4) are unchanged.
- Changed the dark theme defaults. Dark text now targets APCA contrast with
  WCAG 2 as a floor (body about Lc 90, `--muted-foreground` at least Lc 60 and
  4.8:1, which the previous 4.18:1 on `--card` failed). Dark surfaces are
  lighter (background L 0.200, card 0.225, muted 0.270) and borders are opaque
  (L 0.340, 1.45:1 on card). `--designkit-secondary` and `--designkit-accent`
  now have dark defaults; they previously kept their light values. Apps that
  set their own shared variables are unaffected. See
  `docs/decisions/0001-dark-mode-apca-contrast.md`; upgrade notes in
  `docs/migration/dark-palette.md`.
- `useStyleInjector` and `buildTemplateTheme` emit the full dark palette
  (surfaces, text, borders, sidebar) for the primary hue, and per-template
  overrides now also emit dark tokens instead of light ones in dark mode.
- Replaced text-token opacity in `DashboardBodyTemplate`, `DataBodyTemplate`
  and `ColorsBodyTemplate` with `text-muted-foreground`, and added a lint rule
  against neutral palette classes and text-token opacity outside
  `src/components/ui/`.

- Added `FormField` (label + control + error/helper text) and `FormActions`
  (Cancel-before-submit bottom action row, with its divider) to
  `src/components/patterns/form/`. Extracted after the Stacked Form guide and
  the Managed Table guide's create form were found to hand-roll the same
  label/input wrapper and action row six times combined; the Managed Table
  guide's version was also missing the divider `FormActions` now renders by
  default.
- Reorganized `src/components/{panel,card,article}` into
  `src/components/patterns/*` — a third tier between `ui/` atomic primitives
  and `templates/` page-level templates for reusable, non-page-level content
  compositions. Public export names are unchanged.
- Added `InteractiveCard` (hover-lift/elevation clickable card shell) and
  `ArticleCover`, `ArticleByline`, `ArticleToc`, `ArticleBody`,
  `ArticleBodySkeleton`, `ArticleCardPreview` (article/blog content
  primitives, with a semantic `ArticleTone` instead of raw gradient class
  strings). `ArticleCardPreview` composes the full card shape (cover,
  category, title, excerpt, byline, read time); extracted after the
  Publishing Workflow guide and Blog Feed demo were found to duplicate that
  entire card near verbatim. Extracted from near-identical hand-rolled
  markup that had been copied across the Publishing Workflow guide, Commerce
  Workflow guide, Blog Feed demo, and Browse demo.
- Added `WorkbenchBodyTemplate.Section` for grouping related controls (e.g. an
  options/inspector pane) into labeled sections.
- Added the Tailwind v4 `@theme inline` bridge and class-based `.dark` variant to
  `@loykin/designkit/styles` so consumers can use DesignKit without installing
  shadcn CSS separately.
- Added explicit semantic border utilities to template separators.
- Added `PageTopBar.minHeight` for taller right-slot controls while preserving
  the existing `height` behavior.
- Exported `Breadcrumb` from the public package entry.
- Removed unused TanStack packages from published dependencies and moved the
  playground-only table type dependency to the playground.
- Added MIT `LICENSE` and CSS-preserving `sideEffects` metadata.
- Added initial tests for token generation and public API coverage.
- Added `WorkbenchBodyTemplate.onResize`, synchronized pane size props, and
  keyboard-accessible resize handles.
- Removed playground navigation state usage from DesignKit internals, added
  `CurrentTemplateId`, and kept old playground ids under deprecated
  `LegacyTemplateId`/`TemplateId` compatibility.
- Added `useStyleInjector({ scope })` for container-scoped runtime theme
  injection.
- Removed the DesignKit-owned `--gridkit-*` adapter; sibling kits should consume
  shared semantic tokens such as `--primary`, `--border`, and `--radius`.

# Styling and token rules

> Read this when: changing Tailwind classes, CSS, `src/styles/index.css`, a `--designkit-*` or shared
> token, `useStyleInjector`, or the published `@loykin/designkit/styles` entry.
> Parent: [architecture.md](../architecture.md)

Colour tokens, the dark palette and colour classes have their own playbook:
[theming.md](theming.md).

## Tailwind is consumer-owned

- Tailwind CSS v4 is a required peer dependency and part of DesignKit's public consumer contract
  ([public-api.md](public-api.md) "Peer dependencies").
- **Do** follow shadcn/ui's source-based model: package components contain Tailwind class strings,
  and the consuming application's Tailwind build generates their utilities.
- **Don't** add the shadcn CLI or package as a runtime dependency. **Because** shadcn/ui is an
  architecture and semantic-token convention, not a DesignKit runtime dependency.
- **Do** keep `@loykin/designkit/styles` registering the published `dist` directory with `@source`;
  consumers import it after `tailwindcss` in the same global CSS entry.
- **Don't** bundle `tailwindcss`, `tailwindcss/utilities`, or pre-built global utility classes into
  DesignKit's published CSS.
- **Don't** add a Tailwind class prefix solely to isolate DesignKit. **Because** utility ordering and
  deduplication come from the single consumer-owned Tailwind build.

Why: [decisions/0002](../decisions/0002-source-based-tailwind.md).

Check: `pnpm test:consumer` verifies Tailwind source discovery and responsive utility ordering.

## Tokens

- **Do** prefix DesignKit-owned CSS custom properties with `--designkit-`.
- **Do** give every new `--designkit-*` variable a sensible fallback for consuming apps.
- Shared shadcn variables (`--primary`, `--background`, `--radius`, etc.) are supported as fallbacks.
- **Do** share semantic tokens first across Loykin kits (`--primary`, `--border`, `--radius`) and use
  package-specific variables only as local escape hatches. **Don't** make sibling kits depend on
  `--designkit-*`.
- Shared token fallback order: shared semantic token first, package namespace second, literal
  fallback last.
- Shared token types are part of the contract: colors are CSS colors, preferably OKLCH; `--radius` is
  a CSS length, not a scale factor.

## Dark mode, runtime tokens and state

- **Do** keep dark mode class-based through `.dark`. **Don't** add package defaults based on
  `prefers-color-scheme`.
- `useStyleInjector` (`src/lib/styleInjector.ts`) writes `:root` by default, or the configured
  `scope`, plus dark tonal and per-template `.layout-<id>` overrides inside `@layer designkit`.
  **Because** of that layer, unlayered app CSS wins over injected runtime tokens by design.
- **Do** keep default `:root` and `.dark` tokens in `@layer base`, in the package and the playground.
  **Because** unlayered defaults beat the injector, and anything outside a template's `theme`, such as
  a side panel, falls back to the neutral primary.
- **Do** style state with `data-*` attributes. **Don't** rely on generated class ordering.

Check: `src/lib/styleInjector.test.ts` (`pnpm test`).

## GridKit `DataGridCard` inside a DesignKit template

GridKit's `DataGridCard` applies its own `padding: 16px` card-grid padding by default (correct for
standalone GridKit usage — GridKit's own playground relies on it unmodified). When `DataGridCard` is
nested inside a DesignKit page template, that default doubles up with the page's own
`--designkit-page-padding-x`.

- **Do** always pass `styles={{ content: { paddingInline: 0 } }}` in that case.
- **Don't** modify GridKit's default, and **don't** skip this on a new demo just because an existing
  one already has it right.

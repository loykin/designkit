# 0002. Components ship Tailwind class strings; the consumer's Tailwind build generates them

- Status: Accepted
- Date: 2026-06-20 (`e1332a3`; recorded 2026-12-13)

## Context

DesignKit first shipped CSS built by the Tailwind CLI, with its utilities pre-generated. A consumer
that also runs Tailwind then had two utility sets in the page: duplicated rules, and an order between
them that neither side controlled, so responsive and state variants could lose to a base utility.

## Decision

- Components contain Tailwind class strings, as shadcn/ui source does. `@loykin/designkit/styles`
  registers the published `dist` directory with `@source`, so the consumer's single Tailwind v4 build
  generates DesignKit's utilities next to its own.
- The published CSS holds only the token bridge (`@theme inline`, `:root` and `.dark` defaults, the
  `dark` variant). It never contains `tailwindcss`, `tailwindcss/utilities` or pre-built utilities.
- Tailwind CSS v4 is a peer dependency. No class prefix is added to isolate DesignKit.
- shadcn/ui is a convention, not a runtime dependency.

## Alternatives considered

- **Pre-built CSS (the previous model).** Duplicated utilities and an ordering the consumer cannot
  fix.
- **A class prefix (`dk-`).** Isolates DesignKit, but the consumer's `className` overrides then no
  longer merge with component classes through `tailwind-merge`, and shared tokens stop being the one
  theme surface.
- **Tailwind-free CSS modules.** Gives up the shadcn source model that consumers copy and extend.

## Consequences

- Tailwind v3 and Tailwind-free consumers are unsupported.
- `pnpm test:consumer` must keep verifying source discovery and responsive utility ordering in a
  packed install.

# Composing screens and components

> Read this when: adding or changing a screen, a demo, or a component; or tempted to edit a file under
> `src/components/ui/` or nest one template inside another.
> Parent: [architecture.md](../architecture.md) "Component tiers"

## Implementation priority

When adding or changing a screen:

1. Reuse an existing public DesignKit template or UI component.
2. Compose behavior through documented props, children, and slots.
3. Customize appearance through design tokens, CSS variables, and documented `className` props.
4. Extend an existing component when the behavior is broadly reusable.
5. Add a new public component only when no existing abstraction fits.
6. Keep domain-specific data fetching and business logic outside DesignKit.

- **Don't** copy a DesignKit component into another project to make a visual variation — add a public
  variant, slot, or token when the requirement is broadly reusable
  ([public-api.md](public-api.md)).

## `src/components/ui/*` primitives are not edited for a call site

- **Don't** edit files under `src/components/ui/*` (the shadcn/ui-derived primitives — `button.tsx`,
  `input.tsx`, `select.tsx`, etc.) to satisfy a call site's need, including adding a new CVA variant,
  size, or prop. **Because** these primitives are the shared foundation every DesignKit template and
  every consumer depends on; changing them is a deliberate decision for whoever owns the design
  system, not something to do reactively while building a screen or fixing a bug elsewhere.
- **Do** work within what already exists when a call site needs sizing or behavior a primitive
  doesn't expose, or stop and report the gap instead of extending the primitive.

Why: [decisions/0004](../decisions/0004-ui-primitives-are-not-edited.md). No test enforces this; it is caught in review. Lint rules exclude `src/components/ui/**` rather than
change the primitives ([theming.md](theming.md) "Colour classes in `src/`").

## One page-level template per page

- **Don't** nest one page-level template (`DataBodyTemplate`, `WorkbenchBodyTemplate`,
  `DashboardBodyTemplate`, `BrowseBodyTemplate`, `DetailBodyTemplate`, etc.) inside another
  page-level template's slot (`leftPane`, `rightPane`, `bottomPane`, `mainPane`, `children`, …).
  **Because** every page-level template already wraps its content in `DataPage`; nesting two of them
  nests two page shells and duplicates chrome (headers, padding, and any built-in navigation-like
  pane).
- **Do** pick the one template that fits and compose inside it — if its slots aren't expressive
  enough, extend that template instead of wrapping it in a second one.

Why: [decisions/0005](../decisions/0005-one-page-template-per-route.md). Check: `DataPage` logs a
console error when it detects nesting (`src/components/templates/datapage/DataPage.tsx`).

# Public API and customization contract

> Read this when: adding, renaming or removing an export, a prop, a template, a variant, a slot or a
> dependency; or deciding how a consumer should customize DesignKit.
> Parent: [architecture.md](../architecture.md)

## Exports

- **Do** let consumers import from `@loykin/designkit` or `@loykin/designkit/styles` only.
  `src/index.ts` and `src/components/templates/index.ts` define the public API.
- **Do** export every intended public component and its useful prop types through the appropriate
  index file: a new public component from `src/index.ts`, and also from
  `src/components/templates/index.ts` if it is a template.
- **Do** update the Template Selection table in [consumer-guide.md](../consumer-guide.md) for a new
  public template.
- Treat exported component names, prop names, and behavior as versioned API.
- **Do** prefer additive changes. Breaking changes require a major-version bump and migration notes.
- **Don't** remove an exported API directly. Keep a deprecated export for at least one release and
  document the migration in `CHANGELOG.md`.

## Peer dependencies

- **Do** keep React and ReactDOM as peer dependencies. **Because** that prevents duplicate runtimes.
- **Do** keep Tailwind CSS v4 as a peer dependency. Tailwind v3 and Tailwind-free consumers are
  outside the supported contract ([styling.md](styling.md)).

Check: `pnpm test:consumer` packs the package, installs it into a fresh app, and verifies types,
bundling and a single React runtime.

## Customization contract

Preferred customization points:

- Shared shadcn-style variables: `--background`, `--primary`, `--border`, `--radius`
- DesignKit variables: `--designkit-*`
- The `theme` prop on page templates
- Public layout slots: `actions`, `status`, `toolbar`, `header`, `sidebar`, `aside`, and template
  children
- Documented component variants and `className` props

Avoid:

- Broad global selectors targeting DesignKit's internal DOM
- `!important` overrides unless required for a documented integration
- Importing files through package-internal paths
- Moving project-specific workflows or data models into this package

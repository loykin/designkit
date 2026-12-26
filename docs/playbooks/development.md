# Development

> Read this when: setting up, running the playground or a build, or working on any change.
> Parent: [architecture.md](../architecture.md)

## Commands

```bash
pnpm build          # type-check + tsup + CSS build
pnpm build:js       # tsup only
pnpm build:css      # CSS only
pnpm dev            # watch mode + playground dev server
pnpm type-check     # tsc --noEmit
pnpm lint           # eslint
pnpm test           # vitest run
pnpm test:visual    # compare six playground pages with stored pictures (macOS)
pnpm test:consumer  # pack + verify Tailwind discovery, installation, types, bundling, single React runtime
```

Which of these a change must pass before it is done: [verification.md](verification.md).

## Code conventions

- **Don't** add unnecessary comments — only add one when the WHY is non-obvious.
- Where files belong, and what is generated: [architecture.md](../architecture.md).

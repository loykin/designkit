# Verification

> Read this when: calling a change done, or preparing a release.
> Parent: [architecture.md](../architecture.md)

## Before a change is done

- **Do** run the checks relevant to the change:

  ```bash
  pnpm type-check
  pnpm lint
  pnpm test
  pnpm build
  pnpm test:consumer
  ```

- **Do** keep the consumer test verifying package installation, types, bundling, a single React
  runtime, Tailwind source discovery, and responsive utility ordering.
- **Do** inspect the playground for visual or styling changes. **Because** the consumer test does not
  perform visual regression testing. Demo-specific checks: [playground.md](playground.md).
- **Do** run the Guide checks when a Guide changed, or record that no Guide is affected
  ([guides.md](guides.md) "Guide maintenance gate").

## Before publishing

```bash
npm_config_cache=/tmp/designkit-npm-cache npm pack --dry-run
```

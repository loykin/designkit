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
  pnpm test:visual   # when the change can alter how a screen looks
  ```

- **Do** keep the consumer test verifying package installation, types, bundling, a single React
  runtime, Tailwind source discovery, and responsive utility ordering.
- **Do** inspect the playground for visual or styling changes. **Because** the visual tests cover six
  pages and show that a screen changed, not whether it is better. Demo-specific checks:
  [playground.md](playground.md).
- **Do** run the Guide checks when a Guide changed, or record that no Guide is affected
  ([guides.md](guides.md) "Guide maintenance gate").

## Visual tests

`pnpm test:visual` builds the playground and compares six pages, in light and dark, with the pictures
in `playground/visual/baselines/`. It fails on a single changed pixel. It also measures the contrast of
the text on 14 pages (`playground/visual/contrast.spec.ts`).

- **Do** open the report (`pnpm exec playwright show-report`) when it fails, and decide whether each
  difference was intended.
- **Do** run `pnpm test:visual:update` only for intended differences, and commit the new pictures with
  the change that caused them. **Don't** update them to make a failure go away.
- **Do** expect to update them after raising `@playwright/test`. **Because** a new browser version can
  draw text differently.
- Baselines exist for macOS only and CI does not run this test. **Because** Linux draws fonts
  differently and needs its own pictures.
- If the browser is missing, run `pnpm exec playwright install chromium-headless-shell`.

Pages and the fixed time and random values: `playground/visual/pages.spec.ts`.

## Before publishing

```bash
npm_config_cache=/tmp/designkit-npm-cache npm pack --dry-run
```

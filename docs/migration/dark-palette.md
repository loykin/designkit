# Dark palette

> Read this when: upgrading to the release that changed DesignKit's dark defaults, and your app relies
> on them or sets its own dark tokens.

The rationale is in [decisions/0001](../decisions/0001-dark-mode-apca-contrast.md).

## What changed

| Token (neutral default) | Before | After |
|---|---|---|
| `--designkit-background` | `oklch(0.145 0 0)` | `oklch(0.200 0 0)` |
| `--designkit-foreground` | `oklch(0.685 0 0)` | `oklch(0.924 0 0)` |
| `--designkit-card` | `oklch(0.205 0 0)` | `oklch(0.225 0 0)` |
| `--designkit-card-foreground` | `oklch(0.712 0 0)` | `oklch(0.927 0 0)` |
| `--designkit-muted` | `oklch(0.269 0 0)` | `oklch(0.270 0 0)` |
| `--designkit-muted-foreground` | `oklch(0.58 0 0)` | `oklch(0.808 0 0)` |
| `--designkit-border` | `oklch(1 0 0 / 18%)` | `oklch(0.340 0 0)` |
| `--designkit-input` | `oklch(1 0 0 / 22%)` | `oklch(0.340 0 0)` |
| `--designkit-secondary`, `--designkit-accent` | light value `oklch(0.97 0 0)` | `oklch(0.270 0 0)` |
| `--designkit-secondary-foreground`, `--designkit-accent-foreground` | light value `oklch(0.205 0 0)` | `oklch(0.935 0 0)` |

`useStyleInjector` and `buildTemplateTheme({ darkMode: true })` now write the whole dark palette for
the primary hue: surfaces, text, borders and sidebar tokens. Before, they wrote only border, input,
muted, secondary and accent. Per-template overrides (`.layout-<id>`) now carry dark tokens as well.

## Who is affected

- **Apps that use DesignKit's dark defaults** see lighter surfaces, brighter text and opaque borders.
  No code change is needed. Check screens that draw borders on `muted` (table headers), and shadcn
  fills such as `dark:bg-input/30`, which are lighter against an opaque input colour.
- **Apps that set their own dark shared variables** (`--background`, `--foreground`, `--border`, …)
  in unlayered CSS keep their values, because unlayered CSS wins over `@layer designkit`. To match
  DesignKit, meet the targets in [consumer-guide.md](../consumer-guide.md) "Shared Token Contract".
- **Apps that set only some dark tokens**, for example `--background` without `--foreground`, now
  pair their own surface with DesignKit's new text colour. Set the full pair, or check the contrast.

## Restoring a previous value

Declare it in your global CSS after the DesignKit import, outside any layer:

```css
.dark {
  --border: oklch(1 0 0 / 18%);
}
```

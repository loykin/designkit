# Dark palette

> Read this when: upgrading to the release that changed DesignKit's dark defaults, and your app relies
> on them or sets its own dark tokens.

## Next release: scale-based palette

The dark palette now comes from 12-step scales
([decisions/0006](../decisions/0006-dark-colour-scales.md)). Values that change from 0.0.7:

| Token (published default) | 0.0.7 | Next |
|---|---|---|
| `--designkit-background` | `oklch(0.200 0 0)` | `oklch(0.179 0.0041 286)` |
| `--designkit-foreground` | `oklch(0.924 0 0)` | `oklch(0.900 0.0029 265)` |
| `--designkit-card` | `oklch(0.225 0 0)` | `oklch(0.213 0.0042 264)` |
| `--designkit-popover` (new) | card value | `oklch(0.252 0.0058 271)` |
| `--designkit-muted`, `--designkit-secondary` | `oklch(0.270 0 0)` | `oklch(0.252 0.0058 271)` |
| `--designkit-accent` | `oklch(0.270 0 0)` | `oklch(0.283 0.0070 248)` |
| `--designkit-muted-foreground` | `oklch(0.808 0 0)` | `oklch(0.769 0.0096 258)` |
| `--designkit-border` | `oklch(0.340 0 0)` | `oklch(0.347 0.0103 254)` |
| `--designkit-input` | `oklch(0.340 0 0)` | `oklch(0.399 0.0121 253)` |

- `useStyleInjector` and `buildTemplateTheme({ darkMode: true })` now also write a dark `--primary`
  (lightness 0.649 instead of 0.52), `--ring` and a dark `--primary-foreground`. **Check solid primary
  fills that hard-code white text.**
- The primary hue no longer tints dark surfaces.
- The published `.dark` block now sets `--primary`, `--primary-foreground`, `--ring` and
  `--destructive`. Before, they kept their light values.

- Dark `--destructive` is `oklch(0.780 0.1281 22)`.
- The published stylesheet now defines `--success`, `--warning`, `--info` (each with `-muted`),
  `--destructive-muted` and `--chart-1` to `--chart-5`. **If your app defines its own variables with
  these names, import DesignKit's styles before them.**

The rest of this page covers the change that shipped in 0.0.7.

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

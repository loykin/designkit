# DesignKit architecture

> Read this when: deciding where a change belongs, or touching more than one folder under `src/`.

- **Package**: `@loykin/designkit`
- **Description**: React page template and UI component library with theming support
- **Stack**: React 19, Tailwind CSS v4, shadcn/ui conventions, base-ui, CVA, clsx, tailwind-merge,
  lucide-react, Zustand
- **Monorepo**: root (library), `playground/` (Vite dev server)

## Entry points

- `src/index.ts` — public API exports
- `src/styles/index.css` — token bridge used to build `@loykin/designkit/styles`

## Source layout

```
src/
  components/
    ui/          — primitive UI components (button, badge, avatar, card, …)
    patterns/    — reusable content compositions, not page-level (PanelTemplate, InteractiveCard, Article*)
    templates/   — page-level template components
    shells/      — layout shells (HeaderShell, SidebarShell)
  hooks/         — use-mobile
  lib/           — cn(), styleInjector (useStyleInjector, buildTemplateTheme)
  store/         — useThemeStore (Zustand), types
  styles/        — index.css (design token bridge, CSS custom properties)
```

## Component tiers

DesignKit's components form three tiers: `ui/` atomic primitives (shadcn-derived; never edited to
satisfy a call site, see [playbooks/composition.md](playbooks/composition.md)) → `patterns/` reusable
compositions of those primitives that are not themselves a full page (a panel's content, a clickable
card shell, an article's cover/byline) → `templates/` full page-level shells that compose primitives
and patterns into a route. When a visual pattern repeats across more than one screen, it belongs in
`patterns/` if it's not a full page, or as a new `templates/` entry if it is.

Why: [decisions/0003](decisions/0003-three-component-tiers.md).

## Templates (`src/components/templates/`)

| Template                                        | Purpose                                     |
| ----------------------------------------------- | ------------------------------------------- |
| `DataBodyTemplate`                              | General data, list, tab, and settings pages |
| `DetailBodyTemplate`                            | Entity and record detail pages              |
| `FormWizardBodyTemplate`                        | Multi-step forms                            |
| `DashboardBodyTemplate`                         | Dashboard chrome and panel layout           |
| `WorkbenchBodyTemplate`                         | Editor and multi-pane workspaces            |
| `BrowseBodyTemplate`                            | Filterable browsing experiences             |
| `LoginBodyTemplate`                             | Authentication layouts                      |
| `DataPage`                                      | Page container with `PageTopBar`            |
| `TypographyBodyTemplate` / `ColorsBodyTemplate` | Design reference pages                      |

## Key types and patterns

- `TemplateId` — union of all template id strings (`src/store/types.ts`)
- `ShellId` — `'sidebar' | 'header'`
- `DensityId` — `'compact' | 'default' | 'comfortable'`
- `GlobalTheme` — global theme settings (`radius`, `primaryHue`, `primaryChroma`, `fontScale`,
  `lineHeight`, `density`, `darkMode`)
- `TemplateOverride` — per-template token overrides keyed by `TemplateId`
- `useStyleInjector()` — React hook that writes CSS custom properties to
  `<style id="designkit-vars">`; accepts `{ scope }` for container-scoped injection
- `buildTemplateTheme()` — returns an inline `React.CSSProperties` token map for external usage

## Repository boundaries

- `src/` contains the publishable library. `src/index.ts` and `src/components/templates/index.ts`
  define the public API ([playbooks/public-api.md](playbooks/public-api.md)).
- `playground/` demonstrates and configures the library. Playground components are not public package
  APIs unless explicitly exported from `src/` ([playbooks/playground.md](playbooks/playground.md)).
- `dist/` is generated output — change source files and rebuild; never edit generated files directly.

# DesignKit agent guide

`@loykin/designkit` is a React page template and UI component library with theming support, built on
React 19, Tailwind CSS v4 and shadcn/ui conventions. The repository is the library plus a Vite
`playground/`.

This file only points into `docs/`; rules live there. [docs/README.md](docs/README.md) explains the
layout and where new text belongs.

| Before you… | Read |
|---|---|
| Decide where a change belongs, or touch more than one folder under `src/` | [docs/architecture.md](docs/architecture.md) |
| Start any change, run the playground or build | [docs/playbooks/development.md](docs/playbooks/development.md) |
| Add or change a screen or component, touch `src/components/ui/*`, or nest templates | [docs/playbooks/composition.md](docs/playbooks/composition.md) |
| Implement or review a product workflow or any create/edit/settings form, or change a Guide | [docs/playbooks/guides.md](docs/playbooks/guides.md) |
| Change Tailwind usage, CSS, tokens or `useStyleInjector` | [docs/playbooks/styling.md](docs/playbooks/styling.md) |
| Change a colour token, the dark palette or a colour class | [docs/playbooks/theming.md](docs/playbooks/theming.md) |
| Add or change an export, prop, template, variant, slot or dependency | [docs/playbooks/public-api.md](docs/playbooks/public-api.md) |
| Add or change a playground demo | [docs/playbooks/playground.md](docs/playbooks/playground.md) |
| Call a change done, or publish | [docs/playbooks/verification.md](docs/playbooks/verification.md) |
| Reverse or work around a past choice | [docs/decisions/](docs/decisions/) |
| Change consumer-visible behaviour or the token contract | [docs/consumer-guide.md](docs/consumer-guide.md), same change |

Working notes (requests, plans, reports, scratch) go in `.working/` (gitignored), never in `docs/` or
the repo root.

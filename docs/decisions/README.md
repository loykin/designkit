# Decisions

One file per decision that constrains later work, numbered in order and never renumbered. An accepted
decision is not rewritten: to change it, write a new one and mark the old one `Superseded by NNNN`.

| # | Decision | Status |
|---|---|---|
| [0001](0001-dark-mode-apca-contrast.md) | Dark mode uses APCA targets with a WCAG 2 floor, fixed surface lightness and a generated palette | Superseded by 0006 |
| [0002](0002-source-based-tailwind.md) | Components ship Tailwind class strings; the consumer's Tailwind build generates them | Accepted |
| [0003](0003-three-component-tiers.md) | Components form three tiers: ui primitives, patterns, page templates | Accepted |
| [0004](0004-ui-primitives-are-not-edited.md) | shadcn-derived ui primitives are not edited to satisfy a call site | Accepted |
| [0005](0005-one-page-template-per-route.md) | A route renders one page-level template; templates are not nested | Accepted |
| [0006](0006-dark-colour-scales.md) | Dark colours come from 12-step scales with one use per step | Accepted; step 12 changed by 0007, step 11 by 0008 |
| [0007](0007-dense-screen-text-and-tables.md) | Dark body text and table rows follow data-heavy products | Accepted; reasoning corrected by 0008 |
| [0008](0008-secondary-text-and-form-column.md) | Dimmer secondary text, and one width and spacing for form fields | Accepted |

## Template

```markdown
# NNNN. <Decision as a short sentence>

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD

## Context
## Decision
## Alternatives considered
## Consequences
```

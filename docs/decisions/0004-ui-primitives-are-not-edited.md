# 0004. shadcn-derived ui primitives are not edited to satisfy a call site

- Status: Accepted
- Date: 2026-12-13 (recorded; the rule predates this record)

## Context

`src/components/ui/*` (`button.tsx`, `input.tsx`, `select.tsx`, …) is the foundation that every
template and every consumer depends on. Variants and sizes added there to fix one screen grow the
primitive's API for everyone, and drift from upstream shadcn/ui.

## Decision

- Files under `src/components/ui/` are not edited to satisfy a call site or a bug elsewhere. That
  includes new CVA variants, sizes and props.
- A call site works within what the primitive exposes. If that is not enough, report the gap. A change
  to a primitive is a deliberate design-system decision, made on its own.
- Repository-wide checks skip `ui/` instead of forcing edits there: the colour lint in
  `eslint.config.js` ignores `src/components/ui/**`
  ([playbooks/theming.md](../playbooks/theming.md)).

## Alternatives considered

- **Extend primitives as needed.** Fastest for one screen. Each addition is public API that every
  consumer then has to accept.
- **Fork a primitive into a template.** Duplicates the primitive and splits fixes between the copies.

## Consequences

- Some fixes cannot be made where the symptom appears. For example, `ui/tabs.tsx` keeps
  `text-foreground/60` in light mode.
- Upgrading primitives from upstream shadcn/ui stays a mechanical diff.

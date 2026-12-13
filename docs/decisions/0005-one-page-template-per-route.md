# 0005. A route renders one page-level template; templates are not nested

- Status: Accepted
- Date: 2026-07-12 (`98ef089`; recorded 2026-12-13)

## Context

Every page-level template (`DataBodyTemplate`, `WorkbenchBodyTemplate`, `DashboardBodyTemplate`,
`BrowseBodyTemplate`, `DetailBodyTemplate`, …) renders `DataPage`. Placing one inside another's slot
(`leftPane`, `mainPane`, `children`, …) nests two page shells, and duplicates headers, page padding
and any built-in navigation pane.

## Decision

- A route picks the one template that fits and composes inside its slots.
- If the slots cannot express the screen, the template is extended instead of being wrapped in a
  second one.
- `DataPage` detects nesting through `DataPageNestingContext` and logs a console error
  (`src/components/templates/datapage/DataPage.tsx`).

## Alternatives considered

- **Allow nesting and strip chrome from the inner template.** Every template would need a "nested"
  mode, and each one would differ in what it strips.

## Consequences

- A screen that needs two layouts at once is a signal to extend a template or add a pattern.
- Playground demos run inside `SidebarShell`/`HeaderShell` and must not add their own navigation
  sidebar or header for the same reason.

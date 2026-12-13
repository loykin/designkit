# 0003. Components form three tiers: ui primitives, patterns, page templates

- Status: Accepted
- Date: 2026-08-06 (`180488b`; recorded 2026-12-13)

## Context

Playground guides and demos hand-rolled the same markup again and again: article cards, a clickable
card shell, a form field wrapper and an action row. One copy of the form action row had already lost
its divider. That markup was not a primitive, and not a page either, so it had no home.

## Decision

- `src/components/ui/`: atomic primitives derived from shadcn/ui.
- `src/components/patterns/`: reusable compositions of primitives that are not a full page (panel
  content, `InteractiveCard`, `Article*`, `FormField`, `FormActions`).
- `src/components/templates/`: page-level shells that compose primitives and patterns into a route.
  `src/components/shells/` holds the app-level layout shells.
- Markup that repeats across more than one screen moves into `patterns/` if it is smaller than a page,
  or becomes a new template if it is a page.

## Alternatives considered

- **Put compositions in `ui/`.** Mixes code DesignKit owns with shadcn-derived primitives
  ([0004](0004-ui-primitives-are-not-edited.md)).
- **Put compositions in `templates/`.** Templates own a route and render `DataPage`. A card or a
  field is used inside one, not instead of one.

## Consequences

- Public export names did not change when components moved into `patterns/`.
- A guide demo that hand-rolls markup a pattern already covers is a defect.

# Composing screens and components

> Read this when: adding or changing a screen, a demo, or a component; or tempted to edit a file under
> `src/components/ui/` or nest one template inside another.
> Parent: [architecture.md](../architecture.md) "Component tiers"

## Implementation priority

When adding or changing a screen:

1. Reuse an existing public DesignKit template or UI component.
2. Compose behavior through documented props, children, and slots.
3. Customize appearance through design tokens, CSS variables, and documented `className` props.
4. Extend an existing component when the behavior is broadly reusable.
5. Add a new public component only when no existing abstraction fits.
6. Keep domain-specific data fetching and business logic outside DesignKit.

- **Don't** copy a DesignKit component into another project to make a visual variation — add a public
  variant, slot, or token when the requirement is broadly reusable
  ([public-api.md](public-api.md)).

## `src/components/ui/*` primitives are not edited for a call site

- **Don't** edit files under `src/components/ui/*` (the shadcn/ui-derived primitives — `button.tsx`,
  `input.tsx`, `select.tsx`, etc.) to satisfy a call site's need, including adding a new CVA variant,
  size, or prop. **Because** these primitives are the shared foundation every DesignKit template and
  every consumer depends on; changing them is a deliberate decision for whoever owns the design
  system, not something to do reactively while building a screen or fixing a bug elsewhere.
- **Do** work within what already exists when a call site needs sizing or behavior a primitive
  doesn't expose, or stop and report the gap instead of extending the primitive.

Why: [decisions/0004](../decisions/0004-ui-primitives-are-not-edited.md). No test enforces this; it is caught in review. Lint rules exclude `src/components/ui/**` rather than
change the primitives ([theming.md](theming.md) "Colour classes in `src/`").

## One page-level template per page

- **Don't** nest one page-level template (`DataBodyTemplate`, `WorkbenchBodyTemplate`,
  `DashboardBodyTemplate`, `BrowseBodyTemplate`, `DetailBodyTemplate`, etc.) inside another
  page-level template's slot (`leftPane`, `rightPane`, `bottomPane`, `mainPane`, `children`, …).
  **Because** every page-level template already wraps its content in `DataPage`; nesting two of them
  nests two page shells and duplicates chrome (headers, padding, and any built-in navigation-like
  pane).
- **Do** pick the one template that fits and compose inside it — if its slots aren't expressive
  enough, extend that template instead of wrapping it in a second one.

Why: [decisions/0005](../decisions/0005-one-page-template-per-route.md). Check: `DataPage` logs a
console error when it detects nesting (`src/components/templates/datapage/DataPage.tsx`).

## Tables

- **Do** connect GridKit through `createShadcnAdapter` once at the app root
  (`playground/src/lib/gridkitAdapter.tsx`). **Because** it brings 14px text, 40px rows and DesignKit's
  own controls; without it tables fall back to 13px text and 29px rows.
- **Don't** change GridKit to get a DesignKit look. **Because** it is a library that other projects use.
  Look for an adapter option, a `--gridkit-*` variable or a `classNames` slot first.
- **Do** set `rowHeight` only to leave the 40px default: 36 in a dashboard panel or monitoring view, 44
  or more when a cell has two lines.
- **Do** keep cell text at weight 400, including the name column. A cell with two lines may use 500 for
  the first. **Because** when half the row is bold, nothing stands out.
- **Do** size columns for their longest value. When the columns are narrower than the page, give every
  data column `meta.flex` with a `minWidth`, and the longest text column a larger share. **Because**
  GridKit's 150px default clips emails and leaves the right side empty, and stretching one column
  only moves that gap between two values people read together.
- **Do** use `StatusBadge` for a state, and plain text for a category such as role, tier or region.
  **Because** a second badge in the row competes with the state people scan for.

Why: [decisions/0007](../decisions/0007-dense-screen-text-and-tables.md). No test enforces this; it is
caught in review and in the visual tests ([verification.md](verification.md)).

## Text size

| Text | Size | Colour in dark mode |
|---|---|---|
| Values, table cells, paragraphs, field input | 14px or more | step 12 (`foreground`) |
| Sentences that support other text: description, helper text, error | 14px | step 11 (`muted-foreground`) or a status colour |
| Read at a glance: timestamp, count, breadcrumb, badge, short label above a value | 12px | step 11 or 12 |

- **Don't** make a sentence both smaller and dimmer. **Because** small text needs more contrast, not
  less.
- **Don't** use text below 12px.

Why: [decisions/0009](../decisions/0009-text-contrast-follows-size-and-role.md). Check:
`src/components/textSize.test.ts` covers `src/components` except `ui/`; demos are caught in review.

## Forms and detail screens

- **Do** put the fields of a section in `FormFields`, and each field in `FormField`. **Because** they own
  the label size, the 24px between fields and the 672px width; hand-written fields drifted apart.
- **Do** pass `className="max-w-none"` to `FormFields` only inside a container that already limits the
  width, such as a card column.
- **Do** give a `SelectTrigger` inside `FormField` the class `w-full`. **Because** by default its width
  follows the selected value, so it changes when the value does.
- **Don't** shrink a `Label` or a form button with `text-xs`. Use the component's default size.
- **Do** show values on a detail screen at weight 400 with the label in `text-muted-foreground`. Keep
  500 and above for titles and the one figure the page is about.

Why: [decisions/0008](../decisions/0008-secondary-text-and-form-column.md). No test enforces this; it is
caught in review and in the visual tests.

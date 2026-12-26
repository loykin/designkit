# 0007. Dark body text and table rows follow data-heavy products

- Status: Accepted; reasoning about body text corrected by [0008](0008-secondary-text-and-form-column.md)
- Date: 2026-12-26

## Context

Dark screens built on 0006 looked glaring and cramped, although every contrast check passed. We
measured the table page against 19 public products and design systems with one script, and read the
dark text tokens of ten of them. APCA Lc is against each product's own card or page surface.

| Group | Body text | Secondary text |
|---|---|---|
| Data-heavy: Elastic, AWS Cloudscape, Atlassian, Grafana | 67, 71, 75, 76 | 53, 71, 55, 40 |
| General: Ant Design, Material, Radix, Carbon, GitHub, shadcn | 85, 87, 95, 98, 101, 104 | 57, 52, 60, 69, 46, 50 |

| Table body row | DesignKit before | 19 products, median (range) |
|---|---|---|
| Row height | 29px | 42px (32 to 55) |
| Text size | 13px | 14px (12 to 16) |
| Characters at weight 500 or more | 46% | 0% (0 to 88) |
| Badges per row | 2 | 0 (0 to 2) |

DesignKit serves data-heavy screens but took its body text (Lc 95) from the general group. AWS keeps
that brightness for headings only (Lc 93).

## Decision

- Neutral step 12 is `oklch(0.862 0.0029 265)`: the lowest lightness that keeps Lc 75, APCA's minimum
  for body text, on steps 1 to 4. It reads at Lc 78 on `card`. Steps 1 to 11 stay as Radix publishes
  them.
- Table rows are 40px on pages and 36px in dashboards and monitoring views.
- Cell text is weight 400. Badges mark states, not categories.

## Alternatives considered

- **Keep step 12 and add a dimmer body token.** Every existing `text-foreground` would have to move.
- **Copy one product's values.** The result would depend on that product's surfaces.
- **A separate, brighter heading token, as AWS does.** Size and weight already separate headings.

## Consequences

- Body and secondary text are 18 Lc apart instead of 35. Atlassian's gap is 20.
- Headings are dimmer too, because they share the token.
- The products differ from DesignKit in more than these properties, so the measurements show what is
  usual, not what causes comfort. Most measured pages are documentation examples; GitHub and Grafana
  are live products.
- Text size and row height come from GridKit's shadcn adapter (14px, 40px), connected once at the app
  root. GridKit's own default (13px) stays as it is, because other projects use the library.

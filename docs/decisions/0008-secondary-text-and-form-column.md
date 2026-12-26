# 0008. Dimmer secondary text, and one width and spacing for form fields

- Status: Accepted; text colours replaced by [0009](0009-text-contrast-follows-size-and-role.md)
- Date: 2026-12-26
- Corrects the reasoning in [0007](0007-dense-screen-text-and-tables.md); its values stay.

## Context

We tested 0007 on products it had not used, and on a model of poor monitors.

- **The pattern in 0007 does not hold.** It said data-heavy products keep dark body text at Lc 67 to
  76. Nine more (Uptime Kuma, VS Code, JetBrains IDEs, Home Assistant, Proxmox, Supabase, PatternFly,
  Portainer, PostHog) read 63, 74, 84, 87, 94, 96, 104, 106 and 106. The groups in 0007 were drawn
  after seeing the numbers.
- **0007 flattened the hierarchy.** It dimmed body text and left secondary text alone. On a modelled
  office monitor the luminance ratio between them fell from 1.83 to 1.39. Atlassian, VS Code, Grafana
  and GitHub measure 1.51 to 2.82.

We also measured form fields on 17 products and label and value pairs on 8.

| | DesignKit before | Other products, median (range) |
|---|---|---|
| Label size | 12px | 14px (12 to 16) |
| Top of one field to top of the next | 66 to 70px | 80px (71 to 111) |
| Input width | up to 1136px | 340px (130 to 1028) |
| Value weight on detail screens | 500 | 400 (7 of 8) |

## Decision

- Neutral step 12 stays at 0.862. The reason is the APCA minimum of Lc 75 and a report that brighter
  text glared, not an industry pattern.
- Neutral step 11 is `oklch(0.724 0.0096 258)`: the lowest lightness that keeps Lc 50 on steps 1 to 4.
  It reads at Lc 53 on `card`; the ten products in 0007 range from 40 to 71.
- `FormFields` owns the space between fields (24px) and their width (672px). `FormActions` has the same
  width. Labels use the `Label` default of 14px.
- Values on detail screens are weight 400.

## Alternatives considered

- **Brighten body text again.** It would restore the gap but bring back the glare that was reported.
- **Limit the width in `DataBodyTemplate.Group`.** Stacked groups also hold tables and articles.
- **Let each form set its width.** Every demo had already chosen its own spacing.

## Consequences

- Body and secondary text are 25 Lc apart on `card`, a luminance ratio of about 1.67 on the modelled
  office monitor.
- Secondary text is below Lc 60, so text people must read belongs on step 12.
- Existing forms get larger labels and 32px action buttons with 14px text. They get the width and
  spacing only after they adopt `FormFields`.
- The form numbers come mostly from documentation pages, whose column width limits the inputs. 672px is
  a judgement inside the range, not a measured optimum.
- Comfort is not proven by any of this. Check a new rule on products that were not used to write it.

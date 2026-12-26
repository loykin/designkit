# 0009. Text contrast follows size and role

- Status: Accepted
- Date: 2026-12-26
- Replaces the text colours of [0007](0007-dense-screen-text-and-tables.md) and
  [0008](0008-secondary-text-and-form-column.md). Their table and form rules stay.

## Context

0007 and 0008 took text colours from the range other products use. That range runs from Lc 63 to 106
for body text, so it allows almost anything and explains nothing. 0008 then dimmed secondary text to
Lc 53 at every size, although DesignKit uses it mostly at 12px.

This decision starts from the sources instead.

| Finding | Source | Strength |
|---|---|---|
| Reading speed barely changes from 100% to 10% contrast, then falls quickly. Near the smallest comfortable size, text needs more contrast. Glare, ageing and low light reduce the tolerance | Legge and Cheung 2004 | Reading experiments; a review by the authors |
| Light text on dark is proofread worse than dark on light, and the loss grows as text shrinks (8 to 14pt tested) | Piepenbrock et al. 2014 | Controlled experiment, black and white only |
| Light text on dark is slowest to read in a dark room; in daylight-like light the difference disappears | Dobres et al. 2017 | Controlled experiment, glances at single words |
| 14px regular text: Lc 90 preferred for paragraphs. Other text: Lc 75 at 15px and Lc 90 at 12px. Lc 60 is the least for any content text | APCA guidelines | Expert guideline, not a standard |
| Dark mode text stays at or below Lc 90 | APCA discussion 106 | Provisional, larger study pending |

Not used: "light text blurs for people with astigmatism". It is often repeated, but we found no
controlled study of it.

## Decision

- **Body text (step 12) lies between Lc 80 and Lc 90 on steps 1 to 4.** 80 is the APCA value for 14px,
  interpolated between 12px and 15px. 90 is the dark-mode maximum. The value is
  `oklch(0.900 0.0029 265)`, near the middle, so a display that shifts it either way stays in range.
- **Secondary text (step 11) is Radix's published `oklch(0.769 0.0096 258)`,** Lc 60 on `background`
  and `card`.
- **Secondary text is dimmer or smaller, not both, when it is a sentence.** Descriptions, helper text
  and errors are 14px.
- **12px is for text read at a glance:** timestamps, counts, breadcrumbs, badges, short labels above a
  value. Nothing is below 12px.

## Alternatives considered

- **Follow APCA at every size.** Secondary text at 14px would need Lc 80, the same as body text, and
  the two levels would merge.
- **Keep the published step 12 (Lc 95).** Above the maximum, and it was reported as glaring.
- **Keep 0008 and enlarge only the small text.** Contrast would still drop below Lc 60.

## Consequences

- Body and secondary text are 25 Lc apart on `card`, as in 0008, but both are clearer. On six modelled
  displays their luminance ratio is 1.46 to 1.72, against 1.52 to 1.82 in 0008 and 1.32 to 1.48 in
  0007.
- 14px secondary text at Lc 60 is below the APCA guideline for its size. We accept that to keep two
  levels. It passes WCAG AA (4.5:1) on steps 1 to 4.
- 12px text on step 11 is further below it. Text that must be read does not go there.
- Pages with many descriptions are a little taller.
- `EmptyState` keeps its 12px description, because `ui/` is not edited
  ([0004](0004-ui-primitives-are-not-edited.md)).
- The sources measure legibility, not comfort. Nobody has yet compared these values on real displays.

## Sources

- Legge and Cheung 2004, [Psychophysics of Reading: Implications for Displaying Text](https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Legge%20Cheung%202004%20Psychophysics%20of%20reading-%20Implications%20for%20displaying%20text.pdf)
- Piepenbrock, Mayr and Buchner 2014, [Positive display polarity is particularly advantageous for small character sizes](https://doi.org/10.1177/0018720813515509) (abstract read)
- Dobres, Chahine and Reimer 2017, [Effects of ambient illumination, contrast polarity, and letter size](https://doi.org/10.1016/j.apergo.2016.11.001) (abstract read)
- [APCA in a Nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell.html) and
  [discussion 106 on maximum contrast](https://github.com/Myndex/SAPC-APCA/discussions/106)

# Writing docs

> Read this when: writing or editing anything in `README.md`, `docs/`, `CHANGELOG.md`, doc comments
> or commit messages.
> Parent: [../README.md](../README.md)

Say what a thing is and what it does, show code, and stop.

## Do

- State facts: "`useStyleInjector` writes inside `@layer designkit`."
- Lead with the code example when there is one, and explain only what the code does not show.
- Use the exact name of the component, prop, token or file.
- Say the limit when there is one: "Borders on `muted` reach about 1.28:1."
- Give a number and how it was measured, not an adjective ("Lc 90", not "readable").
- Keep one idea per sentence, and end the sentence once it is said.
- Put the history of a rule in its decision record or commit message, not in the rule.
- In `docs/guides/`, keep prose and the executable demo in agreement. Readers copy the demo more
  literally than the prose ([guides/ai-ui-implementation-contract.md](../guides/ai-ui-implementation-contract.md)).

## Don't

- An em dash that adds a contrast or a flourish. Use a full stop. A dash is fine as an empty table cell.
- Marketing words: seamless, powerful, robust, effortless, first-class, out of the box, simply, just,
  easily.
- Claims wider than the code: "any design system", "fully accessible", "all templates".
- "X, not Y" and "not only X but Y" constructions, or lists of three added for rhythm.
- Starting every bullet the same way.
- Bold for emphasis inside a sentence. Bold is for a term being defined, or the lead of a do/don't rule.
- A closing sentence that repeats what the section said.
- Working notes, requests or reports in the repository. They go in `.working/`
  ([../README.md](../README.md) rule 5).

## Check

Before finishing a doc change, read it once looking only for the items above. A quick scan:

```bash
grep -rnE ' — |\b(seamless|powerful|robust|effortless|out of the box|easily|simply)\b' README.md docs
```

Existing documents that predate this playbook are fixed when they are next edited. They are not all
rewritten at once.

# AI implementation Guides

> Read this when: implementing or reviewing a product workflow, building any create, edit or settings
> screen, or changing anything a Guide in `docs/guides/` names.
> Parent: [architecture.md](../architecture.md)

## Pick the Guide first

- **Do**, before implementing or reviewing a product workflow, inspect `docs/guides/manifest.json`
  and select the matching contract in `docs/guides/`.
- Entries under the Playground's **Guides** navigation are normative end-to-end implementation
  contracts. Existing template groups are visual API references only. **Don't** infer product
  structure from a template demo when a matching Guide exists.
- The current guide IDs are `managed-table`, `kubernetes-workspace`, `form-workflow`,
  `publishing-workflow`, and `commerce-workflow`.
- **Don't** add an AI Guide to a visual template merely because a workflow happens to use that
  template.
- **Do**, before writing or reviewing a Guide's executable TSX, read
  [`docs/guides/ai-ui-implementation-contract.md`](../guides/ai-ui-implementation-contract.md).
  **Because** a Guide demo is copied more literally than its prose; hand-rolled Tailwind in the demo
  teaches the wrong lesson regardless of what the Markdown says.

## Guide maintenance gate

Guide maintenance is part of DesignKit development, not optional follow-up documentation. Before
marking a change complete, determine whether it changes or demonstrates any of the following:

- page hierarchy, route destinations, or template selection;
- action, toolbar, filter, form, detail, pagination, loading, refresh, or error placement;
- query/state boundaries or the component boundary intended to isolate updates;
- a workflow already named in `docs/guides/manifest.json`;
- a new complete product workflow shown in the Playground.

If any item applies, update every affected AI Guide in the same change. A Guide-impacting change is
incomplete until all applicable surfaces below agree:

1. The executable Playground Guide demo.
2. Its canonical `docs/guides/<guide-id>.md` contract, including code and review checklist.
3. `docs/guides/manifest.json` metadata and `docs/guides/README.md` index.
4. Playground definition, `patternId`, raw Markdown import, AI Guide mapping, source mapping, and
   Guides navigation.
5. The root npm `README.md` discovery table and an `npx @loykin/designkit guide <guide-id>` example.
6. `docs/consumer-guide.md` cross-references when template selection or consumer behavior changed.
7. Guide registry, distribution, CLI, and packed-consumer tests.
8. The playbook that holds a rule future agents must follow (this file, or another under
   `docs/playbooks/`), and the [`AGENTS.md`](../../AGENTS.md) index when that rule changed.

- **Don't** maintain separate CLI-only guide prose. **Because** the CLI (`cli/designkit.mjs`) reads
  the canonical Markdown through `docs/guides/manifest.json`.
- **Do**, after changing a Guide, run both `node cli/designkit.mjs guide list` and
  `node cli/designkit.mjs guide <guide-id> --prompt` and verify that the new content is present.
- **Do**, when no Guide is affected, explicitly record that conclusion in the final handoff instead
  of silently skipping the check.

Check: `src/PatternGuideRegistry.test.ts` (`pnpm test`) asserts the registry, the Guide index, the
consumer-guide links and the form contract below.

## Form workflow — required contract

For every ordinary create, edit, or settings screen, read and follow
[`docs/guides/form-workflow.md`](../guides/form-workflow.md) before changing code.

- Use a full route page by default. A Sheet is not the default form container.
- Use one `DataBodyTemplate` root and `DataBodyTemplate.Group layout="stacked"` for every semantic
  form section.
- Create, edit, and settings domains do not select different layouts. They all use the stacked form
  shape; only the number of Groups and save boundaries vary.
- Implement each semantic Group as a named component, like tab-scoped content. Keep section-only
  state, pending indicators, validation, and errors inside that section boundary when possible.
- The route component owns only page-level breadcrumb, title, description, and routing concerns. Do
  not lift Group-specific state into the page header.
- One create/edit operation normally owns one form across all Groups and one bottom action row. Split
  settings into separate forms only when those categories are independently saved.
- Keep Cancel before the right-aligned primary submit action. Validation text belongs directly below
  its field; form-level failure belongs inside the same form boundary above its actions.
- Form libraries are application choices and must not change the visual contract. The executable
  Playground example uses React Hook Form only to prove shared state across modular Groups;
  `react-hook-form` must remain a Playground-only dependency and must not be added to DesignKit
  dependencies or peer dependencies.

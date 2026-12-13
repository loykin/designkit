# DesignKit documentation

Each kind of document has one home. Put new text in the folder whose question it answers.

| Where | Reader | Answers | Changes when |
|---|---|---|---|
| [`consumer-guide.md`](consumer-guide.md) | Apps using the package | How do I install, theme and compose DesignKit? | Consumer-visible behaviour or the token contract changes (same change as the code) |
| [`architecture.md`](architecture.md) | Contributors | Where does a change belong? Which folder and tier owns what? | The structure or an owner changes |
| [`guides/`](guides/) | AI assistants and developers building product screens | Which template, slots and states does a complete workflow use? | A workflow's structure changes ([`playbooks/guides.md`](playbooks/guides.md) "Guide maintenance gate") |
| [`migration/`](migration/) | Apps upgrading | What do I change when upgrading? | A release changes consumer-visible behaviour or defaults |
| [`playbooks/`](playbooks/) | Contributors | Which rules must my change follow, and which check enforces them? | A rule is added, changed or removed |
| [`decisions/`](decisions/) | Contributors | What was decided, why, and what was given up? | Never edited after acceptance; superseded by a new record |

## Rules

1. **One home per fact.** If two documents would state the same thing, keep it in one and link to it.
2. **Every playbook starts with `> Read this when:` and `> Parent:`** so a reader can decide whether
   to open it. Playbooks name [`architecture.md`](architecture.md) or another playbook as parent, and
   [`playbooks/README.md`](playbooks/README.md) lists each one. [`AGENTS.md`](../AGENTS.md) is only an
   index into them.
3. **Playbooks are rules:** "do / don't, because", with the code location that carries the rule and
   the test or lint that checks it.
4. **Decisions are records** of a choice between real alternatives. Do not edit an accepted one;
   supersede it.
5. **No working notes in the repository.** Requests, plans, reports, measurements and scratch go in
   `.working/` (gitignored). Code and docs never link to it. A finding that must outlive the note
   becomes a test, a playbook rule or a decision record.
6. **English only.**
7. **Same change.** A change that alters documented behaviour or breaks a documented rule updates the
   document in the same change.

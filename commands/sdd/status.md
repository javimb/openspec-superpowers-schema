---
description: Show where a change stands across the four phases and what to run next.
---

Report the status of an OpenSpec change using the openspec-superpowers schema. This is read-only and offline: do not call `gh` or any network tool.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/sdd:new-change`;
- more than one → ask which change to report;
- exactly one → use it.

**Read the state.** Run `openspec status --change <name> --json` and read the `artifacts` array (each has an `id` and a `status` of `done`, `ready`, or `blocked`). Map the artifacts to the four phases:

| Phase | Artifacts |
| --- | --- |
| `new-change` | brainstorm, design, proposal |
| `specs+plan` | specs, plan |
| `implement` | verify, retrospective (produced at the end of apply) |
| `archive` | — (the archive step itself) |

**Mark each phase:**

- `new-change`, `specs+plan`: ✅ when every artifact in the phase is `done`; ⏳ when some are `done` (or `ready`) but not all; ◻ when none are.
- `implement`: ✅ when both verify and retrospective are `done`; ⏳ when plan is `done` but verify/retrospective are not (apply underway); ◻ when plan is not `done`.
- `archive`: ✅ when the change no longer appears in `openspec list --json` (it was archived); otherwise ◻.

**Print one line**, then the next command. Use this shape:

```
new-change ✅ · specs+plan ⏳ · implement ◻ · archive ◻ → Next: /sdd:specs
```

`Next:` is the first phase, left to right, that is not ✅:

- `new-change` not ✅ → `/sdd:new-change`
- `specs+plan` not ✅ → `/sdd:specs`
- `implement` not ✅ → `/sdd:implement`
- all three ✅ but `archive` not ✅ → `/sdd:archive`
- `archive` ✅ → `(none — change archived)`

Print only the line and the next command; offer nothing else unless the user asks.

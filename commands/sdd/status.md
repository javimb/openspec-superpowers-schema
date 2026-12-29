---
description: Show where a change stands across the four phases and what to run next.
argument-hint: <change-name>
---

Report the status of an OpenSpec change using the openspec-superpowers schema. This is read-only and offline: do not call `gh` or any network tool.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/sdd:new-change`;
- more than one → ask which change to report;
- exactly one → use it.

**Read the state.** Run `openspec status --change <name> --json`.

- If the output has no `artifacts` array (the CLI returned a `change_error`), the change is not active. Run `openspec list --archived --json`: if `<name>` is there, print `new-change ✅ · specs+plan ✅ · implement ✅ · archive ✅ → Next: (none — change archived)` and stop. Otherwise report that the change was not found.
- Otherwise read the `artifacts` array (each has an `id` and a `status` of `done`, `ready`, or `blocked`) and map the artifacts to the four phases:

| Phase | Artifacts |
| --- | --- |
| `new-change` | brainstorm, design, proposal |
| `specs+plan` | specs, plan |
| `implement` | verify, retrospective (produced at the end of apply) |
| `archive` | — (the archive step itself; ◻ until archived) |

**Mark each phase:**

- `new-change`, `specs+plan`: ✅ when every artifact in the phase is `done`; ⏳ when some are `done` (or `ready`) but not all; ◻ when none are.
- `implement`: ✅ when both verify and retrospective are `done`; ⏳ when plan is `done` but verify/retrospective are not (apply underway); ◻ when plan is not `done`.
- `archive`: ◻ while the change is active.

**Print one line**, then the next command. Use this shape:

```
new-change ✅ · specs+plan ⏳ · implement ◻ · archive ◻ → Next: /sdd:specs
```

`Next:` is the first phase, left to right, that is not ✅:

- `new-change` not ✅ → `/sdd:new-change`
- `specs+plan` not ✅ → `/sdd:specs`
- `implement` not ✅ → `/sdd:implement`
- all three ✅ but `archive` not ✅ → `/sdd:archive`

Print only the line and the next command; offer nothing else unless the user asks.

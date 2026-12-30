---
description: Show where a change stands across its phases and what to run next.
argument-hint: <change-name>
---

Report the status of an OpenSpec change using its schema. This is read-only and offline: do not call `gh` or any network tool.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/takt:new-change`;
- more than one → ask which change to report;
- exactly one → use it.

**Read the state.** Run `openspec status --change <name> --json`.

- If the output has no `artifacts` array (the CLI returned a `change_error`), the change is not active. Run `openspec list --archived --json`: if `<name>` is there, read the schema from the archived change's `.openspec.yaml` (`openspec/changes/archive/*-<name>/.openspec.yaml`). If it is `takt-slim`, print `slim-change ✅ · archive ✅ → Next: (none — change archived)`; otherwise print `new-change ✅ · specs+plan ✅ · implement ✅ · archive ✅ → Next: (none — change archived)`. Stop.
- Otherwise read `schemaName` and the `artifacts` array (each has an `id` and a `status` of `done`, `ready`, or `blocked`).

**Slim change (`schemaName` is `takt-slim`).** Render the two slim phases:

| Phase | Artifacts |
| --- | --- |
| `slim-change` | specs (optional), verify |
| `archive` | — (the archive step itself; ◻ until archived) |

- `slim-change`: ✅ when `verify` is `done`; ⏳ when `specs` is `done` but `verify` is not; ◻ when none are `done`.
- `archive`: ◻ while the change is active.

Print one line, then the next command. Use this shape:

```
slim-change ⏳ · archive ◻ → Next: /takt:slim-change
```

`Next:` is the first phase, left to right, that is not ✅:

- `slim-change` not ✅ → `/takt:slim-change`
- `slim-change` ✅ but `archive` not ✅ → `/takt:archive`

Print only the line and the next command; offer nothing else unless the user asks.

**Main change (any other schema).** Map the artifacts to the four phases:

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
new-change ✅ · specs+plan ⏳ · implement ◻ · archive ◻ → Next: /takt:specs
```

`Next:` is the first phase, left to right, that is not ✅:

- `new-change` not ✅ → `/takt:new-change`
- `specs+plan` not ✅ → `/takt:specs`
- `implement` not ✅ → `/takt:implement`
- all three ✅ but `archive` not ✅ → `/takt:archive`

Print only the line and the next command; offer nothing else unless the user asks.

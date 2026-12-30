---
description: Implement a change's plan using worktrees and subagent-driven development.
argument-hint: <change-name>
---

Implement an OpenSpec change using the openspec-superpowers schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/sdd:new-change`;
- more than one → ask which change to implement;
- exactly one → use it.

**Guard before implementing.** Run `openspec instructions apply --change <name> --json` and read `schemaName`, `state` and `missingArtifacts`. If `schemaName` is `openspec-slim`, STOP and point the user at `/sdd:slim-change`; the slim schema is never implemented through this command.

`state` is `"blocked"`, `"ready"`, or `"all_done"`:

- `"all_done"` → STOP: apply is already complete. Point the user at `/sdd:archive`.
- `"blocked"` with non-empty `missingArtifacts` → STOP and report exactly which artifacts are missing, pointing at `/sdd:specs` (for specs/plan) or `/sdd:new-change` (for brainstorm/design/proposal) as appropriate.
- `"blocked"` with empty `missingArtifacts` → STOP and surface the `instruction` field verbatim (for example an empty plan).
- `"ready"` → proceed.

Do not implement when the state is anything but `"ready"`.

**Implement.** When the guard passes, run `openspec instructions apply --change <name>` and follow its instruction exactly: create a git worktree, drive subagent-driven development task by task, then verify, retrospective, queue learnings into `openspec/learnings.md`, PR, and archive. Never implement plan tasks in the main conversation — always via the worktree and subagents the instruction prescribes.

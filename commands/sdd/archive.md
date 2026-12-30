---
description: Archive a completed change: sync specs and merge.
argument-hint: <change-name>
---

Archive a completed OpenSpec change using the change's schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user there is nothing to archive;
- more than one → ask which change to archive;
- exactly one → use it.

**Read the schema and artifacts.** Run `openspec status --change <name> --json` and read `schemaName` and the `artifacts` array.

**Guard 1 — verification.** Confirm `openspec/changes/<name>/verify.md` exists and that its Overall Decision is not `- [x] ❌ FAIL`. If it is missing or FAIL, STOP and point the user at `/sdd:slim-change` for an `openspec-slim` change, otherwise at `/sdd:implement` (which produces verify.md).

**Guard 2 — retrospective (only when the schema has that artifact).** If the schema's `artifacts` include `retrospective`, confirm `openspec/changes/<name>/retrospective.md` exists. If missing, STOP and point the user at `/sdd:implement`. A schema without a `retrospective` artifact (such as `openspec-slim`) skips this guard.

**Skip the promote walk.** Archive never queues or promotes learnings. Pending learnings in `openspec/learnings.md` are triaged later on demand with `/sdd:learnings` and never block archive.

**Archive gate.** Read `openspec/schemas/<schemaName>/schema.yaml` and find the step named **Archive gate** in its apply instruction. If it exists, follow it verbatim before archiving; it can STOP the archive (for example when a code PR is not merged or a commit is not on the default branch). If the schema has no Archive gate step, skip this.

**Archive.** Run `openspec archive <name> -y`, then follow the schema's **Archive** step for the commit, push and merge. For `openspec-slim` this runs on the specs PR's branch, pushes, and asks about merging the open PR (or merges locally when there is no PR).

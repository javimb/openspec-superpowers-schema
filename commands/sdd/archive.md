---
description: Archive a completed change: sync specs and merge.
argument-hint: <change-name>
---

Archive a completed OpenSpec change using the openspec-superpowers schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user there is nothing to archive;
- more than one → ask which change to archive;
- exactly one → use it.

**Guard 1 — verification.** Confirm `openspec/changes/<name>/verify.md` exists and that its Overall Decision is not `- [x] ❌ FAIL`. If it is missing or FAIL, STOP and point the user at `/sdd:implement` (which produces verify.md).

**Guard 2 — retrospective.** Confirm `openspec/changes/<name>/retrospective.md` exists. If missing, STOP and point the user at `/sdd:implement`.

**Pending learnings do not block archive.** Candidates queued in `openspec/learnings.md` are triaged later on demand with `/sdd:learnings`; archive never asks about them or waits for them.

**Archive.** Run `openspec archive <name> -y`, then follow `schema.yaml`'s archive step for the commit, push, and merge.

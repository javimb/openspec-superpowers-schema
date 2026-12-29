---
description: Archive a completed change: promote learnings, sync specs, and merge.
argument-hint: <change-name>
---

Archive a completed OpenSpec change using the openspec-superpowers schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user there is nothing to archive;
- more than one → ask which change to archive;
- exactly one → use it.

**Guard 1 — verification.** Confirm `openspec/changes/<name>/verify.md` exists and that its Overall Decision is not `- [x] ❌ FAIL`. If it is missing or FAIL, STOP and point the user at `/sdd:implement` (which produces verify.md).

**Guard 2 — retrospective.** Confirm `openspec/changes/<name>/retrospective.md` exists. If missing, STOP and point the user at `/sdd:implement`.

**Promote learnings.** If the retrospective's `§6 Promote candidates → long-term learning` section contains any candidate with **no resolution at all** (neither a `✅ applied` / `❌ declined` checkmark nor a `⏸ deferred` marker), run that step now for those unresolved candidates. A candidate already marked `⏸ deferred` is settled — it carries forward to the next cycle and must NOT be re-walked here. Read the procedure from `schema.yaml`'s `apply.instruction` step 6 ("Promote learnings") and follow it — do not re-encode it here, because `openspec instructions apply` returns only a generic message once every task is already checked.

**Archive.** Run `openspec archive <name> -y`, then follow `schema.yaml`'s archive step for the commit, push, and merge.

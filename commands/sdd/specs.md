---
description: Write the specs and implementation plan for a change.
argument-hint: <change-name>
---

Produce the specs and plan artifacts for an OpenSpec change using the openspec-superpowers schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/sdd:new-change`;
- more than one → ask which change to advance;
- exactly one → use it.

**Guard the schema and step.** Run `openspec status --change <name> --json` and read `schemaName` and the `artifacts` array. If `schemaName` is `openspec-slim`, STOP and point the user at `/sdd:slim-change`; the slim schema does not use this command's specs and plan artifacts.

If `specs` or `plan` has `status: "blocked"` and its `missingDeps` names `design` or `proposal`, STOP and tell the user to run the owning command `/sdd:new-change` first — the brainstorm/design/proposal artifacts are not done yet.

**Write the artifacts.** Otherwise run, in order:

1. `openspec instructions specs --change <name>` and follow it verbatim.
2. `openspec instructions plan --change <name>` and follow it verbatim.

When both are done, tell the user the next step is `/sdd:implement` in a fresh session.

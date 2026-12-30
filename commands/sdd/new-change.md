---
description: Start a change: scaffold it and run brainstorm, design, then proposal.
argument-hint: <change-name>
---

Create or advance an OpenSpec change through its first three artifacts (brainstorm, design, proposal) using the openspec-superpowers schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → treat the name as missing and ask the user for a change name to create;
- more than one → ask which change to advance;
- exactly one → use it.

**STOP on a slim change.** If the name is listed by `openspec list --json`, run `openspec status --change <name> --json` and read `schemaName`. If it is `openspec-slim`, STOP and point the user at `/sdd:slim-change`; the slim schema does not use brainstorm, design or proposal.

**Scaffold.** If the name is not listed by `openspec list --json`, create it with `openspec new change <name>`.

**Run the three artifacts in order.** Read `openspec status --change <name> --json`. For `brainstorm`, then `design`, then `proposal`, run `openspec instructions <artifact> --change <name>` and follow it verbatim for every artifact whose status is not `done`, stopping only when all three are `done`. If all three are already `done`, warn the user that re-running overwrites them and ask before proceeding.

**Finish with the capability review.** Print the `### New Capabilities` and `### Modified Capabilities` lists from `openspec/changes/<name>/proposal.md` so the user can review which specs will be written next. Do not start the specs phase.

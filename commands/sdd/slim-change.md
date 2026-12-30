---
description: Record spec deltas from code that already exists and open the specs PR.
argument-hint: "[change-name] [uncommitted | commit <sha> | <pr-url> | path <path>]"
---

Run a slim change through specs, verify and the specs PR using the openspec-slim schema. It invokes no Superpowers skills and never prompts for, plans, tests or reviews code.

**Resolve the change.** Parse `$ARGUMENTS` as an optional change name followed by an optional input. If the first token looks like an input (`uncommitted`, `commit`, `path`, or a URL), treat the change name as absent and the whole argument as the input. If the change name is absent, run `openspec list --json`:

- zero active changes → ask the user for a change name;
- more than one → ask which change to use;
- exactly one → use it.

The input is one of `uncommitted`, `commit <sha>`, a PR URL, or `path <path>`. If it is absent, default to `uncommitted`. If it is malformed, stop and show the accepted forms.

**Scaffold or guard the schema.** If the change name is not listed by `openspec list --json`, create it with `openspec new change <name> --schema openspec-slim`. Otherwise run `openspec status --change <name> --json` and read `schemaName`. If it is not `openspec-slim`, STOP and tell the user this is not a slim change, pointing at the owning command for its schema (`/sdd:new-change`, `/sdd:specs` or `/sdd:implement`).

**Run the artifacts.**

1. Run `openspec instructions specs --change <name>` and follow it verbatim with the input.
2. Run `openspec instructions verify --change <name>` and follow it verbatim with the input. If verify.md's Overall Decision is FAIL, STOP and report the contradiction: there is no PR and no archive, and the change folder can be deleted.
3. Run `openspec instructions apply --change <name>` and follow only its **Specs PR** step. Do not run the Archive gate or Archive steps.

When the specs PR is created or updated, stop and tell the user the next step is `/sdd:archive`.

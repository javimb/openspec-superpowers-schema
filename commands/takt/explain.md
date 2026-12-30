---
description: Explain a change's design.md or plan.md as a quick HTML page.
argument-hint: <change-name> [design|plan]
---

Explain a change's `design.md` or `plan.md` using the `takt-explain` skill.

**Resolve the change.** If `$1` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/takt:new-change`;
- more than one → ask which change to explain;
- exactly one → use it.

**Pick the artifact.** If `$2` is `design` or `plan`, use that artifact. Otherwise explain `design.md` if `openspec/changes/<name>/design.md` exists, else `plan.md`. If neither file exists, stop and tell the user the artifact must be created first (`/takt:new-change` for design, `/takt:specs` for plan).

**Render.** Load the `takt-explain` skill and run it on `openspec/changes/<name>/<artifact>.md`. Report the HTML path and the verdict summary it prints.

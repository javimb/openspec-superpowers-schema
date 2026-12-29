---
description: Implement a change's plan using worktrees and subagent-driven development.
---

Implement an OpenSpec change using the openspec-superpowers schema.

**Resolve the change.** If `$ARGUMENTS` is given, use it as the change name. Otherwise run `openspec list --json`:

- zero active changes → stop and tell the user to start one with `/sdd:new-change`;
- more than one → ask which change to implement;
- exactly one → use it.

**Guard before implementing.** Run `openspec instructions apply --change <name> --json` and read `state` and `missingArtifacts`. If `state` is not `"ready"` or `missingArtifacts` is non-empty, STOP and report exactly which artifacts are missing, pointing at `/sdd:specs` (for specs/plan) or `/sdd:new-change` (for brainstorm/design/proposal) as appropriate. Do not proceed.

**Implement.** When the guard passes, run `openspec instructions apply --change <name>` and follow its instruction exactly: create a git worktree, drive subagent-driven development task by task, then verify, retrospective, and PR, and finally the promote-learnings step. Never implement plan tasks in the main conversation — always via the worktree and subagents the instruction prescribes.

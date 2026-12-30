<!-- Drop this section into your project's AGENTS.md (or similar) so your coding agent routes future work using this schema correctly. -->

## Workflow routing (read on session start)

This repo uses [openspec-superpowers-schema](https://github.com/javimb/openspec-superpowers-schema) to bridge OpenSpec and Superpowers. This section is the routing guidance for agentic workers.

### Entry routing


| Trigger you observe                                                                        | What to do                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| User starts a narrative "design discussion / let's brainstorm"                             | Run verbal `superpowers:brainstorming`, but **do NOT** write to `docs/superpowers/specs/`. Once the conversation converges per the 5 criteria below, promote to `/sdd:new-change` |
| User invokes `/sdd:new-change` / `/sdd:specs` / `/sdd:implement` / `/sdd:slim-change` / `/sdd:archive` / `/sdd:learnings` directly | Follow the schema's flow; artifact instructions inject at each step                                                                                                               |
| Code already exists outside the full lifecycle (backfill or hotfix) or user invokes `/sdd:slim-change` | Run `/sdd:slim-change` on an `openspec-slim` change: specs → verify → specs PR, then `/sdd:archive`; no Superpowers skills, no planning/testing/reviewing code |
| User hands over a batch source (roadmap path, GitHub issues URL/query, Jira/Linear export, pasted backlog) or invokes `/sdd:batch` | Run `/sdd:batch <source>`: normalize into a manifest, implement each change autonomously with stacked PRs, log decisions in `openspec/batches/YYYY-MM-DD-<slug>.md` (archived under `openspec/batches/archive/` when finished); never ask mid-run, never merge PRs |
| User explicitly says bug fix / typo / config tweak / doc update                            | Direct PR — **do NOT** open a change (see skip rules below)                                                                                                                       |
| User is mid-change                                                                         | Continue with `/sdd:new-change`, `/sdd:specs`, `/sdd:implement`, or `/sdd:archive` (run `/sdd:status` when unsure)                                                                |
| User wants to review retrospective promote candidates                                      | Run `/sdd:learnings` to triage pending entries in `openspec/learnings.md` (promote / decline / keep pending); never block archive on them                                         |

### Leveraging superpowers:subagent-driven-development for implementation

On `/sdd:implement`, the schema's apply instruction always invokes **superpowers:subagent-driven-development** to execute the plan.md micro-tasks with fresh subagents per task. The use of this skill is mandatory, never use an alternative approach even for simple tasks. Avoid going directly to implementation of plan.md.

### When NOT to use sdd (direct PR)


| Scenario                                                                                                              | Direct PR?  |
| --------------------------------------------------------------------------------------------------------------------- | ----------- |
| New feature / new capability / architectural change / breaking change                                                 | ❌ Use sdd   |
| Bug fix (no contract change) / test backfill / linter tweak / non-breaking upgrade / typo / docs / config value tweak | ✅ Direct PR |


### Verbal brainstorm → sdd promotion criteria

All 5 must hold before promoting (any missing → keep brainstorming, **never** write to `docs/superpowers/specs/`):

1. **Scope locked** — one sentence describes what's in / out
2. **Major design forks resolved** — alternatives weighed; remaining TBDs have an owner and impact-scope statement
3. **Cross-system dependencies mapped** — ready / mockable / genuinely unknown — pick one per dep
4. **Acceptance criteria stateable** — concrete pass conditions (e.g., `./mvnw clean verify` passes + N deliverables)
5. **Conversation converging** — recent turns are confirmations, not new alternatives

When all 5 hold → proactively suggest "ready to `/sdd:new-change`?" — wait for user ack. Never auto-trigger.

### Front-door anti-patterns (don't do)

- Letting brainstorming write to `docs/superpowers/specs/`
- Letting writing-plans write to `docs/superpowers/plans/`
- Promoting to sdd with unresolved blocking TBDs
- Opening a change for bug fix / typo

# takt

**Spec-driven development at the pace you set.**

takt is a workflow layer for [OpenSpec](https://github.com/Fission-AI/OpenSpec) and [Superpowers](https://github.com/obra/superpowers): OpenSpec's artifact governance defines the **what**, Superpowers' execution skills define the **how**, and takt ties them together. Run a change step by step behind human-reviewed gates, or hand a whole roadmap to hands-off batch mode. Both modes run through the same evidence gates and learning loop.

## Choose your pace

**Step-by-step** — you approve each gate; slow and deliberate:

```bash
/takt:new-change my-feature   # → scaffold + brainstorm + design + proposal
/takt:specs my-feature        # → specs + plan
/takt:implement my-feature    # → worktree + subagent-driven development, verify, retrospective, queue learnings, PR
/takt:archive my-feature      # → sync specs, archive, merge
```

**Hands-off batch** — hand over a source of work and let it run unattended:

```bash
/takt:batch ROADMAP.md        # or a GitHub issues URL/query, Jira/Linear export, or pasted text
```

Batch runs each item through the same lifecycle, stacks the PRs in order, and records every decision (with rationale, alternatives, impact, and risk) in a decision ledger. It never asks mid-run and never merges PRs for you.

What both modes share: the same evidence gates (verification against specs and design), the same retrospective, and the same learning loop that queues improvements into `openspec/learnings.md`.

## Why takt

OpenSpec governs **what to do** (artifact lifecycle: proposal / specs / tasks / verify / sync & archive, etc.). Superpowers governs **how to do it** (execution discipline: brainstorming, writing-plans, TDD, code review). Each is solid on its own; interleaving them in real development surfaces three structural problems:

1. **Output duplication** — brainstorming writes design output to `docs/superpowers/specs/`; OpenSpec re-authors `proposal.md` / `design.md` in the change directory, with overlapping content.
2. **Task fragmentation** — OpenSpec's `tasks.md` (coarse checkboxes) and Superpowers' `plan.md` (TDD micro-steps) describe the same work in different formats, locations, and progress trackers.
3. **Manual orchestration** — the user has to decide on every step which skill to invoke; the two systems do not connect on their own.

takt mitigates those issues by orchestrating the explicit calls of Superpowers' skills where needed, including guardrails to avoid orphan artifacts. It also adds an evidence-first `retrospective` artifact filling a gap Superpowers does not natively cover.

### Why a custom schema rather than modifying existing skills?

Editing the `opsx` skill files directly is invasive and fragile because skills are overwritten on OpenSpec upgrades.

A custom schema uses OpenSpec's **native project-level schema mechanism**: the CLI validates structure, `openspec schemas` lists it automatically, each change picks its schema independently (`--schema spec-driven`, `--schema takt` or `--schema takt-slim`), and no existing SKILL.md or command file is modified.

Inspired by [JiangWay's superpowers-bridge](https://github.com/JiangWay/openspec-schemas). This is a simplified fork: English-only, generalized for any subagent-capable platform (not just Claude Code), and routed through AGENTS.md instead of CLAUDE.md.

## Requirements

- Subagent-capable platform (Claude Code, OpenCode, Codex, etc.). takt does not support runtimes without subagent support because the alternative executor (executing-plans) loses TDD and code-review transitive activation, defeating Superpowers' value. If your platform lacks subagent support, use OpenSpec's default spec-driven schema instead.
- [Superpowers](https://github.com/obra/superpowers) plugin installed.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) installed and configured in your project with all commands (not only core) available: `openspec init` and `openspec config profile`.

## Install

<details>
<summary>Install prompt (copy into your agent)</summary>

```
Install the takt workflow for OpenSpec into this project:

1. Verify that the project has an `openspec/` directory (if missing, ask me to configure OpenSpec in this project with `openspec init` and to enable all commands with `openspec config profile`).
2. Verify that the following Superpowers skills are available: brainstorming, writing-plans, using-git-worktrees, subagent-driven-development, finishing-a-development-branch.
3. Clone https://github.com/javimb/takt to a temp directory.
4. Copy both `openspec/schemas/takt/` and `openspec/schemas/takt-slim/` from the cloned repository to `openspec/schemas/takt/` and `openspec/schemas/takt-slim/` in the current project.
5. Copy the `/takt:*` slash commands and the `takt-explain`, `takt-learnings`, and `takt-batch` skills, auto-detecting the harness:
   a. Detect the harness from existing project dot-dirs and config (`.claude/`, `.opencode/`, `opencode.json` / `opencode.jsonc`, `CLAUDE.md`, `AGENTS.md`, `.agents/`, `.codex/`, `.cursor/`, `.gemini/`, `.antigravity/`, `.pi/`, `.copilot/`) and from binaries on `PATH` (`claude`, `opencode`, `codex`, `gemini`, `agy`, `pi`, `cursor`).
   b. Copy from the cloned repo:
      - `commands/takt/` → the harness's commands dir: Claude Code → `.claude/commands/takt/`, OpenCode → `.opencode/commands/takt/`.
      - `skills/takt-explain/`, `skills/takt-learnings/`, and `skills/takt-batch/` → the harness's skills dir: Claude Code → `.claude/skills/<skill>/`, OpenCode → `.opencode/skills/<skill>/` (or `.agents/skills/<skill>/`), `.agents/`-aware harnesses (Codex, Cursor, Gemini) → `.agents/skills/<skill>/`.
   c. If exactly one harness is detected, copy there. If several are detected, copy to all of them and list which. If none is detected or it is ambiguous, ask me which harness to target. Harnesses without native slash commands (Codex, Pi) get the skills only.
6. Run `openspec schema validate takt` and `openspec schema validate takt-slim` to verify.
7. Run `openspec schemas` and confirm both `takt` and `takt-slim` are listed.
8. Edit `openspec/config.yaml` to use `schema: takt` (the main schema; slim changes opt in with `openspec new change <name> --schema takt-slim`).
9. If AGENTS.md (or equivalent) exists, append `openspec/schemas/takt/templates/AGENTS.fragment.md` as a new section. Otherwise, ask me to create it based on the fragment.
10. Merge `openspec/schemas/takt/templates/gitattributes.fragment` into the project's root `.gitattributes`: if the file is missing, create it with the fragment's content; otherwise append the fragment's lines (merging any existing section for the same paths).
11. Clean up the temp directory.
12. Show me the final state.
```

</details>

## Upgrade & migration

If your project already has an older install (from before the `takt` rename) or an existing `takt` install, use this prompt. It upgrades a `takt` install and migrates an older install to the `takt` names. Historical records — archived changes, `openspec/learnings.md`, archived batch ledgers — are left alone and only reported.

<details>
<summary>Upgrade / migration prompt (copy into your agent)</summary>

```
Upgrade or migrate the takt workflow for OpenSpec in this project:

1. Detect what is installed, per artifact:
   - old install artifacts: `openspec/schemas/openspec-superpowers/`, `openspec/schemas/openspec-slim/`, and old copies of the `/sdd:*` commands (`commands/sdd/`) or `sdd-explain`, `sdd-learnings`, `sdd-batch` skills in the harness's commands/skills dirs;
   - takt install artifacts: `openspec/schemas/takt/`, `openspec/schemas/takt-slim/`, `commands/takt/`, and the `takt-explain`, `takt-learnings`, `takt-batch` skills.
   If any old artifact is present, follow the migration path below — even if some takt artifacts already exist alongside it. If only takt artifacts exist, follow the same steps (diff, ack, overwrite) without old-artifact removal or config rewrites; abort if `openspec/schemas/takt/` is missing. If nothing is installed, abort and tell me to use the install instructions instead.
2. Verify that the following Superpowers skills are available: brainstorming, writing-plans, using-git-worktrees, subagent-driven-development, finishing-a-development-branch.
3. Clone https://github.com/javimb/takt to a temp directory.
4. Before changing anything, check active changes under `openspec/changes/` for old schema ids (`openspec-superpowers`, `openspec-slim`) — inspect each active change's `.openspec.yaml` `schema` field and grep `openspec/changes/` for the old ids. If any active change references an old schema id, STOP before touching anything and tell me which changes need finishing/archiving or updating first. Do not silently edit in-flight changes.
5. Show me the diff between the project's current schemas (`openspec/schemas/takt/` and `openspec/schemas/takt-slim/`, or the old `openspec/schemas/openspec-superpowers/` and `openspec/schemas/openspec-slim/` when those are what exists) and the same directories from the cloned repository, noting any old directories that will be removed and any schema directory that is missing in this project and will be added. Wait for my ack before overwriting or removing anything.
6. After my ack:
   - Copy `openspec/schemas/takt/` and `openspec/schemas/takt-slim/` from the cloned repo into this project.
   - Remove the old schema directories `openspec/schemas/openspec-superpowers/` and `openspec/schemas/openspec-slim/` if present.
   - In `openspec/config.yaml`, rewrite the schema ids: `openspec-superpowers` → `takt`, `openspec-slim` → `takt-slim`.
7. Re-copy the `/takt:*` commands and the `takt-explain`, `takt-learnings`, and `takt-batch` skills into the harness's commands/skills dirs, re-detecting the harness from the project as in the install instructions. Remove the old command directory (e.g. `.claude/commands/sdd/` or `.opencode/commands/sdd/`) and the old `sdd-explain`, `sdd-learnings`, `sdd-batch` skill copies if present. If the harness is ambiguous, ask me.
8. If AGENTS.md (or equivalent) contains a workflow-routing section, show me the diff between that section and `openspec/schemas/takt/templates/AGENTS.fragment.md` from the cloned repo and follow the same ack pattern from step 5; that replacement rewrites `/sdd:*` and `sdd-*` names and bare "sdd" prose in the section. Otherwise, append the fragment as a new section.
9. If the project's root `.gitattributes` exists, show me the diff between its openspec section (if any) and `openspec/schemas/takt/templates/gitattributes.fragment` from the cloned repo, and follow the same ack pattern from step 5. If the file is missing, create it with the fragment's content.
10. Leave history alone: do NOT rewrite old identifiers in archived changes (`openspec/changes/archive/`), entries in `openspec/learnings.md`, archived batch ledgers (`openspec/batches/archive/`), or historical notes. After migrating, scan for remaining references to `openspec-superpowers`, `openspec-slim`, `/sdd:`, and `sdd-` under `openspec/`, AGENTS.md, and the harness commands/skills dirs, and report the locations informationally (no edits).
11. Run `openspec schema validate takt` and `openspec schema validate takt-slim` to verify, then run `openspec schemas` and confirm both `takt` and `takt-slim` are listed.
12. Clean up the temp directory.
13. Show me the final state.
```

</details>

## Commands

The `/takt:*` commands walk a change through the schema's phases. Each resolves the change, checks it is at the right step, and delegates to `openspec instructions <artifact>` — the procedures themselves stay in `schema.yaml`, and the commands never re-encode them.

| Command | Phase | Does |
| --- | --- | --- |
| `/takt:new-change` | brainstorm · design · proposal | Scaffolds the change and runs the first three artifacts |
| `/takt:specs` | specs · plan | Writes the specs and the TDD micro-task plan |
| `/takt:implement` | apply | Implements via worktree + subagent-driven development, then verify + retrospective + queue learnings + PR |
| `/takt:slim-change [change-name] [input]` | specs · verify · specs PR (`takt-slim`) | Records spec deltas from code that already exists, verifies them, and opens the specs PR |
| `/takt:status` | — (read-only) | Prints one line mapping artifacts to phases, plus the next command |
| `/takt:explain` | — (read-only) | Renders design.md or plan.md to a quick HTML page |
| `/takt:learnings` | learnings (on demand) | Triages pending promote candidates in `openspec/learnings.md` (promote / decline / keep pending) |
| `/takt:batch <source>` | batch (orchestration) | Runs a source of changes unattended end to end with stacked PRs and a decision ledger |
| `/takt:archive` | archive | Syncs specs, archives, merges (pending learnings never block archive); runs a schema's Archive gate when it has one |

`/takt:status` and `/takt:explain` are read-only helpers available at any point.

### Slim changes (backfills and hotfixes)

`takt-slim` is installed next to `takt`. `openspec/config.yaml` keeps naming the main schema; a slim change opts in explicitly:

```bash
openspec new change <name> --schema takt-slim
/takt:slim-change <name> uncommitted          # or: commit <sha> | <pr-url> | path <path>
/takt:archive <name>
```

It starts from code that already exists and produces only spec deltas, a verification (`verify.md`), a specs PR, and an archive. It invokes no Superpowers skills and never prompts for, plans, tests or reviews code. Writing no deltas is valid when the code keeps every existing requirement true. `/takt:archive` runs slim's Archive gate (a `**Code PR:**` must be merged; a commit not on the default branch with no Code PR stops) before archiving. `/takt:status` renders slim's two phases (`slim-change · archive`), and the main-flow commands STOP on a slim change and point at `/takt:slim-change`.

### Learnings inbox

Retrospective §6 promote candidates are never reviewed interactively during apply or archive. Apply step 5 queues them non-interactively into `openspec/learnings.md` (a tracked file with `## Pending` and `## Resolved` sections), merges equivalent pending rules with an occurrence count and new origins, and marks each §6 entry as queued. The PR diff includes the inbox update, and archive proceeds without waiting on candidates. Run `/takt:learnings` at any time to triage pending entries: promote each to its destination (`AGENTS.md`, `config`, `skill`, `schema`, `memory`, or `one-off`), decline it, or keep it pending. Resolved entries stay in `openspec/learnings.md` as history.

### Batch mode

```bash
/takt:batch ROADMAP.md                 # or a GitHub issues URL/query, Jira/Linear export, or pasted text
```

`/takt:batch <source>` hands over a batch of work items and runs them end to end without pausing:

- The `takt-batch` skill normalizes local Markdown roadmaps, GitHub issues (via `gh`), tool-provided Jira/Linear tickets, or pasted text into an ordered manifest, deciding decomposition, naming, ordering, and dependencies itself and recording the rationale in the ledger.
- Each manifest item runs through the full schema (brainstorm → design → proposal → specs → plan → apply → verify → retrospective), with apply queuing learnings into `openspec/learnings.md` and archives running automatically after PR creation. The batch never asks the user a question mid-run and never merges PRs.
- Branches and PRs are chained (stacked) in manifest order: the first PR targets the default branch, and each later PR targets its predecessor's branch.
- Every decision (with rationale, alternatives, impact, location, and a `low`/`high` risk flag), the manifest, write-backs, and blockers are recorded in a date-prefixed ledger `openspec/batches/YYYY-MM-DD-<slug>.md`, created from `openspec/schemas/takt/templates/batch.md` on the first change branch and committed cumulatively on each branch so every PR shows the growing ledger. When the run finishes, the ledger is moved to `openspec/batches/archive/YYYY-MM-DD-<slug>.md` on the final branch and kept as history; the date prefix makes recent ledgers easy to sort and find (a new run with a colliding ID gets a suffixed slug instead of overwriting it). A blocked change is logged, its dependents are skipped, independent changes continue, and the final report mirrors the ledger with PR links and suggested review/merge order.

OpenSpec's own `/opsx:*` commands remain available as the native alternative.

## How it works

### Workflow

```text
brainstorm ──→ design ──→ proposal ──→ specs ──→ plan ──→ apply ──→ verify ──→ retrospective ──→ PR
```

### Differences from OpenSpec's default `spec-driven` schema:

|             | spec-driven                                | takt                                                                                                                                   |
| ----------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Entry point | Generates proposal.md                      | Generates **brainstorm.md** (invoking Superpowers' brainstorming skill)                                                                |
| Plan        | Generates tasks.md (coarse)                | Generates **plan.md** (TDD micro-steps)                                                                                                 |
| Apply       | Standard task-by-task in a single context. | Using Superpowers' **worktree + subagent-driven-development** (with TDD + code-review transitive + fresh context for each task) skills |
| Post-apply  | None                                       | Generates **verify.md** + **retrospective.md**, queues §6 learnings in `openspec/learnings.md`, creates PR                             |

Apply also runs a **toolchain pre-flight** — it reads the toolchain the project pins (version files like `.tool-versions` / `.nvmrc`, or build files like `go.mod` / `engines`) and asks the build tool which toolchain it would use (e.g. `./gradlew -q javaToolchains`), surfacing missing or undetected toolchains as WARNINGs before Task 1 — and fills the PR body from the change's artifacts via `openspec/schemas/takt/templates/pr-body.md` (Summary, Review risk, Look closely, Safe to skim, Open decisions, Review checklist).

### Superpowers touchpoints

| Superpowers skill                            | Where it's invoked                  |
| -------------------------------------------- | ----------------------------------- |
| `superpowers:brainstorming`                  | `brainstorm.md` artifact generation |
| `superpowers:writing-plans`                  | `plan.md` artifact generation       |
| `superpowers:using-git-worktrees`            | Apply's set up step                 |
| `superpowers:subagent-driven-development`    | Apply's implementation step         |
| `superpowers:test-driven-development`        | Apply's implementation step         |
| `superpowers:requesting-code-review`         | Apply's implementation step         |
| `superpowers:finishing-a-development-branch` | After archive step is completed     |

### Output redirection

Superpowers skills have default output paths (for example, brainstorming writes to `docs/superpowers/specs/`). takt's artifact instructions **override** that behavior by injecting context that redirects output into the change directory:

- brainstorming → `openspec/changes/<name>/brainstorm.md` + `openspec/changes/<name>/design.md`
- writing-plans → `openspec/changes/<name>/plan.md`

## Entry gates

takt's instructions only fire when invoked through the `/takt:*` commands. If you trigger Superpowers skills via narrative — for example, by saying "let's discuss the architecture" — the default behavior bypasses the schema. Brainstorming will still write to `docs/superpowers/specs/`, defeating the integration's redirection.

This section covers two topics:

1. When you don't need to enter the schema at all (just open a PR)
2. When verbal brainstorming should be promoted to a `/takt:*` change

### When NOT to enter the schema (direct PR)

Not every change needs an OpenSpec change. Some scenarios should skip the change flow entirely:

| Scenario                                                  | Needs a takt change?                                              | What to do                             |
| --------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------- |
| New feature / new capability                              | ✅ Yes                                                             | `/takt:new-change <name>`              |
| Breaking change                                           | ✅ Yes                                                             | `/takt:new-change <name>`              |
| Architecture change                                       | ✅ Yes                                                             | `/takt:new-change <name>`              |
| Build tooling tweak (linter rule, coverage threshold)     | ⚠️ It depends on the level of detail in your tooling specs.       | `/takt:new-change <name>` or direct PR |
| Documentation update / typo fix                           | ⚠️ It depends on the level of detail in your documentation specs. | `/takt:new-change <name>` or direct PR |
| Test backfill / coverage                                  | ⚠️ It depends on the level of detail in your tests specs.         | `/takt:new-change <name>` or direct PR |
| Bug fix (restoring intended behavior, no contract change) | ❌ No                                                              | Direct PR                              |
| Non-breaking dependency upgrade                           | ❌ No                                                              | Direct PR                              |
| Config value tweak (no structural change)                 | ❌ No                                                              | Direct PR                              |

### When verbal brainstorming should be promoted to a change

If `superpowers:brainstorming` was triggered via narrative ("let's brainstorm the architecture") in a project that uses takt, the brainstorming output **MUST NOT** land in `docs/superpowers/specs/` — that bypasses the schema's output redirection and creates orphan artifacts.

The correct flow: keep brainstorming verbally until all 5 conditions below hold, then promote to `/takt:new-change` so the agreed design lands in `openspec/changes/<name>/brainstorm.md`.

1. **Scope locked** — one sentence describes what's in / out, and the scope doesn't keep growing each turn
2. **Major design forks resolved** — alternatives have been weighed and one chosen; remaining unknowns are **explicit TBDs** (with owner and impact-scope statement), not "haven't thought about it yet"
3. **Cross-system dependencies mapped** — for each dependency: ready / mockable / genuinely unknown — pick one
4. **Acceptance criteria stateable** — concrete pass conditions (e.g., `./mvnw clean verify` passes + specific deliverables)
5. **Conversation converging** — the last 1-2 turns are confirmations, not new "what about..." forks

If any condition is missing, keep brainstorming. When all five are met:

- The model **should proactively suggest** "this looks ready for `/takt:new-change` — want to open a change?".
- The user **may also explicitly say** "open this as an `/takt` change".
- Either way, **promotion requires a deliberate human ack** — never automatic.

## License

MIT - see [LICENSE](LICENSE)

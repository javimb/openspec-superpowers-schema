# openspec-superpowers-schema

An [OpenSpec](https://github.com/Fission-AI/OpenSpec) schema that leverages artifact governance (the **what**) and [Superpowers](https://github.com/obra/superpowers) execution skills (the **how**) in a single workflow. It also adds an evidence-first `retrospective` artifact filling a gap Superpowers does not natively cover.

Inspired by [JiangWay's superpowers-bridge](https://github.com/JiangWay/openspec-schemas). This is a simplified fork: English-only, generalized for any subagent-capable platform (not just Claude Code), and routed through AGENTS.md instead of CLAUDE.md.

## What problem does this solve?

OpenSpec governs **what to do** (artifact lifecycle: proposal / specs / tasks / verify / sync &amp; archive, etc.). Superpowers governs **how to do it** (execution discipline: brainstorming, writing-plans, TDD, code review). Each is solid on its own; interleaving them in real development surfaces three structural problems:

1. **Output duplication** — brainstorming writes design output to `docs/superpowers/specs/`; OpenSpec re-authors `proposal.md` / `design.md` in the change directory, with overlapping content.
2. **Task fragmentation** — OpenSpec's `tasks.md` (coarse checkboxes) and Superpowers' `plan.md` (TDD micro-steps) describe the same work in different formats, locations, and progress trackers.
3. **Manual orchestration** — the user has to decide on every step which skill to invoke; the two systems do not connect on their own.

This schema mitigates those issues by orchestrating the explicit calls of Superpowers' skills where needed, including guardrails to avoid orphan artifacts.

### Why a custom schema rather than modifying existing skills?

Editing the `opsx` skill files directly is invasive and fragile because skills are overwritten on OpenSpec upgrades.

A custom schema uses OpenSpec's **native project-level schema mechanism**: the CLI validates structure, `openspec schemas` lists it automatically, each change picks its schema independently (`--schema spec-driven`, `--schema openspec-superpowers` or `--schema openspec-slim`), and no existing SKILL.md or command file is modified.

## Installation

### Requirements

- Subagent-capable platform (Claude Code, OpenCode, Codex, etc.). This schema does not support runtimes without subagent support because the alternative executor (executing-plans) loses TDD and code-review transitive activation, defeating Superpowers' value. If your platform lacks subagent support, use OpenSpec's default spec-driven schema instead.
- [Superpowers](https://github.com/obra/superpowers) plugin installed.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) installed and configured in your project with all commands (not only core) available: `openspec init` and `openspec config profile`

### Install with one-shot prompt

```
Install the openspec-superpowers schema for OpenSpec into this project:

1. Verify that the project has an `openspec/` directory (if missing, ask me to configure OpenSpec in this project  with `openspec init` and to enable all commands with `openspec config profile`).
2. Verify that the following Superpowers skills are available: brainstorming, writing-plans, using-git-worktrees, subagent-driven-development, finishing-a-development-branch.
3. Clone https://github.com/javimb/openspec-superpowers-schema to a temp directory.
4. Copy both `openspec/schemas/openspec-superpowers/` and `openspec/schemas/openspec-slim/` from the cloned repository to `openspec/schemas/openspec-superpowers/` and `openspec/schemas/openspec-slim/` in the current project.
5. Copy the `/sdd:*` slash commands and the `sdd-explain`, `sdd-learnings`, and `sdd-batch` skills, auto-detecting the harness:
   a. Detect the harness from existing project dot-dirs and config (`.claude/`, `.opencode/`, `opencode.json` / `opencode.jsonc`, `CLAUDE.md`, `AGENTS.md`, `.agents/`, `.codex/`, `.cursor/`, `.gemini/`, `.antigravity/`, `.pi/`, `.copilot/`) and from binaries on `PATH` (`claude`, `opencode`, `codex`, `gemini`, `agy`, `pi`, `cursor`).
   b. Copy from the cloned repo:
      - `commands/sdd/` → the harness's commands dir: Claude Code → `.claude/commands/sdd/`, OpenCode → `.opencode/commands/sdd/`.
      - `skills/sdd-explain/`, `skills/sdd-learnings/`, and `skills/sdd-batch/` → the harness's skills dir: Claude Code → `.claude/skills/<skill>/`, OpenCode → `.opencode/skills/<skill>/` (or `.agents/skills/<skill>/`), `.agents/`-aware harnesses (Codex, Cursor, Gemini) → `.agents/skills/<skill>/`.
   c. If exactly one harness is detected, copy there. If several are detected, copy to all of them and list which. If none is detected or it is ambiguous, ask me which harness to target. Harnesses without native slash commands (Codex, Pi) get the skills only.
6. Run `openspec schema validate openspec-superpowers` and `openspec schema validate openspec-slim` to verify.
7. Run `openspec schemas` and confirm both `openspec-superpowers` and `openspec-slim` are listed.
8. Edit `openspec/config.yaml` to use `schema: openspec-superpowers` (the main schema; slim changes opt in with `openspec new change <name> --schema openspec-slim`).
9. If AGENTS.md (or equivalent) exists, append `openspec/schemas/openspec-superpowers/templates/AGENTS.fragment.md` as a new section. Otherwise, ask me to create it based on the fragment.
10. Merge `openspec/schemas/openspec-superpowers/templates/gitattributes.fragment` into the project's root `.gitattributes`: if the file is missing, create it with the fragment's content; otherwise append the fragment's lines (merging any existing section for the same paths).
11. Clean up the temp directory.
12. Show me the final state.
```

### Upgrade

If your project already has `openspec/schemas/openspec-superpowers/` and you want to upgrade to the latest version of the schema, use the following one-shot prompt:

```
Upgrade the openspec-superpowers schema for OpenSpec in this project:

1. Verify `openspec/schemas/openspec-superpowers/` already exists (this is an upgrade, not fresh install). If missing, abort and tell me to use the install instructions instead.
2. Verify that the following Superpowers skills are available: brainstorming, writing-plans, using-git-worktrees, subagent-driven-development, finishing-a-development-branch.
3. Clone https://github.com/javimb/openspec-superpowers-schema to a temp directory.
4. Show me the diff between `openspec/schemas/openspec-superpowers/` and `openspec/schemas/openspec-slim/` from this project and the same directories from the cloned repository (note if `openspec-slim/` is missing in this project and will be added). Wait for my ack before overwriting.
5. After my ack, overwrite `openspec/schemas/openspec-superpowers/` and `openspec/schemas/openspec-slim/` in this project with the same directories from the cloned repository.
6. Run `openspec schema validate openspec-superpowers` and `openspec schema validate openspec-slim` to verify.
7. If AGENTS.md (or equivalent) contains a workflow-routing section referencing openspec-superpowers, show me the diff between that section and the content of `openspec/schemas/openspec-superpowers/templates/AGENTS.fragment.md` from the cloned repo and follow the same ack pattern from steps 4 and 5. Otherwise, append the fragment as a new section.
8. If the project's root `.gitattributes` exists, show me the diff between its openspec section (if any) and `openspec/schemas/openspec-superpowers/templates/gitattributes.fragment` from the cloned repo, and follow the same ack pattern from steps 4 and 5. If the file is missing, create it with the fragment's content.
9. Re-copy the `/sdd:*` slash commands and the `sdd-explain`, `sdd-learnings`, and `sdd-batch` skills from the cloned repo, re-detecting the harness as in the install instructions (existing `.claude/`, `.opencode/`, etc.): overwrite `commands/sdd/` into the harness's commands dir and `skills/sdd-explain/`, `skills/sdd-learnings/`, and `skills/sdd-batch/` into the harness's skills dir. If the harness is ambiguous, ask me.
10. Clean up the temp directory.
11. Show me the final state.
```

## Workflow

```text
brainstorm ──→ design ──→ proposal ──→ specs ──→ plan ──→ apply ──→ verify ──→ retrospective ──→ PR
```

### Usage

The `/sdd:*` commands walk a change through the schema's phases. Each resolves the change, checks it is at the right step, and delegates to `openspec instructions <artifact>` — the procedures themselves stay in `schema.yaml`, and the commands never re-encode them.

| Command | Phase | Does |
| --- | --- | --- |
| `/sdd:new-change` | brainstorm · design · proposal | Scaffolds the change and runs the first three artifacts |
| `/sdd:specs` | specs · plan | Writes the specs and the TDD micro-task plan |
| `/sdd:implement` | apply | Implements via worktree + subagent-driven development, then verify + retrospective + queue learnings + PR |
| `/sdd:slim-change [change-name] [input]` | specs · verify · specs PR (`openspec-slim`) | Records spec deltas from code that already exists, verifies them, and opens the specs PR |
| `/sdd:status` | — (read-only) | Prints one line mapping artifacts to phases, plus the next command |
| `/sdd:explain` | — (read-only) | Renders design.md or plan.md to a quick HTML page |
| `/sdd:learnings` | learnings (on demand) | Triages pending promote candidates in `openspec/learnings.md` (promote / decline / keep pending) |
| `/sdd:batch <source>` | batch (orchestration) | Autonomously runs a source of changes end to end with stacked PRs and a decision ledger |
| `/sdd:archive` | archive | Syncs specs, archives, merges (pending learnings never block archive); runs a schema's Archive gate when it has one |

#### Step-by-step flow (recommended)

```bash
/sdd:new-change my-feature   # → scaffold + brainstorm + design + proposal
/sdd:specs my-feature        # → specs + plan
/sdd:implement my-feature    # → worktree + subagent-driven development, verify, retrospective, queue learnings, PR
/sdd:archive my-feature      # → sync specs, archive, merge
```

`/sdd:status` and `/sdd:explain` are read-only helpers available at any point.

#### Slim changes (backfills and hotfixes)

`openspec-slim` is installed next to `openspec-superpowers`. `openspec/config.yaml` keeps naming the main schema; a slim change opts in explicitly:

```bash
openspec new change <name> --schema openspec-slim
/sdd:slim-change <name> uncommitted          # or: commit <sha> | <pr-url> | path <path>
/sdd:archive <name>
```

It starts from code that already exists and produces only spec deltas, a verification (`verify.md`), a specs PR, and an archive. It invokes no Superpowers skills and never prompts for, plans, tests or reviews code. Writing no deltas is valid when the code keeps every existing requirement true. `/sdd:archive` runs slim's Archive gate (a `**Code PR:**` must be merged; a commit not on the default branch with no Code PR stops) before archiving. `/sdd:status` renders slim's two phases (`slim-change · archive`), and the main-flow commands STOP on a slim change and point at `/sdd:slim-change`.

#### Learnings inbox

Retrospective §6 promote candidates are never reviewed interactively during apply or archive. Apply step 5 queues them non-interactively into `openspec/learnings.md` (a tracked file with `## Pending` and `## Resolved` sections), merges equivalent pending rules with an occurrence count and new origins, and marks each §6 entry as queued. The PR diff includes the inbox update, and archive proceeds without waiting on candidates. Run `/sdd:learnings` at any time to triage pending entries: promote each to its destination (`AGENTS.md`, `config`, `skill`, `schema`, `memory`, or `one-off`), decline it, or keep it pending. Resolved entries stay in `openspec/learnings.md` as history.

#### Batch mode

```bash
/sdd:batch ROADMAP.md                 # or a GitHub issues URL/query, Jira/Linear export, or pasted text
```

`/sdd:batch <source>` hands over a batch of work items and runs them end to end without pausing:

- The `sdd-batch` skill normalizes local Markdown roadmaps, GitHub issues (via `gh`), tool-provided Jira/Linear tickets, or pasted text into an ordered manifest, deciding decomposition, naming, ordering, and dependencies itself and recording the rationale in the ledger.
- Each manifest item runs through the full schema (brainstorm → design → proposal → specs → plan → apply → verify → retrospective), with apply queuing learnings into `openspec/learnings.md` and archives running automatically after PR creation. The batch never asks the user a question mid-run and never merges PRs.
- Branches and PRs are chained (stacked) in manifest order: the first PR targets the default branch, and each later PR targets its predecessor's branch.
- Every decision (with rationale, alternatives, impact, location, and a `low`/`high` risk flag), the manifest, write-backs, and blockers are recorded in a date-prefixed ledger `openspec/batches/YYYY-MM-DD-<slug>.md`, created from `templates/batch.md` on the first change branch and committed cumulatively on each branch so every PR shows the growing ledger. When the run finishes, the ledger is moved to `openspec/batches/archive/YYYY-MM-DD-<slug>.md` on the final branch and kept as history; the date prefix makes recent ledgers easy to sort and find (a new run with a colliding ID gets a suffixed slug instead of overwriting it). A blocked change is logged, its dependents are skipped, independent changes continue, and the final report mirrors the ledger with PR links and suggested review/merge order.

OpenSpec's own `/opsx:*` commands remain available as the native alternative.

### Differences from OpenSpec's default `spec-driven` schema:


|             | spec-driven                                | openspec-superpowers                                                                                                                   |
| ----------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Entry point | Generates proposal.md                      | Generates **brainstorm.md** (invoking Superpowers' brainstorming skill)                                                                |
| Plan        | Generates tasks.md (coarse)                | Generates **plan.md** (TDD micro-steps)                                                                                                 |
| Apply       | Standard task-by-task in a single context. | Using Superpowers' **worktree + subagent-driven-development** (with TDD + code-review transitive + fresh context for each task) skills |
| Post-apply  | None                                       | Generates **verify.md** + **retrospective.md**, queues §6 learnings in `openspec/learnings.md`, creates PR                             |


Apply also runs a **toolchain pre-flight** — it reads the toolchain the project pins (version files like `.tool-versions` / `.nvmrc`, or build files like `go.mod` / `engines`) and asks the build tool which toolchain it would use (e.g. `./gradlew -q javaToolchains`), surfacing missing or undetected toolchains as WARNINGs before Task 1 — and fills the PR body from the change's artifacts via `templates/pr-body.md` (Summary, Review risk, Look closely, Safe to skim, Open decisions, Review checklist).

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

Superpowers skills have default output paths (for example, brainstorming writes to `docs/superpowers/specs/`). This schema's artifact instructions **override** that behavior by injecting context that redirects output into the change directory:

- brainstorming → `openspec/changes/<name>/brainstorm.md` + `openspec/changes/<name>/design.md`
- writing-plans → `openspec/changes/<name>/plan.md`

## Entry gates

This schema's instructions only fire when invoked through the `/sdd:*` commands. If you trigger Superpowers skills via narrative — for example, by saying "let's discuss the architecture" — the default behavior bypasses the schema. Brainstorming will still write to `docs/superpowers/specs/`, defeating the integration's redirection.

This section covers two topics:

1. When you don't need to enter the schema at all (just open a PR)
2. When verbal brainstorming should be promoted to an `/sdd:*` change

### When NOT to enter the schema (direct PR)

Not every change needs an OpenSpec change. Some scenarios should skip the change flow entirely:


| Scenario                                                  | Needs an opsx change?                                             | What to do                      |
| --------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------- |
| New feature / new capability                              | ✅ Yes                                                             | `/sdd:new-change <name>`              |
| Breaking change                                           | ✅ Yes                                                             | `/sdd:new-change <name>`              |
| Architecture change                                       | ✅ Yes                                                             | `/sdd:new-change <name>`              |
| Build tooling tweak (linter rule, coverage threshold)     | ⚠️ It depends on the level of detail in your tooling specs.       | `/sdd:new-change <name>` or direct PR |
| Documentation update / typo fix                           | ⚠️ It depends on the level of detail in your documentation specs. | `/sdd:new-change <name>` or direct PR |
| Test backfill / coverage                                  | ⚠️ It depends on the level of detail in your tests specs.         | `/sdd:new-change <name>` or direct PR |
| Bug fix (restoring intended behavior, no contract change) | ❌ No                                                              | Direct PR                       |
| Non-breaking dependency upgrade                           | ❌ No                                                              | Direct PR                       |
| Config value tweak (no structural change)                 | ❌ No                                                              | Direct PR                       |


### When verbal brainstorming should be promoted to a change

If `superpowers:brainstorming` was triggered via narrative ("let's brainstorm the architecture") in a project that uses this schema, the brainstorming output **MUST NOT** land in `docs/superpowers/specs/` — that bypasses the schema's output redirection and creates orphan artifacts.

The correct flow: keep brainstorming verbally until all 5 conditions below hold, then promote to `/sdd:new-change` so the agreed design lands in `openspec/changes/<name>/brainstorm.md`.

1. **Scope locked** — one sentence describes what's in / out, and the scope doesn't keep growing each turn
2. **Major design forks resolved** — alternatives have been weighed and one chosen; remaining unknowns are **explicit TBDs** (with owner and impact-scope statement), not "haven't thought about it yet"
3. **Cross-system dependencies mapped** — for each dependency: ready / mockable / genuinely unknown — pick one
4. **Acceptance criteria stateable** — concrete pass conditions (e.g., `./mvnw clean verify` passes + specific deliverables)
5. **Conversation converging** — the last 1-2 turns are confirmations, not new "what about..." forks

If any condition is missing, keep brainstorming. When all five are met:

- The model **should proactively suggest** "this looks ready for `/sdd:new-change` — want to open a change?".
- The user **may also explicitly say** "open this as an `/sdd` change".
- Either way, **promotion requires a deliberate human ack** — never automatic.

## License

MIT - see [LICENSE](LICENSE)
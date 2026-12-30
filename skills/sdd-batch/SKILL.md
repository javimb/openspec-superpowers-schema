---
name: sdd-batch
description: Implement a batch of changes (roadmap, GitHub issues, Jira/Linear, or pasted backlog) end to end autonomously with one OpenSpec change per item, stacked branches/PRs, and a decision ledger.
---

# sdd-batch

Turn a batch source into a stack of completed, archived OpenSpec changes and PRs. Act as the orchestrator: normalize the source into a manifest, then run each item through the openspec-superpowers schema in order without pausing for questions. The schema's artifact and apply instructions remain the single source of truth for each change; this skill overrides only the interactive steps listed below.

## Safety rails

- **Never merge PRs**, never perform destructive repository operations, and never log or commit secrets.
- Do not act beyond the source's scope. Integrations that are read-only stay read-only.
- **Never ask the user a question mid-run.** Resolve decisions yourself and record them in the batch ledger. Only a source that cannot be fetched or parsed at all stops the batch before anything is implemented.
- Create PRs only; leave review/merge order to the user.

## 1. Resolve the source into a manifest

Gather each item's ID/reference, title, description/acceptance criteria, comments/links, and explicit dependencies. Normalize every source adapter into one ordered manifest.

**Adapters:**

- **Local Markdown roadmap** (e.g. `ROADMAP.md`, PRD sections): read sections/change entries and checkbox items; follow referenced PRD files for acceptance criteria.
- **GitHub issues** via `gh`: fetch issue bodies, comments, labels, milestone, links, and stated dependencies (e.g. `gh issue view <n> --json number,title,body,comments,labels,milestone,state,url`, `gh issue list --search ...`). Use `gh` auth already available in the environment.
- **Jira / Linear**: ingest through whatever MCP, CLI, or API tooling the environment already exposes (URL/query or export). Normalize into the same manifest. Do **not** build or assume a native Jira/Linear SDK or auth flow; if the environment has no working tool to fetch the source, treat the source as unfetchable and stop.
- **Pasted text**: parse the backlog/ticket text directly.

**Decomposition:** when the source is not change-shaped (e.g. raw tickets), decide how items map to OpenSpec changes — splitting, merging, naming (kebab-case), ordering, and dependencies. There is no mid-run approval gate; record the manifest and decomposition rationale in the batch ledger and present them at the end.

**Manifest fields** (per change): `name` (kebab-case), `source reference(s)`, `scope summary`, `depends-on`, `base branch`, `status`, `PR link`.

**Ordering and stacking:** process changes in manifest order; dependency edges determine order and bases. Default is a single chain:

- the first change's base is the repository default branch;
- each subsequent change's branch is based on its predecessor's branch, and its PR targets its predecessor's branch (the default branch for the first);
- when explicit dependency edges exist, base each change on its dependency's branch (or the nearest completed predecessor in the chain).

If the source cannot be fetched or parsed at all, report the blocker clearly and implement nothing.

**Batch ID:** derive a kebab-case `<slug>` from the batch/source name and prefix the batch start date — `<batch-id>` is `<YYYY-MM-DD>-<slug>`. The date prefix lets filenames sort chronologically so recent ledgers are easy to find.

## 2. Batch ledger

Track the run in `openspec/batches/<batch-id>.md`, created from `openspec/schemas/openspec-superpowers/templates/batch.md` on the first change branch before implementing change 1 (fill in Source and Manifest first). Commit and update it cumulatively on each stacked branch so every PR shows the growing manifest, decisions, and status, and chain-merge order stays conflict-free.

**Lifecycle:**

- **Created** on the first change branch from the template, date-prefixed as `openspec/batches/<YYYY-MM-DD>-<slug>.md`.
- **Updated cumulatively** on every subsequent stacked branch (manifest status/PR, decisions, write-backs, blockers, final summary).
- **Archived when the run finishes**: once the final summary is written after the last change, move the ledger to `openspec/batches/archive/<YYYY-MM-DD>-<slug>.md` on the final change branch, commit and push it there (so the final PR contains the move). `openspec/batches/` holds only active/in-progress runs; `openspec/batches/archive/` holds finished runs as tracked history.
- **Retained as history** after the batch completes: do not delete an archived ledger when changes are archived or PRs merge.
- **Never overwrite a previous run**: if a ledger with the same batch ID exists on the base branch from an earlier batch, suffix the slug (`<slug>-2`, `<slug>-3`, …) and leave the old ledger untouched.

Required sections (see the template):

1. **Source** — source reference/type, slug, adapter used, retrieval timestamp.
2. **Manifest** — table of `name`, `source ref`, `depends-on`, `base branch`, `status`, `PR`.
3. **Decisions** — every decision with: what was decided, rationale, alternatives considered, impact/reversibility, location (change/PR/file), and risk flag (`low` / `high`, high-impact calls easy to spot).
4. **Write-back log** — each back-write performed or skipped (and why).
5. **Blocked items** — blocked changes, blockers, partial branch/worktree state, skipped dependents.
6. **Final summary** — completed / blocked / skipped changes, PR stack links, queued learnings IDs, suggested review/merge order.

## 3. Orchestration loop (per change, in manifest order)

For each manifest item, run the openspec-superpowers schema phases end to end. Use `openspec instructions <artifact> --change <name>` and the apply instruction; do not re-encode or skip their procedures. The batch overrides only the interactive steps below.

1. **Plan phases**: start the change's branch from its manifest base branch first (default branch for the first change, predecessor branch for later changes) so every artifact, the batch ledger, and source updates land on that branch. On the first change branch, create `openspec/batches/<batch-id>.md` from `openspec/schemas/openspec-superpowers/templates/batch.md` (if it does not already exist for this run) and update the Manifest before implementing. Scaffold the change (`openspec new change <name>` using the project's openspec-superpowers schema) and run **brainstorm → design → proposal → specs → plan** in order. When an instruction asks the user clarifying questions or approval, decide autonomously, record the decision (rationale, alternatives, impact, risk flag) in the ledger, and continue. Follow output redirection into `openspec/changes/<name>/`. Commit the plan-phase artifacts on the change branch before apply.
2. **Apply**: execute on that change branch via git worktree + subagent-driven development per the apply instruction (`superpowers:using-git-worktrees`, `subagent-driven-development`, transitive TDD and code review). Record deferred minors, scope interpretations, review findings, and fix choices in the ledger.
3. **Verify → retrospective → queue learnings**: produce `verify.md` and `retrospective.md` per the schema. Apply step 5 queues every §6 promote candidate into `openspec/learnings.md` and marks the retrospective §6 entries as queued — **never auto-decline candidates for lack of a prompt**. List the queued entry IDs (and any dedupe merges) in the ledger and final report. Fix blocking verify findings and re-verify before proceeding.
4. **PR**: create the PR only (never merge), with its base branch set by the manifest stacking chain and body filled per the PR body template. Include high-impact or scope-changing decisions in the PR's review/decision section so reviewers can spot-check them.
5. **Archive**: run `openspec archive -y` automatically after PR creation — do not ask the user. Commit and push archive + spec sync (and any source write-back + ledger update) to the same branch/PR.
6. **Proceed** to the next change without pausing.
7. **Finish the run (last change only)**: after the final change's archive and write-backs, update the ledger's Final summary, then `git mv` the ledger from `openspec/batches/<batch-id>.md` to `openspec/batches/archive/<batch-id>.md`, commit, and push it on the final change branch so the final PR includes the archive move. If the run ended without any change branch/PR, leave the ledger at its active path and report why.

**Promote-learnings override**: queued in `openspec/learnings.md`, with entry IDs listed in the ledger/final report for later `/sdd:learnings` triage. Nothing is auto-declined.
**Archive override**: apply step 7 runs automatically after PR creation; no user prompt.
**PR override**: create only, never merge; base branch comes from the manifest chain.

## 4. Source write-back

- **Local roadmap files**: update the checkbox/status line for the change on its branch, committed and pushed with the archive step.
- **GitHub issues**: post one status comment per change with the PR link and outcome; do **not** auto-close or transition state.
- **Other trackers**: read-only unless the environment exposes a safe update tool; record every write-back (or intentional skip) in the ledger's write-back log.

## 5. Failure isolation

A change is blocked when it hits an operational blocker: external service down, missing credentials/tools, contradictory or impossible requirements, or unresolved review findings at the SDD cap.

- Record the blocker, rationale, and partial worktree/branch state in the ledger.
- **Skip changes that depend on the blocked change**; continue independent changes without stopping.
- Blocked changes do not get a PR. Independent changes continue from the last completed branch in the stack (or the default branch if none) and record the base choice in the ledger.
- Do not stall on a blocker to ask the user.

## 6. Release actions

The batch never merges PRs. If the source explicitly requires a release action (e.g. version bump/tag), perform it only as specified by the source and record it in the ledger.

## 7. End-of-run report

Finish with a chat report mirroring the ledger:

- PR stack links and per-change status (`completed` / `blocked` / `skipped`);
- manifest/decomposition summary and rationale;
- decisions grouped by category with risk flags (highlight `high`);
- queued learnings entry IDs from `openspec/learnings.md`;
- write-back log and blockers;
- ledger path (`openspec/batches/archive/<batch-id>.md` once finished, or the active path if not archived);
- suggested next action (review/merge order) — never merge yourself.

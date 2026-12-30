---
name: sdd-learnings
description: Triage pending retrospective promote candidates from openspec/learnings.md by promoting, declining, or keeping them pending.
---

# sdd-learnings

Triage the project's learnings inbox, `openspec/learnings.md`. Review is always user-driven: never promote or decline a candidate without an explicit user choice.

## Inputs

- Optional `<filter>`: matches entry ID/slug, rule text, destination, severity, or origin change name. No change-name argument is needed; the command works with zero or many active changes.

## Procedure

1. **Read the inbox.** Read `openspec/learnings.md`. If the file is missing or `## Pending` has no entries, report that the learnings inbox is empty and stop. If a filter was given, keep only matching pending entries; if none match, report that and stop.

2. **Present pending candidates.** Order by severity (`🔴` before `🟡` before `📌`), then by `Occurrences` descending, then oldest origin first. For each candidate show:
   - entry ID/slug and anchor (`openspec/learnings.md#<slug>`);
   - rule text and severity;
   - proposed destination (`AGENTS.md` / `config` / `skill` / `schema` / `memory` / `one-off`);
   - `Why` and `How to apply`;
   - origins (change name, retrospective link, commit/PR) and occurrence count.

3. **Ask for a decision.** For each candidate — or a user-selected subset — ask whether to **promote**, **decline**, or **keep pending**. Do not act on a candidate the user has not decided.

4. **Promote** (only on explicit user confirmation). Apply the rule to its stated destination:
   - **AGENTS.md** → add the guidance to the project's `AGENTS.md` (the file or section named in the entry's destination/How).
   - **config** → add a team rule to `operations.apply.guidance` in `openspec/config.yaml`.
   - **skill** → create or update the relevant skill.
   - **schema** → edit this schema (`openspec/schemas/openspec-superpowers/schema.yaml` or its templates).
   - **memory** → write a memory file following the memory schema (Why / How to apply map to the feedback memory body). Memory is per-user and outside the repo.
   - **one-off** → close with no durable edit.
   Then mark the entry `promoted` (see step 7).

5. **Decline.** Mark the entry `declined` with an optional reason and resolve it without durable edits. Declines are final.

6. **Keep pending.** Leave the entry unchanged under `## Pending`.

7. **Update the inbox.** For every resolved entry (promoted or declined):
   - move it from `## Pending` to `## Resolved`, keeping its slug anchor, severity, destination, origins, occurrences, and Why/How;
   - set `**Status**` to `promoted` or `declined`;
   - add resolution metadata: `**Resolved**: <YYYY-MM-DD> — promoted to <target> (\`<path>\`, commit \`<commit>\`)` or `— declined — <optional reason>`.
   Preserve anchors so existing links from retrospectives still resolve. Leave kept-pending entries untouched.

8. **Show changes and confirm.** Show a summary of every decision plus the diff of all repo changes (`git diff` and any new files). List memory files written outside the repo separately — they are noted but not committed. Ask the user to confirm before committing. If the user does not confirm or nothing changed (all kept pending, or only out-of-repo memory), do not commit.

9. **Commit** (after confirmation). Commit the repo changes with a conventional commit, e.g. `chore(learnings): triage promote candidates`. Record the commit reference in the resolved entries' metadata when recording the outcome (use the commit subject or short SHA reported in the summary; never create a self-referential hash). Memory files outside the repo are reported but never committed.

## Rules

- Works with zero or many active changes; it never requires a change name.
- No automatic promotion or auto-triage.
- Never delete resolved entries — `## Resolved` is the history.
- Pending entries do not block any other `/sdd:*` flow.

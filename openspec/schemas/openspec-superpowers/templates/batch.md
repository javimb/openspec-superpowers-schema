# Batch: <YYYY-MM-DD>-<slug>

## Source

- **Source**: <path / URL / query / pasted text reference>
- **Type**: <local-roadmap | github-issues | jira | linear | pasted-text>
- **Adapter**: <tool/command used to fetch and normalize the source>
- **Retrieved**: <YYYY-MM-DDTHH:MM:SSZ>
- **Batch ID**: `<YYYY-MM-DD>-<slug>` (date = batch start date)

## Manifest

| Name | Source ref | Depends on | Base branch | Status | PR |
| ---- | ---------- | ---------- | ----------- | ------ | -- |
| `<kebab-case-name>` | <source ref> | <change name or —> | `<branch>` | pending | — |

Status values: `pending`, `in-progress`, `completed`, `blocked`, `skipped`.

## Decisions

| # | Change | Decision | Rationale | Alternatives considered | Impact / reversibility | Location | Risk |
| - | ------ | -------- | --------- | ---------------------- | ---------------------- | -------- | ---- |
| 1 | batch | <what was decided> | <why> | <other options weighed> | <impact and reversibility> | <change/PR/file> | low |

Risk flags: `low` or `high` (high-impact calls must be easy to spot).

## Write-back log

- `<change>` → <target> (<action performed or skipped + why>)

## Blocked items

<!--
- **`<change>`**: <blocker>. Partial state: <branch/worktree>. Skipped dependents: <names or none>.
-->

## Final summary

- **Completed**: <change names>
- **Blocked**: <change names>
- **Skipped**: <change names>
- **PR stack**: <ordered PR links, first change first>
- **Queued learnings**: <entry IDs in `openspec/learnings.md`, or none>
- **Suggested review/merge order**: <ordered PRs; the batch never merges>

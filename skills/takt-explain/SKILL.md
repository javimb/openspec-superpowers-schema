---
name: takt-explain
description: Explain a change's design.md or plan.md as a quick-to-read HTML page with a verdict-first summary and diagrams.
---

# takt-explain

Render a change's `design.md` or `plan.md` into a discardable HTML page the user can review in seconds.

## Inputs

- `<change>`: the change name.
- `<artifact>`: `design` or `plan`.

Read the artifact from `openspec/changes/<change>/<artifact>.md`. If it is missing, say so and stop — do not invent content.

## Output

Write ONE self-contained HTML file to `/tmp/<repo>-<change>-<artifact>.html`, where `<repo>` is the repository's directory name (basename of the repo root). The page follows these rules, in order:

1. **Verdict first.** The top block is a 3–5 line summary: what the artifact proposes, the one thing the reader must know, and the biggest risk or open question. The reader must grasp it without scrolling to the diagrams.
2. **Then the detail**, organised by artifact type below.
3. **Near-Simplified Technical English.** Short sentences. One idea per sentence. No jargon without a one-line gloss. Prefer the active voice.

### For `design.md`

- A Mermaid `flowchart` of the parts and their flow, derived from **Context**, **Goals / Non-Goals**, and **Decisions**.
- A bullet list of **Decisions** (decision → one-line rationale).
- A bullet list of **Risks / Trade-offs** (risk → mitigation).

### For `plan.md`

- A Mermaid `flowchart` of task order and dependencies: one node per `## Task N` heading, edges for prerequisite/dependency relationships the steps state.
- A short list of **risky tasks**: any task whose steps mention `No new test`, or that the plan itself flags as risky.

## Rules

- **Read-only.** Do not edit `design.md`, `plan.md`, or any repo file.
- **Do not re-open decisions settled in brainstorming.** The page explains what is written, not what should change.
- **Self-contained.** Inline CSS and the Mermaid CDN (`https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js`) only; the page must open from the filesystem with no server.

## Finish

After writing the file, print:

1. The absolute path to the HTML file.
2. The 3–5 line verdict summary, verbatim.

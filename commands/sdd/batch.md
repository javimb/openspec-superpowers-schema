---
description: Run a batch source of changes autonomously end to end with stacked PRs.
argument-hint: <source>
---

Run a batch of OpenSpec changes using the `sdd-batch` skill.

**Resolve the source.** `$ARGUMENTS` is the batch source: a path to a local Markdown roadmap, a GitHub issues URL/query, a Jira/Linear ticket URL/query/export, or pasted text. If it is empty, stop and ask the user to provide a source.

**Load the skill.** Load the `sdd-batch` skill and follow its procedure. It normalizes the source into a manifest, then runs each change through the openspec-superpowers schema autonomously with stacked branches/PRs and records decisions in `openspec/batches/YYYY-MM-DD-<slug>.md` (archived under `openspec/batches/archive/` when finished). If the source cannot be fetched or parsed at all, it stops with a clear report and implements nothing.

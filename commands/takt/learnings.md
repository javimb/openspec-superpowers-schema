---
description: Triage pending promote candidates in openspec/learnings.md.
argument-hint: "[filter]"
---

Triage pending learnings using the `takt-learnings` skill.

**Read the inbox.** Read `openspec/learnings.md` from the repository root. If it does not exist or has no entries under `## Pending`, report that the learnings inbox is empty and stop.

**Optional filter.** If `$ARGUMENTS` is given, pass it to the `takt-learnings` skill as a filter matching entry ID/slug, rule text, destination, severity, or origin change. If no pending entries match, report that and stop.

**Run the skill.** Load the `takt-learnings` skill and follow its procedure: present the pending candidates, ask promote / decline / keep pending for each (or a user-selected subset), apply approved promotions to their destinations, show the diff, and commit only after user confirmation.

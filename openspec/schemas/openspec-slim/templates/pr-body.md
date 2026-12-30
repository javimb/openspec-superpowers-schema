<!--
Fill this specs PR body from verify.md and the delta specs, about one screen.

- Summary: one or two plain sentences on what this slim change records.
- Source: the input and, when a PR carries the code, the **Code PR:** line.
- Verify: the Delta Evidence, Contradictions, In-flight Conflicts, Validation
  and Overall Decision results from verify.md.

A repository's own PR template (e.g. `.github/pull_request_template.md`) wins
over this file; fill that template with the same information.
-->

## Summary

<!-- One or two plain sentences on what changed in the specs and why. -->

## Source

<!-- Copy the Source section from verify.md verbatim. -->

**Input:** `<uncommitted | commit <full-sha> | <pr-url> | path <path>>`
**Code PR:** `<pr-url or #number>`

## Verify

<!-- Copy the verification results from verify.md. -->

**Delta Evidence**: <one `path:line` per requirement, or "N/A — no deltas">

**Contradictions**: <none, or list each contradiction and the person's decision>

**In-flight Conflicts**: <none, or list warnings>

**Validation**: <passed, failed, or "Skipped — no deltas">

**Overall Decision**: <✅ PASS | ⚠️ PASS WITH WARNINGS | ❌ FAIL>

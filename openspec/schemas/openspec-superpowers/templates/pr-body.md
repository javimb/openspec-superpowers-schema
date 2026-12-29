<!--
Fill this PR body from the change's artifacts, about one screen.

- Summary: one or two plain sentences, from proposal.md's Why.
- Review risk tier: the highest tier any changed file or kind of change matches — never diff size.
- Look closely: at most 3 `path:line` bullets, from design.md's Decisions and Risks. Omitted for LOW.
- Safe to skim: each area named with the behavior that makes it safe to skip, never just "tests".
- Open decisions: only questions the reviewer or owner must answer before merge, enabling, or deploying.
  Decisions already recorded stay in the artifacts; one line points to them.

Default tiers (projects override with `Review risk (high|medium|low):` guidance entries, and extend the
checklist with `Review checklist:` entries — see `openspec/config.yaml` → `operations.apply.guidance`):
- HIGH: persistence or migrations, concurrency or retries, authn/authz or secrets, deploy or production config, public contracts, major dependency bumps.
- LOW: docs, openspec artifacts only, tests only, mechanical changes, patch or minor dependency bumps.
- MEDIUM: everything else.

A repository's own PR template (e.g. `.github/pull_request_template.md`) wins over this file, because
finishing-a-development-branch follows it.
-->

## Summary

<!-- One or two plain sentences, from proposal.md's Why. -->

## Review risk: HIGH | MEDIUM | LOW

<!-- Replace `HIGH | MEDIUM | LOW` in the heading with the chosen tier. One sentence, "<reason> because it <why>". -->

## Look closely

<!-- At most 3 `path:line` bullets, from design.md's Decisions and Risks. Omitted when Review risk is LOW. -->

## Safe to skim

<!-- Each area named with the behavior that makes it safe to skip — never just "tests". -->

## Open decisions

<!-- Only questions the reviewer or owner must answer before merge, enabling, or deploying. Decisions already recorded stay in the artifacts; one line points to them. -->

## Review checklist

<!-- External behavior; processed twice / dropped / reordered; rollout and rollback; decisions the spec didn't make. -->

# Verification Report

**Change**: `<change-name>`
**Verified at**: `YYYY-MM-DD HH:mm`
**Verifier**: `<who / which agent>`

> This file is produced by the slim `verify` artifact from code that already
> exists. It never prompts for, plans, tests or reviews code. Its Source section
> is read by the Archive gate, so keep the labels and values machine-readable.

---

## 1. Source

**Input:** `<uncommitted | commit <full-sha> | <pr-url> | path <path>>`

<!-- Add this line only when a PR carries the code. For a PR URL input, it is
that PR. For code on a branch, it is the PR that carries that code. -->
**Code PR:** `<pr-url or #number>`

---

## 2. Delta Evidence

For every requirement in `specs/**/spec.md`, cite a `path:line` in the code that
confirms it. A requirement the code only partly confirms is a caveat, never a
silent drop. If there are no deltas, record `N/A — no deltas`.

| Capability | Requirement | Evidence (`path:line`) | Assessment |
| ---------- | ----------- | ---------------------- | ---------- |
| —          | —           | —                      | confirmed / caveat |

**Caveats**:

- <Any partly confirmed requirement, with its evidence; write "none" if none>

---

## 3. Contradictions

Existing requirements in `openspec/specs/*/spec.md` that the code now contradicts
and that no delta addresses. Any one is a FAIL.

| Capability | Requirement | Code behavior contradicting it | Decision |
| ---------- | ----------- | ------------------------------ | -------- |
| —          | —           | —                              | spec is wrong → re-run `specs` / code is the bug → FAIL |

**Resolution** (person decides which side is wrong):

- [ ] Spec is out of date — re-run the `specs` artifact, then re-run verify.
- [ ] Code is the bug — Overall Decision is FAIL; no PR and no archive; the change folder can be deleted.

---

## 4. In-flight Conflicts

Other open changes — local or on unmerged remote branches — with a delta under
the same capabilities. These are warnings.

| Change | Location (local / branch) | Capability | Overlapping delta | Warning |
| ------ | ------------------------- | ---------- | ----------------- | ------- |
| —      | —                         | —          | —                 | none    |

---

## 5. Validation

- [ ] `openspec validate <change>` passed
- [ ] Skipped — no deltas

**Result**:

```text
<paste output summary, or "Skipped — no deltas">
```

---

## Overall Decision

- [ ] ✅ PASS — no contradictions or unresolved failures
- [ ] ⚠️ PASS WITH WARNINGS — passes, with caveats or in-flight conflicts noted above
- [ ] ❌ FAIL — contradiction, `Code is the bug`, or validation failure

**Next step**:

<describe the next action>

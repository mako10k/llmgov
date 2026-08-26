# Independent review: ADR-0004 history and ADR-0005 review gate

- Review date: 2026-08-26
- Reviewer: fresh non-authoring Subagent `/root/independent_adr_review`
- Mode: read-only, adversarial pre-approval review
- Pass: 1
- Verdict: BLOCKED
- Pass date: None

## Reviewed input identity

The first pass reviewed these documentation files at the following SHA-256
digests:

| File | SHA-256 |
| --- | --- |
| `docs/adr/0004-audit-protocol-v1.md` | `6c07e3ce0b20a2f41f21c294c14adaf44700c7ca26089dc0384eed61a276a6b8` |
| `docs/adr/0005-independent-pre-approval-review-gate.md` | `77ed44580987ffc1a3e1388c8b968f221b141a749cf249dbcba8f455fd8ed0ce` |
| `docs/adr/README.md` | `1654aa1bda3cac6501d7359eaa2f12899fe845c29941ad942a4395c22b7c5195` |
| `docs/specs/audit-protocol-v1.md` | `aeeeb76f36f00c7825e45ce2e4ffe9e2da89de30d1ed483b5de8ee6c171e1ec6` |
| `docs/process/audit-v1-validation.md` | `db9daaf3810516d03f2ca5b8b87302ceed0dc292107b14dfd427a85ece87ebe9` |
| `docs/reviews/README.md` | `dcd330cc778fb65ad48c3480a6b697f25c0b6bcd580eb1e6312b25cb9ec731e0` |

The reviewer also inspected the seven audit schemas, audit script, audit test,
four audit fixtures, affected references in ADR-0002 and ADR-0003, local links,
and the repository/package export surface.

## Reproduced evidence

- ADR-0004 was consistently Rejected in the ADR, index, specification, and
  validation record. Its owner review was completed and no stale pending-review
  wording remained.
- The successor text preserved recursive higher-authority review, independent
  authorization for multiple uppers, DENY precedence, fail-closed missing or
  unreachable reviews, and fail-closed authority cycles.
- `node --test test/*.test.mjs` passed 23 of 23 tests. This was treated as
  fixture-bounded implementation evidence, not design approval.
- All ten schemas passed Draft 2020-12 meta-validation.
- All ten local Markdown links in the inspected documents resolved.
- Git tree digest `f7e975e1e5165fd090715fd856492f1c01cc3c64` was
  independently reproduced over exactly thirteen paths: seven audit schemas,
  `scripts/audit-v1.mjs`, `test/audit-v1.test.mjs`, and the four files under
  `test/fixtures/audit/v1/`. The script mode was `100755`; the other paths were
  `100644`. The digest excluded ADRs, specifications, validation records,
  shared canonical dependencies, and ADR-0005.
- No package manifest, export map, barrel, or external consumer was found.
  There was no package-public export surface. The audit script nevertheless
  remained directly executable with named ESM exports, and schemas retained
  stable-looking URNs; this was classified as repository/source exposure.

## Blocking findings

1. ADR-0004 applied the exact identity bindings only to an aggregate proposal,
   leaving an individual authority-overflow proposal under-specified.
2. ADR-0005 linked this review file before it existed, violating its own
   persisted-review requirement.
3. ADR-0005 and the index marked the procedure Accepted before the required
   specialist review was persisted and completed. The decision-owner direction
   supported the policy but did not approve every drafted procedure detail.
4. The reviews README required a review-pass date even for a BLOCKED review,
   which cannot honestly have a pass date.

## Recommendations

- Apply exact identity bindings to every overflow proposal and make an
  individual proposal's set the single evaluated request or grant.
- Return ADR-0005 and its index entry to Proposed.
- Persist this review, correct blockers, and obtain independent re-review
  before requesting approval.
- Require a review date for every verdict and a pass date only for PASS.
- State who persists the read-only report and require fidelity verification.
- Add historical-candidate warnings around directly usable script/schema
  sources as defense in depth.

## Evidence not reproduced

- The historical independent Python digest replay; its implementation was not
  retained.
- Full instance validation for every generated in-memory value; only schema
  meta-validation and current Node tests were rerun.
- Decision-owner statements E-0301, E-0302, E-0307, E-0309, E-0401, and E-0402
  from an external record.
- Retrieval of the recorded tree as a stored object. The repository had no
  commits, all project files were untracked, and the digest was not resolvable
  by `git cat-file` in the project repository.

## Unresolved questions

- Whether the decision owner accepts the full detailed procedure in ADR-0005
  after independent review remains unresolved. The owner's direction requires
  the gate but did not pre-accept every author-drafted procedural detail.

## First-pass conclusion

`BLOCKED`. The candidate required correction and independent re-review before
any approval request.

## Correction re-review pass 2

- Review date: 2026-08-26
- Reviewer: `/root/independent_adr_review`
- Mode: read-only correction re-review
- Verdict: BLOCKED
- Pass date: None

### Current input identity

| Artifact | SHA-256 |
| --- | --- |
| ADR-0004 | `9dddcdc933e628bf382549669f0f913f87b1e825c81ac26d65951e1999d41107` |
| ADR-0005 | `104c3adbedf34cadd756fcfc7c1dbd70fdb47b7d4646a5c236dff49a5ab765ec` |
| ADR index | `2dcdfb860d9087acfe9c15434e403d23d1375c16ba79070aaf10e52a1ccb9ffc` |
| Reviews README | `2b21ba172c3d22edca24d58057cad80b191d5fc5c83b04c2e5e79f34a9ab7f6f` |
| Persisted pass-1 review | `d5262629f4df7c6cb7e343bbf23e4334361d814041992f749142396b23877ae7` |

The reviewer also inspected the specification, validation record,
schema/script warnings, audit artifacts, affected ADR references, and local
links.

### Pass-1 blocker resolution

| Pass-1 blocker | Result |
| --- | --- |
| Individual overflow lacked exact bindings | Resolved. Every proposal now binds the exact upper, request or active-grant set, evaluation time, and history range, with singleton and aggregate set rules. |
| Persisted review was missing | Resolved. The review exists and is linked from ADR-0004 and ADR-0005. |
| ADR-0005 was prematurely Accepted | Resolved. ADR-0005 and the index now say Proposed. |
| BLOCKED review required a pass date | Resolved. Every review has a review date; only PASS has a pass date. |

The reviewer also confirmed that ADR-0004 remained Rejected and
non-authoritative; the thirteen-path candidate tree digest still reproduced;
the initial report preserved its findings without substantive weakening; all
ten local Markdown links resolved; the source-area warnings were clear; and
23 of 23 current tests passed without constituting design approval.

### New blocking finding

1. The persisted first-pass review did not contain an unresolved-questions
   section even though ADR-0005 and the reviews README require one. Proceeding
   directly from evidence gaps to the conclusion made the record incomplete
   under its own gate.

### Recommendations

- Add an explicit unresolved-questions record to the persisted first pass.
- Independently verify that mechanical correction.
- Keep ADR-0005 Proposed; a later PASS permits presentation to the decision
  owner but does not accept the ADR.

### Evidence not reproduced

- Historical independent Python digest replay.
- Full instance-schema validation of every generated in-memory value.
- External decision-owner statements.
- Retrieval of the recorded tree as a stored Git object.
- Pre-correction bytes for the four changed pass-1 documents; unchanged
  specification and validation hashes matched the persisted pass-1 identities.

### Unresolved questions

- No additional design question was identified in pass 2. The detailed
  ADR-0005 procedure still awaits the decision owner's eventual decision.

### Pass-2 conclusion

`BLOCKED`. All four first-pass blockers were resolved, but the persisted review
record required the unresolved-questions correction above.

## Correction re-review pass 3

- Review date: 2026-08-26
- Reviewer: `/root/independent_adr_review`
- Mode: read-only final correction re-review
- Verdict: PASS
- Pass date: 2026-08-26

### Current input identity

| Artifact | SHA-256 |
| --- | --- |
| ADR-0004 | `9dddcdc933e628bf382549669f0f913f87b1e825c81ac26d65951e1999d41107` |
| ADR-0005 | `104c3adbedf34cadd756fcfc7c1dbd70fdb47b7d4646a5c236dff49a5ab765ec` |
| ADR index | `2dcdfb860d9087acfe9c15434e403d23d1375c16ba79070aaf10e52a1ccb9ffc` |
| Reviews README | `2b21ba172c3d22edca24d58057cad80b191d5fc5c83b04c2e5e79f34a9ab7f6f` |
| Combined review through pass 2 | `45f78095991817c16db8a944d58666426af83e883f5368ad624c4eef3b4c31cc` |

### Blocker resolution

- All four pass-1 blockers remained resolved.
- The pass-2 blocker was resolved: the first-pass review now honestly records
  that decision-owner acceptance of ADR-0005's detailed procedure remains
  unresolved.
- The complete pass-2 report was faithfully persisted with its scope,
  identities, resolution table, new blocker, recommendations, evidence gaps,
  unresolved question, and BLOCKED verdict.
- No original or new blocking findings remained.
- ADR-0004 remained Rejected, historical, and non-authoritative. Singleton and
  aggregate proposals retained exact bindings and recursive fail-closed review
  requirements.
- ADR-0005 and the index remained Proposed; PASS did not change that status.
- All ten checked local Markdown links resolved and both related-review paths
  existed.

### Remaining recommendations

- Persist this pass-3 result before presenting an approval request.
- Report the evidence gaps and remaining decision-owner choice explicitly.
- Do not infer design approval from the fixture tests.

### Evidence not reproduced

- Historical independent Python digest replay.
- Full generated-instance schema validation.
- External decision-owner evidence.
- Retrieval of the historical candidate tree as a stored Git object.
- Tests were not rerun in pass 3 because substantive candidate hashes were
  unchanged from pass 2; their earlier success remained fixture-bounded
  evidence only.

### Unresolved questions

- Only the decision owner can decide whether to accept or reject ADR-0005's
  detailed procedure. This is the intended approval decision, not a review
  blocker.

### Pass-3 conclusion

`PASS`. The reviewed ADR-0004 history correction and proposed ADR-0005 review
gate are ready to be presented to the decision owner. This verdict is not ADR
acceptance.

# E-0403: Decision-owner review of proposed ADR-0005

- Captured: 2026-08-26
- Source attachment SHA-256:
  `b05b3c053fcca57e4ee90076106871cde686b3fc6ffed399e7c699adae68943c`
- Source: Decision-owner supplied review in the active llmgov conversation
- Captured by: Coordinating author
- Authentication: Conversation provenance only; no cryptographic signature
- Reviewed ADR-0005 SHA-256:
  `104c3adbedf34cadd756fcfc7c1dbd70fdb47b7d4646a5c236dff49a5ab765ec`
- Verdict: BLOCKED

## Confirmed facts

- ADR-0005's separation of authoring from independent pre-approval review was
  considered reasonable.
- Subagent review and decision-owner authority were separated.
- The supplied review could not reproduce the actual Related Reviews artifact,
  original E-0401 record, complete E-0402, dependency chain, or implementation
  changes.
- Under the candidate's own rules, ADR-0005 had to remain Proposed and its
  approval gate remained closed.

## Required corrections

### 1. Link an ADR-0005-specific review report

The ADR linked only the combined ADR-0004 history review while treating it as
ADR-0005's own independent review. ADR-0004 history review and ADR-0005 review
must be separate. A qualifying ADR-0005 review did not yet exist.

### 2. Bind review and approval to exact identities

The process must define and bind:

- reviewed ADR content digest;
- linked specification and evidence snapshot;
- dependency-chain snapshot;
- review report digest; and
- an approval receipt referring to the proposal and review report digests.

After approval, only the mechanical transition from Proposed to Accepted or
Rejected and addition of the reviewed-proposal and approval-receipt references
may differ. Any other change requires new review.

### 3. Prevent author alteration of reports

Every persisted report must be read back immediately by its reviewer. The
reviewer must confirm fidelity, retained blocker severity, inspected scope,
unreproduced evidence, and the report digest. Initial reports must not be
overwritten; later review is appended or stored separately.

### 4. Require a fresh final reviewer after correction

The original reviewer may verify responses to its own findings. The final
approval-readiness verdict must come from another fresh, non-authoring
Subagent that reviews the complete corrected exact snapshot rather than only
the diff.

### 5. Prohibit implementation from Proposed state

The author may prepare only planned implementation impact and a planned change
set. A Proposed ADR, validation result, or reviewer verdict authorizes no
implementation, root removal, garbage collection, purge, release, deployment,
destructive migration, or completion claim. Such work requires a decision-owner
approval receipt bound to the exact reviewed proposal.

### 6. Prevent self-activation

ADR-0005's own review is governed by the earlier direct instruction E-0401.
Its general repository-wide rule does not activate until ADR-0005 is Accepted.
A Proposed Follow-up is not a work instruction.

### 7. Define gate terms

The proposal must define at least:

- material revision;
- blocking finding;
- necessary evidence;
- affected dependency chain;
- routine wording-only correction; and
- approval-ready verdict.

Changes to normative requirements, Status, Decision Owner, Supersedes, Claims,
Evidence, Reviews, authority, approval, identity, digest, scope, dependency,
implementation authorization, or blocker responses are always material. Only
pure typo or formatting changes may use lightweight diff verification, while
the final approval still binds the exact resulting content.

## Recommended verdict vocabulary

- `BLOCKED`: one or more blocking findings exist.
- `NOT_REVIEWABLE`: necessary targets or evidence cannot be accessed.
- `READY_FOR_OWNER_DECISION`: no blocking finding exists; this is not approval.

## Unresolved questions from the review

- Where is ADR-0005's actual initial independent review report?
- Which Accepted repository document defines repository-owner transition
  authority?
- Who finally classifies materiality and blocking status?
- How is the affected dependency chain detected independently of the author?
- Does inability to review require a `NOT_REVIEWABLE` report?
- Who guarantees original-output and persisted-report equality, and by which
  digest?

## Decision-owner conclusion

The direction can be adopted, but ADR-0005 must remain Proposed. Review target,
report, and approval identities were not linked, author alteration and
post-review candidate changes were not prevented, and Proposed state did not
clearly prohibit implementation. The corrected complete snapshot must receive
another fresh Subagent review before ADR-0005 can be presented for acceptance.

## Evidentiary boundary

This file preserves the supplied review and its source attachment digest. The
attachment and conversation provenance were not cryptographically signed.

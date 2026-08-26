# Independent ADR reviews

This directory stores review evidence. The repository-wide procedure in
[ADR-0005](../adr/0005-independent-pre-approval-review-gate.md) is Proposed and
is not active policy. Review of ADR-0005 itself proceeds under the direct
decision-owner instructions E-0401 and E-0409.
E-0413 supplies the current blocking correction requirements.

## Verdicts

- `NOT_REVIEWABLE`: primary verdict whenever necessary scope is incomplete;
  known blockers remain in the body.
- `BLOCKED`: necessary scope is complete and one or more blocking findings
  exist.
- `READY_FOR_OWNER_DECISION`: necessary scope is complete and no blocking
  finding remains for the exact ProposalDigest; this is not approval.

## Records

Each human-readable review body has a closed `ReviewReport` JSON record that
records:

- exact ProposalDigest and inspected dependency snapshot;
- evidence reproduced and not reproduced;
- blocking findings and recommendations;
- unresolved questions;
- reviewer identity, closed freshness assertions, review date, scope
  completeness, blocking count, and verdict; and
- the exact set of all prior closed ReviewReport digests.

Every pass uses new body, record, and attestation files. Reports are never
overwritten. If a coordinating author persists a read-only reviewer's output,
the report does not qualify until that reviewer immediately reads it back and
issues a separate persistence attestation containing the exact body byte
digest, ReviewReportDigest, ProposalDigest, freshness object, scope, blocking
count, verdict, and fidelity result.

After material corrections, the original reviewer may verify its findings, but
a different fresh reviewer must inspect the complete new snapshot before
issuing `READY_FOR_OWNER_DECISION`.

An owner-decision request cites the exact proposal, qualifying report, and
attestation digests. A favorable review is neither ADR acceptance nor
implementation authority.

Immediately before an owner request and before and after any status transition,
the live ADR, selected dependencies, exact universe exclusion set, and path set
are compared with the ProposalSnapshot. The mutable registry path and mode are
checked in every phase; its navigation bytes are never a gate input.

Pre-request validation uses the proposal, v2 ReviewReport, body, v2
attestation, complete prior-report set, and the first eligible predeclared
attempt. It then creates a digest-bound OwnerDecisionRequest whose deterministic
packet is shown to the owner. The v2 assessment and v4 receipt both bind that
exact request digest. An ambiguous assessment remains append-only without a
receipt and advances only to a predeclared next attempt. `OK` or `DENY` creates
one receipt and enables only the exact three-line transition.

## Registries

- [ADR-0005 review registry](adr-0005/README.md)

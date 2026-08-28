# Independent ADR reviews

This directory stores review evidence. The repository-wide procedure in
[ADR-0005](../adr/0005-independent-pre-approval-review-gate.md) is Proposed and
is not active policy. Review of ADR-0005 itself proceeds under the direct
decision-owner instructions E-0401 and E-0409.
E-0413 supplied eight blocking correction requirements. E-0414 is the latest
faithfully attested full-snapshot `BLOCKED` review and adds four lifecycle and
historical-reproducibility corrections. E-0415 records that the later v12
review body was READY but its create-only report persistence failed before
attestation; v12 cannot open an owner-decision route. E-0416 required raw
attempt presence states to be separated from derived validation conclusions.
E-0417 requires Phase B to revalidate every ApprovalReceipt source binding.
E-0418 is the latest faithfully attested `BLOCKED` review and requires direct
root proposal and decision-owner equalities throughout the request replay
chain. E-0419 is the latest faithfully attested `BLOCKED` review and requires
an explicit ADR-ID root bound across metadata, heading, path, and registry.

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
overwritten. Review output creation advances only through `REVIEW_UNUSED`,
`REVIEW_BODY`, `REVIEW_REPORTED`, and `REVIEW_ATTESTED`, with a live recheck
after each create-only write. If a coordinating author persists a read-only
reviewer's output, the report does not qualify until that reviewer immediately
reads it back and issues a separate persistence attestation containing the
exact body byte digest, ReviewReportDigest, ProposalDigest, freshness object,
scope, blocking count, verdict, and fidelity result.

Historical v1 ReviewReports use their preserved closed member contract and
`llmgov.review-report-input/v1` JCS wrapper only to reproduce identities and
traverse the prior-report set. They are never upgraded to v2 or made
qualifying.

If a create-only review-output sequence fails, a successor snapshot binds
every created failed output as exact `failed-review-output-history` and uses
new output paths. A fresh reviewer independently decides whether a report is a
valid closed report that must enter the prior digest set or an opaque invalid
artifact that contributes no ReviewReportDigest. Authors cannot classify a
valid unfavorable report away.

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
receipt; exact binding checks must derive `AMBIGUOUS_COMPLETE` before it
advances to a predeclared next attempt. `OK` or `DENY` creates an explicit
raw `ASSESSED` state. Exact pre-receipt checks derive
`RECEIPT_ELIGIBLE`; one receipt creates raw `RECEIPT_RECORDED`; successful
Phase B derives `DECIDED` and enables only the exact three-line transition.

## Registries

- [ADR-0005 review registry](adr-0005/README.md)

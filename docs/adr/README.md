# Architecture Decision Records

This directory contains the accepted, proposed, and rejected architecture
decisions for `llmgov`.

| ADR | Status | Decision |
| --- | --- | --- |
| [ADR-0001](0001-pluggable-record-backends-and-address-notation.md) | Accepted | Keep record backends and address notation replaceable and outside the governance kernel |
| [ADR-0002](0002-normalized-rule-bundle-v1.md) | Accepted | Define the backend-independent normalized Rule and RuleBundle v1 contracts |
| [ADR-0003](0003-canonical-json-sha256-v1.md) | Accepted | Define JCS canonical preimages, SHA-256 digest coverage, and fixed vectors |
| [ADR-0004](0004-audit-protocol-v1.md) | Rejected | Rejected candidate for deterministic obligations, exact receipts, bounded exceptions, aggregate exception guards, and governance-state reduction |
| [ADR-0005](0005-independent-pre-approval-review-gate.md) | Proposed | Require independent Subagent review before requesting decision-owner approval of an ADR candidate |

## Approval gate

[ADR-0005](0005-independent-pre-approval-review-gate.md) is Proposed. Its
repository-wide procedure is not active and authorizes no implementation or
status transition. Review of ADR-0005 itself proceeds only under the earlier
decision-owner instructions E-0401 and E-0409. E-0409 materially revised the
owner-response model, so the earlier v7 readiness is historical and does not
qualify the current candidate. A later v8 readiness is also historical because
E-0411 identified a blocking `AMBIGUOUS`-response lifecycle contradiction; see
its review registry. A later v9 attested readiness is also historical because
E-0413 supplied eight additional blocking findings. No current revision is
owner-decision-qualified; see the
[review registry](../reviews/adr-0005/README.md).

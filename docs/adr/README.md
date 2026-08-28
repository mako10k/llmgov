# Architecture Decision Records

This directory contains the accepted, proposed, and rejected architecture
decisions for `llmgov`.

| ADR | Status | Decision |
| --- | --- | --- |
| [ADR-0001](0001-pluggable-record-backends-and-address-notation.md) | Accepted | Keep record backends and address notation replaceable and outside the governance kernel |
| [ADR-0002](0002-normalized-rule-bundle-v1.md) | Accepted | Define the backend-independent normalized Rule and RuleBundle v1 contracts |
| [ADR-0003](0003-canonical-json-sha256-v1.md) | Accepted | Define JCS canonical preimages, SHA-256 digest coverage, and fixed vectors |
| [ADR-0004](0004-audit-protocol-v1.md) | Rejected | Rejected candidate for deterministic obligations, exact receipts, bounded exceptions, aggregate exception guards, and governance-state reduction |
| [ADR-0005](0005-independent-pre-approval-review-gate.md) | Accepted | Require independent Subagent review before requesting decision-owner approval of an ADR candidate |
| [ADR-0006](0006-correct-review-lineage-and-lifecycle.md) | Accepted | Correct ADR-0005 lifecycle wording, lineage discovery, reviewer eligibility, and governance identity profiles |

## Approval gate

[ADR-0005](0005-independent-pre-approval-review-gate.md) is Accepted for
ProposalDigest
`0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`.
The exact owner request, natural-language assessment, qualifying review chain,
and `OK` [ApprovalReceipt](../approvals/adr-0005-attempt-001-receipt.json) are
preserved by the [review registry](../reviews/adr-0005/README.md).

The independent pre-approval review requirement is now active architectural
policy. Closed schemas and a deterministic verifier remain separate follow-up
implementation work. Acceptance does not itself authorize destructive work,
release, deployment, or external writes.

[ADR-0006](0006-correct-review-lineage-and-lifecycle.md) is the Accepted staged
successor contract responding to the exact read-only MVP independent-review
failure. It does not activate v6 or change active ADR-0005; implementation,
write/recovery, migration, and activation remain separately governed work.

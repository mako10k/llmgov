# Schema status

## Accepted current contracts

- `Llmgov.Common.v1.schema.json`
- `Llmgov.Rule.v1.schema.json`
- `Llmgov.RuleBundle.v1.schema.json`

## ADR-0005 read-only verifier candidates

The following schemas implement the closed record shapes in Accepted ADR-0005,
but remain candidate library surfaces until the read-only MVP receives its
independent review and decision-owner acceptance:

- `Llmgov.AdrCommon.v1.schema.json`
- `Llmgov.AdrProposalSnapshot.v5.schema.json`
- `Llmgov.RepositoryCandidateUniverse.v5.schema.json`
- `Llmgov.ReviewReport.v2.schema.json`
- `Llmgov.ReviewPersistenceAttestation.v2.schema.json`
- `Llmgov.OwnerDecisionRequest.v1.schema.json`
- `Llmgov.OwnerDecisionAssessment.v2.schema.json`
- `Llmgov.ApprovalReceipt.v4.schema.json`

`Llmgov.HistoricalReviewReport.v1.schema.json` is identity-only lineage
support. It never upgrades or qualifies a historical v1 report as a current v2
review.

JSON Schema validates closed shapes, local types, constants, and enums. It
cannot replace duplicate-aware raw JSON parsing, ordering checks, exact-set
construction, filesystem validation, cross-record equality, lifecycle state,
or live replay.

## Rejected historical candidate schemas

Historical Rejected ADR-0004 candidate artifacts are:

- `Llmgov.AuditCommon.v1.schema.json`
- `Llmgov.AuditEvidenceSet.v1.schema.json`
- `Llmgov.AuditObligation.v1.schema.json`
- `Llmgov.AuditReceipt.v1.schema.json`
- `Llmgov.ExceptionAssessment.v1.schema.json`
- `Llmgov.ExceptionGrant.v1.schema.json`
- `Llmgov.GovernanceState.v1.schema.json`

These files are retained only to reproduce the rejected candidate. Their
stable-looking identifiers are not supported API or release commitments. They
are not current llmgov contracts, must not be published or exported as current
contracts, and must not authorize a governance result.

# E-0413: Owner-supplied BLOCKED review of ADR-0005 Proposal v9 bytes

- Captured: 2026-08-26
- Source: Review text supplied by the decision owner in the active llmgov task
- Source attachment byte length: 11,349
- Source attachment line endings: CRLF, with no terminal line ending
- Source attachment SHA-256:
  `c16433f66d2c5894e842143bf4651c6ef88443014b966decc951d10a6a8447f1`
- Reviewed ADR byte SHA-256:
  `ba0f4629061b25b1c96c3db5dd1aeaf3807d4f9e11dd2b5f0c90c7f6000a441c`
- Affected ProposalDigest:
  `06d9659d5e18fb01ea3384ffac48742fc453430964f229eafefeeb39fe40a517`
- Verdict: `BLOCKED`

## Persisted review body

The repository copy is
[`docs/reviews/adr-0005/pass-08-owner-supplied-blocked-review.md`](../reviews/adr-0005/pass-08-owner-supplied-blocked-review.md).
It preserves the supplied text with CRLF converted to LF and one terminal LF
added for repository text-file consistency. Its byte SHA-256 is
`b792604055c165800ff65ea1a8adbc557557f98dd64872c717e17d17a716d266`.
No wording was changed.

The supplied review does not disclose a stable reviewer ID or review time and
could inspect only the attached ADR Markdown, not the repository basis. It is
therefore historical owner-supplied review evidence, not a qualifying closed
ReviewReport or ReviewPersistenceAttestation.

## Blocking findings

- **BF-01:** The Proposed non-authorization rule prohibits the receipt and
  transition that ADR-0005 itself requires to become Accepted or Rejected.
- **BF-02:** The assessment and receipt do not structurally bind the exact
  ReviewReport, attestation, evidence gaps, recommendations, and risks shown to
  the owner through a closed OwnerDecisionRequest identity.
- **BF-03:** A persisted `AMBIGUOUS` assessment prevents another Phase A attempt
  unless history is deleted or overwritten.
- **BF-04:** `reviewer_freshness` has no closed type or mandatory assertion
  semantics.
- **BF-05:** Universe exclusions are not constrained to an exact authorized set
  and can hide arbitrary repository files.
- **BF-06:** `prior_report_digests` is not required to be the complete prior
  ReviewReport set and is not recursively resolved and rehashed.
- **BF-07:** The three permitted status-transition lines lack exact replacement
  byte grammar.
- **BF-08:** Primary verdict precedence is undefined when necessary scope is
  inaccessible and a blocking defect is also known.

## Effect

The pass-07 attested readiness remains immutable evidence for exact Proposal
v9, but E-0413 prevents it from qualifying any owner-decision request. ADR-0005
remains Proposed. No OwnerDecisionRequest, OwnerDecisionAssessment,
ApprovalReceipt, status transition, general implementation, or policy
activation is authorized by the invalidated readiness.

The eight findings require a material correction, a new ProposalSnapshot and
repository basis, and a different fresh full-snapshot Subagent review before
another owner-decision request.

# E-0418: Proposal v15 missing root proposal and owner bindings

- Evidence ID: E-0418
- Captured at: `2026-08-27T16:40:54+09:00`
- Candidate: ADR-0005 ProposalSnapshot v15
- ProposalDigest:
  `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665`
- Reviewer ID: `fresh_adr5_v15_receipt_binding_final_review`
- Scope complete: `true`
- Blocking finding count: 1
- Verdict: `BLOCKED`

## Bound review artifacts

- Review body:
  [`docs/reviews/adr-0005/pass-13-final-review.md`](../reviews/adr-0005/pass-13-final-review.md)
- Body byte SHA-256:
  `11a42e9d447b1b457d5d53b972ed75aad7c0c9a6d32a66190d1cfca5a3c7170a`
- Closed v2 ReviewReport:
  [`docs/reviews/adr-0005/review-report-pass-13.json`](../reviews/adr-0005/review-report-pass-13.json)
- ReviewReportDigest:
  `9341ed83ac5270cdf2e08de6c18f8eeabb0d7827b472b1b523ad2afbfdcb9bc1`
- Same-reviewer v2 persistence attestation:
  [`docs/reviews/adr-0005/attestation-pass-13.json`](../reviews/adr-0005/attestation-pass-13.json)
- ReviewPersistenceAttestationDigest:
  `f4227ef655398c41b598ec5b5889677f429bd358098b2305bd5fb13f329b7bb3`

The reviewer reproduced the complete 110-file basis, all 15 exclusions, the
nine valid prior ReviewReport identities, and the exact failed pass-10
classification. It confirmed that E-0417's three receipt-source equalities are
now checked by every Phase B replay. The same reviewer read the persisted body
and record back and attested every preservation and fidelity boolean as
`true`.

## Blocking finding

`BF-V15-01` found that request, assessment, and receipt required their
proposal and decision-owner values to agree with each other, but no check
required the request's values to equal their authoritative snapshot sources:

- `request.proposal_digest` did not have to equal the recomputed
  ProposalDigest; and
- `request.decision_owner_id` did not have to equal
  `ProposalSnapshot.adr.decision_owner_id`.

The same false digest and owner ID could therefore be repeated through request,
assessment, receipt, and the regenerated packet while the current qualifying
review chain remained selected. Root identity checks must be direct, not only
transitive, at request creation and every ambiguous, pre-receipt, post-receipt,
and pre-transition replay.

## Authority boundary

This faithfully attested `BLOCKED` result is historical review evidence. It is
not owner approval, ADR acceptance, transition authority, implementation
authority, release authority, deployment authority, or completion evidence.
No OwnerDecisionRequest may be created from ProposalSnapshot v15.

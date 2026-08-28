# E-0417: Proposal v14 incomplete receipt-source binding review

- Evidence ID: E-0417
- Captured at: `2026-08-27T16:23:51+09:00`
- Candidate: ADR-0005 ProposalSnapshot v14
- ProposalDigest:
  `d337620a5ac709a13f424a72a84391e3260e51f8ff65f779613cdef33e190f46`
- Reviewer ID: `fresh_adr5_v14_constructive_state_final_review`
- Scope complete: `true`
- Blocking finding count: 1
- Verdict: `BLOCKED`

## Bound review artifacts

- Review body:
  [`docs/reviews/adr-0005/pass-12-final-review.md`](../reviews/adr-0005/pass-12-final-review.md)
- Body byte SHA-256:
  `26d1c3a78df94729104f462905e9f05f5f00bfb053455c6be0e0aa0e21d383d2`
- Closed v2 ReviewReport:
  [`docs/reviews/adr-0005/review-report-pass-12.json`](../reviews/adr-0005/review-report-pass-12.json)
- ReviewReportDigest:
  `d59d2855187db11843c7b7cb640127dab1b7809f7333898e66ee7642d5bfa937`
- Same-reviewer v2 persistence attestation:
  [`docs/reviews/adr-0005/attestation-pass-12.json`](../reviews/adr-0005/attestation-pass-12.json)
- ReviewPersistenceAttestationDigest:
  `9128da579d86c516d0d13c39df6248f30536cbe619bf969074b225c3ec3cdc8f`

The reviewer reproduced the complete 104-file basis, all 15 exclusions, the
eight valid prior ReviewReport identities, and the exact E-0415 failed-output
classification. It confirmed that E-0416's raw-state and derived-conclusion
separation is constructive. The same reviewer then read the persisted body and
record back and attested every preservation and fidelity boolean as `true`.

## Blocking finding

`BF-V14-01` found that Phase B did not revalidate three source bindings
stored in ApprovalReceipt:

- `receipt.adr_id` against `snapshot.adr.id`;
- `receipt.decision_assessment_path` against the current attempt's exact
  predeclared assessment path; and
- `receipt.decision_assessment_digest` against the recomputed v2 identity
  digest of that exact assessment.

Because raw `RECEIPT_RECORDED` intentionally establishes only a presence and
basic-result state, a substituted receipt could retain that raw state, receive
a newly computed receipt digest, and pass the explicitly listed Phase B checks
without those three equalities. Phase B must establish them on every replay,
including immediately after receipt creation and immediately before
transition.

## Authority boundary

This faithfully attested `BLOCKED` result is historical review evidence. It is
not owner approval, ADR acceptance, transition authority, implementation
authority, release authority, deployment authority, or completion evidence.
No OwnerDecisionRequest may be created from ProposalSnapshot v14.

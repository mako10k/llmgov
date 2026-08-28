# E-0415: Proposal v12 pass-10 persistence failure

- Evidence ID: E-0415
- Observed at: `2026-08-27T15:29:00+09:00`
- Candidate: ADR-0005 ProposalSnapshot v12
- ProposalDigest:
  `6c22d1017d2654846eeee78bc1e2d9c89493fbac7276fbe5bdc0ebe8cfa93bcd`
- Reviewer ID: `fresh_adr5_v12_intermediate_state_final_review`
- Review-body verdict: `READY_FOR_OWNER_DECISION`
- Persistence result: fail closed before `REVIEW_REPORTED`

## Exact persisted artifacts

- Faithfully preserved review body:
  [`docs/reviews/adr-0005/pass-10-final-review.md`](../reviews/adr-0005/pass-10-final-review.md)
- Body byte SHA-256:
  `d0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e`
- Invalid persisted report record:
  [`docs/reviews/adr-0005/review-report-pass-10.json`](../reviews/adr-0005/review-report-pass-10.json)
- Report byte SHA-256:
  `361c6f22bf2e3280c3ffbe708470600fa2e98cf91edd5993779f38dc1a5b3bff`
- Identity-wrapper digest of the invalid exact bytes:
  `8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6`

The identity-wrapper digest above identifies the invalid historical bytes. It
is not a qualifying ReviewReportDigest and must not enter a later exact prior
set unless the record independently satisfies the declared v2 contract.

## Reproduced defect

The pass-10 body faithfully preserves the reviewer's exact response, and the
persisted report's body hash matches. The report's seven-item
`prior_report_digests` array is not exact-set-equal to the selected valid
historical reports.

Required but missing:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`

Unknown substituted value:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352e25b1a0a8a82d7c827cefc9e6d`

The same reviewer independently read the persisted body and record back and
confirmed:

- body fidelity: `PASS`;
- prior-report exact-set equality: `FAIL`;
- valid v2 ReviewReport: `NO`;
- valid `REVIEW_REPORTED` state: `NO`;
- persistence attestation permitted: no; and
- OwnerDecisionRequest permitted: no.

## Required recovery boundary

The invalid record must not be deleted, overwritten, renamed, or repaired.
Proposal v12 cannot reach `REVIEW_ATTESTED`. A material successor snapshot must
select the exact failed body and record as historical dependencies, use new
review-output paths, obtain a different fresh full-snapshot review, and prevent
an invalid report from being hidden as either a valid prior report or an
untracked omission.

# E-0419: Proposal v16 unbound ADR identity root

- Evidence ID: E-0419
- Captured at: `2026-08-27T16:59:06+09:00`
- Candidate: ADR-0005 ProposalSnapshot v16
- ProposalDigest:
  `3d285cc3eb5cb864973399c338684c08ad7949df881d75f17240718fa1b84be4`
- Reviewer ID: `fresh_adr5_v16_root_identity_final_review`
- Scope complete: `true`
- Blocking finding count: 1
- Verdict: `BLOCKED`

## Bound review artifacts

- Review body:
  [`docs/reviews/adr-0005/pass-14-final-review.md`](../reviews/adr-0005/pass-14-final-review.md)
- Body byte SHA-256:
  `ad29aa898239828bddcc952ca95629af9793d4d6095b5cb2608dcd0eb2754df7`
- Closed v2 ReviewReport:
  [`docs/reviews/adr-0005/review-report-pass-14.json`](../reviews/adr-0005/review-report-pass-14.json)
- ReviewReportDigest:
  `45a8bcd99c66cc014b027a59ab2c0a81d2b6c18c6babd7ba4695332e7b414286`
- Same-reviewer v2 persistence attestation:
  [`docs/reviews/adr-0005/attestation-pass-14.json`](../reviews/adr-0005/attestation-pass-14.json)
- ReviewPersistenceAttestationDigest:
  `c47a1764200f785d8f6c96961db2e6f12ad593ba2093ca5374871c3a070e27c0`

The reviewer reproduced the complete 116-file basis, all 15 exclusions, ten
valid prior ReviewReports, and every direct proposal, owner, review-chain,
assessment, and receipt binding added through E-0418. The same reviewer read
the persisted body and record back and attested every preservation and
fidelity boolean as `true`.

## Blocking finding

`BF-V16-01` found that `ProposalSnapshot.adr.id` had no unambiguous
authoritative source. The sentence intended to bind
`adr.decision_owner_id` to `Decision Owner ID` instead referred only to
“The ID,” while no rule bound `adr.id` to ADR metadata, the first heading,
the four-digit filename component, the mutable-registry namespace, or the file
modified by transition.

A snapshot and receipt could therefore claim `ADR-9999` while the bound path
and transition still targeted ADR-0005. The ADR ID must be an exact metadata
root reproduced from the bound ADR bytes and cross-checked against heading,
path, and registry namespace during proposal validation and every live recheck.

## Authority boundary

This faithfully attested `BLOCKED` result is historical review evidence. It is
not owner approval, ADR acceptance, transition authority, implementation
authority, release authority, deployment authority, or completion evidence.
No OwnerDecisionRequest may be created from ProposalSnapshot v16.

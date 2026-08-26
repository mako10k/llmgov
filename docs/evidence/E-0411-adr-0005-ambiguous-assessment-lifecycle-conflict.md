# E-0411: ADR-0005 ambiguous-assessment lifecycle conflict

- Captured: 2026-08-26
- Observed by: Coordinating author during the Proposal v8 review handoff
- Affected ADR: ADR-0005
- Affected ProposalDigest:
  `ac207c5f15c40c6dab0086291e0c853671cf8ec4d5236d7bd6e477b3c501b722`
- Classification: Blocking contradiction; material correction required

## Observation

The Proposal v8 output-lifecycle rule says that after any owner response both
the decision assessment and receipt must exist in Phase B. Other normative
rules in the same proposal require an `AMBIGUOUS` assessment when the response
is unclear and prohibit any ApprovalReceipt for that result.

Those rules conflict for an owner response assessed as `AMBIGUOUS`: one rule
requires the receipt to exist while the other forbids it.

## Effect on the pass-06 review

The fresh pass-06 review returned `READY_FOR_OWNER_DECISION` and was faithfully
persisted and attested. Its Phase A/B matrix interpreted the intended rule as
adding a receipt only for a non-ambiguous result, but that interpretation is
not the literal requirement in the reviewed ADR bytes.

The report remains immutable historical review evidence. Its readiness cannot
qualify an owner-decision request after this newly recorded blocking conflict
and the required material correction.

## Required correction

- After every captured owner response, exactly one assessment for that decision
  attempt must exist.
- When the assessment result is `AMBIGUOUS`, the receipt must remain absent and
  no status transition may occur.
- When the assessment result is `OK` or `DENY`, the bound receipt must exist
  before Phase B transition validation.
- Phase B requirements that dereference a receipt apply only to a non-ambiguous
  assessment for which a receipt exists.

## Authorization boundary

This observation authorizes correction, a new exact ProposalSnapshot, and a
different fresh independent review under E-0401. It does not approve ADR-0005,
change its Proposed status, create an owner-decision assessment or receipt, or
authorize implementation.

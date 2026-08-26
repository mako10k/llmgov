# E-0409: Decision-owner request to remove exact natural-language tokens

- Captured: 2026-08-26
- Source: Decision-owner messages in the active llmgov conversation
- Captured by: Coordinating author
- Authentication: Conversation provenance only; no cryptographic signature
- Affected ADR: ADR-0005
- Classification: Material revision required

## Decision-owner statements

The decision owner challenged the exact-token requirement:

> いや、あなたを経由するのに、正確なトークンが必要な理由がわからない。

After the coordinating author distinguished exact source binding from caller
semantic interpretation, the decision owner directed:

> であれば、ADR-005の見直しを要求します。

## Confirmed requirements

- A human response mediated by a semantic caller is not required to equal an
  exact ASCII `OK` or `DENY` token.
- The exactness boundary belongs on the reviewed proposal, decision-owner
  identity, exact request and response evidence, the caller's recorded logical
  assessment, and the resulting receipt bindings.
- The caller is responsible for the logical check that a natural-language
  response clearly and unconditionally means approval or rejection in the
  scope of the exact request.
- The structural verifier checks the completeness, identities, digests, enum
  values, and cross-record equalities of that assessment; it does not pretend
  to prove the natural-language interpretation.
- Ambiguous, conditional, conflicting, unreachable, or unrecorded responses
  do not create an approval receipt.
- A machine-to-machine caller may choose an exact-token interpretation profile,
  but exact tokens are not a kernel-wide owner-response requirement.

## Effect on prior readiness

ProposalDigest
`66390cffa20268e95201a5b3b72b76182fe79bc3f5367b405120be2e9c7dfab0`
received an attested `READY_FOR_OWNER_DECISION` review, but it normatively
required exact natural-language tokens. This decision-owner review request is
material and invalidates that readiness for any revised proposal. The prior
report and attestation remain immutable historical evidence and must not be
retargeted.

The earlier natural-language response `OKです。` did not produce an
ApprovalReceipt or status transition. ADR-0005 remains Proposed. This evidence
authorizes revision and review artifacts only; it does not accept ADR-0005 or
authorize implementation.

## Evidentiary boundary

The source messages were not cryptographically signed or exported as an
immutable conversation record. This file preserves the coordinating author's
exact-text capture and the conversation provenance available in this task.

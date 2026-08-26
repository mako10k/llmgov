# Final review: ADR-0005 proposal snapshot v3

## Reviewer role and freshness

- Reviewer ID: `fresh_adr5_v3_decision_review`
- Role: fresh, non-authoring, read-only final reviewer
- Review date: 2026-08-26
- Freshness: I did not author ADR-0005, did not review an earlier snapshot in this lineage, and am distinct from and did not impersonate or rely on `fresh_adr5_snapshot_review`.
- No repository file was changed and no review work was delegated.
- Passing tests are bounded evidence only; they do not imply approval, acceptance, implementation authority, release authority, or completion.

## Reviewed proposal identity

- ProposalDigest: `70fa6c8d80c987716f0e7cae306bab33b52105a14259495d59849fcdfdd58c23`
- ADR byte SHA-256: `17afcb8ea0573a5ed6f3cc44a723381daeb78605da48f5300ea20575a0b6523d`
- ProposalSnapshot byte SHA-256: `157addd7086a8b19cc48b109ad70fa5d54662714ce83e2d32021cbcae081365e`
- ProposalSnapshot JCS SHA-256: `64fc4f0f767b06036df8d7fa0a77c3dbb1c14f2a2aa19a49d53b6fdacc4a56b0`
- Repository-universe byte SHA-256: `9fab62e61594e323d3193db08b791f71fe7ef7a9f4d8a2a755c494e07b7d4622`
- Repository-universe JCS SHA-256: `de6fb2b81e2b5e8439c4fb11b49da69e4744299d679aa391b4462ce975ee843b`

The exact 5,203-byte RFC 8785 preimage

`{"schema":"llmgov.adr-proposal-digest-input/v1","snapshot":<complete ProposalSnapshot object>}`

reproduces the stated ProposalDigest. No digest of this review body is included because persistence and readback follow this output.

## Independently discovered scope

I repeated forward-link resolution, repository-wide reverse-reference searches, metadata and supersession inspection, claim/evidence discovery, review-lineage discovery, canonical-identity dependency inspection, and implementation-surface searches without trusting the snapshot's role declarations.

The independently derived scope is:

- 50 sorted, duplicate-free repository-universe entries;
- ADR-0005 bound separately;
- one exact mutable navigation-registry exclusion, `docs/reviews/adr-0005/README.md`, whose statements were not used as gate evidence;
- 48 effective dependencies:
  - 12 accepted identity artifacts;
  - 4 decision-evidence records;
  - 2 review-policy/index records;
  - 6 prior proposal/review-lineage artifacts;
  - 17 rejected historical artifacts;
  - 7 general repository-context files;
- the ProposalSnapshot and repository-universe manifest inspected as identity records outside their respective self-exclusions;
- E-0404 independently located as `pass-01-final-review.md` plus `attestation-pass-01.json`; no separate `E-0404`-named file exists;
- no ADR-0005 implementation, activation, deployment, release, migration, removal, garbage-collection, or purge surface found;
- all 41 local Markdown links resolved.

All manifest paths, modes, and byte hashes match the live repository except the deliberately excluded mutable registry. Its frozen SHA-256 is `37cde8b57a7afd4cbca27425d332532a141aff5e40dbd60f397a01ed4536e708`; its live SHA-256 is `7ca6403afd2ee49affe4edd7a7f93cea6def01f08de5b0ee5128d0998a8e6d18`, with mode still `644`. The only project files outside the 50-entry universe are the v3 snapshot and universe manifest themselves. All four declared future output paths are absent.

## Requirement and prior-blocker assessment

| Requirement | Assessment |
| --- | --- |
| ADR-0005-specific review separated from ADR-0004 history | Satisfied. E-0404 is the preserved prior ADR-0005-specific report and attestation; rejected ADR-0004 material is explicitly historical. |
| Exact ProposalDigest preimage and encoding | Prior BF-01 resolved. ADR-0005 lines 132-148 define the exact wrapper, schema value, JCS encoding, SHA-256 representation, and closed top-level snapshot members. |
| Exact ReviewReport, attestation, and receipt preimages | The three wrappers and digest encodings are now stated at ADR-0005 lines 175-230 and 286-311. Prior BF-02 is only partially resolved because phase ordering and cross-record path/freshness equality remain defective; see BF-V3-01 and BF-V3-02. |
| Report body and record persistence readback | Normatively required at ADR-0005 lines 200-230 and reviews policy lines 27-31. It cannot yet be reproduced for this output because the body, ReviewReport record, and pass-02 attestation do not exist until persistence. |
| Prior reports never overwritten | Satisfied at ADR-0005 lines 171-186 and 237-249. The legacy body-only report is snapshot-bound and is not assigned an invented ReviewReportDigest. |
| Fresh final reviewer | The process requires a different full-snapshot reviewer at ADR-0005 lines 237-249, and this reviewer meets that requirement. Mechanical equality and validation of the recorded freshness fields remain incomplete; see BF-V3-02. |
| Mandatory live rechecks | Prior BF-03 resolved textually at ADR-0005 lines 251-273: path set, modes, and bytes are rechecked before constructing the owner request, immediately before transition, and immediately after transition. |
| Exact output exclusions | Satisfied by the snapshot's four unique literal repository-relative file paths. There are no wildcards, globs, directory exclusions, prefix matches, or collisions with the ADR or selected dependencies. |
| Mutable registry cannot grant authority | Satisfied textually. ADR-0005 lines 263-267 and reviews policy lines 41-44 make registry status, verdict, authority, and qualification statements non-gate navigation only. |
| Mechanical transition scope | Satisfied textually at ADR-0005 lines 331-342: only Status, Reviewed Proposal, Approval Receipt, and the exact receipt output may change. |
| OK and DENY rules | Satisfied textually at ADR-0005 lines 306-311: OK requires the readiness outcome and permits Accepted; DENY permits Rejected with any attested review outcome. |
| No authority from Proposed state, validation, tests, reviews, or follow-ups | Satisfied at ADR-0005 lines 344-359 and 476-488. |
| No self-activation | Satisfied textually at ADR-0005 lines 61-64 and 446-474. E-0401 authorizes review of ADR-0005 only; the repository-wide procedure remains inactive while Proposed. |
| Required terms and fail-closed outcomes | Satisfied at ADR-0005 lines 66-103 and 156-167. Materiality, routine correction, blocking finding, necessary evidence, affected dependency chain, freshness, and approval readiness are defined conservatively. |

## Evidence reproduced

- E-ADR5V3-001: Strict parsing of all 25 repository JSON files found no duplicate object members, invalid JSON, or non-finite numeric values.
- E-ADR5V3-002: The repository canonicalizer produced 5,203 ProposalDigest preimage bytes and the exact expected digest. A separate bounded Python replay produced the same bytes and digest; all relevant keys and string values are ASCII and all numeric values are integers.
- E-ADR5V3-003: The universe's 8,118 JCS bytes, byte digest, JCS digest, entry count, ordering, uniqueness, modes, and all non-registry live hashes were reproduced.
- E-ADR5V3-004: The v1 ProposalDigest reproduces as `9d1664f7eef82d7f311b51aae5bec6cae1a4259f968a2ba12ed30ccd04d6bdf1`.
- E-ADR5V3-005: The prior body byte digest is `c5a830ee57dfdee25ba637e0164e655dc638ef99fd4fa868e2f9aef722ab5822`, matching its legacy attestation. The attestation byte digest is `538162e6a28b7027a3351d3bea2bc630f4158d62cd75659c5caad7257da8c5b0`.
- E-ADR5V3-006: All 23 local tests passed. This confirms only behavior covered by accepted canonicalization tests and rejected historical audit fixtures.
- E-ADR5V3-007: ADR/index statuses, Decision Owner metadata, supersession metadata, review links, and historical-artifact warnings are aligned.
- E-ADR5V3-008: The four post-freeze output exclusions are unique, literal, non-shadowing file paths and are currently absent.

## Evidence not reproduced

- Decision-owner authorship or authentication of E-0401, E-0402, and E-0403; these remain conversation-provenance captures without cryptographic signatures.
- The E-0403 source attachment bytes and the prior ADR bytes identified by its historical digest; neither is present in the accessible repository.
- Cryptographic identity of the prior reviewer, this reviewer, or the eventual decision owner.
- A full implementation-independent RFC 8785 conformance replay. The independent replay was deliberately bounded to the ASCII-member, integer-only v3 identity artifacts.
- Persistence fidelity for this pass. The body, ReviewReport record, and pass-02 attestation are declared future outputs and must be read back after persistence.
- An actual owner-request or transition replay. No ApprovalReceipt exists and no status transition is authorized or attempted.

These gaps do not prevent inspection of the current proposal text, but they preserve the ADR's stated residual authentication limits.

## Blocking findings

### BF-V3-01 — Owner-request validation circularly requires the post-decision receipt

Confidence: high.

ADR-0005 lines 277-284 define the information shown in the owner-decision request. Lines 286-311 define an ApprovalReceipt containing the decision, decision time, and captured owner response. The snapshot likewise states that this receipt can exist only after an explicit owner decision (`docs/reviews/adr-0005/proposal-snapshot-v3.json:118-120`).

ADR-0005 lines 313-329 then require all listed conditions—including equalities against the ApprovalReceipt—to hold before either an owner request or a transition is valid. Consequently, the request cannot become valid until a receipt already records the decision that the request is intended to solicit.

This is a phase-order cycle, not merely an implementation omission. The gate needs two explicit fail-closed validation phases:

1. pre-request validation using the snapshot, live tree, ReviewReport, body, and attestation; and
2. post-decision/pre-transition validation adding the ApprovalReceipt and all receipt equalities.

Evidence: E-ADR5V3-002, E-ADR5V3-003, and ADR-0005 lines 251-329.

### BF-V3-02 — Cross-record path, freshness, and owner-binding equalities are incomplete

Confidence: high.

ReviewReport contains `body_path` and `reviewer_freshness` at ADR-0005 lines 176-186. The attestation separately contains `report_record_path`, `body_path`, and `reviewer_freshness` at lines 212-217. ApprovalReceipt separately contains `review_report_path`, `review_persistence_attestation_path`, `adr_id`, and `decision_owner_id` at lines 286-295.

The fail-closed conditions at lines 313-329 require digest equality, reviewer identity equality, and verdict equality, but do not require:

- attestation `body_path` to equal ReviewReport `body_path`;
- attestation `report_record_path` to equal ApprovalReceipt `review_report_path`;
- ReviewReport `reviewer_freshness` to equal attestation `reviewer_freshness`;
- the recorded freshness assertion to satisfy the defined lineage rule;
- ApprovalReceipt `adr_id` to equal the reviewed ADR; or
- ApprovalReceipt `decision_owner_id` to equal the ADR's Decision Owner.

"Every referenced path resolves exactly once" does not establish equality among separately recorded paths. Identical bytes copied to another declared path could therefore be referenced by the receipt even though the reviewer attested a different persisted path. Likewise, identical reviewer IDs with contradictory freshness fields pass the stated equality list.

The verifier must state these exact equalities and identity relations. Otherwise the chain is digest-consistent but not a closed fidelity and authority chain.

Evidence: E-ADR5V3-008 and ADR-0005 lines 169-230 and 286-329.

### BF-V3-03 — The same attestation v1 schema identifier denotes incompatible record shapes

Confidence: high.

ADR-0005 lines 212-228 define `llmgov.review-persistence-attestation/v1` as an exact closed record containing `review_report_digest`, `report_record_path`, `body_path`, and `body_byte_sha256`.

The preserved prior record at `docs/reviews/adr-0005/attestation-pass-01.json:2-13` claims that same schema identifier but instead contains legacy `report_path` and `report_byte_sha256`, and lacks the newly mandatory members. ADR-0005 lines 183-186 explicitly accommodate a legacy body-only report, but do not define a legacy attestation schema or an exception to the exact-member rule.

The prior attestation cannot qualify the current proposal because its ProposalDigest differs, so old-report reuse was not demonstrated. Nevertheless, one schema identifier cannot safely mean both incompatible closed shapes. A deterministic verifier must either assign the historical record a distinct legacy schema identifier or normatively classify that exact snapshot-bound record as historical non-record evidence that must never be validated or selected as a v1 attestation.

Evidence: E-ADR5V3-004, E-ADR5V3-005, `docs/reviews/adr-0005/attestation-pass-01.json:2-13`, and ADR-0005 lines 171-230.

## Non-blocking recommendations

- Define exact repository-relative path syntax and forbid traversal, absolute paths, aliases, and multiple role outputs unless explicitly required.
- Preserve the explicit distinction between digest-based change detection and authenticated reviewer/owner identity; do not strengthen identity claims until a separate signing or trusted-record policy exists.
- Implement closed schemas and a deterministic verifier only after separate authorization. Tests or this review do not authorize that work.
- Keep the mutable registry limited to navigation and ensure future tooling never consults it for status, verdict, authority, or qualification.

## Unresolved questions

- What exact pre-request validation set replaces the circular ApprovalReceipt requirement, and at what point is the receipt first created?
- How will reviewer freshness be evidenced and checked against the complete prior-review lineage?
- Will the prior attestation receive a distinct legacy schema identity, or be explicitly excluded from the v1 attestation record class?
- How will `decision_owner_id` be matched to the ADR's Decision Owner while retaining the disclosed absence of cryptographic authentication?
- Will a separately approved signing or tamper-resistant backend policy eventually replace conversation-only provenance?

## Verdict

C-ADR5V3-001: BF-V3-01 through BF-V3-03 are directly supported by the cited exact repository text and prevent an owner decision on this ProposalDigest.

`BLOCKED`

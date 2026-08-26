# Final review: ADR-0005 proposal snapshot v4

## Reviewer role and freshness

- Reviewer ID: `fresh_adr5_v4_owner_gate_review`
- Role: third fresh, non-authoring, read-only final reviewer
- Reviewed at: `2026-08-26T18:32:00+09:00`
- Freshness: I did not author ADR-0005 or review an earlier snapshot in this lineage.
- Separation: I am distinct from `root`, `fresh_adr5_snapshot_review`, `fresh_adr5_v3_decision_review`, `independent_adr_review`, `repository-owner`, and `unidentified-e0403-subagent`.
- No review work was delegated and no repository file was changed.
- Passing tests are bounded evidence only. They are not approval, acceptance, implementation authority, release authority, or completion evidence.
- No digest of this review body is claimed. Persistence and reviewer readback follow separately.

## Exact reviewed identity

- ProposalDigest: `c4b99d5af345dcc8f974a288c8cec28b4852dc7e4b564a108ecf1fbe1c189cbb`
- ProposalSnapshot path: `docs/reviews/adr-0005/proposal-snapshot-v4.json`
- ProposalSnapshot byte SHA-256: `ace7578d94a50a3d027b62ffd31f88ceb81e55fbd556b172ff7f7ff06522d844`
- ProposalSnapshot JCS SHA-256: `b8454dba0da99cd562bd71fc9656d412eee828b04f345c524f0dfaaec6e150be`
- ADR path: `docs/adr/0005-independent-pre-approval-review-gate.md`
- ADR byte SHA-256: `c6714f0534f7fe4a2561f80256e7c46eb730c699e8de05f7747e8d60ba412d2c`
- Repository-universe path: `docs/reviews/adr-0005/repository-universe-v4.json`
- Repository-universe byte SHA-256: `4dd2f80cb3b6f8258214855403a55eaadf883e996c6a2385099c57494e4bbb71`
- Repository-universe JCS SHA-256: `fdddce1f664794c64bb3a315657d14ab43f6008e8bd383acc15f40f51d1b4d13`
- Repository-universe entry count: 55
- Snapshot ADR ID: `ADR-0005`
- Snapshot decision-owner ID: `repository-owner`

The exact 5,807-byte JCS preimage with schema `llmgov.adr-proposal-digest-input/v1` reproduced the stated ProposalDigest.

## Independent scope and affected closure

I independently inspected:

- the complete ADR-0005 candidate;
- E-0401 through E-0403 and the E-0404 and E-0405 review artifacts;
- both prior review bodies, the pass-02 ReviewReport record, and both attestations;
- all earlier proposal snapshots and repository-universe manifests;
- the ADR, evidence, and review policies and indexes;
- accepted ADR-0001 through ADR-0003 and all 12 selected canonical identity dependencies;
- rejected ADR-0004 and its retained historical implementation surfaces;
- all repository-wide forward links, reverse references, status and supersession metadata, claim and evidence references, review lineage, and implementation-related terms.

The independently derived closure is:

- 57 live project files outside `.git`;
- 55 frozen repository-universe entries;
- the v4 universe and snapshot as the two correctly self-excluded identity files;
- ADR-0005 bound separately;
- one exact non-authoritative registry exclusion;
- 53 effective dependencies: 12 accepted identity artifacts, 4 decision-evidence records, 2 policy/index records, 11 prior proposal/review-lineage artifacts, 17 rejected historical artifacts, and 7 default repository-context artifacts;
- no duplicate manifest paths, role assignments, output paths, author IDs, or prior-reviewer IDs;
- no symlink, alias, output collision, or undeclared live project file;
- all four exact post-freeze output paths absent;
- 49 local Markdown links checked with none unresolved.

Every selected live mode and byte hash matched the manifest. The excluded registry is the one byte-drift exception: its frozen digest is `185fc1ff4ba8cf1c51ca68e04702bcf1490e4c2c2052c46a0b8e80bcd5607869`, while its live digest is `4378d292ceef0e9742a63c61e9120dd7c6e557f0646f7388a8bd230dea144ba0`. I did not use registry status, authority, verdict, or qualification statements as gate evidence.

## Prior-blocker resolution

| Prior finding | Assessment |
| --- | --- |
| BF-01 | Resolved. The ProposalDigest wrapper, schema, included object, JCS encoding, SHA-256 representation, and exclusions are explicit and reproducible. |
| BF-02 | Partially resolved. The four identity wrappers and the principal report, attestation, and receipt equalities are now stated. The owner equality is internally unsatisfiable, and some nested closed-record semantics remain undefined; see BF-V4-01 and BF-V4-03. |
| BF-03 | Resolved for the frozen candidate, selected dependencies, and live path set. Rechecks are required before the request and before and after transition. |
| BF-V3-01 | Resolved. Phase A no longer requires a receipt, and Phase B begins only after an owner response. |
| BF-V3-02 | Partially resolved. Body, report, attestation, freshness, reviewer, verdict, ADR, and owner equalities were added. The exact owner equality cannot succeed against the current bytes; see BF-V4-01. |
| BF-V3-03 | Resolved. The exact pass-01 attestation bytes are explicitly opaque historical evidence and must be rejected as a current v1 attestation. |

## E-0403 requirement assessment

- The ADR-0005-specific reviews are separated from ADR-0004 history.
- Immediate reviewer readback, preservation booleans, and immutable-intent report files are required.
- Material corrections require a different fresh full-snapshot reviewer.
- The defined review outcomes fail closed: blockers yield the blocking outcome, inaccessible necessary evidence yields the non-reviewable outcome, and only a zero-blocker review yields the owner-ready outcome. None is approval.
- Proposed status, snapshots, reviews, validation, tests, and follow-ups grant no implementation or operational authority.
- E-0401 is limited to review of ADR-0005 itself; the proposal does not claim repository-wide self-activation.
- Registry statements are explicitly non-authoritative.
- The three-field ADR transition is mechanically bounded.
- These requirements are not sufficient for owner presentation because the blocking contradictions below remain.

## Evidence reproduced

- E-ADR5V4-001: Strict parsing found no duplicate members, invalid JSON, non-finite values, or invalid Unicode scalar content in the v4 identity records.
- E-ADR5V4-002: The exact ProposalDigest, proposal byte digest, ADR byte digest, universe byte digest, universe JCS digest, and manifest entry count were reproduced.
- E-ADR5V4-003: All 55 manifest paths, modes, and non-registry hashes matched the live files. The complete live path-set comparison found no undeclared file.
- E-ADR5V4-004: The pass-02 ReviewReport preimage reproduced digest `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`.
- E-ADR5V4-005: The pass-02 attestation preimage reproduced digest `1007d32df754a3cc6c085c82f8466a672e96336bbe9eacc48d3b41116638e5b2`.
- E-ADR5V4-006: The pass-01 attestation byte digest reproduced as `538162e6a28b7027a3351d3bea2bc630f4158d62cd75659c5caad7257da8c5b0`; its member set is incompatible with the current closed attestation shape and the ADR now rejects it.
- E-ADR5V4-007: All 23 local tests passed. This demonstrates only the covered accepted-canonicalization and rejected-historical audit fixtures.
- E-ADR5V4-008: ADR and index status, owner labels, supersession metadata, review links, and non-authorization warnings were inspected directly rather than inferred from the mutable registry.

## Evidence not reproduced

- Decision-owner authorship or cryptographic authentication of E-0401 through E-0403.
- The E-0403 source attachment bytes and the historical ADR bytes named by its digest.
- Cryptographic identity of authors, reviewers, or the decision owner.
- A full implementation-independent RFC 8785 conformance replay beyond the bounded ASCII-key, integer-only v4 identity artifacts.
- Persistence fidelity for this pass, because the body, ReviewReport record, and attestation do not yet exist as persisted outputs.
- An ApprovalReceipt, captured owner-response replay, owner request, or status transition.
- Whether the mutable registry change was append-only; its statements and bytes were excluded from gate authority.

These limitations do not prevent review of the accessible v4 proposal. They remain residual trust and future readback boundaries.

## Blocking findings

### BF-V4-01: Exact decision-owner equality is unsatisfiable

Confidence: high.

Evidence:

- E-ADR5V4-009: The snapshot records `adr.decision_owner_id` as `repository-owner` at `docs/reviews/adr-0005/proposal-snapshot-v4.json:8`.
- E-ADR5V4-010: The ADR metadata records `Decision Owner: Repository owner` at `docs/adr/0005-independent-pre-approval-review-gate.md:5`.
- E-ADR5V4-011: Phase B requires the receipt owner ID to equal both the snapshot owner ID and ADR metadata, and then states that owner IDs are compared as exact strings at ADR-0005 lines 387-397.

Reasoning:

- R-ADR5V4-001: `repository-owner` and `Repository owner` are not byte-for-byte equal. No receipt value can satisfy both requirements, and no normalization or ID-to-label mapping is defined.

Claim:

- C-ADR5V4-001 [HIGH]: Phase B cannot validate either owner decision against the current exact proposal.

### BF-V4-02: The DENY rule contradicts the two-phase gate

Confidence: high.

Evidence:

- E-ADR5V4-012: ADR-0005 lines 338-340 say DENY permits rejection with any of the three attested review outcomes.
- E-ADR5V4-013: Phase A requires both report and attestation to carry the owner-ready outcome before a request may be shown, at lines 346-368.
- E-ADR5V4-014: Phase B repeats all of Phase A before applying the receipt, at lines 370-393.

Reasoning:

- R-ADR5V4-002: A blocked or non-reviewable report cannot pass Phase A. Therefore no valid request can solicit a denial for such a report, and Phase B cannot transition it to Rejected, despite the explicit any-outcome DENY rule.

Claim:

- C-ADR5V4-002 [HIGH]: The proposed DENY path is internally contradictory and cannot be implemented as written.

### BF-V4-03: The proposed closed-record and path contract remains incomplete

Confidence: high.

Evidence:

- E-ADR5V4-015: ADR-0005 lines 137-169 define exact members for the top-level ProposalSnapshot, `adr`, `review_lineage`, and output exclusions, but do not define exact nested member sets for `repository_basis`, `dependency_selection`, its exclusion and role objects, `planned_implementation`, or the repository-universe record.
- E-ADR5V4-016: ADR-0005 lines 142-146 forbid `.`, empty segments, and directory paths for every record path.
- E-ADR5V4-017: The v4 universe uses `root: "."` and exclusion path `.git/` at `docs/reviews/adr-0005/repository-universe-v4.json:4-8`.
- E-ADR5V4-018: The ApprovalReceipt defines an `owner_response` member set but does not select a response profile or define which exact response bytes, encoding, retrieval rule, or reference syntax are checked by `captured_text_sha256`.

Reasoning:

- R-ADR5V4-003: A validator cannot enforce rejection of additional or missing nested members without their expected sets. The universe root and directory exclusion either violate the universal path rule or require an unstated separate locator rule. The owner-response digest likewise requires an invented external interpretation.

Claim:

- C-ADR5V4-003 [HIGH]: The exact proposal and receipt chain is digest-reproducible but not yet a complete closed semantic validation contract.

## Recommendations

- Use one exact owner ID everywhere, or add separate exact `Decision Owner ID` metadata and define its relation to the human-readable label.
- Either limit DENY to an owner-ready request or define a separate fail-closed rejection request and Phase B path for blocked and non-reviewable reviews.
- Define exact member sets, types, ordering and uniqueness rules for every nested ProposalSnapshot and repository-universe object.
- Distinguish exact regular-file record paths from repository-root and directory-exclusion locators, and define mode representation and output-mode checks.
- Select and define the owner-response profile, exact captured byte encoding, reference resolution, and decision-text matching rule.
- After material correction, create a new snapshot, include this reviewer in prior-reviewer lineage, and obtain another different fresh full-snapshot review.
- Do not implement schemas, a verifier, status transition, release, deployment, or other operational changes on the strength of this review.

## Unresolved questions

- Is `repository-owner` the canonical identity, or is `Repository owner` intended to be the exact identifier?
- Should an owner be able to record DENY when the review is blocked or cannot be completed?
- Does the universal record-path rule apply to `root` and manifest exclusion targets? If not, what closed syntax governs them?
- Which exact owner-response profile and source bytes will an ApprovalReceipt bind?
- What modes are required for post-freeze body, report, attestation, registry, and receipt outputs?
- Will reviewer and owner authentication remain conversation-provenance-only?

## Verdict

`BLOCKED`

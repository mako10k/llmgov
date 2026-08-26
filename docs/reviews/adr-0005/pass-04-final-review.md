# ADR-0005 ProposalSnapshot v6 final review

## Reviewer role and freshness

- Reviewer ID: `fresh_adr5_v6_final_review`
- Role: fourth fresh, non-authoring, read-only final reviewer
- reviewed_at: `2026-08-26T18:59:08+09:00`
- No repository file was changed and no review work was delegated.
- Tests were treated only as bounded evidence, never as approval or authorization.
- reviewer_freshness: Fresh, non-authoring, read-only final reviewer; did not author ADR-0005 or review an earlier snapshot in this lineage and is distinct from root and every prior reviewer named in the snapshot lineage.
- No persistence fidelity is claimed for this output before later body, ReviewReport, and attestation readback.

## Exact reviewed identity and digests

- ADR: `docs/adr/0005-independent-pre-approval-review-gate.md`
  - Bytes: 33,871
  - Byte SHA-256: `77e8b9e7d8b8bdb35fa785acc145065494aa14c48a0702724d2f0ef00221a937`
  - Decision Owner ID: `repository-owner`
- ProposalSnapshot: `docs/reviews/adr-0005/proposal-snapshot-v6.json`
  - Bytes: 7,648
  - Byte SHA-256: `b581c170fb7cb676bbd6b19c06e4829e7b3451aca34f233669bc6ec56832c416`
  - JCS SHA-256: `fab0174da07347407a81362472083b0949702baad527723b3848d0ea75b70b2b`
- Repository universe: `docs/reviews/adr-0005/repository-universe-v6.json`
  - Bytes: 12,800
  - Byte SHA-256: `525e53ac66ef8a7dd1d8f76734a56739c0e8a3508a069d28aa175f3f79d72c89`
  - JCS SHA-256: `569c76cc1565b68914dc6cfc5a9b6627c15d6db1dd217a40182f19cbd09efd1a`
  - Entry count: 62
  - Git basis: `unborn-head`
- Exact `llmgov.adr-proposal-digest-input/v2` wrapper:
  - JCS bytes: 6,425
  - ProposalDigest: `b1b1abbc56ea6f6f61da4707c64843916ad788b1e1fd699c8b47213353bcca86`

The ProposalDigest was reproduced both with the bound Node JCS implementation and a separate bounded Python replay over the ASCII-only, integer-only identity values.

## Independently inspected scope

I independently inspected:

- the exact ADR, snapshot, universe, and all E-0401 through E-0406 artifacts;
- all 62 universe entries, including 60 effective dependencies after separately binding the ADR and excluding the mutable registry from gate evidence;
- 12 accepted identity artifacts, 4 decision-evidence artifacts, 18 prior proposal/review-lineage artifacts, 17 rejected historical artifacts, 2 policy/index artifacts, and 7 default repository-context artifacts;
- all forward Markdown links, repository-wide reverse references, status and supersession metadata, claim/evidence references, review lineage, schema and executable surfaces, and authorization language;
- all output exclusions and their current lifecycle state.

Observed scope results:

- 64 live regular project files: the 62 manifest entries plus the v6 snapshot and universe self-exclusions.
- No undeclared file, symlink, special file, case collision, or unresolved local Markdown link; 59 local links were checked.
- All immutable manifest entries matched their exact modes and hashes.
- The mutable registry retained mode `100644`; its frozen hash is `a39dc53a106509a03e7c80cc4b6ccf2df664379e93ea9181920a7b6fbad5cd6b` and its live hash is `b66c42c96f1c24ee256cf80f93adc9002bf0ea408f3c1ebd616e25df8c9fc16f`.
- The review body, ReviewReport, attestation, and approval receipt outputs were absent, as their declared current lifecycle requires.
- No active ADR-0005 schema, verifier, status transition, release, deployment, or other implementation surface was found.

## E-0401 through E-0406 artifacts

Exact byte SHA-256 values reproduced:

- E-0401: `d245ed59d864ea6cf8c701226cce6a22082ab4ccc4c7f20c5a88ebef8e292f7f`
- E-0402: `6bf5f3100c1f70357e239aa96932e45f3f35c6c8baa4fce804fec4c6008ebadb`
- E-0403: `839f0071738a7811b72aedacd5b75cee8e75d3ff38007065e3e1569bb987e84c`
- E-0404 body: `c5a830ee57dfdee25ba637e0164e655dc638ef99fd4fa868e2f9aef722ab5822`
- E-0404 legacy attestation: `538162e6a28b7027a3351d3bea2bc630f4158d62cd75659c5caad7257da8c5b0`
- E-0405 body: `788bd66958c54c5b9af474537baad2923b7ad960773aadef463789f8ab3f4189`
- E-0405 ReviewReport record: `9ca566f54fffdb02354f8a3d68d3b7563654ff7131260172feba0b08465731ee`
- E-0405 attestation record: `614f4953ad891dee021ed643b9604f7fd640ab3758c1ea7809f4096ffd542d5b`
- E-0406 body: `784cdb9ddc513c1bf939c4351ab7a8d9112807bd47baeae56731afcdb6a11e9d`
- E-0406 ReviewReport record: `37f5a75b216c823069588a2026251a6c2fed2a961f6575438d3ae2538a8b2bee`
- E-0406 attestation record: `731862077fb85dde363eaf628ce4ecd09ed0541db3bf6acaad28a223433a29ac`

The pass-02 and pass-03 ReviewReport and attestation wrapper digests also reproduced exactly.

## Prior-blocker resolution

| Prior finding | Assessment |
| --- | --- |
| BF-01 | Resolved. The v2 ProposalDigest wrapper, object, JCS encoding, and SHA-256 representation are exact and reproducible. |
| BF-02 | Its specific preimage and principal cross-record equality defects are resolved. Whole-chain enforceability remains affected by the current lifecycle and token contradictions below. |
| BF-03 | Resolved. Live path, mode, byte, and repository-basis rechecks are required before request and before and after transition. |
| BF-V3-01 | Resolved. Common and branch-specific pre-decision validation no longer requires a post-decision receipt. |
| BF-V3-02 | Partially resolved. Path, report, attestation, owner, and freshness equalities are stated, but exact historical reviewer-ID lineage remains ambiguous; see BF-V6-03. |
| BF-V3-03 | Resolved. The pass-01 attestation is explicitly opaque historical evidence and rejected as a current record. |
| BF-V4-01 | Resolved. `Decision Owner ID: repository-owner` is separate from the display label and Phase B compares the exact ID field. |
| BF-V4-02 | Resolved. Common validation accepts all review outcomes, with separate approval-or-rejection and rejection-only request gates. |
| BF-V4-03 | Not fully resolved. Nested sets, types, ordering, root identity, modes, and inline owner-response members are now defined, but the path lifecycle and `OK` byte-count rules remain internally contradictory. |

The E-0403 requirements for separate ADR-specific review, exact identity binding, immutable-intent reports, immediate reviewer readback, fresh full-snapshot review, Proposed-state non-authorization, self-activation prevention, and defined gate terminology are textually present. They do not overcome the contradictions below.

## Evidence reproduced

- Strict parsing of all 35 repository JSON files found no duplicate members, non-finite numbers, invalid JSON, or invalid Unicode scalar content.
- The complete v2 member, type, ordering, uniqueness, path-syntax, mode, exclusion-equality, and current output-lifecycle checks otherwise succeeded.
- Owner ID and display mapping is explicit and internally consistent.
- Report, attestation, receipt, body, verdict, freshness, ADR, and owner equality requirements are present.
- The separate OK-capable and rejection-only request branches remove the earlier phase cycle.
- Proposed status, indexes, review policy, implementation notes, and follow-ups consistently provide no implementation or operational authority.
- E-0401 remains the sole bootstrap authority for reviewing ADR-0005; the proposed general policy does not self-activate.
- The accepted canonicalizer test suite passed 10 of 10 tests. This is bounded implementation evidence only.

## Evidence not reproduced

- Cryptographic authorship or authentication of E-0401 through E-0403.
- The E-0403 source attachment bytes and historical ADR bytes named by its digest.
- Cryptographic identity of authors, reviewers, or the decision owner.
- A full general-purpose independent RFC 8785 conformance implementation beyond the bounded replay applicable to these exact identity objects.
- An owner request, owner response, ApprovalReceipt, or status-transition replay.
- Persistence fidelity for this review output, because its body, ReviewReport, and attestation have not yet been persisted and read back.

No inaccessible item above prevented inspection of the exact current candidate.

## Blocking findings

### BF-V6-01: Universal path resolution contradicts output lifecycle

Confidence: HIGH

Evidence:

- E-ADR5V6-001: ADR lines 214-220 apply the path rules to every member named `path`, every `_path` member, and strings in `paths`, and require resolution to exactly one regular file.
- E-ADR5V6-002: ADR lines 194-200 require the review body, ReviewReport, and attestation output paths to be absent at proposal freeze and require the receipt path to remain absent until owner response.
- E-ADR5V6-003: The snapshot and universe encode those lifecycle-controlled outputs in members named `path`; the four post-freeze outputs were absent during this review.

Reasoning:

- R-ADR5V6-001: The same output path values are simultaneously required to resolve to existing regular files and to be absent. No lifecycle-qualified exception to the universal resolution rule is defined.

Claim:

- C-ADR5V6-001 [HIGH], supported by E-ADR5V6-001 through E-ADR5V6-003 and R-ADR5V6-001: The v2 path and output-lifecycle contract is unsatisfiable at proposal freeze and during pre-response validation.

### BF-V6-02: The OK token has an impossible byte-count requirement

Confidence: HIGH

Evidence:

- E-ADR5V6-004: ADR lines 411-415 require `captured_text` to be exactly the three ASCII bytes `OK`, equal to `decision`, with its SHA-256 computed over those exact UTF-8 bytes.
- E-ADR5V6-005: Exact ASCII/UTF-8 `OK` consists of bytes `0x4f 0x4b`, length 2, and hashes to `565339bc4d33d72817b583024112eb7f5cdf3e5eef0252d6ec1b9c9a94e12bb3`.
- E-ADR5V6-006: ADR lines 395-397 and 498-501 make this token necessary for the acceptance-capable branch and Phase B verification.

Reasoning:

- R-ADR5V6-002: No value can be both the exact string `OK` and three ASCII bytes. A verifier must either reject the token or invent an unstated third byte.

Claim:

- C-ADR5V6-002 [HIGH], supported by E-ADR5V6-004 through E-ADR5V6-006 and R-ADR5V6-002: The acceptance-capable owner-response and receipt path cannot validate as written.

### BF-V6-03: Exact prior-reviewer lineage spelling is unresolved

Confidence: HIGH

Evidence:

- E-ADR5V6-007: `docs/reviews/2026-08-26-adr-0004-history-review.md` identifies its reviewer as `/root/independent_adr_review`.
- E-ADR5V6-008: ProposalSnapshot v6 records `independent_adr_review` in `prior_reviewer_ids`.
- E-ADR5V6-009: ADR lines 451-453 require every earlier discoverable reviewer identity in the lineage, while lines 504-506 require exact string comparison. Only the owner ID has an explicit ID-to-display distinction.

Reasoning:

- R-ADR5V6-003: The two reviewer strings are not byte-for-byte equal, and no reviewer alias, task-path, or display-to-ID mapping is defined. Exact membership therefore cannot establish that the discoverable historical reviewer is covered.

Claim:

- C-ADR5V6-003 [HIGH], supported by E-ADR5V6-007 through E-ADR5V6-009 and R-ADR5V6-003: The current freshness-lineage check cannot be proven complete under its own exact-string rule.

## Recommendations

- Separate path syntax validation from phase-dependent existence validation, and state exactly when each output role must resolve to a regular file.
- Correct `OK` to two ASCII bytes and retain an exact fixed token hash.
- Record the exact historical reviewer ID or define a closed reviewer ID/display mapping before exact lineage comparison.
- Clarify that the receipt proposal digest equals the recomputed ProposalDigest of the stored ProposalSnapshot, rather than a nonexistent literal digest member in the snapshot.
- After correction, create a new exact snapshot and obtain another fresh full-snapshot review. Do not retarget this report.
- Do not implement, transition status, release, or deploy on the strength of this review.

## Unresolved questions

- Is `/root/independent_adr_review` the exact historical reviewer ID, or is `independent_adr_review` an intended mapped identifier?
- Should all output paths undergo syntax validation while existence checks are selected solely by role and phase?
- Will reviewer and owner authentication remain conversation-provenance-only?

## Verdict

`BLOCKED`

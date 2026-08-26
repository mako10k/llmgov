# ReviewReport: ADR-0005 proposal snapshot v1

## Reviewer role and freshness

- Reviewer: fresh, non-authoring final reviewer
- Review date: 2026-08-26
- Freshness: I did not author ADR-0005 and had not reviewed any earlier snapshot in this candidate lineage.
- Mode: read-only; no repository file was changed.
- Passing tests are treated only as bounded evidence, never as design approval or operational authority.

## Reviewed proposal identity

- ProposalDigest: `9d1664f7eef82d7f311b51aae5bec6cae1a4259f968a2ba12ed30ccd04d6bdf1`
- ADR byte SHA-256: `871b932e00da2de01b861fdca908302421e622ad2514259f1cc864d3813f7e6e`
- ProposalSnapshot byte SHA-256: `c194f6231a8db260d0b648a870ab5f333c272a39788f39f0680432e150893336`
- Repository-universe byte SHA-256: `e11d935f4f5323c667b4319f3e3802f1660e2069882d78bb5fdf627c9d0cb781`
- Repository-universe JCS SHA-256: `2861568c1f1d195c23a5745597b86cb8e426527f9a70d030d2c603be282c7c6a`

## Inspected scope and independently discovered dependency result

I inspected the complete corrected ADR-0005, E-0401 through E-0403, the ADR and review indexes, the ADR-0005 registry, accepted ADR-0001 through ADR-0003 and their canonicalization dependencies, rejected ADR-0004 history and retained implementation surfaces, the snapshot, and the complete repository-universe manifest. Repository-wide forward-link, reverse-reference, metadata, claim/evidence, review-record, and implementation-surface searches were performed independently of the snapshot's role declaration.

The independently discovered closure agrees with the declared universe:

- 44 sorted, duplicate-free repository-basis entries;
- the ADR candidate bound separately;
- 42 effective in-scope dependencies after removing the separately bound candidate and the one explicit mutable-registry exclusion;
- 12 accepted identity dependencies, 4 decision-evidence records, 2 review-policy/index records, 17 rejected historical artifacts, and 7 general repository-context candidates;
- the ProposalSnapshot and repository-universe manifest inspected as proposal-identity records outside their self-excluded universe;
- no ADR-0005 implementation, activation, release, deployment, migration, removal, garbage-collection, or purge surface found;
- all 33 local Markdown links resolve.

All 44 manifest modes and byte hashes match the live files except `docs/reviews/adr-0005/README.md`, the sole explicit mutable output-registry exclusion. Its frozen SHA-256 is `8935c525a8c8f334b073ecfb406462394d750496d4b604a4fd89aecc5b65f6a3`; its current SHA-256 is `6961eb4923ea8e0847e2302e203190469113bd631ac07f4b74b07c48a3a005e1`. No other project-content drift or undeclared project file was found; the only files outside the 44-entry universe are the intentionally derived snapshot and universe manifest. Git remains an unborn `main` branch with project files untracked, as declared.

## E-0403 requirement assessment

| Requirement | Assessment |
| --- | --- |
| ADR-0005-specific review separated from ADR-0004 history | Satisfied. Historical review is explicitly non-qualifying and no prior qualifying ADR-0005 report is claimed. |
| Exact ADR, dependency, report, attestation, approval binding | Not satisfied; see BF-01 and BF-02. |
| Immediate reviewer readback after every persisted report | Stated normatively at ADR-0005 lines 142-156 and reviews policy lines 26-29. |
| Never overwrite prior reports | Stated normatively at ADR-0005 lines 138-140 and reviews policy lines 26-29. |
| Different fresh full-snapshot reviewer after material correction | Stated normatively at ADR-0005 lines 163-174. This reviewer meets the stated freshness rule. |
| No authority from Proposed status, tests, review, or planning | Satisfied at ADR-0005 lines 205-220 and 300-308, including the complete prohibited-action list required by E-0403. |
| No self-activation before Accepted | Satisfied at ADR-0005 lines 52-55, 300-308, and 319-326; E-0401 is limited to reviewing ADR-0005 itself. |
| Required terminology | Material revision, routine wording-only correction, blocking finding, necessary evidence, affected dependency chain, fresh reviewer, and approval-ready verdict are defined at ADR-0005 lines 57-94 with conservative classification. |
| Three-outcome review taxonomy | Defined at ADR-0005 lines 123-134 with ambiguity and missing evidence failing closed. |
| Mechanical status transition only after owner receipt | The permitted textual transition is constrained at ADR-0005 lines 176-203, but end-to-end record consistency and current-tree freshness remain underspecified; see BF-02 and BF-03. |
| Bootstrap authority and authentication limits | The limited E-0401 bootstrap and absence of Accepted transition policy are disclosed. Conversation-only provenance and lack of cryptographic reviewer/owner authentication are explicitly retained as residual limitations. |

## Evidence reproduced

- Strict JSON parsing found no duplicate members, non-finite values, or invalid Unicode scalar content in the snapshot or universe manifest.
- The ADR, snapshot, manifest byte hashes, manifest JCS hash, entry count, ordering, uniqueness, file modes, and all non-excluded live hashes were reproduced.
- Applying RFC 8785 JCS and SHA-256 to the apparently intended 4,308-byte preimage  
  `{"schema":"llmgov.adr-proposal-digest-input/v1","snapshot":<complete ProposalSnapshot>}`  
  reproduces the stated ProposalDigest exactly.
- A separate Python replay over this artifact's ASCII member names and integer-only numeric content produced the same canonical bytes and hashes. This bounded replay is sufficient for these two JSON artifacts but is not a full independent RFC 8785 implementation.
- The complete local Node test suite passed 23 of 23 tests. This confirms only the covered accepted-canonicalization and rejected-historical fixtures.
- ADR statuses, owner metadata, index entries, supersession metadata, review links, and historical-artifact warnings are internally aligned.
- Rejected ADR-0004 schemas and executable code remain clearly labeled historical and non-authoritative.

## Evidence not reproduced

- Decision-owner authorship of E-0401, E-0402, and E-0403; repository files preserve conversation-provenance captures without signatures.
- The source attachment whose SHA-256 is recorded in E-0403; its bytes are not in the accessible repository.
- The prior ADR-0005 bytes identified by E-0403's historical digest.
- ADR-0004's historical Git tree `f7e975e1e5165fd090715fd856492f1c01cc3c64`; the object is absent from the unborn repository.
- A full implementation-independent RFC 8785 conformance replay.
- Cryptographic reviewer or owner identity, signing, immutable storage, and tamper-resistant provenance.

These gaps are disclosed and are not necessary to inspect the current proposal's repository text. They remain material residual trust limits for later owner authentication.

## Blocking findings

### BF-01 — ProposalDigest preimage is not normatively reproducible

Confidence: high.

ADR-0005 says ProposalDigest is SHA-256 over a "domain-separated" JCS preimage but does not define the exact preimage schema value, member names, or object shape (`docs/adr/0005-independent-pre-approval-review-gate.md:118-121`). The snapshot only identifies itself as `llmgov.adr-proposal-snapshot/v1` (`docs/reviews/adr-0005/proposal-snapshot-v1.json:1-3`).

JCS-hashing the complete snapshot directly produces `174c601839e9933f50aaba6938da0717360ddc2f740f4c49a0008302269004b3`, not the registered ProposalDigest. The requested digest is reproduced only after guessing the otherwise unrecorded wrapper shown above. ADR-0003's accepted pattern requires exact preimage objects and schema values (`docs/adr/0003-canonical-json-sha256-v1.md:74-116`).

Because review validity is defined solely by ProposalDigest, an unpublished preimage convention defeats independent reproduction and exact binding.

### BF-02 — Attestation and approval bindings are not a closed, mutually verified identity chain

Confidence: high.

ADR-0005 lists attestation fields and says the attestation has its own JCS/SHA-256 digest, but provides no exact closed preimage, domain schema, field encoding, or self-digest exclusion rule (`docs/adr/0005-independent-pre-approval-review-gate.md:142-160`). It lists ApprovalReceipt fields and later requires a receipt digest, but does not define whether that digest is over bytes or JCS, its algorithm, its preimage, or its domain separator (`docs/adr/0005-independent-pre-approval-review-gate.md:176-203`).

The proposal also does not state a complete fail-closed verification algorithm requiring equality among:

- the report's ProposalDigest;
- the attestation's ProposalDigest;
- the receipt's ProposalDigest;
- the report byte digest in the attestation and receipt;
- the attestation digest in the receipt; and
- the qualifying report verdict and reviewer identity recorded by the attestation.

Consequently, a receipt can syntactically place a new ProposalDigest beside an old report and attestation without an explicit normative cross-record rejection rule. Deferring closed schemas and deterministic verification until after acceptance (`docs/adr/0005-independent-pre-approval-review-gate.md:300-308`; `docs/reviews/adr-0005/proposal-snapshot-v1.json:104-106`) leaves the pre-acceptance binding required by E-0403 lines 32-44 incomplete.

### BF-03 — Post-review dependency drift lacks a mandatory live recheck before owner decision and transition

Confidence: high.

ADR-0005 correctly states that any candidate or dependency change creates a new digest and invalidates readiness (`docs/adr/0005-independent-pre-approval-review-gate.md:118-121`). However, the owner-request requirements do not require recomputation of the current ADR, repository universe, or dependency hashes (`docs/adr/0005-independent-pre-approval-review-gate.md:176-190`). The transition verifier is described as comparing candidate before/after bytes only (`docs/adr/0005-independent-pre-approval-review-gate.md:193-203`).

A dependency can therefore change after final review but before owner receipt while the frozen snapshot, report, and attestation retain internally valid old digests. The current text lacks a mandatory fail-closed current-tree comparison at both owner-request creation and mechanical transition. This leaves a path for post-review edits to coexist with reused readiness evidence.

## Non-blocking recommendations

- Constrain the mutable registry to generated or append-only indexing information and state explicitly that its status, authority, and qualification statements are never gate inputs.
- State explicitly that a routine wording-only correction requires a new separately persisted and attested final report citing the new ProposalDigest; an old report is never edited.
- Correct the stale conditional wording in `test/fixtures/schema/v1/README.md:10-14`, which still discusses the period before ADR-0003 acceptance. Because it is snapshot-bound, that correction would require a new proposal snapshot.
- Preserve or export original owner-review source material when available, while retaining the current honest distinction between captured text and authenticated authorship.

## Unresolved questions

- What exact closed preimages, schema identifiers, digest algorithms, and encoding rules govern ProposalDigest, ReviewPersistenceAttestation, and ApprovalReceipt?
- What verifier enforces all cross-record digest, ProposalDigest, reviewer, and verdict equality constraints?
- At which exact points must the current repository universe be rehashed, and which post-freeze outputs are permitted during that comparison?
- Will owner and reviewer authentication remain conversation-provenance-only, or will a separately approved signing or immutable-record policy be required?

## Verdict

`BLOCKED`

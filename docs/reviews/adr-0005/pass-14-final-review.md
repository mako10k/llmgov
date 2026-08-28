# Independent Final Review: ADR-0005 ProposalSnapshot v16

- reviewer_id: `fresh_adr5_v16_root_identity_final_review`
- reviewed_at: `2026-08-27T16:54:27+09:00`
- reviewed_proposal_digest: `3d285cc3eb5cb864973399c338684c08ad7949df881d75f17240718fa1b84be4`
- scope_complete: `true`
- blocking_finding_count: `1`
- verdict: `BLOCKED`
- mode: Read-only candidate review. No repository file was edited, created, or deleted.

## Reviewer freshness

The asserted v2 freshness object is:

```json
{
  "profile": "fresh-non-authoring/v1",
  "did_not_author": true,
  "did_not_review_prior_snapshot": true,
  "legacy_reviews_not_performed": true,
  "unidentified_prior_review_sentinels": [
    "unidentified:E-0403:1",
    "unidentified:E-0413:1"
  ]
}
```

Reviewer ID `fresh_adr5_v16_root_identity_final_review` occurs in neither `author_ids` nor `prior_reviewer_ids`. I did not author Proposal v16, review an earlier snapshot in this candidate lineage, or perform either unidentified historical review.

## Exact identity reproduction

| Item | Reproduced value |
| --- | --- |
| ADR path | `docs/adr/0005-independent-pre-approval-review-gate.md` |
| ADR byte SHA-256 | `43f41b9faac0127a4078f3025a407dca248f6865643da93ca48c95b344a9a461` |
| ADR bytes / lines | 75,062 / 1,408 |
| ADR encoding | UTF-8, no BOM, ASCII LF, no CR, terminal LF present |
| ProposalSnapshot path | `docs/reviews/adr-0005/proposal-snapshot-v16.json` |
| ProposalSnapshot byte SHA-256 | `969c99b83b4a3d5b8667290474fcc50de702ffe2515038ab563474ba23423168` |
| ProposalSnapshot JCS SHA-256 | `dc350fa3bb92e50f809e73cd62ac5b4403ebb1f2cc30365ce877d6fdec0a7146` |
| ProposalDigest | `3d285cc3eb5cb864973399c338684c08ad7949df881d75f17240718fa1b84be4` |
| Repository universe path | `docs/reviews/adr-0005/repository-universe-v16.json` |
| Universe byte SHA-256 | `7ce4cce86d047fcbbd7f1ff903a0c4f9decdb2f199b88affa5d1414b3ccc1b38` |
| Universe JCS SHA-256 | `387cd9ea9fde050d74b78547273a6b4c0ed41353c161236909a01b7e5bd7dd7b` |
| Manifest entry count | 116 |
| Exact authorized exclusions | 15 |
| Git basis and live HEAD | `commit:9599c071fffdf964f25aad1ffd538a418840e694` |

Independent filesystem enumeration reproduced:

- 119 project regular files after omitting root `.git`;
- exactly 116 selected manifest files, comprising 114 mode `100644` and 2 mode `100755`;
- all 116 selected paths, modes, and byte hashes matching the manifest;
- exactly three present exclusions: the v16 universe, v16 snapshot, and mutable registry;
- all three pass-14 review-output paths absent;
- all nine decision-attempt output paths absent;
- no undeclared file, missing selected file, symlink, special file, unreadable path, case collision, duplicate path, or path overlap; and
- exact equality between the 15 exclusions and the set independently derived from the snapshot declarations, including path, role, binding ID, reason, and mode.

The review-output state is `REVIEW_UNUSED`. Attempts `attempt-001` through `attempt-003` are all raw `UNUSED`.

A separate applicable canonical replay, independent of the repository canonicalizer, reproduced the universe JCS digest, snapshot JCS digest, and ProposalDigest. All identity-object member names are ASCII and all numeric leaves in these objects are integers.

## Inspected scope

I evaluated the complete 116-file frozen candidate and the two self-excluded identity artifacts, including:

- ADR-0005 in full, all record contracts, bootstrap authority, request and assessment bindings, raw attempt states, derived conclusions, Phase B, and transition algorithm;
- all decision evidence E-0401 through E-0418 represented in the selected basis;
- accepted ADR-0001 through ADR-0003 and their normalized-model and JCS/SHA-256 dependencies;
- rejected ADR-0004 and its historical-only specifications, schemas, executable evidence, fixtures, tests, and warnings;
- every selected ProposalSnapshot and repository-universe lineage artifact;
- pass-01 through pass-13 review bodies;
- every selected historical v1 and current v2 ReviewReport and persistence attestation;
- the failed pass-10 body and report;
- ADR, evidence, review, schema, script, fixture, and handoff indexes;
- all forward Markdown links and repository-wide reverse references to ADR-0005, its Claims and Evidence, record-profile names, earlier findings, and historical identities; and
- request creation, ambiguous replay, pre-receipt validation, immediate post-receipt Phase B, and pre-transition replay under substitution and cross-attempt attacks.

Strict duplicate-member-aware parsing succeeded for all 69 selected JSON files plus the excluded v16 snapshot and universe. All 101 local links in the 43 selected Markdown files resolved. The four selected JavaScript modules were included in the exact-byte review; 23 of 23 repository tests passed. `git diff --check` passed. These tests are bounded evidence for accepted canonicalization and rejected historical audit fixtures, not proof or implementation authority for ADR-0005.

Each exact transition before-line occurs once:

| Exact LF-terminated line | Count |
| --- | ---: |
| `- Status: Proposed` | 1 |
| `- Reviewed Proposal: Pending` | 1 |
| `- Approval Receipt: Pending` | 1 |

Necessary scope was accessible. The finding below is a normative source-binding defect under complete scope, not an evidence-access gap.

## Prior-report and failed-output classification

Pass-01 and pass-08 are body-only history and receive no invented ReviewReportDigest. The incompatible pass-01 attestation remains historical opaque evidence and is not upgraded.

The exact valid prior ReviewReport set for pass-14 contains ten records:

1. `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
2. `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
3. `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
4. `9341ed83ac5270cdf2e08de6c18f8eeabb0d7827b472b1b523ad2afbfdcb9bc1`
5. `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
6. `d59d2855187db11843c7b7cb640127dab1b7809f7333898e66ee7642d5bfa937`
7. `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
8. `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`
9. `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae`
10. `fadad7916ca6af0d5601d9d42dfc6dcd766fe7776a99b43d1673decfd2104fb3`

These are pass-02 through pass-07 historical v1 reports and pass-09, pass-11, pass-12, and pass-13 v2 reports. For every record, I reproduced:

- the exact closed member set for its declared version;
- its bound body hash;
- its versioned JCS identity wrapper;
- its lexically sorted, duplicate-free exact prior set; and
- its transitive lineage.

The v2 attestations for pass-09, pass-11, pass-12, and pass-13 also reproduced, including exact report and body bindings and all four preservation/fidelity booleans equal to `true`.

Pass-10 independently reproduced as:

| Item | Reproduced value |
| --- | --- |
| Body path | `docs/reviews/adr-0005/pass-10-final-review.md` |
| Body SHA-256 | `d0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e` |
| Report path | `docs/reviews/adr-0005/review-report-pass-10.json` |
| Report byte SHA-256 | `361c6f22bf2e3280c3ffbe708470600fa2e98cf91edd5993779f38dc1a5b3bff` |
| Invalid v2 wrapper hash | `8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6` |
| Body binding | Matches |
| Prior-set equality | Fails |
| Pass-10 attestation | Absent |

Required but missing:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`

Unknown substituted value:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352e25b1a0a8a82d7c827cefc9e6d`

Pass-10 is correctly selected as opaque `failed-review-output-history`, not as a valid ReviewReport. Its wrapper hash is not included in the prior-report set. This classification does not hide a valid unfavorable report.

## Earlier finding assessment

### E-0413 BF-01 through BF-08

| Finding | Result | Assessment |
| --- | --- | --- |
| BF-01 | RESOLVED | The bounded bootstrap authorizes only ADR-0005’s exact review, decision artifacts, and three-line transition while withholding general implementation and operational authority. |
| BF-02 | RESOLVED AS REPORTED | Request creation and every replay directly bind the live qualifying report, body, and attestation. A separate ADR-root defect remains in BF-V16-01. |
| BF-03 | RESOLVED | Predeclared append-only attempts and the derived `AMBIGUOUS_COMPLETE` conclusion permit bounded retry without overwrite. |
| BF-04 | RESOLVED | Freshness is a closed object with fixed true assertions and the exact unidentified-review sentinel set. |
| BF-05 | RESOLVED | The independently derived 15-item exclusion set exactly equals the universe declaration. |
| BF-06 | RESOLVED | Historical v1 and current v2 identities and complete prior-set traversal are reproducible. |
| BF-07 | RESOLVED | Transition before- and after-images are exact, unique, serialized, and LF-terminated. |
| BF-08 | RESOLVED | Scope incompleteness takes precedence over blocker count, which takes precedence over readiness. |

### E-0414 BF-V11-01 through BF-V11-04

| Finding | Result | Assessment |
| --- | --- | --- |
| BF-V11-01 | RESOLVED | Review persistence has four closed create-only states and live checks after each write. |
| BF-V11-02 | RESOLVED | Historical v1 ReviewReport closure and the `llmgov.review-report-input/v1` identity wrapper are defined. |
| BF-V11-03 | RESOLVED | JSON byte-string notation avoids duplicate literal transition lines. |
| BF-V11-04 | RESOLVED | Raw `ASSESSED` represents the non-ambiguous assessment-before-receipt interval without assuming receipt eligibility. |

### E-0415

`RESOLVED`.

The failed pass-10 outputs are preserved by exact path, mode, and byte hash; the invalid report is independently classified and excluded without concealing a valid ReviewReport.

### E-0416 BF-V13-01

`RESOLVED`.

Raw states depend only on presence, modes, parsing, profiles, attempt identity, and basic result agreement. `AMBIGUOUS_COMPLETE`, `RECEIPT_ELIGIBLE`, and `DECIDED` are derived constructively and recomputed when used. No validation predicate requires its own conclusion as an input.

### E-0417 BF-V14-01

`RESOLVED AS TO THE THREE REPORTED EQUALITIES`.

Every Phase B replay now requires:

- `receipt.adr_id == ProposalSnapshot.adr.id`;
- `receipt.decision_assessment_path` to equal the current attempt’s predeclared assessment path; and
- the recomputed v2 identity digest of that exact assessment to equal `receipt.decision_assessment_digest`.

The first equality terminates at an inadequately defined snapshot root; see BF-V16-01.

### E-0418 BF-V15-01

`RESOLVED`.

At request creation and every ambiguous, pre-receipt, post-receipt, and pre-transition replay:

- request, assessment, and receipt proposal digests are directly required to equal the recomputed ProposalDigest; and
- request, assessment, and receipt owner IDs are directly required to equal `ProposalSnapshot.adr.decision_owner_id`.

The same false proposal or owner value can no longer pass merely through record-to-record agreement.

## Source-binding and lifecycle attack assessment

The following chains are closed and constructive:

- ProposalDigest is recomputed from the complete exact v16 snapshot.
- Snapshot owner ID is used as the direct source for request, assessment, and receipt replay.
- Request report/body/attestation fields must equal the live qualifying review chain at creation and every replay.
- Assessment binds the exact request path and recomputed request digest.
- Receipt binds the exact request, report, attestation, and predeclared assessment path and digest.
- Phase B revalidates proposal, owner, review-chain, ADR-ID-to-snapshot, assessment, response, request-packet, and receipt identities.
- Earlier attempts must re-derive `AMBIGUOUS_COMPLETE`; raw `AMBIGUOUS` alone cannot authorize a later attempt.
- Raw `ASSESSED` derives `RECEIPT_ELIGIBLE` without self-reference.
- Raw `RECEIPT_RECORDED` derives `DECIDED` without self-reference, and Phase B is rerun immediately before transition.
- `OK` requires an approval-or-rejection request and READY report; `DENY` may use either request kind and any faithfully persisted primary verdict.
- Invalid intermediate writes fail closed and require a material successor rather than repair in place.
- Natural-language interpretation remains caller-owned while structural identities and enums remain verifier-owned.

One authoritative root remains open.

## Blocking finding

### BF-V16-01 — `ProposalSnapshot.adr.id` has no unambiguous authoritative ADR source

Confidence: high.

Locations:

- `docs/adr/0005-independent-pre-approval-review-gate.md`, Exact proposal identity, lines 236–266 and 287–294;
- Approval receipt, lines 834–869;
- Phase B, lines 1005–1044; and
- exact transition, lines 1050–1090.

The snapshot’s `adr` object contains both `id` and `decision_owner_id`, but the only source-mapping sentence says:

> The ID is the exact value of the ADR metadata field `Decision Owner ID`.

This wording does not identify which JSON member is meant.

A literal reading binds `adr.id` to `Decision Owner ID`. The current candidate would then be invalid because:

- `ProposalSnapshot.adr.id` is `ADR-0005`; while
- ADR metadata `Decision Owner ID` is `repository-owner`.

The likely intended reading is that `adr.decision_owner_id` equals the metadata field. Under that reading, however, `adr.id` has no defined authoritative source. No rule requires it to equal:

- an explicit ADR-ID metadata field;
- the `ADR-0005` identifier in the first heading;
- the `0005` component of `adr.path`;
- the registry namespace; or
- the ADR actually modified by the transition algorithm.

The path and byte-hash checks prove only that `adr.path` selects exact bytes. They do not define how `adr.id` is derived from those bytes or require the two identities to agree.

Reproduction:

1. Construct a material successor whose `adr.path` still selects the exact ADR-0005 file and whose `adr.byte_sha256`, manifest, ProposalDigest, owner ID, review chain, and attempt paths all validate.
2. Set `ProposalSnapshot.adr.id` to a different non-empty value such as `ADR-9999`.
3. If necessary, use the corresponding `docs/reviews/adr-9999/README.md` mutable-registry path; the current registry-path rule constrains formatting relative to a supplied ID but does not bind that ID to the selected ADR file.
4. Create a request whose proposal digest, owner ID, and live review-chain identities are all correct.
5. Create a valid assessment and receipt with `receipt.adr_id=ADR-9999`.
6. Phase B accepts the ADR-ID check because it requires only `receipt.adr_id == ProposalSnapshot.adr.id`.
7. The mechanical transition then edits the file at `ProposalSnapshot.adr.path`, which is still ADR-0005.

The receipt can therefore identify ADR-9999 while authorizing a status transition in ADR-0005. A recomputed ProposalDigest and ApprovalReceiptDigest preserve the inconsistency rather than reject it.

Impact:

- the receipt’s claimed ADR identity need not be the ADR whose bytes are reviewed and transitioned;
- the E-0417 receipt ADR-ID equality terminates at a self-declared, unbound root;
- audit consumers can attribute approval or rejection to the wrong ADR;
- registry namespace, receipt identity, and transitioned document can diverge while all listed hashes and Phase B checks reproduce; and
- the ambiguous sentence prevents deterministic implementation because its literal and intended readings yield different validation results.

Required correction:

- Define an unambiguous authoritative ADR-ID source.
- Prefer adding an exact metadata field such as `- ADR ID: ADR-0005` and state separately:
  - `ProposalSnapshot.adr.id` equals that exact metadata value; and
  - `ProposalSnapshot.adr.decision_owner_id` equals the exact `Decision Owner ID` metadata value.
- Define and verify the relationship among `adr.id`, `adr.path`, the first ADR heading, and the mutable-registry namespace, including the four-digit filename component.
- Require the direct ADR-ID source check during proposal validation and every live snapshot recheck, so Phase B’s receipt equality terminates at authenticated candidate bytes rather than a self-declared snapshot value.
- Preserve Proposal v16 and any pass-14 persistence artifacts; make this correction only in a new material snapshot with new review-output paths and a different fresh full-snapshot reviewer.
- Do not create an OwnerDecisionRequest from Proposal v16.

A non-blocking usability enhancement after closing the source root would be to include the bound ADR ID directly in the typed OwnerDecisionRequest packet. ProposalDigest already binds the snapshot, so this is not counted as a second blocker.

## Evidence gaps and residual risks

The following were not independently authenticated or dynamically exercised:

- decision-owner authorship of conversation-derived E-0401, E-0402, E-0403, E-0409, and E-0413;
- cryptographic human, reviewer, Subagent, or owner identity;
- the E-0403 source attachment bytes and other conversation artifacts not stored in the selected repository basis;
- actual UI delivery of a future decision packet;
- truth or temporal ordering of digest-bound timestamps;
- tamper-resistant or append-only backend behavior;
- correctness of the future verifier, which is not implemented while ADR-0005 remains Proposed; and
- an actual request, assessment, receipt, or transition, whose output paths are intentionally absent at proposal freeze.

These are disclosed trust, future-implementation, or intentionally absent lifecycle boundaries. They do not prevent complete review of Proposal v16 and therefore do not make scope incomplete.

Non-blocking residual risks remain:

- a semantic caller can record an incorrect natural-language interpretation despite correct structural bindings;
- exact request and response capture creates privacy and retention obligations;
- mutable-registry text can mislead humans despite being non-authoritative;
- digest identity detects changes but does not authenticate actors; and
- timestamp syntax does not prove timestamp truth.

## Recommendations

1. Persist this exact review body without normalization or weakening.
2. Create the pass-14 v2 ReviewReport using the ten-item exact prior set above, `scope_complete=true`, `blocking_finding_count=1`, and `verdict=BLOCKED`.
3. Have this same reviewer read back the exact persisted body and report before creating the v2 persistence attestation.
4. Correct BF-V16-01 in a material successor without overwriting v16 or pass-14 artifacts.
5. Obtain another different fresh, non-authoring full-snapshot review.
6. Do not create any ADR-0005 OwnerDecisionRequest from Proposal v16.

## Final verdict

`BLOCKED`

Verdict precedence is deterministic: necessary scope was complete, and one blocking finding remains for ProposalDigest `3d285cc3eb5cb864973399c338684c08ad7949df881d75f17240718fa1b84be4`.

This verdict is not decision-owner approval, ADR acceptance, status-transition authority, general implementation authority, release authority, deployment authority, destructive-work authority, external-write authority, or completion evidence.

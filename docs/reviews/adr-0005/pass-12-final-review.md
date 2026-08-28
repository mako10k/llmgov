# Independent Final Review: ADR-0005 ProposalSnapshot v14

- reviewer_id: `fresh_adr5_v14_constructive_state_final_review`
- reviewed_at: `2026-08-27T16:18:21+09:00`
- reviewed_proposal_digest: `d337620a5ac709a13f424a72a84391e3260e51f8ff65f779613cdef33e190f46`
- scope_complete: `true`
- blocking_finding_count: `1`
- verdict: `BLOCKED`
- mode: Read-only. I authored no candidate artifact, changed no repository file, and delegated no review work.

## Reviewer freshness

The required freshness assertions are:

- `profile`: `fresh-non-authoring/v1`
- `did_not_author`: `true`
- `did_not_review_prior_snapshot`: `true`
- `legacy_reviews_not_performed`: `true`
- `unidentified_prior_review_sentinels`:
  - `unidentified:E-0403:1`
  - `unidentified:E-0413:1`

Reviewer ID `fresh_adr5_v14_constructive_state_final_review` occurs in neither `author_ids` nor `prior_reviewer_ids`. I did not author Proposal v14, review any earlier snapshot in this lineage, or perform either unidentified historical review.

## Exact identity reproduction

| Item | Reproduced value |
| --- | --- |
| ADR path | `docs/adr/0005-independent-pre-approval-review-gate.md` |
| ADR byte SHA-256 | `56decf064d00ff2be358c3b1821302bc12b94e53d4177e6b0902241c66ed2f9d` |
| ADR bytes / lines | 71,253 / 1,351 |
| ADR encoding | UTF-8, no BOM, ASCII LF, no CR, terminal LF present |
| ProposalSnapshot path | `docs/reviews/adr-0005/proposal-snapshot-v14.json` |
| ProposalSnapshot byte SHA-256 | `b6fe8e140363d8e61aece611152634a50e1d878299369c3da68f363be5180dbf` |
| ProposalSnapshot JCS SHA-256 | `45da692cbfb1da480d9b462e6e3bde64dbaa2c09d8a3a6005a359e627695c234` |
| ProposalDigest | `d337620a5ac709a13f424a72a84391e3260e51f8ff65f779613cdef33e190f46` |
| Repository universe path | `docs/reviews/adr-0005/repository-universe-v14.json` |
| Universe byte SHA-256 | `467dca8f97d2dd85ae816210e0f04aa395dd9eff2bbd0f1fcebc7bf679add1ec` |
| Universe JCS SHA-256 | `cb5fb0f67fa965c96d5ddf203cbd9f08ea22757690ae51fe5a4ed23e671c641c` |
| Manifest entry count | 104 |
| Exact authorized exclusions | 15 |
| Git basis and live HEAD | `commit:9599c071fffdf964f25aad1ffd538a418840e694` |

Independent filesystem enumeration reproduced:

- 107 existing project regular files after omitting root `.git`;
- 104 selected manifest files: 102 mode `100644` and 2 mode `100755`;
- all 104 live modes and byte hashes exactly matching the manifest;
- exactly three present exclusions: universe, snapshot, and mutable registry;
- all three pass-12 review outputs absent;
- all nine decision-attempt outputs absent;
- no undeclared file, missing selected file, symlink, special file, case collision, or path overlap; and
- exact equality between the 15 universe exclusions and the set constructed from the snapshot declarations, including exact roles, binding IDs, reasons, and modes.

The current output state is `REVIEW_UNUSED`, and all three attempts are raw `UNUSED`.

Duplicate-member-aware parsing succeeded for 63 JSON inputs: all 61 selected JSON files plus the excluded v14 snapshot and universe. All 85 local links in the 39 selected Markdown files resolved. `git diff --check` succeeded, and 23 of 23 repository tests passed. The tests remain bounded implementation evidence rather than proof of ADR-0005.

Each exact transition before-line occurs once:

| Exact LF-terminated line | Count |
| --- | ---: |
| `- Status: Proposed` | 1 |
| `- Reviewed Proposal: Pending` | 1 |
| `- Approval Receipt: Pending` | 1 |

## Inspected scope

I inspected the complete frozen 104-file candidate, including:

- ADR-0005 in full, its metadata, claims, evidence, record contracts, authority boundaries, raw attempt states, derived conclusions, request packet, assessment, receipt, and transition algorithm;
- all selected decision evidence through E-0416;
- the ADR, evidence, and review indexes;
- the WIP handoff and mutable registry without treating mutable registry text as authority;
- all selected ProposalSnapshots and candidate universes;
- pass-01 through pass-11 review bodies;
- historical v1 reports, current v2 reports and attestations, and the failed pass-10 output;
- Accepted ADR-0001 through ADR-0003 and their canonicalization dependencies;
- Rejected ADR-0004 and its historical-only specifications, schemas, scripts, fixtures, tests, and warning surfaces; and
- repository-wide forward links, reverse references, modes, paths, identities, and tests.

Necessary scope was accessible. The finding below is a defect found under complete scope, not an access gap. Verdict precedence therefore yields `BLOCKED`.

## Earlier finding assessment

### E-0413 BF-01 through BF-08

| Finding | Result | Assessment |
| --- | --- | --- |
| BF-01 | RESOLVED | The bounded ADR-0005 bootstrap permits only its exact decision artifacts and three-line transition while withholding general implementation and operational authority. |
| BF-02 | RESOLVED AS TO REQUEST/REVIEW BINDING | The request binds the exact report, body, attestation, packet, evidence, risks, and recommendations; assessment and receipt both bind the request. A separate receipt-to-assessment revalidation defect remains below. |
| BF-03 | RESOLVED | Predeclared append-only attempts and `AMBIGUOUS_COMPLETE` provide a bounded retry without overwrite. |
| BF-04 | RESOLVED | Freshness is a closed object with fixed true assertions and exact unidentified sentinels. |
| BF-05 | RESOLVED | The exclusion vocabulary and complete 15-item exact set reproduced. |
| BF-06 | RESOLVED | Historical v1 and current v2 report contracts, identity wrappers, and exact prior-set traversal are defined and reproducible. |
| BF-07 | RESOLVED | Transition before- and after-bytes are exact, unique, and LF-terminated. |
| BF-08 | RESOLVED | Scope incompleteness precedes positive blocker count, which precedes readiness. |

### E-0414 BF-V11-01 through BF-V11-04

| Finding | Result | Assessment |
| --- | --- | --- |
| BF-V11-01 | RESOLVED | Review persistence has closed create-only `REVIEW_UNUSED`, `REVIEW_BODY`, `REVIEW_REPORTED`, and `REVIEW_ATTESTED` states. |
| BF-V11-02 | RESOLVED | The historical v1 closed member set and `llmgov.review-report-input/v1` preimage are defined. |
| BF-V11-03 | RESOLVED | JSON notation no longer duplicates the three literal transition lines. |
| BF-V11-04 | RESOLVED | Raw `ASSESSED` now represents the valid non-ambiguous assessment-before-receipt presence state without assuming receipt eligibility. |

### E-0415 failed-output classification

The pass-10 artifacts independently reproduced as:

| Item | Reproduced value |
| --- | --- |
| Body SHA-256 | `d0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e` |
| Report byte SHA-256 | `361c6f22bf2e3280c3ffbe708470600fa2e98cf91edd5993779f38dc1a5b3bff` |
| Invalid v2 wrapper hash | `8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6` |
| Body binding | Matches |
| Prior-set equality | Fails |

Required but missing:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`

Unknown substituted value:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352e25b1a0a8a82d7c827cefc9e6d`

The report is therefore an opaque failed-output dependency, not a closed ReviewReport. Proposal v14 correctly selects the exact pass-10 body and report under `failed-review-output-history`. No pass-10 attestation exists, and the invalid wrapper hash does not enter the prior-report set. This classification does not hide an unfavorable valid report; the pass-10 body verdict was READY, and the record fails an independently reproduced closed-contract requirement.

### E-0416 BF-V13-01

`RESOLVED`.

The corrected lifecycle is constructive:

- raw filesystem states are determined without assuming validation results;
- exact ambiguous validation derives `AMBIGUOUS_COMPLETE` from raw `AMBIGUOUS`;
- pre-receipt validation derives `RECEIPT_ELIGIBLE` from raw `ASSESSED`;
- a receipt write produces raw `RECEIPT_RECORDED`;
- Phase B derives `DECIDED` from raw `RECEIPT_RECORDED`; and
- transition reruns Phase B and uses only the newly derived `DECIDED`.

Neither pre-receipt validation nor Phase B requires its own conclusion as an input. Earlier-attempt completion, later-attempt absence, request/assessment bindings, material-successor rules, and create-only review recovery are mutually consistent.

## Prior-report and failed-output classification

Pass-01 and pass-08 are body-only history and receive no invented ReviewReportDigest.

The complete valid prior ReviewReport set for pass-12 is:

1. `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
2. `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
3. `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
4. `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
5. `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
6. `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`
7. `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae`
8. `fadad7916ca6af0d5601d9d42dfc6dcd766fe7776a99b43d1673decfd2104fb3`

For each valid report, the closed schema, body hash, identity wrapper, lexically sorted exact prior set, and transitive lineage reproduced. Pass-09 and pass-11 v2 attestations also reproduced with all cross-record and fidelity fields true.

## Blocking finding

### BF-V14-01: Phase B does not revalidate every source binding stored in ApprovalReceipt

Confidence: high.

Location:

- `docs/adr/0005-independent-pre-approval-review-gate.md`, Approval receipt, lines 809–828;
- Append-only decision-attempt lifecycle, lines 919–926; and
- Phase B, lines 971–1001.

The receipt declares:

- `adr_id`;
- `decision_assessment_path`; and
- `decision_assessment_digest`.

Receipt construction says values are copied from the verified ADR and assessment. However, transition authority does not rely on the construction event: Phase B is rerun later against the exact live `RECEIPT_RECORDED` files.

The Phase B equality list verifies the receipt's request, report, attestation, proposal, owner, attempt, verdict, and decision fields, but it never requires:

1. `receipt.adr_id` to equal `ProposalSnapshot.adr.id`;
2. `receipt.decision_assessment_path` to equal the current attempt's exact predeclared assessment path; or
3. `receipt.decision_assessment_digest` to equal the recomputed `OwnerDecisionAssessmentDigest` of that exact assessment.

Reproduction:

1. Begin with otherwise conforming request, assessment, and receipt records.
2. Change only `receipt.adr_id` to another non-empty value, or change the assessment path and digest to another syntactically valid path and 64-character digest.
3. Recompute the ApprovalReceiptDigest.
4. The attempt remains raw `RECEIPT_RECORDED`: schemas, attempt IDs, modes, assessment result, and receipt decision still satisfy that raw-state definition.
5. Every explicitly listed Phase B comparison can still succeed because none reads these three altered fields.
6. The recomputed receipt digest then satisfies the final receipt-digest check, allowing `DECIDED` despite a false ADR identity or an unbound assessment reference.

The initial create-only instruction does not close this gap. The required post-write and pre-transition Phase B replays must independently prove the stored record's source bindings; otherwise a construction defect or substituted record can survive the check intended to detect it.

Impact:

- an ApprovalReceipt can claim a different ADR than the proposal it authorizes;
- it can claim a different, unrelated, or nonexistent assessment while transition validation uses another live assessment; and
- the exact assessment evidence interpreted by the caller is therefore not structurally inseparable from the receipt and transition.

Required correction:

- In Phase B, require `receipt.adr_id === snapshot.adr.id`.
- Require `receipt.decision_assessment_path` to equal the current attempt's exact predeclared assessment path.
- Resolve that exact assessment, recompute its v2 identity digest, and require equality with `receipt.decision_assessment_digest`.
- Apply these checks during the immediate post-receipt validation and every later Phase B replay, especially immediately before transition.
- Preserve Proposal v14 and its review outputs, freeze a material successor snapshot with new review-output paths, and obtain another different fresh full-snapshot review.

## Evidence gaps and residual risks

The following were not independently authenticated:

- conversation-derived owner-message authorship;
- human, Subagent, or decision-owner identity;
- UI delivery of an eventual decision packet;
- truth of digest-bound timestamps;
- tamper-resistant or append-only backend behavior;
- correctness of a future verifier that has not been implemented; and
- complete implementation-independent RFC 8785 conformance beyond selected contracts and fixtures.

These are disclosed trust or future-implementation boundaries. They do not prevent review of the complete exact v14 snapshot and therefore do not make scope incomplete.

Non-blocking residual risks remain:

- a semantic caller can record an incorrect natural-language interpretation even when all structural bindings are valid;
- exact request and response capture creates privacy and retention obligations;
- mutable-registry text can mislead humans despite being non-authoritative;
- digest identity detects change but does not authenticate actors; and
- create-only recovery may require repeated material snapshots and fresh reviews.

## Recommendations

1. Persist this exact review body without normalization or weakening.
2. Create the pass-12 v2 ReviewReport with the eight-item exact prior set above, `scope_complete=true`, `blocking_finding_count=1`, and verdict `BLOCKED`.
3. Have this same reviewer read back the exact persisted body and report before creating the v2 persistence attestation.
4. Correct BF-V14-01 in a material successor without overwriting v14 or pass-12 artifacts.
5. Obtain another different fresh, non-authoring full-snapshot review.
6. Do not create any ADR-0005 OwnerDecisionRequest from Proposal v14.

## Final verdict

`BLOCKED`

Necessary scope was complete, and one blocking finding remains for ProposalDigest `d337620a5ac709a13f424a72a84391e3260e51f8ff65f779613cdef33e190f46`.

This verdict is not decision-owner approval, ADR acceptance, status-transition authority, general implementation authority, release authority, deployment authority, destructive-work authority, external-write authority, or completion evidence.

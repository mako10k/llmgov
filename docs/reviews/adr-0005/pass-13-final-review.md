# Independent Final Review: ADR-0005 ProposalSnapshot v15

- reviewer_id: `fresh_adr5_v15_receipt_binding_final_review`
- reviewed_at: `2026-08-27T16:33:42+09:00`
- reviewed_proposal_digest: `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665`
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

Reviewer ID `fresh_adr5_v15_receipt_binding_final_review` occurs in neither `author_ids` nor `prior_reviewer_ids`. I did not author Proposal v15, review an earlier snapshot in this lineage, or perform either unidentified historical review.

## Exact identity reproduction

| Item | Reproduced value |
| --- | --- |
| ADR path | `docs/adr/0005-independent-pre-approval-review-gate.md` |
| ADR byte SHA-256 | `2254d290a00f7f0c34fff6d7d08d526f813fc9339854f2ea2886fe6f2ab91d91` |
| ADR bytes / lines | 72,719 / 1,372 |
| ADR encoding | UTF-8, no BOM, ASCII LF, no CR, terminal LF present |
| ProposalSnapshot path | `docs/reviews/adr-0005/proposal-snapshot-v15.json` |
| ProposalSnapshot byte SHA-256 | `23f8421e131eca0b2b21fac4e93b2a90d2f7048fc8ea1627de0d222645783ef0` |
| ProposalSnapshot JCS SHA-256 | `5ad68518b6b4cfcfd964d3e1de750568d3576f369321c5c7909c6f8803d94ea8` |
| ProposalDigest | `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665` |
| Repository universe path | `docs/reviews/adr-0005/repository-universe-v15.json` |
| Universe byte SHA-256 | `9a9c3fc874f997b005182a83f9b4e58aef0e143f7efda9a813d27f3eb87d43f9` |
| Universe JCS SHA-256 | `50ff59dc67ad97863b4dd7d223b6945dc924606511aebf575959fa689279e9f7` |
| Manifest entry count | 110 |
| Exact authorized exclusions | 15 |
| Git basis and live HEAD | `commit:9599c071fffdf964f25aad1ffd538a418840e694` |

Independent filesystem enumeration reproduced:

- 113 existing project regular files after omitting root `.git`;
- 110 selected manifest files: 108 mode `100644` and 2 mode `100755`;
- all 110 live paths, modes, and byte hashes exactly matching the manifest;
- exactly three present exclusions: universe, snapshot, and mutable registry;
- all three pass-13 review outputs absent;
- all nine decision-attempt outputs absent;
- no undeclared file, missing selected file, symlink, special file, unreadable path, case collision, duplicate path, or path overlap; and
- exact equality between the 15 universe exclusions and the set independently constructed from the snapshot declarations, including paths, roles, binding IDs, reasons, and modes.

The current review-output state is `REVIEW_UNUSED`, and all three decision attempts are raw `UNUSED`.

Duplicate-member-aware parsing succeeded for 67 JSON inputs: all 65 selected JSON files plus the excluded v15 snapshot and universe. All 93 local links in the 41 selected Markdown files resolved. Repository-wide reverse-reference discovery found all relevant ADR-0005, Claim, Evidence, record-profile, and earlier-finding references inside the selected basis. `git diff --check` succeeded, and 23 of 23 repository tests passed. Those tests are bounded accepted-kernel and rejected-historical implementation evidence, not proof of ADR-0005.

Each exact transition before-line occurs once:

| Exact LF-terminated line | Count |
| --- | ---: |
| `- Status: Proposed` | 1 |
| `- Reviewed Proposal: Pending` | 1 |
| `- Approval Receipt: Pending` | 1 |

## Inspected scope

I evaluated the complete frozen 110-file candidate, including:

- ADR-0005 in full, all record contracts, raw attempt states, derived conclusions, bootstrap boundary, Phase B, and transition algorithm;
- all selected decision evidence through E-0417;
- accepted ADR-0001 through ADR-0003 and all canonical identity dependencies;
- rejected ADR-0004 and its historical-only specifications, schemas, scripts, fixtures, tests, and warnings;
- every ProposalSnapshot and repository universe in the selected lineage;
- pass-01 through pass-12 review bodies;
- historical v1 reports, current v2 reports and attestations, and pass-10 failed output;
- ADR, evidence, review, schema, script, fixture, and handoff indexes;
- forward and reverse references, status and supersession metadata, reviewer lineage, output lifecycle, and non-authorization language; and
- request, report, attestation, assessment, and receipt field-source bindings under ambiguous, non-ambiguous, post-receipt, and pre-transition replay states.

Necessary scope was accessible. The finding below is a normative defect discovered under complete scope, not an access gap. Verdict precedence therefore yields `BLOCKED`.

## Prior-report and failed-output classification

Pass-01 and pass-08 are body-only history and receive no invented ReviewReportDigest.

The complete valid prior ReviewReport set for pass-13 is:

1. `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
2. `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
3. `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
4. `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
5. `d59d2855187db11843c7b7cb640127dab1b7809f7333898e66ee7642d5bfa937`
6. `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
7. `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`
8. `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae`
9. `fadad7916ca6af0d5601d9d42dfc6dcd766fe7776a99b43d1673decfd2104fb3`

For all nine records, the declared historical v1 or current v2 closed member set, body binding, identity wrapper, lexically sorted exact prior set, and transitive lineage reproduced. The pass-09, pass-11, and pass-12 v2 persistence attestations also reproduced with all cross-record and fidelity fields true.

Pass-10 independently reproduced as:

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

Pass-10 is therefore correctly selected as opaque `failed-review-output-history`, not as a valid ReviewReport. Its wrapper hash is not included in the prior-report set, and no pass-10 attestation exists. This classification does not hide a valid unfavorable report.

## Earlier finding assessment

### E-0413 BF-01 through BF-08

| Finding | Result | Assessment |
| --- | --- | --- |
| BF-01 | RESOLVED | The bounded bootstrap permits only ADR-0005’s exact decision artifacts and three-line transition while withholding general implementation and operational authority. |
| BF-02 | PARTIALLY RESOLVED | Request, report, body, attestation, packet, assessment, and receipt identities are transitively bound. The request’s proposal and owner fields are still not bound to their authoritative snapshot sources; see BF-V15-01. |
| BF-03 | RESOLVED | Predeclared append-only attempts and `AMBIGUOUS_COMPLETE` provide bounded retry without overwrite. |
| BF-04 | RESOLVED | Freshness is a closed object with fixed true assertions and exact unidentified sentinels. |
| BF-05 | RESOLVED | The exact 15-item authorized exclusion set independently reproduced. |
| BF-06 | RESOLVED | Historical v1 and current v2 identities and prior-report exact-set traversal are reproducible. |
| BF-07 | RESOLVED | Transition before- and after-images are exact, unique, and LF-terminated. |
| BF-08 | RESOLVED | Scope incompleteness precedes positive blocker count, which precedes readiness. |

### E-0414 BF-V11-01 through BF-V11-04

| Finding | Result | Assessment |
| --- | --- | --- |
| BF-V11-01 | RESOLVED | Review persistence has four closed create-only states. |
| BF-V11-02 | RESOLVED | The historical v1 closed member set and identity wrapper are defined. |
| BF-V11-03 | RESOLVED | JSON notation avoids duplicate literal transition lines. |
| BF-V11-04 | RESOLVED | Raw `ASSESSED` represents the non-ambiguous assessment-before-receipt interval without assuming eligibility. |

### E-0415

`RESOLVED`.

The failed pass-10 output is preserved, selected, independently classified, and excluded from the valid prior set without hiding a valid report.

### E-0416 BF-V13-01

`RESOLVED`.

Raw states are established without assuming validation conclusions. `AMBIGUOUS_COMPLETE`, `RECEIPT_ELIGIBLE`, and `DECIDED` are derived constructively and recomputed when used. No establishing check requires its own conclusion as input.

### E-0417 BF-V14-01

`RESOLVED AS TO THE THREE REPORTED FIELDS`.

Every Phase B replay now requires:

- `receipt.adr_id == ProposalSnapshot.adr.id`;
- `receipt.decision_assessment_path` to equal the current attempt’s exact predeclared assessment path; and
- the recomputed v2 digest of that exact assessment to equal `receipt.decision_assessment_digest`.

These checks apply immediately after receipt creation and again immediately before transition. Raw `RECEIPT_RECORDED` and a recomputed receipt digest cannot bypass them.

A separate upstream source-binding defect remains below.

## Blocking finding

### BF-V15-01: Request, assessment, and receipt proposal/owner values are mutually equal but not bound to the current snapshot

Confidence: high.

Exact locations:

- `docs/adr/0005-independent-pre-approval-review-gate.md`, Owner decision request, lines 692–760;
- Owner decision assessment, lines 770–814;
- Approval receipt, lines 818–850;
- ambiguous completion validation, lines 888–898;
- pre-receipt validation, lines 904–926;
- common pre-decision validation, lines 949–978; and
- Phase B, lines 980–1015.

The current contract requires:

- the recomputed ProposalDigest to equal the v2 ReviewReport and attestation;
- request, assessment, and receipt proposal values to agree transitively;
- request, assessment, and receipt owner values to agree transitively; and
- receipt `adr_id` to equal the snapshot ADR ID.

It never requires either of these authoritative-source equalities:

1. `request.proposal_digest == recomputed ProposalDigest`; or
2. `request.decision_owner_id == ProposalSnapshot.adr.decision_owner_id`.

Consequently, equality among request, assessment, and receipt proves only that the three records repeat the same values. It does not prove that those values identify the reviewed proposal or its decision owner.

The same omission affects `AMBIGUOUS_COMPLETE`, pre-receipt validation, immediate post-receipt Phase B, and the Phase B replay immediately before transition.

Reproduction:

1. Begin with the exact current ProposalDigest  
   `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665`  
   and snapshot owner ID `repository-owner`.
2. At the exact predeclared request path, create an otherwise conforming request whose typed report, body, attestation, request kind, packet, and attempt are all correct, but set:
   - `proposal_digest` to another syntactically valid 64-character digest `P′`; and
   - `decision_owner_id` to another non-empty ID `O′`.
3. Regenerate the packet and request digest. The request remains a closed v1 request for the current attempt because its contract and creation rules contain no comparison from `P′` or `O′` to the snapshot.
4. Create an assessment that references the exact request path and digest and repeats `P′` and `O′`. Ambiguous validation or pre-receipt validation can succeed because they require request-to-assessment equality, not equality to the snapshot.
5. For a non-ambiguous result, create a receipt with:
   - the correct `adr_id`;
   - the exact assessment path and digest;
   - the exact current report and attestation identities; and
   - `proposal_digest=P′` and `decision_owner_id=O′`, matching request and assessment.
6. Recompute the receipt digest.
7. The attempt is raw `RECEIPT_RECORDED`. All explicitly listed Phase B checks can succeed:
   - the live snapshot and qualifying review chain reproduce;
   - request, assessment, and receipt agree with each other;
   - the E-0417 ADR and assessment-source equalities pass;
   - the packet and response hashes reproduce; and
   - the receipt digest recomputes.
8. Phase B can therefore derive `DECIDED` even though the decision records identify neither the current ProposalDigest nor its declared decision owner.

The receipt-construction statement that values are copied from verified sources does not close this gap. The contract deliberately relies on later Phase B replay to detect construction defects or substituted records. As E-0417 established, every stored source binding used for transition authority must be independently revalidated, not inferred from the original write event.

This also reopens the broader identity-chain defect documented historically in pass-01 BF-02 and the pass-04 recommendation that the receipt proposal digest must equal the recomputed ProposalDigest.

Impact:

- the owner packet can name a different ProposalDigest or decision-owner ID while citing the current qualifying review;
- an ambiguous attempt with false root identities can still derive `AMBIGUOUS_COMPLETE`;
- an assessment and receipt can consistently preserve those false identities;
- the receipt can claim a proposal different from the one shown in the final ADR transition metadata; and
- a validly recomputed receipt digest can authorize transition without a closed proposal/owner identity chain.

Required correction:

- At request creation and every request replay, require:
  - `request.proposal_digest == recomputed ProposalDigest`; and
  - `request.decision_owner_id == ProposalSnapshot.adr.decision_owner_id`.
- Apply those checks when deriving `AMBIGUOUS_COMPLETE`, when deriving `RECEIPT_ELIGIBLE`, during immediate post-receipt Phase B, and during every later Phase B replay.
- In Phase B, state the complete direct equalities explicitly:
  - request, assessment, and receipt proposal digests all equal the recomputed ProposalDigest; and
  - request, assessment, and receipt owner IDs all equal `ProposalSnapshot.adr.decision_owner_id`.
- Preserve Proposal v15 and its pass-13 outputs after persistence; make the correction in a material successor with new review-output paths and another different fresh full-snapshot reviewer.
- Do not create an OwnerDecisionRequest from Proposal v15.

## Evidence gaps and residual risks

The following were not independently authenticated or dynamically exercised:

- conversation-derived owner-message authorship;
- cryptographic human, reviewer, Subagent, or decision-owner identity;
- UI delivery of a future decision packet;
- truth or temporal ordering of digest-bound timestamps;
- tamper-resistant or append-only backend behavior;
- correctness of a future ADR-0005 verifier that has not been implemented; and
- a real request, assessment, receipt, or transition, whose paths are intentionally absent at proposal freeze.

These are disclosed trust, future-implementation, or intentionally absent lifecycle boundaries. They do not prevent review of the complete exact v15 design and therefore do not make scope incomplete.

Non-blocking residual risks remain:

- the semantic caller can record an incorrect natural-language interpretation despite correct structural bindings;
- exact request and response capture creates privacy and retention obligations;
- mutable-registry text can mislead humans despite being non-authoritative;
- digest identity detects changes but does not authenticate actors; and
- timestamp values are structurally well-formed but not independently proven truthful.

## Recommendations

1. Persist this exact review body without normalization or weakening.
2. Create the pass-13 v2 ReviewReport with the nine-item exact prior set above, `scope_complete=true`, `blocking_finding_count=1`, and `verdict=BLOCKED`.
3. Have this same reviewer read the exact persisted body and report back before creating the v2 persistence attestation.
4. Correct BF-V15-01 in a material successor without overwriting v15 or pass-13 artifacts.
5. Obtain another different fresh, non-authoring full-snapshot review.
6. Do not create any ADR-0005 OwnerDecisionRequest from Proposal v15.

## Final verdict

`BLOCKED`

Necessary scope was complete, and one blocking finding remains for ProposalDigest `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665`.

This verdict is not decision-owner approval, ADR acceptance, status-transition authority, general implementation authority, release authority, deployment authority, destructive-work authority, external-write authority, or completion evidence.

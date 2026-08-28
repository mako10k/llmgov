# Independent Final Review: ADR-0005 ProposalSnapshot v13

- reviewer_id: `fresh_adr5_v13_failed_output_recovery_review`
- reviewed_at: `2026-08-27T15:45:07+09:00`
- ProposalDigest: `2560666a8425e97c15c0d9397c0cb335e580072091cbe01dd565a19e8d424ebc`
- scope_complete: `true`
- blocking_finding_count: `1`
- verdict: `BLOCKED`
- mode: Read-only. I authored no candidate artifact, changed no repository file, and delegated no review work.

## Reviewer freshness

The assertions required for the eventual v2 ReviewReport are:

- `profile`: `fresh-non-authoring/v1`
- `did_not_author`: `true`
- `did_not_review_prior_snapshot`: `true`
- `legacy_reviews_not_performed`: `true`
- `unidentified_prior_review_sentinels`:
  - `unidentified:E-0403:1`
  - `unidentified:E-0413:1`

This reviewer ID occurs in neither `author_ids` nor `prior_reviewer_ids`. The snapshot records `root` as author and records every identified earlier reviewer, the repository owner, and both unidentified-review sentinels.

## Exact reproduced identities

| Item | Reproduced value |
| --- | --- |
| ADR path | `docs/adr/0005-independent-pre-approval-review-gate.md` |
| ADR byte SHA-256 | `e5830d5cb1cbeb6db1b4e1657c64bf1401c23b1f1700db480059cbad09329f04` |
| ADR bytes | 67,249 |
| ADR lines | 1,288 |
| ADR encoding | UTF-8, no BOM, ASCII LF, no CR, terminal LF present |
| ProposalSnapshot path | `docs/reviews/adr-0005/proposal-snapshot-v13.json` |
| ProposalSnapshot byte SHA-256 | `471a889593e9582ec480cbb1d0c744092333f4f65a831359fc6e997096cf24a4` |
| ProposalSnapshot bytes | 11,747 |
| ProposalSnapshot JCS SHA-256 | `20076835fafaa320bf3eff02ae033afe07d4a063dad4603d985a4c8b82180b80` |
| ProposalSnapshot JCS bytes | 9,886 |
| Proposal wrapper | `llmgov.adr-proposal-digest-input/v5` |
| Proposal wrapper JCS bytes | 9,946 |
| ProposalDigest | `2560666a8425e97c15c0d9397c0cb335e580072091cbe01dd565a19e8d424ebc` |
| Repository universe path | `docs/reviews/adr-0005/repository-universe-v13.json` |
| Universe byte SHA-256 | `3070fb9f29e26a883c4392e0ade33e34dd2df4cafbe3f329e127522a9d31da71` |
| Universe bytes | 21,761 |
| Universe JCS SHA-256 | `79ecffe5728acae2df844766ce242ca568c30fc9a96fe1ce0becfbe3d985ea20` |
| Universe JCS bytes | 17,647 |
| Manifest file count | 98 |
| Exact authorized exclusions | 15 |
| Git basis | `commit:9599c071fffdf964f25aad1ffd538a418840e694` |
| Current Git HEAD | `9599c071fffdf964f25aad1ffd538a418840e694` |

The complete filesystem enumeration reproduced exactly:

- 101 existing project files below the root after omitting `.git`;
- 98 selected regular files;
- 96 selected files with mode `100644`;
- 2 selected files with mode `100755`;
- 15 exclusions exactly equal to the snapshot-derived authorized set;
- exactly three currently present exclusions: universe, snapshot, and mutable registry;
- all three pass-11 review outputs absent;
- all nine decision-attempt outputs absent;
- no extra or missing selected file;
- no symlink, special file, unreadable path, duplicate path, path overlap, or case collision; and
- all 98 declared modes and byte hashes equal to the live files.

The 15 exclusions consist of:

- one universe-self record;
- one ProposalSnapshot;
- one mutable registry;
- one review body;
- one v2 ReviewReport;
- one v2 persistence attestation;
- three OwnerDecisionRequests;
- three OwnerDecisionAssessments; and
- three ApprovalReceipts.

The snapshot and universe closed member sets, sorting rules, path rules, role uniqueness, role-override membership, attempt sequence, output-path uniqueness, and exact exclusion-set construction reproduced. The current state is `REVIEW_UNUSED`.

Duplicate-member-aware parsing succeeded for all 59 existing JSON files, including the 57 selected JSON dependencies and the excluded v13 universe and snapshot. All 77 local links in the 37 selected Markdown files resolved. Repository-wide reverse-reference discovery found 65 matching files, all accounted for by the selected basis or exact authorized exclusions.

Each required transition before-line occurs exactly once in the ADR bytes:

| Exact LF-terminated line | Count |
| --- | ---: |
| `- Status: Proposed` | 1 |
| `- Reviewed Proposal: Pending` | 1 |
| `- Approval Receipt: Pending` | 1 |

`git diff --check` succeeded. The local test suite passed 23 of 23 tests. These tests are bounded implementation evidence and do not prove ADR-0005 correctness.

## Inspected scope

I inspected the complete frozen 98-file candidate and dependency closure, including:

- ADR-0005 in full, its metadata, claims, evidence, authorization boundaries, lifecycle definitions, request packet, assessment and receipt bindings, and transition grammar;
- E-0401, E-0402, E-0403, E-0409, E-0411, E-0413, E-0414, and E-0415;
- the ADR index, review policy, WIP handoff, evidence index, and mutable review registry without treating mutable registry bytes as gate authority;
- ProposalSnapshots v1 through v9 and v11 through v13;
- repository universes v1 through v13, including the superseded pre-snapshot v10 universe;
- pass-01 through pass-10 review bodies;
- pass-02 through pass-07 historical v1 ReviewReports;
- pass-09 v2 ReviewReport and its v2 persistence attestation;
- pass-10 body and invalid persisted report;
- pass-01 through pass-07 historical attestations;
- Accepted ADR-0001 through ADR-0003 and their canonicalization dependencies;
- Rejected ADR-0004 and its historical-only specifications, schemas, implementation, fixtures, and tests; and
- all selected links, reverse references, schemas, scripts, fixtures, and tests.

Necessary scope was accessible. The new lifecycle defect below is an observed defect in complete scope, not an access failure. Verdict precedence therefore yields `BLOCKED`.

## E-0413 BF-01 through BF-08 assessment

| E-0413 finding | Result | Assessment |
| --- | --- | --- |
| BF-01 | RESOLVED | The bounded ADR-0005 bootstrap explicitly permits its exact snapshot, review, request, assessment, receipt, and three-line transition artifacts while withholding general implementation, release, deployment, destructive-work, and external-write authority. |
| BF-02 | RESOLVED | OwnerDecisionRequest v1 binds the proposal, report, body hash, attestation, evidence arrays, recommendations, risks, exact request text, and deterministic packet. Assessment and receipt bind its exact path and digest. |
| BF-03 | RESOLVED | Three append-only attempts are predeclared. An `AMBIGUOUS` assessment creates no receipt and permits only the next attempt. Exhaustion requires a material successor snapshot and fresh review. |
| BF-04 | RESOLVED | Reviewer freshness is a closed object with fixed true assertions and the exact sorted unidentified-sentinel set. |
| BF-05 | RESOLVED | The 15 exclusions are exact-set-equal to the snapshot declarations. Roles, bindings, reasons, modes, freeze presence, and mutable-registry handling are closed. |
| BF-06 | RESOLVED | Historical v1 and current v2 ReviewReport contracts and identity wrappers are reproducible. Every selected valid prior report must resolve, rehash, and enter the exact set. |
| BF-07 | RESOLVED | Before-lines, after-lines, path and digest grammar, LF termination, and every-other-byte invariance are exact. Each required before-line occurs once. |
| BF-08 | RESOLVED | Verdict precedence is deterministic: incomplete scope first, then a positive blocking count, otherwise readiness. |

## E-0414 BF-V11-01 through BF-V11-04 assessment

| E-0414 finding | Result | Assessment |
| --- | --- | --- |
| BF-V11-01 | RESOLVED | `REVIEW_UNUSED`, `REVIEW_BODY`, `REVIEW_REPORTED`, and `REVIEW_ATTESTED` close the create-only review-output combinations. Failed writes are preserved and require a material successor snapshot with new paths. |
| BF-V11-02 | RESOLVED | The historical v1 ReviewReport member contract, enums, sorting rules, body binding, and `llmgov.review-report-input/v1` identity wrapper are now defined. |
| BF-V11-03 | RESOLVED | Escaped JSON notation no longer duplicates the literal transition metadata lines. Each exact before-line occurs once. |
| BF-V11-04 | NOT FULLY RESOLVED | The missing non-ambiguous presence combination now has the name `ASSESSED`, but the validation predicates for both `ASSESSED` and `DECIDED` are self-referential. See BF-V13-01. |

## E-0415 failed-output classification

The v12 proposal identity independently reproduced as:

`6c22d1017d2654846eeee78bc1e2d9c89493fbac7276fbe5bdc0ebe8cfa93bcd`

The two created pass-10 outputs were the exact paths predeclared by ProposalSnapshot v12. No pass-10 attestation exists.

| Item | Reproduced value |
| --- | --- |
| Body path | `docs/reviews/adr-0005/pass-10-final-review.md` |
| Body byte SHA-256 | `d0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e` |
| Report path | `docs/reviews/adr-0005/review-report-pass-10.json` |
| Report byte SHA-256 | `361c6f22bf2e3280c3ffbe708470600fa2e98cf91edd5993779f38dc1a5b3bff` |
| v2 identity-wrapper JCS bytes | 1,245 |
| Identity-wrapper hash | `8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6` |
| Body hash binding | Matches |
| Declared prior array sorting | Matches |
| Declared prior array uniqueness | Matches |
| Prior exact-set equality | Fails |

The expected-only valid prior digest is:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`

The actual-only substituted value is:

`dea03414f8c6fd8e2cc2315399fa1c0a7dd352e25b1a0a8a82d7c827cefc9e6d`

The pass-10 body is byte-bound faithfully by the persisted record. The record nevertheless fails the complete prior-report exact-set rule. It is therefore an opaque invalid failed-review output, not an earlier closed v2 ReviewReport. Its wrapper hash identifies the exact invalid historical bytes but is not a qualifying ReviewReportDigest and must not enter the pass-11 prior set.

ProposalSnapshot v13 correctly selects the body and record as exact mode `100644` dependencies under `failed-review-output-history`, with their byte hashes bound by the universe. It also selects E-0415 and uses three new pass-11 paths that do not occur as earlier output paths and are currently absent.

This exclusion cannot classify away a valid unfavorable report. Every selected report must be independently parsed and rehashed regardless of its declared dependency role or verdict. A conforming BLOCKED or NOT_REVIEWABLE report must enter the exact prior set even without an attestation. An unavailable or ambiguously conforming failed output instead forces `NOT_REVIEWABLE`. Pass-10 is excluded only because its exact selected bytes demonstrably fail the closed v2 contract; its body verdict was READY, not an unfavorable verdict.

## Prior valid ReviewReport set

Pass-01 and pass-08 remain body-only history and receive no invented ReviewReportDigest:

| Body-only review | Byte SHA-256 |
| --- | --- |
| `docs/reviews/adr-0005/pass-01-final-review.md` | `c5a830ee57dfdee25ba637e0164e655dc638ef99fd4fa868e2f9aef722ab5822` |
| `docs/reviews/adr-0005/pass-08-owner-supplied-blocked-review.md` | `b792604055c165800ff65ea1a8adbc557557f98dd64872c717e17d17a716d266` |

The complete valid prior chain reproduced as follows:

| Pass | Profile | ReviewReportDigest | Body binding | Declared prior set |
| --- | --- | --- | --- | --- |
| 02 | v1 | `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f` | match | exact, 0 prior |
| 03 | v1 | `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e` | match | exact, 1 prior |
| 04 | v1 | `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888` | match | exact, 2 prior |
| 05 | v1 | `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932` | match | exact, 3 prior |
| 06 | v1 | `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996` | match | exact, 4 prior |
| 07 | v1 | `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91` | match | exact, 5 prior |
| 09 | v2 | `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae` | match | exact, 6 prior |

The exact lexically sorted prior set required in a pass-11 v2 ReviewReport is:

1. `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
2. `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
3. `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
4. `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
5. `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
6. `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`
7. `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae`

Pass-10 contributes no eighth digest.

## New blocking finding

### BF-V13-01: ASSESSED and DECIDED validation require their own conclusions

Confidence: high.

The attempt-state definitions and validation procedures form two self-referential predicates.

For `ASSESSED`:

1. The state definition says an attempt is `ASSESSED` only when request and non-ambiguous assessment exist, receipt is absent, and the exact pre-receipt checks succeed.
2. The exact pre-receipt checks then require attempt N to be exactly `ASSESSED`.

For `DECIDED`:

1. The state definition says an attempt is `DECIDED` only when all three records exist, assessment and receipt agree, and all Phase B checks succeed.
2. Phase B says it is reachable only for a `DECIDED` attempt.
3. Phase B also replaces the earlier eligibility check with a requirement for the exact `DECIDED` state.

A verifier must therefore assume `ASSESSED` to prove `ASSESSED` and assume `DECIDED` to run the checks that establish `DECIDED`. The text defines neither least-fixed-point semantics nor a separate raw presence state from which validation can advance. A strict fail-closed implementation cannot constructively establish either state, while a permissive implementation can break the cycle by choosing an unstated interpretation. That prevents one deterministic lifecycle and can make receipt creation or transition impossible.

Required correction:

- Define a purely structural post-assessment state from request presence, assessment presence and result, and receipt absence.
- Run pre-receipt validation against that structural state without requiring the already validated `ASSESSED` conclusion.
- Define a purely structural receipt-present state from the three records and their basic agreement.
- Make Phase B reachable from that structural state and let successful Phase B validation produce `DECIDED`.
- Do not require `DECIDED` inside the checks used to establish `DECIDED`.
- Preserve the rule that no later attempt or transition is available before successful validation.
- Freeze a material successor snapshot and obtain a different fresh full-snapshot review.

## Evidence gaps

The following were not independently authenticated:

- authorship of conversation-derived decision-owner evidence;
- human or Subagent identity;
- decision-owner identity and UI delivery;
- truth of digest-bound timestamps;
- the original out-of-repository pass-10 reviewer response beyond the stored body and E-0415 readback record;
- tamper-resistant or append-only behavior of a future record backend;
- correctness of a future general verifier that has not been implemented; and
- complete implementation-independent RFC 8785 conformance beyond the selected reference implementation and fixtures.

These are disclosed trust or future-implementation boundaries. They do not prevent evaluation of the complete exact v13 candidate and therefore do not make scope incomplete.

## Residual risks

- A semantic caller can record an incorrect natural-language interpretation even when structural bindings are valid.
- Exact request and response capture creates privacy and retention obligations.
- Mutable-registry text can mislead a human even though registry bytes are excluded from gate authority.
- Digest binding detects changes but does not authenticate the actor that created a record.
- Create-only recovery can require repeated material snapshots and fresh reviews.
- Reviewer classification remains a semantic judgment even when its exact output is structurally bound.

## Recommendations

1. Persist this exact body at `docs/reviews/adr-0005/pass-11-final-review.md` without normalization or wording changes.
2. Create the closed pass-11 v2 ReviewReport with this reviewer ID, freshness object, `scope_complete=true`, `blocking_finding_count=1`, verdict `BLOCKED`, exact body hash, and the seven-item valid prior set above.
3. Return the exact persisted body and ReviewReport to this same reviewer for immediate readback and v2 persistence attestation.
4. Correct BF-V13-01 as a material revision without overwriting any v13 or pass-11 artifact.
5. Freeze a successor universe and ProposalSnapshot with new review-output paths.
6. Obtain another different fresh, non-authoring full-snapshot review.
7. Do not create an OwnerDecisionRequest from ProposalSnapshot v13.

## Final verdict

`BLOCKED`

Necessary scope was complete, and one blocking finding remains for ProposalDigest `2560666a8425e97c15c0d9397c0cb335e580072091cbe01dd565a19e8d424ebc`.

This verdict is not decision-owner approval, ADR acceptance, status-transition authority, general implementation authority, release authority, deployment authority, destructive-work authority, external-write authority, or completion evidence.

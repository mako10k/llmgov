# Independent Final Review: ADR-0005 ProposalSnapshot v11

- reviewer_id: `fresh_adr5_v11_e0413_final_review`
- reviewed_at: `2026-08-27T15:04:01+09:00`
- reviewed_proposal_digest: `fafdbe8b4418a8040f94a0b7e495d641d1019c4979307363e6cbfa61727def52`
- scope_complete: `true`
- blocking_finding_count: `4`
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

This reviewer ID occurs in neither `author_ids` nor `prior_reviewer_ids`. The snapshot records `root` as the author and records all identified prior reviewers, `repository-owner`, and the two unidentified-review sentinels.

## Exact reproduced identities

| Item | Reproduced value |
| --- | --- |
| ADR path | `docs/adr/0005-independent-pre-approval-review-gate.md` |
| ADR byte SHA-256 | `bd743205487df19034aca861af843c9bef0ac8a7410d0eb5d8e78226f1fd30d4` |
| ADR bytes | 56,627 |
| ADR line endings | ASCII LF, no CR, no BOM, terminal LF present |
| ProposalSnapshot path | `docs/reviews/adr-0005/proposal-snapshot-v11.json` |
| ProposalSnapshot byte SHA-256 | `64e59d3ee2200a6b1df7c69c2a4d9f1e170e2effdd9672b90eb9c0467a96e40e` |
| ProposalSnapshot JCS SHA-256 | `1dd6272f86ee38faf2c8d3926feac122467afe4fb030d82bbc91466d555c1fdf` |
| Proposal wrapper | `llmgov.adr-proposal-digest-input/v5` |
| ProposalDigest | `fafdbe8b4418a8040f94a0b7e495d641d1019c4979307363e6cbfa61727def52` |
| Repository universe path | `docs/reviews/adr-0005/repository-universe-v11.json` |
| Universe byte SHA-256 | `fd6dd03ffb38d46b0b36d3e65e4bff507b30ef3ef8d331ee91f91a726d258b59` |
| Universe JCS SHA-256 | `9f28961a374180e5f7b5225ee2e828646bef8edae151755c19d8db812f3e5d46` |
| Manifest file count | 87 |
| Exact authorized exclusions | 15 |
| Git basis | `commit:9599c071fffdf964f25aad1ffd538a418840e694` |
| Current Git HEAD | `9599c071fffdf964f25aad1ffd538a418840e694` |

The complete filesystem enumeration reproduced exactly:

- 87 selected regular files;
- 85 selected files with mode `100644`;
- 2 selected files with mode `100755`;
- 15 exclusions exactly equal to the snapshot-derived authorized set;
- no additional exclusion;
- no missing exclusion;
- no undeclared project file;
- no symlink, special file, unreadable path, duplicate path, or case collision;
- all 87 declared modes and byte hashes equal the live files.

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

At freeze, the universe, snapshot, and mutable registry exist as regular mode `100644` files. All three review outputs and all nine decision-attempt outputs are absent, as required.

Strict duplicate-member-aware parsing succeeded for all 52 JSON files inspected, including the selected JSON files and the excluded v11 universe and snapshot. All 65 local Markdown links resolved. Repository-wide reverse-reference discovery produced 54 matching files, all accounted for by the selected basis or exact authorized exclusions. The local test suite passed 23 of 23 tests; those tests are bounded implementation evidence and do not prove ADR-0005 correctness.

## Inspected scope

I inspected the complete frozen candidate and dependency closure, including:

- ADR-0005 in full, its index entry, status, owner metadata, claims, evidence, review metadata, and transition rules;
- E-0401, E-0402, E-0403, E-0409, E-0411, and E-0413;
- the WIP handoff and mutable review registry, without treating registry statements as gate authority;
- ProposalSnapshots v1 through v9 and v11;
- repository universes v1 through v11, including the superseded pre-snapshot v10 universe;
- pass-01 through pass-08 review bodies;
- pass-02 through pass-07 ReviewReport records;
- pass-01 through pass-07 persistence attestations;
- Accepted ADR-0001 through ADR-0003 and their selected canonicalization contracts;
- Rejected ADR-0004, its history review, schemas, scripts, tests, and historical-warning surfaces;
- all selected specifications, schemas, scripts, fixtures, tests, indexes, forward links, and reverse references.

Necessary scope was accessible. The missing historical schema definition described below is an observed defect in the complete candidate closure, not an access failure. Therefore `scope_complete=true`, and the primary verdict is `BLOCKED` under the stated precedence.

## E-0413 BF-01 through BF-08 assessment

| E-0413 finding | Result | Assessment |
| --- | --- | --- |
| BF-01 | RESOLVED | The bounded ADR-0005 bootstrap explicitly permits the exact snapshot, review, request, assessment, receipt, and three-line transition artifacts while excluding general implementation, release, deployment, destructive work, and external writes. |
| BF-02 | RESOLVED | OwnerDecisionRequest v1 binds the exact proposal, report path and digest, body hash, attestation path and digest, evidence arrays, recommendations, risks, request text, and deterministic packet. Assessment and receipt bind the request path and digest, and Phase B checks the complete equality chain. |
| BF-03 | RESOLVED FOR AMBIGUOUS | Three append-only attempts are predeclared. An `AMBIGUOUS` assessment retains request and assessment, creates no receipt, and permits only the next attempt. Exhaustion requires a new material snapshot. A separate non-ambiguous intermediate-state defect remains as BF-V11-04. |
| BF-04 | RESOLVED | Reviewer freshness is a closed object with fixed true assertions and the exact unidentified-sentinel array. |
| BF-05 | NOT FULLY RESOLVED | The 15-item exclusion set and mutable-registry freeze rules reproduce exactly, but the required intermediate review-output lifecycle is not defined. See BF-V11-01. |
| BF-06 | NOT FULLY RESOLVED | Exact-set and transitive rehash requirements are now normative, but the historical v1 ReviewReport schema and identity preimage needed to perform that validation are not preserved or defined. See BF-V11-02. |
| BF-07 | NOT FULLY RESOLVED | The replacement grammar is now exact, but the frozen ADR itself contains each required before-line twice and therefore fails its own exactly-once transition precondition. See BF-V11-03. |
| BF-08 | RESOLVED | Primary verdict precedence is deterministic: incomplete scope first, then positive blocking count, otherwise readiness. |

## Blocking findings

### BF-V11-01: Review-output persistence has no valid exact intermediate state

Confidence: high.

ADR-0005 requires all review outputs to be absent at ProposalDigest computation and all three to exist at common pre-decision validation. It also requires the coordinating author to persist the body and ReviewReport before the reviewer can read them back and issue the attestation.

The mandatory live recheck is repeated before and after every append-only output write, and it accepts outputs only in an exact current review lifecycle state. No such intermediate review states are defined.

At minimum, normal persistence necessarily passes through states such as:

- review body exists while report and attestation are absent; and
- body and report exist while attestation is absent.

Neither state is the freeze state nor the completed pre-decision state. No multi-file atomic-write contract is defined. Consequently, the required post-write recheck has no normative rule by which it can accept the artifacts needed to reach attestation.

Required correction:

- Define a closed review-output state machine, including every permitted partial state and write order, or define an exact atomic transaction and recovery contract.
- Require paths, modes, schemas, and immutable-intent checks appropriate to each state.
- Keep all undeclared partial combinations fail closed.

### BF-V11-02: Historical v1 ReviewReport validation depends on an undeclared schema and preimage

Confidence: high.

ADR-0005 requires every earlier report to be parsed under its declared historical schema and its ReviewReportDigest to be recomputed. The selected closure contains six records declaring `llmgov.review-report/v1`, but contains:

- no closed normative definition of the v1 member set;
- no preserved v1 schema artifact; and
- no occurrence of the identity-domain string `llmgov.review-report-input/v1`.

The current ADR defines only the v2 record and v2 identity preimage. The six expected historical digests can be reproduced only by inferring the wrapper:

`{"schema":"llmgov.review-report-input/v1","report":<record>}`

That inference matches the registry and nested chains, but the candidate supplies no normative rule authorizing it. Matching a known digest does not prove that the inferred parser, closure rules, and preimage are the declared historical profile.

Therefore the BF-06 verifier cannot independently perform the required "parse under declared historical schema" operation from the complete selected closure.

Required correction:

- Preserve an exact historical v1 schema and v1 identity-preimage definition as selected dependencies, or define their complete historical validation contract in ADR-0005.
- State exact closed members, types, enum rules, sorting rules, JCS wrapper, and digest representation.
- Resnapshot after adding that material dependency.

### BF-V11-03: The frozen ADR violates the transition lines' exactly-once precondition

Confidence: high.

The transition section requires the pre-transition ADR to contain each of these exact LF-terminated lines exactly once:

- `- Status: Proposed`
- `- Reviewed Proposal: Pending`
- `- Approval Receipt: Pending`

Each line occurs twice in the exact reviewed ADR bytes:

- once in the ADR metadata; and
- once in the fenced illustrative before-image.

Reproduced counts:

| Exact LF-terminated line | Count |
| --- | ---: |
| `- Status: Proposed` | 2 |
| `- Reviewed Proposal: Pending` | 2 |
| `- Approval Receipt: Pending` | 2 |

The transition algorithm therefore cannot satisfy its own precondition on ProposalSnapshot v11. This remains fail closed even though the replacement grammar itself is otherwise exact.

Required correction:

- Remove or escape the duplicate illustrative before-image so the exact metadata lines occur once, or define an unambiguous structural location that does not rely on whole-file occurrence count.
- Recompute the ADR hash, universe, snapshot, and ProposalDigest after correction.

### BF-V11-04: A non-ambiguous assessment creates a forbidden intermediate attempt state

Confidence: high.

ADR-0005 says every attempt is always exactly one of:

- `UNUSED`;
- `REQUESTED`;
- `AMBIGUOUS`; or
- `DECIDED`.

After an owner response, the caller first writes one assessment. If its result is `OK` or `DENY`, the receipt is written afterward. Immediately after the assessment write and before the receipt write, the attempt has:

- request present;
- assessment present with `OK` or `DENY`; and
- receipt absent.

That state is not:

- `REQUESTED`, because an assessment exists;
- `AMBIGUOUS`, because the result is non-ambiguous; or
- `DECIDED`, because the receipt does not yet exist.

The complete live recheck is mandatory after the assessment write. It must therefore reject the intermediate state, preventing the subsequent receipt write that would make the attempt `DECIDED`. No atomic assessment-plus-receipt write is defined.

Required correction:

- Add an exact append-only intermediate state for a non-ambiguous assessment awaiting its receipt, with only the bound receipt write permitted next; or
- define an exact atomic multi-record transaction and crash-recovery rule.
- Keep later attempts unavailable and status transition forbidden until the receipt exists and full Phase B validation succeeds.

## Prior ReviewReport digest reproduction

Pass-01 and pass-08 are body-only history and receive no invented ReviewReportDigest:

| Body-only review | Byte SHA-256 |
| --- | --- |
| `docs/reviews/adr-0005/pass-01-final-review.md` | `c5a830ee57dfdee25ba637e0164e655dc638ef99fd4fa868e2f9aef722ab5822` |
| `docs/reviews/adr-0005/pass-08-owner-supplied-blocked-review.md` | `b792604055c165800ff65ea1a8adbc557557f98dd64872c717e17d17a716d266` |

Using the inferred, but not normatively preserved, v1 preimage produces:

| Pass | ReviewReportDigest | Body hash matched | Declared prior set matched |
| --- | --- | --- | --- |
| 02 | `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f` | yes | yes, 0 prior |
| 03 | `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e` | yes | yes, 1 prior |
| 04 | `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888` | yes | yes, 2 prior |
| 05 | `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932` | yes | yes, 3 prior |
| 06 | `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996` | yes | yes, 4 prior |
| 07 | `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91` | yes | yes, 5 prior |

The exact lexically sorted set that a future v2 report would need, after the historical v1 contract is made normative, is:

1. `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
2. `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
3. `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
4. `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
5. `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
6. `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`

No earlier closed report selected by ProposalSnapshot v11 was otherwise omitted.

## Evidence gaps and residual risks

The following were not reproduced cryptographically:

- authorship of conversation-derived owner evidence;
- human or Subagent reviewer identity;
- decision-owner authentication;
- tamper-resistant or append-only backend behavior;
- a full implementation-independent RFC 8785 conformance suite.

These limitations are disclosed by the candidate and do not make the current scope incomplete. They remain residual trust risks.

Additional non-blocking risks remain:

- the semantic caller can record an incorrect natural-language interpretation even when all structural bindings are valid;
- exact request and response capture creates privacy and retention obligations;
- timestamps are digest-bound but their truth is not authenticated;
- mutable-registry statements can mislead a human even though they are excluded from gate authority.

## Recommendations

1. Correct BF-V11-01 through BF-V11-04 as one material revision.
2. Preserve or define the historical v1 ReviewReport contract before claiming complete prior-chain validation.
3. Define exact review-output and non-ambiguous decision-attempt intermediate states, including crash and retry behavior.
4. Make the exact transition before-lines unique in the ADR bytes.
5. Freeze a new universe and ProposalSnapshot after correction.
6. Obtain another different fresh, non-authoring full-snapshot review.
7. Do not create an OwnerDecisionRequest from ProposalSnapshot v11 and do not ask the decision owner to approve it.

## Final verdict

`BLOCKED`

The necessary scope was complete, and four blocking findings remain. This verdict is not decision-owner approval, ADR acceptance, status-transition authority, implementation authority, release authority, deployment authority, or completion evidence.

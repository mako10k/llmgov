# Independent Final Review: ADR-0005 ProposalSnapshot v17

- reviewer_id: `fresh_adr5_v17_document_root_final_review`
- reviewed_at: `2026-08-27T17:10:40+09:00`
- reviewed_proposal_digest: `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`
- scope_complete: `true`
- blocking_finding_count: `0`
- verdict: `READY_FOR_OWNER_DECISION`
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

Reviewer ID `fresh_adr5_v17_document_root_final_review` occurs in neither `author_ids` nor `prior_reviewer_ids`. I did not author Proposal v17, review an earlier snapshot in this candidate lineage, or perform either unidentified historical review.

## Exact identity reproduction

| Item | Reproduced value |
| --- | --- |
| ADR path | `docs/adr/0005-independent-pre-approval-review-gate.md` |
| ADR byte SHA-256 | `81c6798fe3d2537a8ba28eda2eecaaed8fc4882f6d0afaa32e227770b56aad92` |
| ADR bytes / lines | 76,871 / 1,436 |
| ADR encoding | UTF-8, no BOM, ASCII LF, no CR, terminal LF present |
| ProposalSnapshot path | `docs/reviews/adr-0005/proposal-snapshot-v17.json` |
| ProposalSnapshot byte SHA-256 | `cd86ddf053e6fe7d48ade59af3f7de656d323ece75a3d23cbadc94fc1b795e74` |
| ProposalSnapshot JCS SHA-256 | `9a4cd13c73aeb8a25da78a72083e1d7fd39d3da345e09edfd4884cb3300fba3d` |
| ProposalDigest | `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3` |
| Repository universe path | `docs/reviews/adr-0005/repository-universe-v17.json` |
| Universe byte SHA-256 | `9190a6691dc7614551129258352cf48787a34a0e1ccb86d991124574d70ac2ff` |
| Universe JCS SHA-256 | `444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee` |
| Manifest entry count | 122 |
| Exact authorized exclusions | 15 |
| Git basis and live HEAD | `commit:9599c071fffdf964f25aad1ffd538a418840e694` |

Independent filesystem enumeration reproduced:

- 125 project regular files after omitting root `.git`;
- exactly 122 selected manifest files: 120 mode `100644` and 2 mode `100755`;
- all 122 selected paths, modes, and byte hashes matching the manifest;
- exactly three present exclusions: the v17 universe, v17 snapshot, and mutable registry;
- all three pass-15 review-output paths absent;
- all nine decision-attempt output paths absent;
- no undeclared file, missing selected file, symlink, special file, unreadable path, case collision, duplicate path, or path overlap; and
- exact equality between the 15 exclusions and the set independently derived from the snapshot declarations, including every path, role, binding ID, reason, and mode.

The review-output state is `REVIEW_UNUSED`. Attempts `attempt-001` through `attempt-003` are all raw `UNUSED`.

An independent canonical replay reproduced the universe JCS digest, snapshot JCS digest, and ProposalDigest. The snapshot and universe satisfy their closed-member, leaf-type, ordering, uniqueness, path, role, and exclusion-set contracts.

## Inspected scope

I evaluated the complete 122-file frozen candidate and the self-excluded v17 identity artifacts, including:

- ADR-0005 in full, including ProposalSnapshot and universe contracts, bootstrap authority, review persistence, failed-output recovery, owner request, assessment, receipt, raw attempt states, derived conclusions, Phase B, and exact transition;
- decision evidence E-0401 through E-0419, including review artifacts used as the records for E-0404 through E-0408, E-0410, and E-0412;
- accepted ADR-0001 through ADR-0003 and their normalized-model, backend-independence, JCS, SHA-256, schema, fixture, script, and test dependencies;
- rejected ADR-0004 and its historical-only specification, schemas, executable artifacts, fixtures, tests, review, and non-authoritative warnings;
- every selected ProposalSnapshot and repository-universe lineage artifact, including the unpaired historical universe v10;
- pass-01 through pass-14 review bodies;
- every selected historical v1 and current v2 ReviewReport and persistence attestation;
- the failed pass-10 body and report;
- ADR, evidence, review, schema, script, fixture, and handoff indexes;
- all forward Markdown links and repository-wide reverse references to ADR-0005, its Claims and Evidence, all record profiles, earlier finding IDs, and historical identities; and
- request creation, ambiguous completion, pre-receipt validation, post-receipt Phase B, pre-transition replay, and ADR-ID substitution and cross-file attacks.

Strict duplicate-member-aware parsing succeeded for all 73 selected JSON files plus the excluded v17 snapshot and universe. All 109 local links in the 45 selected Markdown files resolved. The four selected JavaScript modules were included in the exact-byte review; 23 of 23 repository tests passed. `git diff --check` passed. These tests are bounded evidence for accepted canonicalization and rejected historical audit fixtures, not proof or implementation authority for ADR-0005.

Each exact LF-terminated transition before-line occurs once:

| Exact LF-terminated line | Count |
| --- | ---: |
| `- Status: Proposed` | 1 |
| `- Reviewed Proposal: Pending` | 1 |
| `- Approval Receipt: Pending` | 1 |

Necessary scope was accessible. No scope gap triggered `NOT_REVIEWABLE`.

## Prior-report and failed-output classification

Pass-01 and pass-08 are body-only history and receive no invented ReviewReportDigest. The incompatible pass-01 attestation remains opaque historical evidence and is not upgraded.

The exact valid prior ReviewReport set for pass-15 contains eleven records:

1. `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
2. `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
3. `45a8bcd99c66cc014b027a59ab2c0a81d2b6c18c6babd7ba4695332e7b414286`
4. `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
5. `9341ed83ac5270cdf2e08de6c18f8eeabb0d7827b472b1b523ad2afbfdcb9bc1`
6. `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
7. `d59d2855187db11843c7b7cb640127dab1b7809f7333898e66ee7642d5bfa937`
8. `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
9. `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`
10. `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae`
11. `fadad7916ca6af0d5601d9d42dfc6dcd766fe7776a99b43d1673decfd2104fb3`

These are pass-02 through pass-07 historical v1 reports and pass-09, pass-11, pass-12, pass-13, and pass-14 v2 reports. For every record, I reproduced:

- the exact closed member set for its declared version;
- its bound body hash;
- its versioned JCS identity wrapper;
- its lexically sorted, duplicate-free exact prior set; and
- its transitive lineage.

The v2 attestations for pass-09 and pass-11 through pass-14 also reproduced, including exact report and body bindings and all four preservation/fidelity booleans equal to `true`.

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

| Source | Finding set | Result |
| --- | --- | --- |
| E-0403 | Required corrections 1–7 | RESOLVED. ADR-specific review, exact identities, persistence fidelity, fresh-final-review separation, Proposed non-authorization, bounded bootstrap, and closed terms are present. |
| E-0404 | BF-01 through BF-03 | RESOLVED. ProposalDigest, the report/attestation/receipt chain, and mandatory live dependency rechecks are reproducible. |
| E-0405 | BF-V3-01 through BF-V3-03 | RESOLVED. The pre-request cycle is removed, path/freshness/owner bindings are closed, and incompatible pass-01 attestation bytes remain opaque. |
| E-0406 | BF-V4-01 through BF-V4-03 | RESOLVED. Owner ID equality is satisfiable, DENY has a coherent route, and nested record/path contracts are closed. |
| E-0407 | BF-V6-01 through BF-V6-03 | RESOLVED. Phase-qualified path existence, owner-response semantics, and exact reviewer lineage are defined. |
| E-0408 | Historical READY | PRESERVED, NOT QUALIFYING. E-0409 materially changed the proposal. |
| E-0409 | Mediated natural-language assessment | RESOLVED. Natural-language interpretation remains caller-owned; exact evidence and structural bindings remain verifier-owned. |
| E-0410 | Historical READY | PRESERVED, NOT QUALIFYING. E-0411 invalidated that snapshot. |
| E-0411 | Ambiguous-response lifecycle contradiction | RESOLVED. An ambiguous assessment creates no receipt and must derive `AMBIGUOUS_COMPLETE` before retry. |
| E-0412 | Historical READY | PRESERVED, NOT QUALIFYING. E-0413 invalidated that snapshot. |
| E-0413 | BF-01 through BF-08 | RESOLVED. Bootstrap, owner packet binding, append-only retry, freshness, exclusions, prior reports, transition bytes, and verdict precedence are closed. |
| E-0414 | BF-V11-01 through BF-V11-04 | RESOLVED. Review-output intermediate states, historical v1 identity, unique transition lines, and raw `ASSESSED` are defined. |
| E-0415 | Failed pass-10 persistence | RESOLVED. Exact failed outputs are preserved and independently classified without hiding a valid report. |
| E-0416 | BF-V13-01 | RESOLVED. Raw states and derived conclusions are constructive and non-cyclic. |
| E-0417 | BF-V14-01 | RESOLVED. Every Phase B replay revalidates receipt ADR ID and exact assessment path and digest. |
| E-0418 | BF-V15-01 | RESOLVED. Request, assessment, and receipt proposal and owner values bind directly to current snapshot roots. |
| E-0419 | BF-V16-01 | RESOLVED. Snapshot ADR ID now terminates at exact ADR metadata and is cross-checked against heading, filename, registry namespace, and transition target. |

## ADR-ID root and cross-file attack assessment

The exact v17 ADR identity is closed at four independently parsed representations:

1. the bound bytes contain `- ADR ID: ADR-0005` exactly once;
2. the first line is `# ADR-0005: Require independently bound review before owner approval`;
3. `adr.path` matches `docs/adr/0005-<slug>.md`; and
4. `mutable_registry.path` is `docs/reviews/adr-0005/README.md`.

`ProposalSnapshot.adr.id` is explicitly the metadata value. Proposal validation and every mandatory live snapshot recheck require all four representations to carry the same exact four digits.

The former attack no longer succeeds:

- changing only `snapshot.adr.id` breaks metadata equality;
- changing the metadata breaks the bound ADR byte hash and the heading/path/registry equality;
- changing the path or registry namespace breaks the four-root rule and the exact universe declaration;
- setting `receipt.adr_id` to another ADR fails the direct Phase B equality with the rooted snapshot value; and
- a different ADR file cannot be transitioned because the bound ADR path, exact pre-transition bytes, manifest entry, ProposalDigest, receipt ADR ID, and permitted three-line after-image are checked together.

BF-V16-01 is therefore closed. No alternate receipt can name a different ADR while authorizing transition of this bound ADR.

## Source-binding and lifecycle attack assessment

The complete chain is constructive and fail closed:

- ProposalDigest is recomputed from the exact v17 snapshot.
- Snapshot proposal, owner, and ADR-ID roots bind independently to current source bytes.
- Request creation and every replay directly bind proposal, owner, report, body, and attestation identities to live roots.
- Assessment binds the exact request path and recomputed request digest.
- Earlier attempts must re-derive `AMBIGUOUS_COMPLETE`; raw `AMBIGUOUS` alone cannot authorize retry.
- Raw `ASSESSED` derives `RECEIPT_ELIGIBLE` without requiring its own conclusion.
- Receipt creation is allowed only from freshly derived eligibility and binds the exact request, review chain, assessment, ADR ID, proposal, owner, and decision.
- Raw `RECEIPT_RECORDED` derives `DECIDED` without self-reference.
- Phase B revalidates every receipt source, regenerates request packet and evidence hashes, and reruns immediately before transition.
- `OK` requires an approval-or-rejection request and READY report; `DENY` may use either request kind and any faithfully persisted primary verdict.
- A malformed, partial, stale, substituted, or failed create-only output cannot be repaired in place and cannot authorize a later attempt or transition.
- Verdict precedence is deterministic: incomplete necessary scope produces `NOT_REVIEWABLE`; otherwise blockers produce `BLOCKED`; otherwise readiness is permitted.
- Natural-language interpretation remains a disclosed caller-owned logical check, while record closure, source binding, exact identities, and lifecycle validity remain structural verifier checks.

## Blocking findings

None.

No `BF-V17-*` identifier is issued.

## Evidence gaps and residual risks

No necessary evidence gap prevents evaluation of this exact candidate.

The following are disclosed residual risks, not blocking defects in the reviewed contract:

- digests detect mutation but do not authenticate reviewer, owner, or caller identity;
- UI delivery and owner authentication remain external trust boundaries;
- the structural verifier cannot prove the caller's natural-language interpretation;
- dependency discovery can miss a semantic relationship despite exact path closure;
- the general schemas and verifier do not yet exist and remain unauthorized while ADR-0005 is Proposed; and
- including a typed ADR ID directly in a future OwnerDecisionRequest packet could improve human usability, but the current request already binds the exact ProposalDigest and live review chain and the receipt/transition ADR ID is structurally rooted.

## Recommendations

1. Persist this body byte-for-byte at the predeclared pass-15 review-body path.
2. Construct the v2 ReviewReport with the exact eleven-digest prior set above and the exact body byte SHA-256 observed after the create-only write.
3. Have this same reviewer read the persisted body and report back before creating the v2 persistence attestation.
4. Treat any fidelity, path, digest, prior-set, mode, schema, or presence mismatch as a failed create-only output requiring a material successor; do not repair it in place.
5. Only after `REVIEW_ATTESTED` and a fresh full live recheck may the first OwnerDecisionRequest be constructed.
6. Keep any future packet-usability, signing, or verifier implementation work separate from this Proposed ADR's bounded bootstrap authority.

## Authority boundary

`READY_FOR_OWNER_DECISION` means only that complete necessary scope was reviewed for exact ProposalDigest `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3` and no blocking finding remains.

It is not:

- decision-owner approval;
- ADR acceptance;
- an ApprovalReceipt;
- status-transition authority before a bound non-ambiguous owner decision;
- general schema, command, or verifier implementation authority;
- release, deployment, destructive-work, or external-write authority; or
- completion evidence.

The review body and closed v2 ReviewReport must still be faithfully persisted and attested by this reviewer. A qualifying owner request may be created only after that attestation and the mandatory live recheck succeed.

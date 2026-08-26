# ADR-0005 review registry

- Candidate: [`docs/adr/0005-independent-pre-approval-review-gate.md`](../../adr/0005-independent-pre-approval-review-gate.md)
- Candidate status: Proposed
- Governing authority for this candidate's review and bounded bootstrap:
  E-0401, E-0409, and E-0413 only
- General repository policy active: No

## Proposal snapshots

- [`proposal-snapshot-v1.json`](proposal-snapshot-v1.json), with repository basis
  [`repository-universe-v1.json`](repository-universe-v1.json)
  - ProposalDigest: `9d1664f7eef82d7f311b51aae5bec6cae1a4259f968a2ba12ed30ccd04d6bdf1`
  - Proposal snapshot byte SHA-256:
    `c194f6231a8db260d0b648a870ab5f333c272a39788f39f0680432e150893336`
  - Repository-universe JCS SHA-256:
    `2861568c1f1d195c23a5745597b86cb8e426527f9a70d030d2c603be282c7c6a`
- [`proposal-snapshot-v2.json`](proposal-snapshot-v2.json), with repository basis
  [`repository-universe-v2.json`](repository-universe-v2.json)
  - ProposalDigest: `3fe9f831d316c0f69077b03373367ac053bd62d268f36d8e7381d6c10257e78d`
  - Proposal snapshot byte SHA-256:
    `4791646c48f8da1dc84f915375b2866da07521a9bde4598c84f1a11a1930ab94`
  - Repository-universe JCS SHA-256:
    `c5e079f6da820f654de5beddaf3b54ea0d5ed2bce582c4215d046a3c30cf189d`
- [`proposal-snapshot-v3.json`](proposal-snapshot-v3.json), with repository basis
  [`repository-universe-v3.json`](repository-universe-v3.json)
  - ProposalDigest: `70fa6c8d80c987716f0e7cae306bab33b52105a14259495d59849fcdfdd58c23`
  - Proposal snapshot byte SHA-256:
    `157addd7086a8b19cc48b109ad70fa5d54662714ce83e2d32021cbcae081365e`
  - Repository-universe JCS SHA-256:
    `de6fb2b81e2b5e8439c4fb11b49da69e4744299d679aa391b4462ce975ee843b`
- [`proposal-snapshot-v4.json`](proposal-snapshot-v4.json), with repository basis
  [`repository-universe-v4.json`](repository-universe-v4.json)
  - ProposalDigest: `c4b99d5af345dcc8f974a288c8cec28b4852dc7e4b564a108ecf1fbe1c189cbb`
  - Proposal snapshot byte SHA-256:
    `ace7578d94a50a3d027b62ffd31f88ceb81e55fbd556b172ff7f7ff06522d844`
  - Repository-universe JCS SHA-256:
    `fdddce1f664794c64bb3a315657d14ab43f6008e8bd383acc15f40f51d1b4d13`
- [`proposal-snapshot-v5.json`](proposal-snapshot-v5.json), with repository basis
  [`repository-universe-v5.json`](repository-universe-v5.json)
  - ProposalDigest: `1a78e89c69a0e4d4617e26d2d3e36afa4fc7e8f7cf3f66d88feea51831246254`
  - Proposal snapshot byte SHA-256:
    `0c81666a16d097221758ed546c3d08bd5f29f58722a1ff4ab216f1a5d02886be`
  - Repository-universe JCS SHA-256:
    `82ff0a572b5aa8f595c942a0fd4e36761fce7049a597d8d3941c173db798d19e`
  - Review state: superseded before independent review
- [`proposal-snapshot-v6.json`](proposal-snapshot-v6.json), with repository basis
  [`repository-universe-v6.json`](repository-universe-v6.json)
  - ProposalDigest: `b1b1abbc56ea6f6f61da4707c64843916ad788b1e1fd699c8b47213353bcca86`
  - Proposal snapshot byte SHA-256:
    `b581c170fb7cb676bbd6b19c06e4829e7b3451aca34f233669bc6ec56832c416`
  - Repository-universe JCS SHA-256:
    `569c76cc1565b68914dc6cfc5a9b6627c15d6db1dd217a40182f19cbd09efd1a`
  - Review state: reviewed `BLOCKED`; retained as historical evidence
- [`proposal-snapshot-v7.json`](proposal-snapshot-v7.json), with repository basis
  [`repository-universe-v7.json`](repository-universe-v7.json)
  - ProposalDigest: `66390cffa20268e95201a5b3b72b76182fe79bc3f5367b405120be2e9c7dfab0`
  - Proposal snapshot byte SHA-256:
    `9a8ee70e6cfc425b425568e9617349f7a270551d3708544a04c065093a9821ed`
  - Repository-universe JCS SHA-256:
    `7ab7654ebec9813af7ac999bc2a13d81d53d9a3c331f9533d44d9eb023af7be3`
  - Review state: historical attested `READY_FOR_OWNER_DECISION`, invalidated
    for the current candidate by material decision-owner revision E-0409
- [`proposal-snapshot-v8.json`](proposal-snapshot-v8.json), with repository basis
  [`repository-universe-v8.json`](repository-universe-v8.json)
  - ProposalDigest: `ac207c5f15c40c6dab0086291e0c853671cf8ec4d5236d7bd6e477b3c501b722`
  - Proposal snapshot byte SHA-256:
    `fa7feae261fa456578f2744f292ed25fd4196b1a0d6e546066798b768d6fee00`
  - Proposal snapshot JCS SHA-256:
    `8b7346e8e01571646e1d454936a3d2d7aa7b8683cfc4b7b4b159aed3ec6a2d67`
  - Repository-universe JCS SHA-256:
    `1d3447cb0aa6d1bba4af43b102350e3096362a53ec5e57f46b72e53f93b9bb0c`
  - Review state: historical attested `READY_FOR_OWNER_DECISION`, invalidated
    for the corrected candidate by blocking lifecycle evidence E-0411
- [`proposal-snapshot-v9.json`](proposal-snapshot-v9.json), with repository basis
  [`repository-universe-v9.json`](repository-universe-v9.json)
  - ProposalDigest: `06d9659d5e18fb01ea3384ffac48742fc453430964f229eafefeeb39fe40a517`
  - Proposal snapshot byte SHA-256:
    `488d3a4fbdf82d897cadb052119b3b781fd942105d02c15cab00e7a7be5cffa4`
  - Proposal snapshot JCS SHA-256:
    `48b640f33c20b2f9250f07b981dded2282b58133cc78831ee93a775b67a4a61e`
  - Repository-universe JCS SHA-256:
    `1203f3e9fc47f3426f2bda3c3d6d6e810d8b247d60b7ddcb05750b5bff1d2df5`
  - Review state: historical attested `READY_FOR_OWNER_DECISION`, invalidated
    by the eight blocking findings in E-0413
- [`repository-universe-v10.json`](repository-universe-v10.json)
  - Repository-universe byte SHA-256:
    `e57bb9072865283cba9c75c2cdea2951a6398cd58f98d41c7a2ff5697011161e`
  - Repository-universe JCS SHA-256:
    `2061bda4d3183cc75323e7ffc059b546558eadc4d44342e4aa3ba36421ac24cc`
  - State: superseded before a ProposalSnapshot was created; retained as
    historical pre-snapshot WIP and must not be used as a review basis

## ADR-0005-specific review reports

- [`pass-01-final-review.md`](pass-01-final-review.md)
  - ProposalDigest: `9d1664f7eef82d7f311b51aae5bec6cae1a4259f968a2ba12ed30ccd04d6bdf1`
  - Report byte SHA-256:
    `c5a830ee57dfdee25ba637e0164e655dc638ef99fd4fa868e2f9aef722ab5822`
  - Verdict: `BLOCKED`

This report is ADR-0005-specific and faithfully persisted, but its BLOCKED
verdict does not qualify the proposal for owner decision.

- [`pass-02-final-review.md`](pass-02-final-review.md), with closed
  [`review-report-pass-02.json`](review-report-pass-02.json)
  - ProposalDigest: `70fa6c8d80c987716f0e7cae306bab33b52105a14259495d59849fcdfdd58c23`
  - ReviewReportDigest:
    `2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f`
  - Verdict: `BLOCKED`

The body retained all substantive findings, but its immediate readback found
that claim markers and typographic characters differed from reviewer output.
It is therefore not a qualifying persisted report.

- [`pass-03-final-review.md`](pass-03-final-review.md), with closed
  [`review-report-pass-03.json`](review-report-pass-03.json)
  - ProposalDigest: `c4b99d5af345dcc8f974a288c8cec28b4852dc7e4b564a108ecf1fbe1c189cbb`
  - ReviewReportDigest:
    `e5ff353cad8628e9afbc2071b337a570af93a6b53a6e07de495ed9cc5ed4e78e`
  - Verdict: `BLOCKED`

The immediate reviewer readback found exact persistence fidelity, but the
three blocking findings remain non-qualifying historical review evidence.

- [`pass-04-final-review.md`](pass-04-final-review.md), with closed
  [`review-report-pass-04.json`](review-report-pass-04.json)
  - ProposalDigest: `b1b1abbc56ea6f6f61da4707c64843916ad788b1e1fd699c8b47213353bcca86`
  - ReviewReportDigest:
    `9fdd8103c42f3f6ba9142b29efe9bbcb89b908fe5729c7985a729c9499d61888`
  - Verdict: `BLOCKED`

The immediate reviewer readback found exact persistence fidelity. Its path
lifecycle, token-byte-count, and lineage blockers remain non-qualifying
historical review evidence.

- [`pass-05-final-review.md`](pass-05-final-review.md), with closed
  [`review-report-pass-05.json`](review-report-pass-05.json)
  - ProposalDigest: `66390cffa20268e95201a5b3b72b76182fe79bc3f5367b405120be2e9c7dfab0`
  - ReviewReportDigest:
    `dea03414f8c6fd8e2cc2315399fa1c0a7dd352a8d7e0ae02366f296f73353932`
  - Verdict: `READY_FOR_OWNER_DECISION`

The same reviewer read the persisted body and record back and attested exact
fidelity with all preservation booleans true. E-0409 subsequently invalidated
this readiness for the materially revised candidate; the report is not
retargeted.

- [`pass-06-final-review.md`](pass-06-final-review.md), with closed
  [`review-report-pass-06.json`](review-report-pass-06.json)
  - ProposalDigest: `ac207c5f15c40c6dab0086291e0c853671cf8ec4d5236d7bd6e477b3c501b722`
  - ReviewReportDigest:
    `87fa72b7ec29f8d5d429d7867a41231d9387826dab4aabbb5974286d2c848996`
  - Verdict: `READY_FOR_OWNER_DECISION`

The same reviewer read the persisted body and record back and attested exact
fidelity with all preservation booleans true. E-0411 then identified a
blocking contradiction between the generic post-response output lifecycle and
the receipt-forbidden `AMBIGUOUS` branch. The report remains faithful history
but does not qualify the corrected candidate.

- [`pass-07-final-review.md`](pass-07-final-review.md), with closed
  [`review-report-pass-07.json`](review-report-pass-07.json)
  - ProposalDigest: `06d9659d5e18fb01ea3384ffac48742fc453430964f229eafefeeb39fe40a517`
  - ReviewReportDigest:
    `29bbf1b8567855966988986d59f71f4362d0dfe6ad6473323e45e09f2c064f91`
  - Verdict: `READY_FOR_OWNER_DECISION`

The different fresh reviewer independently reproduced the corrected 79-entry
snapshot, found no blocking finding, and then read the persisted body and
record back with exact fidelity and all preservation booleans true.

- [`pass-08-owner-supplied-blocked-review.md`](pass-08-owner-supplied-blocked-review.md)
  - Reviewed ADR byte SHA-256:
    `ba0f4629061b25b1c96c3db5dd1aeaf3807d4f9e11dd2b5f0c90c7f6000a441c`
  - Normalized repository-copy byte SHA-256:
    `b792604055c165800ff65ea1a8adbc557557f98dd64872c717e17d17a716d266`
  - Verdict: `BLOCKED`

This owner-supplied review found eight new normative defects in the exact v9
ADR bytes. It could not inspect the repository basis and has no stable reviewer
ID or review time, so it is historical body-only review evidence rather than a
qualifying ReviewReport. Its blocking findings nevertheless invalidate the v9
owner-decision route and require material correction.

## Owner-decision-qualifying reports

None for the current revision. The v7, v8, and v9 readiness chains remain
historical and were invalidated by E-0409, E-0411, and E-0413, respectively.

## Persistence attestations

- [`attestation-pass-01.json`](attestation-pass-01.json)
  - Byte SHA-256:
    `538162e6a28b7027a3351d3bea2bc630f4158d62cd75659c5caad7257da8c5b0`
  - JCS SHA-256 under the then-underspecified candidate convention:
    `d59c1af1ecbb40cbbc4bd9954da0c7dad9b4ee9d27965bf2ff1809bea423e83f`
  - Fidelity: `true`

Despite its historical `schema` string, pass 01 predates the closed v1
attestation shape. ADR-0005 classifies its exact bytes as opaque historical
evidence that must never be selected or validated as a v1 attestation.
- [`attestation-pass-02.json`](attestation-pass-02.json)
  - AttestationDigest:
    `1007d32df754a3cc6c085c82f8466a672e96336bbe9eacc48d3b41116638e5b2`
  - `findings_preserved=false`
  - `faithful=false`
- [`attestation-pass-03.json`](attestation-pass-03.json)
  - AttestationDigest:
    `6aeaf41b1911d9a38283366dde2aa002331546dc80200781b156c689c2395bd3`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-04.json`](attestation-pass-04.json)
  - AttestationDigest:
    `1ff92e85e642c1a95c7af9590157aa8c1f578ad9fcc980739681b5eec84b68d0`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-05.json`](attestation-pass-05.json)
  - AttestationDigest:
    `8845bf37178b2fb65753c58cc9fcbeb62f38ca50d8cd1a733501d1be70e5b57f`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-06.json`](attestation-pass-06.json)
  - AttestationDigest:
    `696b89367d64b02cd28a34f425e94e35c124ca33693dd18369b28711e7cb3de7`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-07.json`](attestation-pass-07.json)
  - AttestationDigest:
    `069fc82ea914bdf833f846f93ca18d62985293a38665cb87003900b59b2a2d1b`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`

## Decision-owner review

- [E-0403 BLOCKED review of the prior ADR-0005 digest](../../evidence/E-0403-adr-0005-decision-owner-review.md)
- [E-0409 mediated decision-interpretation review request](../../evidence/E-0409-mediated-owner-decision-interpretation.md)
- [E-0411 ambiguous-assessment lifecycle conflict](../../evidence/E-0411-adr-0005-ambiguous-assessment-lifecycle-conflict.md)
- [E-0413 owner-supplied BLOCKED review](../../evidence/E-0413-owner-supplied-adr-0005-blocked-review.md)

## Historical non-qualifying context

- [Combined ADR-0004 history correction review](../2026-08-26-adr-0004-history-review.md)

The combined historical report is not an ADR-0005-specific exact-snapshot
review and cannot open the owner-decision gate.

# ADR-0005 review registry

- Candidate: [`docs/adr/0005-independent-pre-approval-review-gate.md`](../../adr/0005-independent-pre-approval-review-gate.md)
- Candidate status: Accepted
- Bounded bootstrap completed under E-0401, E-0409, and E-0413
- General repository policy active: Yes; schemas and verifier implementation
  remain separate follow-up work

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
- [`proposal-snapshot-v11.json`](proposal-snapshot-v11.json), with repository
  basis [`repository-universe-v11.json`](repository-universe-v11.json)
  - ProposalDigest:
    `fafdbe8b4418a8040f94a0b7e495d641d1019c4979307363e6cbfa61727def52`
  - Proposal snapshot byte SHA-256:
    `64e59d3ee2200a6b1df7c69c2a4d9f1e170e2effdd9672b90eb9c0467a96e40e`
  - Proposal snapshot JCS SHA-256:
    `1dd6272f86ee38faf2c8d3926feac122467afe4fb030d82bbc91466d555c1fdf`
  - Repository-universe byte SHA-256:
    `fd6dd03ffb38d46b0b36d3e65e4bff507b30ef3ef8d331ee91f91a726d258b59`
  - Repository-universe JCS SHA-256:
    `9f28961a374180e5f7b5225ee2e828646bef8edae151755c19d8db812f3e5d46`
  - Repository-universe entries: 87 files and 15 exact authorized exclusions
  - Review state: faithfully attested `BLOCKED`; BF-V11-01 through
    BF-V11-04 require a material successor snapshot
- [`proposal-snapshot-v12.json`](proposal-snapshot-v12.json), with repository
  basis [`repository-universe-v12.json`](repository-universe-v12.json)
  - ProposalDigest:
    `6c22d1017d2654846eeee78bc1e2d9c89493fbac7276fbe5bdc0ebe8cfa93bcd`
  - Proposal snapshot byte SHA-256:
    `b922e8fa87e4e48c44d0436bb573139925684c196d4e104c4ff779d774699826`
  - Proposal snapshot JCS SHA-256:
    `b3948681f58318ccc0fd6f03e11742c428355d6a0b0c8907200dae7741e5e321`
  - Repository-universe byte SHA-256:
    `f845b5c2201f1ba3bcb70e2d637424655652c5915cb1942c3c2f21608805faa9`
  - Repository-universe JCS SHA-256:
    `9a4caaaf71bac67c8219e485dca2239aa0e6628b765f31972b9fd5abf3435bf1`
  - Repository-universe entries: 93 files and 15 exact authorized exclusions
  - Review state: fresh body verdict `READY_FOR_OWNER_DECISION`, but report
    persistence failed closed before `REVIEW_REPORTED`; no attestation or owner
    request is permitted and a material successor snapshot is required
- [`proposal-snapshot-v13.json`](proposal-snapshot-v13.json), with repository
  basis [`repository-universe-v13.json`](repository-universe-v13.json)
  - ProposalDigest:
    `2560666a8425e97c15c0d9397c0cb335e580072091cbe01dd565a19e8d424ebc`
  - Proposal snapshot byte SHA-256:
    `471a889593e9582ec480cbb1d0c744092333f4f65a831359fc6e997096cf24a4`
  - Proposal snapshot JCS SHA-256:
    `20076835fafaa320bf3eff02ae033afe07d4a063dad4603d985a4c8b82180b80`
  - Repository-universe byte SHA-256:
    `3070fb9f29e26a883c4392e0ade33e34dd2df4cafbe3f329e127522a9d31da71`
  - Repository-universe JCS SHA-256:
    `79ecffe5728acae2df844766ce242ca568c30fc9a96fe1ce0becfbe3d985ea20`
  - Repository-universe entries: 98 files and 15 exact authorized exclusions
  - Review state: faithfully attested `BLOCKED`; BF-V13-01 requires a
    material successor snapshot

- [`proposal-snapshot-v14.json`](proposal-snapshot-v14.json), with repository
  basis [`repository-universe-v14.json`](repository-universe-v14.json)
  - ProposalDigest:
    `d337620a5ac709a13f424a72a84391e3260e51f8ff65f779613cdef33e190f46`
  - Proposal snapshot byte SHA-256:
    `b6fe8e140363d8e61aece611152634a50e1d878299369c3da68f363be5180dbf`
  - Proposal snapshot JCS SHA-256:
    `45da692cbfb1da480d9b462e6e3bde64dbaa2c09d8a3a6005a359e627695c234`
  - Repository-universe byte SHA-256:
    `467dca8f97d2dd85ae816210e0f04aa395dd9eff2bbd0f1fcebc7bf679add1ec`
  - Repository-universe JCS SHA-256:
    `cb5fb0f67fa965c96d5ddf203cbd9f08ea22757690ae51fe5a4ed23e671c641c`
  - Repository-universe entries: 104 files and 15 exact authorized exclusions
  - Review state: faithfully attested `BLOCKED`; BF-V14-01 requires a
    material successor snapshot

- [`proposal-snapshot-v15.json`](proposal-snapshot-v15.json), with repository
  basis [`repository-universe-v15.json`](repository-universe-v15.json)
  - ProposalDigest:
    `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665`
  - Proposal snapshot byte SHA-256:
    `23f8421e131eca0b2b21fac4e93b2a90d2f7048fc8ea1627de0d222645783ef0`
  - Proposal snapshot JCS SHA-256:
    `5ad68518b6b4cfcfd964d3e1de750568d3576f369321c5c7909c6f8803d94ea8`
  - Repository-universe byte SHA-256:
    `9a9c3fc874f997b005182a83f9b4e58aef0e143f7efda9a813d27f3eb87d43f9`
  - Repository-universe JCS SHA-256:
    `50ff59dc67ad97863b4dd7d223b6945dc924606511aebf575959fa689279e9f7`
  - Repository-universe entries: 110 files and 15 exact authorized exclusions
  - Review state: faithfully attested `BLOCKED`; BF-V15-01 requires a
    material successor snapshot

- [`proposal-snapshot-v16.json`](proposal-snapshot-v16.json), with repository
  basis [`repository-universe-v16.json`](repository-universe-v16.json)
  - ProposalDigest:
    `3d285cc3eb5cb864973399c338684c08ad7949df881d75f17240718fa1b84be4`
  - Proposal snapshot byte SHA-256:
    `969c99b83b4a3d5b8667290474fcc50de702ffe2515038ab563474ba23423168`
  - Proposal snapshot JCS SHA-256:
    `dc350fa3bb92e50f809e73cd62ac5b4403ebb1f2cc30365ce877d6fdec0a7146`
  - Repository-universe byte SHA-256:
    `7ce4cce86d047fcbbd7f1ff903a0c4f9decdb2f199b88affa5d1414b3ccc1b38`
  - Repository-universe JCS SHA-256:
    `387cd9ea9fde050d74b78547273a6b4c0ed41353c161236909a01b7e5bd7dd7b`
  - Repository-universe entries: 116 files and 15 exact authorized exclusions
  - Review state: faithfully attested `BLOCKED`; BF-V16-01 requires a
    material successor snapshot

- [`proposal-snapshot-v17.json`](proposal-snapshot-v17.json), with repository
  basis [`repository-universe-v17.json`](repository-universe-v17.json)
  - ProposalDigest:
    `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`
  - Proposal snapshot byte SHA-256:
    `cd86ddf053e6fe7d48ade59af3f7de656d323ece75a3d23cbadc94fc1b795e74`
  - Proposal snapshot JCS SHA-256:
    `9a4cd13c73aeb8a25da78a72083e1d7fd39d3da345e09edfd4884cb3300fba3d`
  - Repository-universe byte SHA-256:
    `9190a6691dc7614551129258352cf48787a34a0e1ccb86d991124574d70ac2ff`
  - Repository-universe JCS SHA-256:
    `444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee`
  - Repository-universe entries: 122 files and 15 exact authorized exclusions
  - Review state: faithfully attested `READY_FOR_OWNER_DECISION`
  - Decision state: attempt-001 raw `RECEIPT_RECORDED`; Phase B derived
    `DECIDED`; ADR transitioned to `Accepted`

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

- [`pass-09-final-review.md`](pass-09-final-review.md), with closed
  [`review-report-pass-09.json`](review-report-pass-09.json)
  - ProposalDigest:
    `fafdbe8b4418a8040f94a0b7e495d641d1019c4979307363e6cbfa61727def52`
  - ReviewReportDigest:
    `f39f1f6d8ab4f8ea455e9636eac44bf66e1bd89d8e725a914e36d9057b5d55ae`
  - Body byte SHA-256:
    `e8367e421647279179f52ae843b383c76d7de5b93e7436c9e18af0a3a2b046c4`
  - Verdict: `BLOCKED`
  - Scope complete: `true`
  - Blocking findings: 4

The fresh reviewer reproduced the complete v11 identity and repository basis,
then found missing review-output and non-ambiguous decision intermediate
states, an undeclared historical ReviewReport v1 validation contract, and
duplicate exact transition before-lines. The same reviewer read the persisted
body and record back with exact fidelity. This report is non-qualifying
historical evidence and no OwnerDecisionRequest may be created from v11.

- [`pass-10-final-review.md`](pass-10-final-review.md), with invalid persisted
  [`review-report-pass-10.json`](review-report-pass-10.json)
  - ProposalDigest:
    `6c22d1017d2654846eeee78bc1e2d9c89493fbac7276fbe5bdc0ebe8cfa93bcd`
  - Body byte SHA-256:
    `d0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e`
  - Body verdict: `READY_FOR_OWNER_DECISION`
  - Body fidelity readback: `PASS`
  - Invalid record identity-wrapper digest:
    `8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6`
  - Prior-report exact-set equality: `FAIL`
  - Valid v2 ReviewReport: `NO`

The same reviewer confirmed that the body is faithful but the persisted record
substitutes one unknown prior digest. The record must not be repaired in place,
no pass-10 attestation may be created, and v12 cannot open an owner-decision
route. See E-0415.

- [`pass-11-final-review.md`](pass-11-final-review.md), with closed
  [`review-report-pass-11.json`](review-report-pass-11.json)
  - ProposalDigest:
    `2560666a8425e97c15c0d9397c0cb335e580072091cbe01dd565a19e8d424ebc`
  - ReviewReportDigest:
    `fadad7916ca6af0d5601d9d42dfc6dcd766fe7776a99b43d1673decfd2104fb3`
  - Body byte SHA-256:
    `f612e5d17a83c8ef6950875b5625aeb87cce5b1aba271028cb0cada37271a1d5`
  - Verdict: `BLOCKED`
  - Scope complete: `true`
  - Blocking findings: 1

The fresh reviewer independently confirmed that E-0415 did not hide a valid
report, then found that `ASSESSED` and `DECIDED` were required by the checks
used to establish those same conclusions. The same reviewer attested exact
body and record fidelity. No OwnerDecisionRequest may be created from v13.

- [`pass-12-final-review.md`](pass-12-final-review.md), with closed
  [`review-report-pass-12.json`](review-report-pass-12.json)
  - ProposalDigest:
    `d337620a5ac709a13f424a72a84391e3260e51f8ff65f779613cdef33e190f46`
  - ReviewReportDigest:
    `d59d2855187db11843c7b7cb640127dab1b7809f7333898e66ee7642d5bfa937`
  - Body byte SHA-256:
    `26d1c3a78df94729104f462905e9f05f5f00bfb053455c6be0e0aa0e21d383d2`
  - Verdict: `BLOCKED`
  - Scope complete: `true`
  - Blocking findings: 1

The fresh reviewer confirmed that the raw-state and derived-conclusion repair
is constructive, then found that Phase B omitted the receipt ADR ID and exact
assessment path and digest equalities. The same reviewer attested exact body
and record fidelity. No OwnerDecisionRequest may be created from v14.

- [`pass-13-final-review.md`](pass-13-final-review.md), with closed
  [`review-report-pass-13.json`](review-report-pass-13.json)
  - ProposalDigest:
    `0bd9a248b7ca17a3746700dd030299b47aab11e14553de6568d62bcb5b33b665`
  - ReviewReportDigest:
    `9341ed83ac5270cdf2e08de6c18f8eeabb0d7827b472b1b523ad2afbfdcb9bc1`
  - Body byte SHA-256:
    `11a42e9d447b1b457d5d53b972ed75aad7c0c9a6d32a66190d1cfca5a3c7170a`
  - Verdict: `BLOCKED`
  - Scope complete: `true`
  - Blocking findings: 1

The fresh reviewer confirmed the E-0417 receipt-source equalities, then found
that proposal and decision-owner values were not directly bound to their
snapshot roots. The same reviewer attested exact body and record fidelity. No
OwnerDecisionRequest may be created from v15.

- [`pass-14-final-review.md`](pass-14-final-review.md), with closed
  [`review-report-pass-14.json`](review-report-pass-14.json)
  - ProposalDigest:
    `3d285cc3eb5cb864973399c338684c08ad7949df881d75f17240718fa1b84be4`
  - ReviewReportDigest:
    `45a8bcd99c66cc014b027a59ab2c0a81d2b6c18c6babd7ba4695332e7b414286`
  - Body byte SHA-256:
    `ad29aa898239828bddcc952ca95629af9793d4d6095b5cb2608dcd0eb2754df7`
  - Verdict: `BLOCKED`
  - Scope complete: `true`
  - Blocking findings: 1

The fresh reviewer confirmed the direct proposal, owner, review-chain,
assessment, and receipt bindings, then found that snapshot ADR ID lacked an
unambiguous document root. The same reviewer attested exact body and record
fidelity. No OwnerDecisionRequest may be created from v16.

- [`pass-15-final-review.md`](pass-15-final-review.md), with closed
  [`review-report-pass-15.json`](review-report-pass-15.json)
  - ProposalDigest:
    `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`
  - ReviewReportDigest:
    `baa78ecc78061889bbdaa7f1a52e95047707d9095c236d51864a463ceaabe2d6`
  - Body byte SHA-256:
    `fcb42ecf87df2a47ef348a3ab7b39e4d1ed41119d12e1dc2f115d6126a7746c1`
  - Verdict: `READY_FOR_OWNER_DECISION`
  - Scope complete: `true`
  - Blocking findings: 0

The different fresh reviewer reproduced the full v17 candidate and all
historical findings, found no blocking finding, and attested exact body and
record fidelity. This is readiness for an exact bounded owner-decision
request, not approval.

## Owner-decision-qualifying reports

Pass-15 is the sole owner-decision-qualifying report for exact ProposalDigest
`0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`,
subject to the mandatory live pre-request recheck. The v7, v8, and v9
readiness chains remain historical and were invalidated by E-0409, E-0411, and
E-0413. The exact v11 and v13 through v16 reports are faithfully attested
`BLOCKED`; the v12 body was READY but its report persistence failed closed.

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
- [`attestation-pass-09.json`](attestation-pass-09.json)
  - AttestationDigest:
    `80061b63d5e92f64a5ff23eb8c740fe0c9981730b90f9f5e8bca158fc047d58e`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-11.json`](attestation-pass-11.json)
  - AttestationDigest:
    `a1997a5ad4f46eec36a40e401ae774f8c9a87367f2ea2212c945fa9529f1c17b`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-12.json`](attestation-pass-12.json)
  - AttestationDigest:
    `9128da579d86c516d0d13c39df6248f30536cbe619bf969074b225c3ec3cdc8f`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-13.json`](attestation-pass-13.json)
  - AttestationDigest:
    `f4227ef655398c41b598ec5b5889677f429bd358098b2305bd5fb13f329b7bb3`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-14.json`](attestation-pass-14.json)
  - AttestationDigest:
    `c47a1764200f785d8f6c96961db2e6f12ad593ba2093ca5374871c3a070e27c0`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`
- [`attestation-pass-15.json`](attestation-pass-15.json)
  - AttestationDigest:
    `03d12a5df3bdad2fd131a2e6250415066733698323292722b0c90797bcf6b0df`
  - `inspected_scope_preserved=true`
  - `evidence_gaps_preserved=true`
  - `findings_preserved=true`
  - `faithful=true`

## Read-only verifier follow-up review

- [`read-only-mvp-independent-review-2026-08-28.md`](read-only-mvp-independent-review-2026-08-28.md)
  - Candidate commit: `3216915c34240089da30ff630d68b9efcda0c574`
  - Candidate tree: `7674c642a404cbf2c3666ffbf38578302e69d73e`
  - Integrated verdict: `FAIL`

This three-scope implementation follow-up is bound to the exact read-only MVP
checkpoint. It is not an ADR proposal ReviewReport, does not alter the Accepted
ADR decision, and cannot satisfy decision-owner acceptance for a successor
candidate.

## Decision-owner review

- [E-0403 BLOCKED review of the prior ADR-0005 digest](../../evidence/E-0403-adr-0005-decision-owner-review.md)
- [E-0409 mediated decision-interpretation review request](../../evidence/E-0409-mediated-owner-decision-interpretation.md)
- [E-0411 ambiguous-assessment lifecycle conflict](../../evidence/E-0411-adr-0005-ambiguous-assessment-lifecycle-conflict.md)
- [E-0413 owner-supplied BLOCKED review](../../evidence/E-0413-owner-supplied-adr-0005-blocked-review.md)

## Bounded decision attempts

- [`attempt-001 OwnerDecisionRequest`](../../approvals/adr-0005-attempt-001-request.json)
  - OwnerDecisionRequestDigest:
    `0b7e968db6b37b7e4c81af7a43d3f2f7c83e8f58f3540d8346adab5c1f9c0a0e`
  - Packet content SHA-256:
    `e5171ee69a0c29a875b2a25ea410739d0d274077bf3cd101aaf37fa49d2d22aa`
  - [`OwnerDecisionAssessment`](../../approvals/adr-0005-attempt-001-assessment.json)
    - OwnerDecisionAssessmentDigest:
      `6650b0021dc44d90a0a97aa2111ad95d5baa6049aed2fa87f74bea35f12eaad4`
    - Result: `OK`
  - [`ApprovalReceipt`](../../approvals/adr-0005-attempt-001-receipt.json)
    - ApprovalReceiptDigest:
      `1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735`
    - Decision: `OK`
  - Raw state: `RECEIPT_RECORDED`
  - Derived state: `DECIDED`

## Historical non-qualifying context

- [Combined ADR-0004 history correction review](../2026-08-26-adr-0004-history-review.md)

The combined historical report is not an ADR-0005-specific exact-snapshot
review and cannot open the owner-decision gate.

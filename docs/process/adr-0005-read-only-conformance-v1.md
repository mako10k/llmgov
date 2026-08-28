# ADR-0005 read-only verifier conformance v1

- Status: Conformance candidate; independent review not yet performed
- Date: 2026-08-28
- PERT task: `CONFORMANCE_KIT`
- Accepted package tree: `69cdf2546d1319168dfd3d6f645017c0b97d1e4e`
- Proposal v17 Git basis: `commit:9599c071fffdf964f25aad1ffd538a418840e694`
- Test entry point: `test/adr-conformance-kit-v1.test.mjs`

This record describes the exact evidence produced by the read-only
conformance kit. It does not promote the verifier to a supported API, replace
independent review, record decision-owner acceptance, or authorize write
operations, transition, release, push, pull request, or merge.

## Evidence

- **E-CONF-001:** A read-only replay of the immutable accepted package tree
  returned `status=pass`, ProposalDigest
  `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`,
  universe JCS SHA-256
  `444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee`,
  122 manifest entries, `REVIEW_ATTESTED`, 11 prior reports, raw attempt states
  `RECEIPT_RECORDED, UNUSED, UNUSED`, derived `DECIDED`, and receipt digest
  `1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735`.
- **E-CONF-002:** Exact stored report, attestation, request, assessment, and
  receipt records reproduced every Accepted ADR-0005 domain-separated
  identity. The accepted ADR stored-byte SHA-256 reproduced as
  `c512d0a17caa24207d03eccd1edfd02864e57fd211b68869b722613f5e20deeb`.
- **E-CONF-003:** Reversing only the exact three decision-transition lines
  reconstructed Proposed ADR SHA-256
  `81c6798fe3d2537a8ba28eda2eecaaed8fc4882f6d0afaa32e227770b56aad92`;
  the line comparison found exactly three changed lines.
- **E-CONF-004:** Pass-10 body and report byte hashes reproduced as
  `d0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e`
  and `361c6f22bf2e3280c3ffbe708470600fa2e98cf91edd5993779f38dc1a5b3bff`.
  Its local v2 shape validates and its identity wrapper reproduces
  `8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6`,
  but its substituted prior digest fails lineage exact-set resolution. The
  wrapper is absent from the current prior set, which remains 11 records.
- **E-CONF-005:** Twenty-four mutation fixtures each returned `status=fail`
  and no `DECIDED` conclusion. One additional sequential replay first passed,
  then detected changed request bytes on a fresh replay and failed closed.
- **E-CONF-006:** With `TMPDIR=/tmp`, the complete Node test gate passed 95 of
  95 tests with zero failures, skips, cancellations, or todos on 2026-08-28.
- **E-CONF-007:** Python `jsonschema` Draft 2020-12 meta-validation accepted all
  19 repository schema files on 2026-08-28.

## Claims

- **C-CONF-001 📜✅:** For the preserved Accepted Proposal v17 package, the
  read-only verifier reproduces the exact repository, review, decision, and
  transition identities and derives `DECIDED` without a write.
  - References: E-CONF-001, E-CONF-002, E-CONF-003.
- **C-CONF-002 📜✅:** The persisted pass-10 record remains identifiable exact
  history but does not qualify as a prior ReviewReport because lineage
  exact-set validation fails.
  - References: E-CONF-004.
- **C-CONF-003 📜✅:** Every mutation covered by this kit fails closed and
  produces no authorizing conclusion.
  - References: E-CONF-005, E-CONF-006.
- **C-CONF-004 📜➖:** The candidate has sufficient mechanical evidence to
  enter the separately required independent read-only review. Test success is
  not review evidence or decision-owner acceptance.
  - References: E-CONF-001 through E-CONF-007 and the PERT ordering.

## Adversarial coverage

| Surface | Covered mutations |
| --- | --- |
| Repository basis and enumeration | stale Git basis; selected byte and mode drift; undeclared addition; selected deletion; case collision; symlink substitution |
| Raw records and ADR roots | duplicate snapshot member; ADR heading substitution; mutable-registry mode drift; non-exact transition after-image |
| Review lineage | body drift; stale proposal root; unfaithful attestation; incomplete current prior set; historical body-binding substitution; reviewer/author collision |
| Decision request and assessment | direct proposal-root substitution; packet substitution; response-evidence hash substitution; request-identity substitution |
| Receipt and attempts | assessment-identity substitution; review-identity substitution; unexpected later-attempt presence |
| Recheck | a successful replay followed by changed request bytes and a fresh failing replay |

These fixtures cover the contract's distinct fail-closed surfaces. They
demonstrate behavior for the named mutations only; they do not mathematically
prove protocol completeness, actor authenticity, semantic correctness, or
absence of all implementation defects.

## Actions

- **A-CONF-001 🚀 [実行済み]:** Added immutable-tree golden replay without
  copying the accepted package into a mutable fixture directory.
  - References: C-CONF-001.
- **A-CONF-002 🚀 [実行済み]:** Added pass-10 classification and adversarial
  fail-closed regression cases.
  - References: C-CONF-002, C-CONF-003.
- **A-CONF-003 🚀 [実行済み]:** Recorded the complete gate and its limits in
  this conformance evidence document.
  - References: C-CONF-004.
- **A-CONF-004 🚀 [提案]:** Submit the exact checkpoint candidate to a fresh
  non-authoring independent reviewer. Any material correction invalidates that
  review evidence and requires a fresh full-candidate review.
  - References: C-CONF-004.

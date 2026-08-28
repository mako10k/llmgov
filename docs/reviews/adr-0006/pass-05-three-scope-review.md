# ADR-0006 pass 05 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `8206a8e37388a25df4ddd09ff9e0b752f2693580`
- Candidate tree: `561af740b439da139b74f74bef48dd5e68d3e9b1`
- Candidate ADR byte SHA-256:
  `0135001a18d9aa562fcec46e1fcf0e2dce726f9c1ba8820e854676b11e11a336`
- Candidate size: 1,023 lines / 57,189 bytes
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three different fresh non-authoring Subagents independently verified the same
candidate and performed ADR-internal, related-ADR, and repository-wide
read-only reviews. No reviewer edited repository files or received another
pass-05 reviewer's conclusions. The primary reviewer repeated the commit, tree,
digest, and size check after all three returned.

This report is technical evidence only. It is not decision-owner acceptance or
implementation authority, and it cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `FAIL`

1. **P1 / F-0671:** The manifest reverse-reference rule compares manifest items
   without `record_id` to evidence source items with `record_id`; no
   authenticated allocation or unique projection exists.
2. **P1 / F-0672:** Reservation/completion/abortion bindings are not directly
   equal to the exact declared output bytes used by review readiness and the
   owner chain.
3. **P2 / F-0676:** New digest-bearing arrays use multiple undefined meanings
   of “sorted” rather than one exact comparator and tuple rule.

The reviewer found F-0661 and F-0664 closed, F-0665 closed for policy bindings,
and F-0662/F-0663 only partially closed through F-0671. It did not treat tests
as proof or authority.

### Related ADRs — `PASS`

The related-ADR reviewer reported no P0-P3 finding. It reproduced every exact
candidate identifier and found the non-activating amendment boundary,
ADR-0005 general-gate route, backend/address portability, governance digest
separation, immutable historical records, natural-language owner response,
precedence direction, and ADR-0004 historical status consistent with
ADR-0001 through ADR-0005.

### Repository-wide — `FAIL`

1. **P1 / F-0673:** Eligibility evidence and assessment duplicate proposal,
   lineage, reviewer, and policy subject fields without direct canonical-source
   equality.
2. **P1 / F-0672:** Independently valid live outputs and completion-event
   bindings can identify different body/report/attestation bytes.
3. **P1 / F-0674:** A valid historical v1/v2 report can remain an untyped
   support source because typed indexing is optional, excluding its digest from
   later `prior_report_digests`.
4. **P1 / F-0675:** Repeated governance-domain, authority, and policy IDs lack
   direct canonical-source equality across roots, inventories, lineage records,
   policies, proposals, and eligibility records.
5. **P2 / F-0676:** Several new arrays lack exact uniqueness and Unicode
   code-point/tuple ordering semantics.

The repository reviewer ran `TMPDIR=/tmp node --test` with Node `v25.1.0`:
95 tests passed, with zero failures, skips, cancellations, or todos. Those tests
cover historical v5 behavior and do not resolve the staged v6 findings.

## Integrated verdict

The most severe supported verdict is `FAIL`; reviewer headcount is not a vote.
F-0671 through F-0675 are blocking and require a material successor candidate.
F-0676 is corrected with that candidate because order is identity-bearing.
The related-ADR `PASS` is preserved as a scope-specific result and does not
override either failure.

## Root and escape separation

Root/design mechanisms:

- equality was stated between non-isomorphic item types without an
  authenticated `record_id` source or projection;
- valid event records, filesystem outputs, and owner-chain records were treated
  as linked by co-presence rather than direct identity equality;
- duplicated eligibility and authority subject fields had no complete
  canonical-source matrix;
- source membership and structured historical profile recognition were treated
  as the same operation even though typed recognition remained optional; and
- ordering was specified locally instead of through one reusable identity
  comparator and unique-key contract.

Escape causes:

- executable schemas and tests remain intentionally scoped to historical v5;
  and
- pass-04 review checked the newly added fields but did not compile every
  cross-record projection and direct-source join.

Additional tests improve detection only; they do not correct these producing
mechanisms.

## Claims and actions

- **C-0671 📜❌:** The pass-05 candidate does not yet define one deterministic,
  lossless identity chain from authenticated source history and live review
  outputs through sealed events to the owner decision chain.
  - References: F-0671 through F-0676 and the three verified scope results.
- **C-0672 📜➖:** The amendment/activation separation and related-ADR authority
  boundaries remain supported by the independent related-ADR `PASS`.
  - References: the related-ADR result and the absence of a contrary finding in
    either failing scope.

- **A-0671 🚀 [実行済み]:** Persist pass-05 without changing the reviewed
  candidate.
  - References: C-0671.
- **A-0672 🧪 [提案]:** Add authenticated record IDs and exact projections,
  close live event/output and eligibility/authority equality matrices, require
  structured legacy recognition, and define one order/key primitive; then
  obtain a different fresh full review.
  - References: C-0671, C-0672.
- **A-0673 ⛔ [保留]:** Do not request owner acceptance or implement staged
  profiles until the successor receives no blocking finding.
  - References: C-0671.

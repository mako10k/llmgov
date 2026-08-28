# ADR-0006 pass 08 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `14cd160a2e7d826a80aad12c993a926937fdd317`
- Candidate tree: `6837a06565a54dd2e5e4919f55d61c17fc6de55d`
- Candidate blob: `095b5e7854f5da0c1c3b7991960e65c1caf3376d`
- Candidate ADR byte SHA-256:
  `36cfa73a3556cc283d8d0076529498968e7c6e5b3ba88075d500c02b6c35091f`
- Candidate size: 1,422 lines / 85,638 bytes
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three different fresh non-authoring Subagents independently reproduced the
same candidate and performed ADR-internal, related-ADR, and repository-wide
read-only reviews. They did not edit repository files or receive another
pass-08 reviewer's conclusions. The primary reviewer repeated all identifiers
after the results returned.

This report is technical evidence only. It is not owner acceptance or
implementation authority and cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `FAIL`

1. **P1 / F-0701:** The universal portable-key rule applies to every `*_id`,
   but required `added_lineage_id` and `legacy_identity_mapping_id` variants
   use JSON null. A null has no Unicode scalar sequence, so the required
   registry states are unsatisfiable without an undeclared exception.

No other P0-P3 finding was reported in this scope.

### Related ADRs — `PASS`

No P0-P3 finding was reported. The reviewer independently confirmed the
non-activating ADR-0005 amendment route, ADR-0001 backend/address portability,
ADR-0003 primitive reuse, complete Phase B equality on the reviewed axes,
legacy/current metadata split, exact ADR-0001 through ADR-0003 boundary set,
and preservation of ADR-0001 through ADR-0005 outcomes.

### Repository-wide — `FAIL`

1. **P1 / F-0702:** The authenticated registry head is not directly
   freshness-bound to the current Universe v6 repository snapshot. A stale but
   authenticated head can omit a later review file that appears in the current
   universe.
2. **P1 / F-0703:** A `SOURCE_REFRESH` can add or reclassify a
   `lineage-review` or `lineage-support` file without bidirectionally joining it
   to an immutable lineage-seal event. Reviewer freshness can therefore omit a
   correctly classified post-genesis review.
3. **P2 / F-0704:** One-key/one-byte identity is explicit only for `record_id`,
   although the contract resolves other portable IDs and keys. Reusing an
   allocation, source-generation, mapping, manifest, or other key for different
   bytes is not explicitly invalid.
4. **P2 / F-0705:** The canonical-source matrix omits direct rows for
   `derived_prior_reviewer_ids`, `prior_report_digests`, the complete freshness
   object, `scope_complete`, and `blocking_finding_count`, while declaring that
   no implicit shared-field rule exists.

The reviewer inspected all six ADRs, index, approvals, review history, schemas,
scripts, tests, and all 168 non-`.git` regular files. On Node `v25.1.0`,
`TMPDIR=/tmp node --test` passed 95/95 and
`TMPDIR=/tmp node --test test/*.test.mjs` passed 93/93 with no failure, skip,
cancellation, or todo. Those commands are historical v5 evidence only and do
not exercise the staged v6 findings.

## Integrated verdict

The most severe supported verdict is `FAIL`; reviewer headcount is not a vote.
F-0701 through F-0705 require a material successor candidate and a different
fresh full review.

## Root and escape separation

Root/design mechanisms:

- the portable-key axiom did not model its own nullable discriminated variants;
- registry authenticity and registry freshness were treated as the same fact;
- immutable genesis coverage was not extended with an exact source-refresh to
  seal-event join;
- portable resolution identity was specialized to `record_id`; and
- the declared exhaustive equality matrix did not enumerate all derived and
  report-to-attestation values.

Escape causes:

- prior correction replay covered lineage addition but not a stale current
  head or a post-genesis review-file addition; and
- executable schemas and tests remain v5-only and therefore cannot detect
  staged v6 contract gaps.

Tests or additional review gates improve detection only; they do not repair
these producing mechanisms.

## Claims and actions

- **C-0701 📜❌:** The pass-08 candidate closes pass-07's growth, legacy
  identity, and boundary findings on their stated axes, but is not yet a closed
  current-snapshot lineage contract.
  - References: F-0701 through F-0705 and all three scope results.
- **C-0702 📜✅:** The related-ADR reviewer found no conflict with ADR-0001,
  ADR-0003, or ADR-0005 on the reviewed axes.
  - References: related-ADR result.

- **A-0701 🚀 [実行済み]:** Persist pass-08 without changing the reviewed
  candidate.
  - References: C-0701.
- **A-0702 🧪 [提案]:** Close nullable key variants, bind the current registry
  source directly to Universe v6, join every refresh classification delta to
  lineage events, generalize portable-key immutability, and enumerate the
  missing matrix rows; then obtain a different fresh full review.
  - References: C-0701, C-0702.
- **A-0703 ⛔ [保留]:** Do not request owner acceptance or implement staged
  profiles until the successor receives no blocking finding.
  - References: C-0701.

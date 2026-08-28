# ADR-0006 pass 04 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `46bdcc94afd41257576a56d07f941723ee28741b`
- Candidate tree: `4d6fe6bcc4ca702b0d2d83015a35791b4e89f55e`
- Candidate ADR byte SHA-256:
  `344a5e2df7fc3f03532324b8a2f143d59b5176976895a0cc148aae72067426b1`
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three different fresh non-authoring Subagents independently verified the same
candidate and performed ADR-internal, related-ADR, and repository-wide
read-only reviews. No reviewer edited repository files or received another
pass-04 reviewer's conclusions. The primary reviewer repeated the identifier
check after all three returned.

This report is technical evidence only. It is not decision-owner acceptance or
implementation authority, and it cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `FAIL`

1. **P1 / F-0661:** The direct equality matrix names
   `prior_lineage_seal_digest` in a closed reservation event that cannot contain
   that member; the actual locator is the reservation seal's
   `previous_seal_digest`.
2. **P1 / F-0662:** Manifest `event_ids` need not resolve to actual
   `ordered_legacy_events`, so a classified review/support file can disappear
   through a dangling reference.
3. **P1 / F-0663:** A structured historical report or attestation can be bound
   into an event with different proposal, reviewer, report, or body identity
   because no direct legacy equality matrix exists.

No P0, P2, or P3 finding was reported. The reviewer found the staged read-only
versus future-write/activation separation coherent.

### Related ADRs — `PASS`

The related-ADR reviewer reported no P0-P3 finding. It found the staged
non-authorizing boundary valid, ADR-0005 general-gate route correct, ADR-0001
portability and ADR-0003 profile separation preserved, full-domain inventory
non-candidate-selected, and decision precedence direction exact.

### Repository-wide — `FAIL`

1. **P1 / F-0664:** Owner assessment v3 adds nine lineage/root members, but the
   matrix also requires direct `review_report_digest` and
   `review_persistence_attestation_digest`; inherited assessment v2 contains
   neither, making the closed v3 schema unsatisfiable.
2. **P2 / F-0665:** Authority-root `policy_bindings` does not specify its sort
   key or prohibit duplicate `policy_id` values with different digests.

The repository reviewer independently confirmed F-0662. It ran both historical
test discovery commands: 95/95 and 93/93 passed with no failures, skips,
cancellations, or todos. Those results remain v5 regression evidence only.

## Integrated verdict

The most severe supported verdict is `FAIL`; reviewer headcount is not a vote.
F-0661 through F-0664 are blocking and require a material successor candidate
and different fresh three-scope review. F-0665 is corrected with the same
candidate because it changes identity-bearing deterministic semantics.

## Root and escape separation

Root/design mechanisms:

- a logical transition name is used where a concrete closed-record locator is
  required;
- event-to-source equality is not closed in the reverse source-to-event
  direction;
- duplicated historical identity fields have no canonical-source equality;
- the successor assessment member inventory and cross-phase matrix were edited
  independently; and
- an identity-bearing object set lacks an exact key/comparator contract.

Escape causes:

- executable schemas and tests remain scoped to historical v5; and
- earlier closure review did not cross-compile every matrix locator or exercise
  dangling legacy event references.

Tests alone would improve detection but would not correct these source
mechanisms.

## Claims and actions

- **C-0661 📜❌:** The pass-04 candidate remains unsatisfiable at two matrix
  points and permits incomplete legacy-history construction.
  - References: F-0661 through F-0665 and the three verified scope results.
- **C-0662 📜➖:** The read-only/activation separation is supported by the
  related-ADR PASS and was not challenged by either failing scope.
  - References: all three pass-04 scope reports.

- **A-0661 🚀 [実行済み]:** Persist pass-04 without changing the reviewed
  candidate.
  - References: C-0661.
- **A-0662 🧪 [提案]:** Correct the exact matrix locators/member sets,
  bidirectional legacy graph closure, structured legacy equalities, and policy
  sort/key rules, then obtain a different fresh full review.
  - References: C-0661, C-0662.
- **A-0663 ⛔ [保留]:** Do not request owner acceptance or implement staged
  profiles until the successor receives no blocking finding.
  - References: C-0661.

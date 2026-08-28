# ADR-0006 pass 01 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `98b26c9c8629588dabed7071fed6780ac30c9636`
- Candidate tree: `39b7db932a1b6941ee18570966b175ce548749a6`
- Candidate ADR byte SHA-256:
  `10c51f4c0db47096bf5b05bd77d539912b456983a93dd82416babd78dd9af0b4`
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three fresh non-authoring Subagents independently verified the same candidate
identifiers and performed ADR-internal, related-ADR, and repository-wide
read-only reviews. The primary reviewer repeated the identifier check after all
three returned. No reviewer edited repository files or received another
reviewer's conclusions.

This report is technical evidence only. It is not decision-owner acceptance or
implementation authority, and it cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `FAIL`

1. **P1 / F-0601:** The body phrase “This Proposed ADR” remains outside the
   three transition fields and violates the candidate's own phase-neutrality
   invariant.
2. **P1 / F-0602:** The currently selected set and self-declared report schemas
   are used as both evidence universe and completeness witness. Deletion,
   selected-set omission, or schema reclassification can erase the fact needed
   to detect a missing historical report; “earlier” is not ordered exactly.
3. **P1 / F-0603:** A candidate-selected eligibility policy is digest-bound but
   not independently anchored. A self-issued policy and assessment can satisfy
   structural equality without approval-ready authority.

### Related ADRs — `PASS_WITH_FINDINGS`

1. **P2 / F-0604:** Frozen `Supersedes` and `Superseded by` metadata can
   disagree with a later ADR and mutable index, but current precedence is not
   assigned to one authoritative representation.
2. **P2 / F-0605:** “Activation” is not bound to an exact accepted transition,
   receipt, or time, leaving in-flight v5 attempts and changed retries
   ambiguous.
3. **P3 / F-0606:** C-0504 and C-0507 use evidence of former defects as if it
   directly proved the proposed correction sufficient.
4. **Question / F-0607:** ADR-number-only lineage may collide when records from
   multiple governance domains or repositories coexist.

### Repository-wide — `FAIL`

1. **P1 / F-0608:** The governance digest profile does not define exact wrapper
   schema IDs, wrapped member names, and preimages for all eight current record
   profiles and both new eligibility records.
2. **P1 / F-0609:** Universe v6 does not define a complete v5 delta, new
   exclusion binding, or exact four-output create-only state machine and failed
   output recovery.
3. **P1 / F-0610:** Role-independent discovery does not enumerate recognized
   report and snapshot schemas, exact snapshot identity validation, unknown
   schema behavior, proposal ordering, or deterministic resource bounds.
4. **P1 / F-0611:** The eligibility policy names two required evidence kinds,
   but the opaque evidence blob has no closed per-kind manifest. Structure
   cannot prove exact required-kind coverage.

The repository-wide reviewer ran `TMPDIR=/tmp node --test` with Node v25.1.0:
95 passed, 0 failed, skipped, cancelled, or todo. Those tests validate the
historical v5 candidate and do not resolve the specification findings.

## Integrated verdict

The most severe supported verdict is `FAIL`; reviewer headcount is not a vote.
All P1 findings require a material successor candidate and a different fresh
three-scope review.

## Root and escape separation

Root/design mechanisms:

- duplicated current-state prose outside the transition fields;
- candidate-controlled evidence serving as its own completeness and authority
  root;
- missing domain, inventory, ordering, identity-preimage, state-machine, and
  evidence-coverage contracts.

Escape causes:

- historical v5 tests do not exercise the proposed v6 contracts; and
- pass-01 author self-review did not expose all closure gaps before delegation.

Adding tests alone would address only escape detection, not the source
mechanisms.

## Claims and actions

- **C-0601 📜❌:** The pass-01 ADR-0006 candidate is not internally closed
  or deterministically implementable.
  - References: F-0601 through F-0611 and the three verified scope results.
- **C-0602 📜➖:** Every supported correction changes material candidate
  bytes and invalidates pass-01 for readiness.
  - References: C-0601 and the exact candidate binding above.

- **A-0601 🚀 [実行済み]:** Persist pass-01 without changing the
  reviewed candidate.
  - References: C-0601.
- **A-0602 🧪 [提案]:** Create a phase-neutral pass-02 candidate with an
  external accepted-policy anchor, append-only lineage seal, exact profile
  identities, closed state machine, schema recognition, resource bounds, and
  evidence-kind manifest.
  - References: C-0601, C-0602.
- **A-0603 ⛔ [保留]:** Do not request owner acceptance or implement the
  proposed profiles until a fresh exact pass returns no blocking finding.
  - References: C-0601, C-0602.

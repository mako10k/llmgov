# ADR-0006 pass 02 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `9fffaef0fee4adf8fe668217c4a0d67d45297a1c`
- Candidate tree: `9be32d8fd6d11ab67a99f61b0596d5c48642208a`
- Candidate ADR byte SHA-256:
  `00b2bd5ab006a2a6fd73bebb453ad9483a712be452814867e2f0d9c9039e52e2`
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

1. **P1 / F-0621:** The universal two-member identity-wrapper rule conflicts
   with the direct three-member `lineage_id` preimage.
2. **P1 / F-0622:** `attempt_id` is simultaneously a unique event key and the
   apparent reservation/completion correlation key. Normal completion either
   violates uniqueness or is not linked to its reservation.
3. **P1 / F-0623:** Historical identity-bearing records are required, while
   the closed `digest_profile` vocabulary admits only current profiles.
4. **P1 / F-0624:** Activation does not give ADR-0006's prior-contract approval
   receipt an exact schema/profile, resolvable record ID, and equality rule.
5. **P2 / F-0625:** The unidentified-reviewer sentinel is ambiguous when one
   legacy event contains more than one record binding.

### Related ADRs — `FAIL`

1. **P1 / F-0626:** ADR-0006 invokes the ADR-0005 *bootstrap*, but ADR-0005
   limits that exception to ADR-0005's own transition. This route cannot
   authorize ADR-0006.
2. **P1 / F-0627:** An append-only successor protects only the supplied genesis.
   “All known” legacy artifacts, ADR-only legacy domain mapping, and no closed
   discovery manifest leave generation-zero completeness open to omission.
3. **P2 / F-0628:** Identity-bearing `policy_id`, `record_id`, and similar
   fields are not explicitly portable governance keys, so backend migration can
   change governance digests contrary to ADR-0001.
4. **P2 / F-0629:** The correction hold names one prohibited operation but does
   not close assessment, receipt, and transition behavior for every in-flight
   ADR-0005 v5 state.
5. **P2 / F-0630:** “Newest Accepted ADR” is not an exact precedence order for
   branches, ties, cycles, or conflicting successors.

### Repository-wide — `FAIL`

1. **P1 / F-0631:** Activation binds neither a resolvable prior-contract
   approval receipt nor an exact owner-decision chain for the separately
   accepted implementation candidate.
2. **P1 / F-0632:** Genesis completeness lacks a closed accepted manifest, and
   outputs created after reservation can disappear when completion fails
   because no sealed failure/abandonment event binds them.
3. **P1 / F-0633:** Attempt correlation and recovery are incomplete, including
   evidence/assessment/reservation partial writes and head compare-and-set
   failure before an authenticated reservation becomes current.
4. **P1 / F-0634:** Historical reports, attestations, snapshots, bodies, and
   failure bytes lack one closed role/schema/profile/validator mapping.
5. **P2 / F-0635:** Attestation v3 inherits v2 while ReviewReport v3 replaces
   the freshness shape; the attestation's exact freshness member and equality
   rule are therefore ambiguous.

The repository-wide reviewer ran `TMPDIR=/tmp node --test`: 95 passed, 0
failed, skipped, cancelled, or todo. Those tests validate historical v5
behavior and do not resolve the proposed v6 specification findings.

## Integrated verdict

The most severe supported verdict is `FAIL`; reviewer headcount is not a vote.
All P1 findings require a material successor candidate and a different fresh
three-scope review.

## Scope disagreement preserved

The internal and repository scopes describe ADR-0006's approval receipt as an
under-bound prior-contract object. The related-ADR scope additionally finds
that calling this route the ADR-0005 *bootstrap* is itself unauthorized because
that bootstrap was explicitly self-limited to ADR-0005. The successor must
resolve both findings: use the general Accepted ADR-0005 v5 gate and bind the
exact v5 decision chain; it must not merely add fields to the invalid bootstrap
reference.

## Root and escape separation

Root/design mechanisms:

- one identifier is assigned incompatible preimages and one attempt identifier
  incompatible event/key roles;
- authenticated successor linkage is mistaken for proof that genesis imported
  a closed historical universe;
- approval, activation, failure, historical-profile, recovery, precedence, and
  backend-portability facts remain prose or partial bindings instead of closed
  records and state transitions; and
- inherited v2/v3 shapes are changed without fixing the complete successor
  member set and equality contract.

Escape causes:

- historical v5 tests do not instantiate the proposed v6 contracts; and
- pass-02 author self-review did not expose all cross-ADR and partial-failure
  closure gaps before delegation.

Adding tests or another review gate alone would improve detection, but would
not correct the source mechanisms above.

## Claims and actions

- **C-0621 📜❌:** The pass-02 ADR-0006 candidate is not internally closed,
  authorized by its stated decision route, or deterministically implementable.
  - References: F-0621 through F-0635 and the three verified scope results.
- **C-0622 📜➖:** Every supported correction changes material candidate
  bytes and invalidates pass-02 for readiness.
  - References: C-0621 and the exact candidate binding above.

- **A-0621 🚀 [実行済み]:** Persist pass-02 without changing the reviewed
  candidate.
  - References: C-0621.
- **A-0622 🧪 [提案]:** Create a pass-03 candidate with exact lineage and
  event identities, a closed legacy-genesis manifest, sealed failure events,
  enumerated historical profiles, portable keys, complete recovery, exact
  precedence and hold state machines, and resolvable owner-decision bindings.
  - References: C-0621, C-0622.
- **A-0623 ⛔ [保留]:** Do not request owner acceptance or implement the
  proposed profiles until a fresh exact pass returns no blocking finding.
  - References: C-0621, C-0622.

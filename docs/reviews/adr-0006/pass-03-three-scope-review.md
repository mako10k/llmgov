# ADR-0006 pass 03 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `e286187ac52690ef3db986f61bad94c0a4e0c014`
- Candidate tree: `a6074214689c4b6e75ff7f227662c5868a1b74eb`
- Candidate ADR byte SHA-256:
  `6e9c8a92a16c1c5a82936a6f117a87dc7629c700f749574c147c6913e0c6b797`
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three different fresh non-authoring Subagents independently verified the same
candidate identifiers and performed ADR-internal, related-ADR, and
repository-wide read-only reviews. The primary reviewer repeated the identifier
check after all three returned. No reviewer edited repository files or received
another pass-03 reviewer's conclusions.

This report is technical evidence only. It is not decision-owner acceptance or
implementation authority, and it cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `FAIL`

1. **P1 / F-0641:** `legacy-evidence-set` is assigned both raw-byte and
   structured wrapper identity.
2. **P1 / F-0642:** Lineage-local sequence-derived event IDs are declared
   globally unique and necessarily collide across lineages.
3. **P1 / F-0643:** Candidate-selected discovery roots and equal-but-supplied
   activation arrays do not establish the complete lineage or file universe;
   generation zero also lacks closed body-only identities and an exact
   `LEGACY_REVIEW`-only kind rule.
4. **P1 / F-0644:** `REVIEW_ABORTED` is not an accepted raw state and cannot
   represent cancellation before any post-reservation output exists.
5. **P1 / F-0645:** A terminal-seal compare-and-set failure consumes the sole
   create-only path, while successor-path selection is forbidden until a
   terminal is already authenticated.
6. **P1 / F-0646:** One-shot activation plus an indefinite correction hold has
   no partial-write, ambiguous/denied, abandonment, retry, or recovery route.
7. **P1 / F-0647:** The implementation review record does not structurally bind
   non-authorship, fresh lineage, reviewer authentication, or persistence.
8. **P2 / F-0648:** The exact activation `profile_ids` union omits named
   operational profiles.

### Related ADRs — `FAIL`

1. **P1 / F-0649:** The activation owner decision has no exact request,
   deterministic packet, or request-to-response binding.
2. **P1 / F-0650:** Complete source enumeration is filtered through
   manifest-selected roots, so files outside those roots escape classification.
3. **P1 / F-0651:** Precedence defines successor-to-predecessor edges but uses
   directionally ambiguous “reachable” selection language.

The related reviewer independently confirmed F-0641, F-0647, and F-0648.

### Repository-wide — `FAIL`

1. **P1 / F-0652:** Activation requires decision `result=OK`, activation
   `result=ACTIVE`, and all shared members byte-equal; that is unsatisfiable.
2. **P1 / F-0653:** A v4 receipt has only digests and paths, not portable keys
   for the complete v5 snapshot/universe/review/request/assessment replay chain.
3. **P1 / F-0654:** Legacy support-file cardinality exceeds the bounded event
   role vocabulary and lacks one exact evidence-set-to-source mapping.

The repository reviewer independently confirmed F-0642 through F-0645 and
F-0648. It additionally recorded P2 that the current report-to-receipt equality
contract should enumerate canonical sources per phase, and that authority for
post-activation generation-zero installation remains undefined.

The repository-wide reviewer ran both test discovery commands:

- `TMPDIR=/tmp node --test`: 95 passed;
- `TMPDIR=/tmp node --test test/*.test.mjs`: 93 passed.

There were no failures, skips, cancellations, or todos. The executable surfaces
remain historical ADR-0005 profiles, so these results do not resolve the
proposed contract defects.

## Integrated verdict

The most severe supported verdict is `FAIL`; reviewer headcount is not a vote.
All P1 findings require a material successor candidate and a different fresh
three-scope review.

## Scope disagreement preserved

The ADR-internal reviewer considered the Accepted-decision DAG sufficient for
pass-02 F-0630, while the related-ADR reviewer found the new reachability phrase
directionally ambiguous. The integrated result retains the latter as F-0651;
an exact graph predicate is required rather than treating the more favorable
scope as a vote.

The internal reviewer treated the prior v5 receipt binding as substantially
closed, while the repository reviewer showed that repository schemas do not
provide portable resolution from that receipt to the complete v5 chain. F-0653
therefore remains blocking.

## Root and escape separation

Root/design mechanisms:

- incompatible values are placed under universal equality and incompatible
  digest profiles under one binding role;
- complete per-item manifests are mistaken for proof that the supplied item,
  lineage, or root set is itself complete;
- owner and reviewer semantics are recorded without exact request,
  eligibility, authentication, readback, and chain-resolution records;
- create-only terminal and activation workflows omit failure states and fresh
  immutable retry paths; and
- graph edge direction, profile inventory, and cross-phase equality remain
  prose instead of exact predicates or tables.

Escape causes:

- executable validation remains scoped to historical v5 contracts; and
- pass-03 author self-review did not expose these cross-record contradictions
  before independent delegation.

Tests and review improve detection but do not repair these source mechanisms.

## Claims and actions

- **C-0641 📜❌:** The pass-03 ADR-0006 candidate is neither internally
  satisfiable nor deterministically recoverable or authority-complete.
  - References: F-0641 through F-0654 and the three verified scope results.
- **C-0642 📜➖:** Every supported correction changes material candidate
  bytes and invalidates pass-03 for readiness.
  - References: C-0641 and the exact candidate binding above.

- **A-0641 🚀 [実行済み]:** Persist pass-03 without changing the reviewed
  candidate.
  - References: C-0641.
- **A-0642 🧪 [提案]:** Create a pass-04 candidate with a complete lineage
  inventory, exact v5 chain manifest, exact activation request/assessment,
  authenticated implementation-review eligibility and attestation, one
  evidence-set identity, lineage-scoped event IDs, retryable terminal and
  activation attempts, an operational-profile allow-list, an exact precedence
  predicate, and a per-phase equality matrix.
  - References: C-0641, C-0642.
- **A-0643 ⛔ [保留]:** Do not request owner acceptance or implement the
  proposed profiles until a fresh exact pass returns no blocking finding.
  - References: C-0641, C-0642.

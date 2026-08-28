# ADR-0006 pass 09 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `a632edd0d75a8a45f32805850320abda754b2ec4`
- Candidate tree: `2b34e70ffa46fe9295d435cb4cf451ac23cdbfe4`
- Candidate blob: `27fe4de756dc48d83cf8bce5db71756a36efe48f`
- Candidate ADR byte SHA-256:
  `87e98b614f3b84e47fbcdeda8e398af95f7281ffe90c7196061e23543d18f5b0`
- Candidate size: 1,564 lines / 96,249 bytes
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three different fresh non-authoring Subagents independently reproduced the
same candidate and performed ADR-internal, related-ADR, and repository-wide
read-only reviews. They did not edit repository files or receive another
pass-09 reviewer's conclusions.

This report is technical evidence only. It is not owner acceptance or
implementation authority and cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `PASS`

No P0-P3 finding was reported. The reviewer explicitly replayed nullable-ID,
stale-head, post-genesis review-file, typed-key-reuse, and report/attestation
substitution attacks.

### Related ADRs — `PASS`

No P0-P3 finding was reported. The reviewer reproduced ADR-0005's accepted v17
chain and confirmed the non-activating amendment route, ADR-0001 portability,
ADR-0003 primitive boundary, mutable-registry exclusion, historical profiles,
legacy boundary admission, and preservation of prior outcomes.

### Repository-wide — `FAIL`

1. **P1 / F-0711:** The successor-snapshot rule requires prior owner request,
   assessment, and receipt outputs to enter the next registry classification
   and seal-event join, but the closed seal kinds and repository-source
   projection contain only legacy and current review lifecycle outputs. The
   owner-decision profiles have no event kind or binding projection. After any
   owner output exists, a later material proposal therefore cannot classify it
   as joined review/support evidence, while `unresolved` fails closed.

The repository reviewer inspected all 169 Git files, six ADRs, indexes,
approvals, review history, 19 schemas, scripts, the active PERT plan, and nine
test modules. On Node `v25.1.0`, `TMPDIR=/tmp node --test` passed 95/95. That
command is historical v5 evidence only and does not exercise F-0711.

## Integrated verdict

The supported P1 makes the integrated result `FAIL`; reviewer headcount is not
a vote. F-0711 requires a material successor candidate and a different fresh
full review.

## Root and escape separation

Root/design mechanism:

- the registry refresh rule covers both review and owner-decision lifecycle
  outputs, while the closed append-only lineage event model represents only the
  review lifecycle.

Escape cause:

- executable schemas and tests remain v5-only and do not construct a successor
  proposal after v6 owner-decision files exist.

A test alone would improve detection but would not create the missing immutable
decision-output identity.

## Claims and actions

- **C-0711 📜❌:** The pass-09 candidate closes F-0701 through F-0705 on their
  reviewed axes but cannot represent prior owner-decision outputs in a later
  registry snapshot.
  - References: F-0711 and all three scope results.

- **A-0711 🚀 [実行済み]:** Persist pass-09 without changing the reviewed
  candidate.
  - References: C-0711.
- **A-0712 🧪 [提案]:** Allocate portable IDs for decision outputs and add
  exact recorded/aborted decision terminal events, source projections, and
  successor recognition without adding decision actors to the reviewer set;
  then obtain a different fresh full review.
  - References: C-0711.
- **A-0713 ⛔ [保留]:** Do not request owner acceptance or implement staged
  profiles until the successor receives no blocking finding.
  - References: C-0711.

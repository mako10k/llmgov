# ADR-0005 read-only MVP independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- PERT task: `READ_ONLY_INDEPENDENT_REVIEW`
- Candidate commit: `3216915c34240089da30ff630d68b9efcda0c574`
- Candidate tree: `7674c642a404cbf2c3666ffbf38578302e69d73e`
- Target ADR: `docs/adr/0005-independent-pre-approval-review-gate.md`
- Target ADR byte SHA-256:
  `c512d0a17caa24207d03eccd1edfd02864e57fd211b68869b722613f5e20deeb`

This is read-only technical review evidence for the exact candidate above. It
does not change ADR status, record decision-owner acceptance, authorize a
correction, complete the PERT review task, or authorize push, pull request,
merge, release, deployment, or any write workflow.

## Evidence

- **E-ROREV-001:** Before delegation and after all reviewers returned, the
  primary reviewer reproduced the candidate commit, tree, and target ADR byte
  SHA-256 shown above.
- **E-ROREV-002:** Three non-authoring Subagents independently verified the
  same identifiers before reviewing. They did not receive one another's
  conclusions and did not edit repository files.
- **E-ROREV-003:** The ADR-internal reviewer returned `FAIL` after reading all
  1,436 target ADR lines. It reported two P1 findings and one P2 finding.
- **E-ROREV-004:** The related-ADR reviewer returned `PASS_WITH_FINDINGS` after
  checking ADR-0001 through ADR-0005 and the ADR index. It reported three P2
  findings and no P0 or P1 finding.
- **E-ROREV-005:** The repository-wide reviewer returned `FAIL` after checking
  the full three-commit candidate, schemas, scripts, records, tests, process
  evidence, and PERT boundary. It reported two P1 findings and one P2 finding.
- **E-ROREV-006:** The repository-wide reviewer performed two coherent
  in-memory replays. One changed a selected historical BLOCKED ReviewReport's
  author-assigned role and removed its current digest; another omitted a known
  prior reviewer ID and reused that reviewer for the current report. In both
  cases `verifyCommonPreDecision` returned `status=pass` with the affected
  identities consistently recomputed.
- **E-ROREV-007:** Primary source readback confirmed that
  `discoverPriorReportDigests` limits discovery to two author-assigned roles at
  `scripts/adr-repository-verifier-v1.mjs:675-680` and returns only records
  found through that filter at lines 766-769. Freshness checks use only the
  snapshot-provided author and prior-reviewer arrays at lines 562-590.
- **E-ROREV-008:** The ADR requires exact discovery of every earlier closed
  ReviewReport in selected dependencies at
  `docs/adr/0005-independent-pre-approval-review-gate.md:564-572`, and requires
  prior reviewer coverage at lines 317-324.
- **E-ROREV-009:** The repository-wide reviewer reported that an explicit test
  glob produced 93 passing tests although the conformance record states 95.
  Primary replay resolved the apparent discrepancy: `TMPDIR=/tmp node --test`
  produced 95 passing tests, while `TMPDIR=/tmp node --test test/*.test.mjs`
  produced 93. The conformance record does not state which command defines the
  complete gate.

## Separate scope results

### ADR-internal review — `FAIL`

1. **P1:** The Accepted after-image still states in present tense that the
   prerequisite fresh review, owner decision, and Accepted transition remain
   outstanding. Evidence: target ADR lines 4, 16-17, 1105-1111, 1387-1388,
   1414-1415, and 1425-1436.
2. **P1:** Freshness and prior-report exact-set rules do not define an
   independently reproducible, closed construction for complete authorship or
   same-lineage membership. Evidence: lines 225-228, 246-250, 290-324, and
   558-570.
3. **P2:** The universe profile says to enumerate every filesystem entry, but
   its manifest can represent only regular-file byte hashes and modes. Evidence:
   lines 330-343 and 465-469.

The reviewer identified the three-line-only transition combined with
state-dependent body prose, and missing identity and membership semantics, as
source-design mechanisms. It did not substitute missing tests or review gaps
for those mechanisms.

### Related-ADR review — `PASS_WITH_FINDINGS`

1. **P2:** Accepted status and the ADR index conflict with unmarked
   pre-transition assertions still present in the target. This overlaps the
   ADR-internal P1 lifecycle finding; the reviewers disagreed on severity.
2. **P2:** ADR-0005 says ProposalDigest is computed "using ADR-0003", while
   ADR-0003's named accepted profile is scoped to normalized Rule and RuleBundle
   identities. Evidence: ADR-0005 lines 246-250, 293-298, and 485-497; ADR-0003
   lines 49-72 and 74-104.
3. **P2:** ADR-0005 does not state whether its repository-wide gate is
   prospective, retroactive, or governs later amendment or supersession of
   ADR-0001 through ADR-0004. Evidence: ADR-0005 lines 192-197, 254-258, and
   307-315; the legacy ADR headers and ADR index.

The reviewer found ADR-0004 consistently Rejected and historical, and did not
find another precedence conflict among ADR-0001 through ADR-0005.

### Repository-wide review — `FAIL`

1. **P1:** A selected valid historical BLOCKED report can be hidden from the
   exact prior set by changing its author-assigned role. The verifier treats
   two roles as the discovery boundary instead of scanning every selected
   dependency. Evidence: E-ROREV-006 through E-ROREV-008.
2. **P1:** A prior reviewer can be omitted from the author-provided lineage
   array and reused for the current report. The verifier does not reconcile the
   array against reviewer IDs in selected historical reports. Evidence:
   E-ROREV-006 through E-ROREV-008.
3. **P2, disputed:** The reviewer reported that the recorded 95-test count did
   not match an explicit-glob run. Primary replay found that both counts are
   correct for different Node discovery commands. The supported narrower
   finding is that the evidence record omits the exact gate command, reducing
   reproducibility; the claim that 95 is itself stale is not supported.

The reviewer separately identified the author-controlled discovery and
freshness boundary as the source mechanism, and missing adversarial cases as
the escape cause.

## Integrated findings

The integrated verdict is the most severe supported verdict, not a vote:
`FAIL`.

1. **P1 / F-ROREV-001:** The Accepted ADR after-image is internally
   contradictory because a three-line-only transition preserved present-tense
   Proposed-state requirements. Supported independently by the ADR-internal and
   related-ADR reviews.
2. **P1 / F-ROREV-002:** The ADR does not close same-lineage and complete
   authorship derivation. This permits different implementations to select
   different historical universes and weakens exact-set and freshness claims.
3. **P1 / F-ROREV-003:** The implementation concretely permits a still-selected
   historical BLOCKED report to disappear from the prior set through role
   reassignment.
4. **P1 / F-ROREV-004:** The implementation concretely permits reuse of a known
   prior reviewer after omission from the asserted prior-reviewer array.
5. **P2 / F-ROREV-005:** Filesystem traversal and regular-file manifest
   membership are not stated as separate sets.
6. **P2 / F-ROREV-006:** The relationship between the generic RFC 8785/SHA-256
   primitive and ADR-0003's Rule/Bundle-specific profile is ambiguous for
   governance records.
7. **P2 / F-ROREV-007:** Applicability to legacy ADRs and their future amendment
   or supersession is unspecified.
8. **P3 / F-ROREV-008:** The conformance record should bind its 95-test evidence
   to the exact `TMPDIR=/tmp node --test` command.

## Claims

- **C-ROREV-001 📜❌:** The exact read-only MVP candidate does not pass
  independent review because supported P1 design and implementation mechanisms
  can contradict current authority state, omit a historical blocking report,
  or reuse a prior reviewer.
  - References: E-ROREV-001 through E-ROREV-008 and F-ROREV-001 through
    F-ROREV-004.
- **C-ROREV-002 📜➖:** Correcting any P1 finding changes material
  candidate semantics or implementation behavior and therefore invalidates
  this review for a successor candidate.
  - References: C-ROREV-001 and the candidate binding above.
- **C-ROREV-003 📜➖:** This review cannot satisfy the
  `READ_ONLY_REVIEWED` milestone or support a request for decision-owner
  acceptance.
  - References: C-ROREV-001, C-ROREV-002, and the PERT gate ordering.

## Actions

- **A-ROREV-001 🚀 [実行済み]:** Persist this exact candidate-bound
  three-scope review without changing the reviewed candidate.
  - References: C-ROREV-001.
- **A-ROREV-002 ⛔ [保留]:** Keep `READ_ONLY_INDEPENDENT_REVIEW` active; do
  not record `READ_ONLY_REVIEWED` and do not request owner acceptance.
  - References: C-ROREV-001, C-ROREV-003.
- **A-ROREV-003 ⛔ [提案]:** Define a successor correction that closes
  status-phase wording, lineage and authorship derivation, selected-dependency
  discovery, reviewer reconciliation, universe membership, digest-profile
  terminology, and legacy applicability. Then implement and rerun conformance.
  - References: C-ROREV-001, C-ROREV-002.
- **A-ROREV-004 ⛔ [提案]:** Submit the complete corrected candidate to
  different fresh reviewers. Do not retarget this report.
  - References: C-ROREV-002.

## Unresolved questions

- Should the current Accepted ADR be corrected through a governed amendment or
  superseded by a new ADR?
- What repository evidence is authoritative for complete author IDs and
  same-lineage membership?
- Is the ADR-0005 gate prospective only, and what transition applies when a
  legacy ADR is amended or superseded?

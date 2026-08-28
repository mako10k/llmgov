# ADR-0005: Require independently bound review before owner approval

- ADR ID: ADR-0005
- Status: Accepted
- Date: 2026-08-26
- Decision Owner: Repository owner
- Decision Owner ID: repository-owner
- Related Claims: C-0401, C-0402, C-0403, C-0404, C-0405, C-0406,
  C-0407, C-0408, C-0409, C-0414, C-0415, C-0416, C-0417, C-0418,
  C-0419, C-0420, C-0421, C-0422, C-0423, C-0424, C-0425, C-0426,
  C-0427, C-0428, C-0429, C-0430
- Related Evidence: E-0401, E-0402, E-0403, E-0404, E-0405, E-0406,
  E-0407, E-0408, E-0409, E-0410, E-0411, E-0412, E-0413, E-0414,
  E-0415, E-0416, E-0417, E-0418, E-0419
- Related Reviews: docs/reviews/adr-0005/README.md
- Reviewed Proposal: sha256=0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3
- Approval Receipt: docs/approvals/adr-0005-attempt-001-receipt.json#sha256=1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735
- Supersedes: None
- Superseded by: None

## Context

The decision owner should not be the first independent reviewer of an ADR
candidate. An author's validation does not independently test contradictions,
missing requirements, unsupported evidence, unsafe authorization, or omitted
dependencies.

Review separation alone is insufficient. A verdict can be reused after a
candidate changes, a coordinating author can weaken a persisted report, and a
Proposed ADR can be mistaken for implementation authority unless proposal,
review, persistence attestation, approval, and status transition are bound to
exact identities.

No existing Accepted llmgov ADR defines repository-wide ADR status-transition
authority. ADR-0001 through ADR-0003 identify the repository owner as Decision
Owner but do not define this gate. The direct decision-owner instruction in
E-0401 authorizes the review work needed to decide ADR-0005 itself. It does not
pre-accept this detailed procedure or activate it for other ADRs.

### Evidence

- **E-0401:** The decision owner required an independent Subagent review before
  an ADR candidate is presented for owner approval. The captured source and its
  authentication boundary are recorded in
  [`docs/evidence/E-0401-decision-owner-preapproval-review-instruction.md`](../evidence/E-0401-decision-owner-preapproval-review-instruction.md).
- **E-0402:** The decision-owner review of rejected ADR-0004 exposed status,
  cumulative-exception, evidence-strength, and rejected-artifact risks. The
  complete captured review is recorded in
  [`docs/evidence/E-0402-adr-0004-decision-owner-review.md`](../evidence/E-0402-adr-0004-decision-owner-review.md).
- **E-0403:** The decision-owner review of ADR-0005 found that the prior draft
  did not bind proposal, dependencies, report, and approval; allowed report
  fidelity gaps; made final-review freshness ambiguous; insufficiently blocked
  implementation; appeared self-activating; and left gate terminology
  undefined. The captured review is recorded in
  [`docs/evidence/E-0403-adr-0005-decision-owner-review.md`](../evidence/E-0403-adr-0005-decision-owner-review.md).
- **E-0404:** A fresh, non-authoring review of ProposalDigest
  `9d1664f7eef82d7f311b51aae5bec6cae1a4259f968a2ba12ed30ccd04d6bdf1`
  returned BLOCKED because the proposal, attestation, and receipt preimages and
  cross-record verification were incomplete and no mandatory live dependency
  recheck preceded owner decision or transition. The
  [report](../reviews/adr-0005/pass-01-final-review.md) and its
  [fidelity attestation](../reviews/adr-0005/attestation-pass-01.json) are
  preserved separately.
- **E-0405:** A different fresh reviewer returned BLOCKED on ProposalDigest
  `70fa6c8d80c987716f0e7cae306bab33b52105a14259495d59849fcdfdd58c23`.
  It found a pre-request/receipt phase cycle, incomplete path, freshness, and
  owner equalities, and a legacy attestation with an incompatible v1 schema
  claim. The [report](../reviews/adr-0005/pass-02-final-review.md), closed
  [ReviewReport record](../reviews/adr-0005/review-report-pass-02.json), and
  fail-closed [persistence attestation](../reviews/adr-0005/attestation-pass-02.json)
  are preserved. The attestation records `faithful=false` because persistence
  normalized reviewer-output characters.
- **E-0406:** A third fresh reviewer returned BLOCKED on ProposalDigest
  `c4b99d5af345dcc8f974a288c8cec28b4852dc7e4b564a108ecf1fbe1c189cbb`.
  It found an unsatisfiable owner-ID equality, a contradictory DENY path, and
  incomplete nested-record, path, mode, and owner-response semantics. The
  [report](../reviews/adr-0005/pass-03-final-review.md), closed
  [ReviewReport record](../reviews/adr-0005/review-report-pass-03.json), and
  faithful [persistence attestation](../reviews/adr-0005/attestation-pass-03.json)
  are preserved separately.
- **E-0407:** A fourth fresh reviewer returned BLOCKED on ProposalDigest
  `b1b1abbc56ea6f6f61da4707c64843916ad788b1e1fd699c8b47213353bcca86`.
  It found a path-existence/lifecycle contradiction, an impossible byte count
  for `OK`, and an over-broad exact reviewer-lineage comparison. The
  [report](../reviews/adr-0005/pass-04-final-review.md), closed
  [ReviewReport record](../reviews/adr-0005/review-report-pass-04.json), and
  faithful [persistence attestation](../reviews/adr-0005/attestation-pass-04.json)
  are preserved separately.
- **E-0408:** A fifth fresh reviewer returned `READY_FOR_OWNER_DECISION` on
  ProposalDigest
  `66390cffa20268e95201a5b3b72b76182fe79bc3f5367b405120be2e9c7dfab0`.
  The [report](../reviews/adr-0005/pass-05-final-review.md), closed
  [ReviewReport record](../reviews/adr-0005/review-report-pass-05.json), and
  faithful [persistence attestation](../reviews/adr-0005/attestation-pass-05.json)
  remain historical evidence. E-0409 subsequently required a material change,
  so this readiness cannot qualify the revised proposal.
- **E-0409:** The decision owner rejected a kernel-wide exact natural-language
  token requirement for decisions mediated by a semantic caller and requested
  ADR-0005 review. Exact request and response evidence must instead be bound to
  a separately recorded caller logical assessment. The captured instruction
  and its trust boundary are recorded in
  [`docs/evidence/E-0409-mediated-owner-decision-interpretation.md`](../evidence/E-0409-mediated-owner-decision-interpretation.md).
- **E-0410:** A sixth fresh reviewer returned `READY_FOR_OWNER_DECISION` on
  ProposalDigest
  `ac207c5f15c40c6dab0086291e0c853671cf8ec4d5236d7bd6e477b3c501b722`.
  Its [report](../reviews/adr-0005/pass-06-final-review.md), closed
  [ReviewReport record](../reviews/adr-0005/review-report-pass-06.json), and
  faithful [persistence attestation](../reviews/adr-0005/attestation-pass-06.json)
  are preserved. E-0411 subsequently identified a contradiction in the exact
  reviewed lifecycle text, so this readiness is historical and cannot qualify
  the corrected proposal.
- **E-0411:** Proposal v8 required a receipt after every owner response while
  also prohibiting a receipt for an `AMBIGUOUS` assessment. The coordinating
  author recorded the blocking contradiction and required branch-specific
  lifecycle correction in
  [`docs/evidence/E-0411-adr-0005-ambiguous-assessment-lifecycle-conflict.md`](../evidence/E-0411-adr-0005-ambiguous-assessment-lifecycle-conflict.md).
- **E-0412:** A seventh fresh reviewer returned `READY_FOR_OWNER_DECISION` on
  ProposalDigest
  `06d9659d5e18fb01ea3384ffac48742fc453430964f229eafefeeb39fe40a517`.
  Its [report](../reviews/adr-0005/pass-07-final-review.md), closed
  [ReviewReport record](../reviews/adr-0005/review-report-pass-07.json), and
  faithful [persistence attestation](../reviews/adr-0005/attestation-pass-07.json)
  remain exact historical evidence. E-0413 subsequently supplied eight new
  blocking findings, so that readiness cannot qualify a later correction.
- **E-0413:** The decision owner supplied a `BLOCKED` review of the exact
  Proposal v9 ADR bytes. It found a bootstrap cycle, missing exact owner-request
  binding, no append-only ambiguous retry, undefined freshness assertions, an
  open universe-exclusion set, incomplete prior-report validation, undefined
  transition bytes, and ambiguous verdict precedence. The normalized
  [review body](../reviews/adr-0005/pass-08-owner-supplied-blocked-review.md) and
  [capture record](../evidence/E-0413-owner-supplied-adr-0005-blocked-review.md)
  are preserved separately.
- **E-0414:** A different fresh reviewer reproduced the complete Proposal v11
  identity and repository basis, then returned `BLOCKED` with four findings:
  missing review-output intermediate states, an undeclared historical v1
  ReviewReport validation contract, duplicate exact transition before-lines,
  and a missing non-ambiguous assessed attempt state. The
  [review body](../reviews/adr-0005/pass-09-final-review.md), closed
  [ReviewReport](../reviews/adr-0005/review-report-pass-09.json), faithful
  [persistence attestation](../reviews/adr-0005/attestation-pass-09.json), and
  [capture record](../evidence/E-0414-adr-0005-v11-blocked-review.md) are
  preserved separately.
- **E-0415:** A different fresh reviewer returned
  `READY_FOR_OWNER_DECISION` for Proposal v12, and its exact review body was
  faithfully persisted. The coordinating author then wrote a pass-10 report
  containing one substituted prior digest. Post-write validation and the same
  reviewer's readback both failed exact-set equality before
  `REVIEW_REPORTED`. No attestation or owner request was created. The exact
  body, invalid record identity, mismatch, and fail-closed recovery boundary
  are preserved in the
  [capture record](../evidence/E-0415-adr-0005-pass-10-persistence-failure.md).
- **E-0416:** A different fresh reviewer reproduced Proposal v13, the exact
  E-0415 failed-output classification, and the valid prior-report set, then
  returned `BLOCKED`. `ASSESSED` required its own successful pre-receipt
  checks, and `DECIDED` required its own successful Phase B, making both
  predicates self-referential. The
  [review body](../reviews/adr-0005/pass-11-final-review.md), closed
  [ReviewReport](../reviews/adr-0005/review-report-pass-11.json), faithful
  [persistence attestation](../reviews/adr-0005/attestation-pass-11.json), and
  [capture record](../evidence/E-0416-adr-0005-v13-blocked-review.md) are
  preserved separately.
- **E-0417:** A different fresh reviewer reproduced Proposal v14, all prior
  report identities, and the corrected constructive state derivations, then
  returned `BLOCKED`. Phase B did not revalidate the receipt's ADR ID or its
  exact assessment path and digest. The
  [review body](../reviews/adr-0005/pass-12-final-review.md), closed
  [ReviewReport](../reviews/adr-0005/review-report-pass-12.json), faithful
  [persistence attestation](../reviews/adr-0005/attestation-pass-12.json), and
  [capture record](../evidence/E-0417-adr-0005-v14-blocked-review.md) are
  preserved separately.
- **E-0418:** A different fresh reviewer reproduced Proposal v15 and confirmed
  the E-0417 receipt-source checks, then returned `BLOCKED`. Request,
  assessment, and receipt could repeat the same proposal digest and owner ID
  without directly binding either value to the current snapshot roots. The
  [review body](../reviews/adr-0005/pass-13-final-review.md), closed
  [ReviewReport](../reviews/adr-0005/review-report-pass-13.json), faithful
  [persistence attestation](../reviews/adr-0005/attestation-pass-13.json), and
  [capture record](../evidence/E-0418-adr-0005-v15-blocked-review.md) are
  preserved separately.
- **E-0419:** A different fresh reviewer reproduced Proposal v16 and all
  decision-record source bindings, then returned `BLOCKED`.
  `ProposalSnapshot.adr.id` lacked an unambiguous authoritative source in the
  bound ADR bytes. The
  [review body](../reviews/adr-0005/pass-14-final-review.md), closed
  [ReviewReport](../reviews/adr-0005/review-report-pass-14.json), faithful
  [persistence attestation](../reviews/adr-0005/attestation-pass-14.json), and
  [capture record](../evidence/E-0419-adr-0005-v16-blocked-review.md) are
  preserved separately.

## Decision

If Accepted, ADR approval in this repository uses exact `ProposalSnapshot`,
`ReviewReport`, `ReviewPersistenceAttestation`, `OwnerDecisionRequest`,
`OwnerDecisionAssessment`, and `ApprovalReceipt` records. Until acceptance,
these are proposed repository-wide contracts only. The review of ADR-0005
itself and the bounded bootstrap decision process defined below proceed under
E-0401, E-0409, and the correction requirements in E-0413.

### Defined terms

- **Material revision:** Any change to a normative requirement; `Status`,
  Decision Owner, `Supersedes`, Claims, Evidence, or Reviews metadata; authority
  or approval semantics; identity, digest, scope, or dependency semantics;
  implementation authorization; or a response to a blocking finding. Adding,
  removing, or changing a linked dependency is material.
- **Routine wording-only correction:** A spelling, punctuation, whitespace, or
  formatting change that does not change semantics or any material field. The
  author cannot self-certify this classification. When uncertain, the change
  is material. Even a routine correction creates a new proposal digest and
  requires independent diff verification against the exact resulting content.
- **Blocking finding:** An observed violation of a normative requirement,
  contradiction, unsafe authorization ambiguity, missing required identity or
  binding, or other defect that prevents an approval-ready verdict and the OK
  route. It does not prevent an explicit fail-closed rejection. A reviewer
  assigns the classification; the author may answer but cannot downgrade it.
- **Necessary evidence:** Evidence without which a claim, dependency boundary,
  safety property, identity, or authorization condition needed for the verdict
  cannot be evaluated. Inaccessible necessary evidence produces
  `NOT_REVIEWABLE`, not success.
- **Affected dependency chain:** The exact closure of artifacts that define,
  justify, constrain, index, supersede, implement, or are materially changed by
  the proposal. It includes forward links and metadata, reverse repository
  references, ADR index and supersession relations, claim/evidence records,
  review-policy records, and planned implementation surfaces.
- **Fresh reviewer:** A Subagent that did not author the candidate and has not
  reviewed an earlier snapshot in the same candidate lineage. It receives the
  requirements and repository locations but is not asked to defend the
  author's conclusions.
- **Approval-ready verdict:** `READY_FOR_OWNER_DECISION`, issued by a fresh
  reviewer over the complete exact final snapshot. It means that no blocking
  finding remains. It is not approval or implementation authority.
- **Semantic caller:** The component that creates the exact
  `OwnerDecisionRequest`, presents its deterministic packet, obtains the
  response, performs the caller-owned logical interpretation, and records an
  `OwnerDecisionAssessment`. The structural verifier checks record shapes and
  bindings but does not re-perform natural-language semantics.

The reviewer initially classifies materiality, blocking status, and necessary
evidence. The author cannot weaken those classifications. If disputed, the
decision owner may issue an explicit classification decision with reasons;
that decision changes the evidence set, requires a new ProposalSnapshot, and
must be reviewed before approval. Ambiguity fails closed.

### Exact proposal identity

A `ProposalSnapshot` uses schema `llmgov.adr-proposal-snapshot/v5` and is a
closed object with exactly these top-level members: `schema`, `created_at`,
`adr`, `repository_basis`, `dependency_selection`, `discovery_methods`,
`mutable_registry`, `review_outputs`, `decision_attempts`,
`planned_implementation`, and `review_lineage`.

Its nested objects are also closed:

- `adr` contains exactly `id`, `path`, `byte_sha256`, and
  `decision_owner_id`. `adr.id` is the exact value of the ADR metadata
  field `ADR ID`. `adr.decision_owner_id` is the exact value of the
  separate metadata field `Decision Owner ID`; the human-readable
  `Decision Owner` field is a display label only.
- `repository_basis` contains exactly `kind`, `root_id`,
  `snapshot_path`, `manifest_schema`, `manifest_path`,
  `manifest_byte_sha256`, `manifest_jcs_sha256`,
  `manifest_entry_count`, and `git_basis`. `kind` is
  `complete-path-manifest`, `root_id` is `repository-root`,
  `manifest_schema` is `llmgov.repository-candidate-universe/v5`,
  `manifest_entry_count` is a non-negative JSON integer, and `git_basis` is
  either `unborn-head` or `commit:` followed by a 40- or 64-character
  lowercase hexadecimal Git object ID.
- `dependency_selection` contains exactly `universe_rule`,
  `default_role`, and `role_overrides`. `universe_rule` is fixed to
  `all-manifest-files-except-exact-authorized-exclusions`. Each
  `role_overrides` item contains exactly `role` and `paths`.
- `mutable_registry` contains exactly `path`, `role`, `reason`, and
  `expected_mode`. Its role is fixed to `mutable-registry`, its reason is
  fixed to `Append-only navigation registry; bytes are not gate input.`, and
  its mode is `100644`. For an ADR ID `ADR-NNNN`, where `NNNN` is exactly four
  ASCII digits, its path is exactly `docs/reviews/adr-NNNN/README.md` using the
  same four digits.
- Each `review_outputs` item contains exactly `path`, `role`, `reason`,
  and `expected_mode`. The array contains exactly one item for each role
  `review-body`, `review-report-record`, and
  `review-persistence-attestation`, and no other role.
- Each `decision_attempts` item contains exactly `attempt_id`,
  `request_path`, `assessment_path`, `receipt_path`, and
  `expected_mode`. The array contains at least two attempts. Attempt IDs are
  the contiguous sequence `attempt-001`, `attempt-002`, and so on, with no
  skipped or repeated number.
- `planned_implementation` contains exactly `authorized` and `summary`.
  `authorized` must be `false` while the ADR is Proposed; `summary` is a
  non-empty description, not authority.
- `review_lineage` contains exactly `author_ids` and
  `prior_reviewer_ids`.

`discovery_methods`, all `paths` arrays, and both reviewer-lineage arrays
contain non-empty strings and are duplicate-free. Path arrays and both lineage
arrays are sorted by Unicode code point. `role_overrides` is sorted by
`role`, roles are unique, and a path may occur in at most one override.
`review_outputs` is sorted by `path`. `decision_attempts` is sorted by
`attempt_id`. Every path across `adr`, `repository_basis`,
`mutable_registry`, `review_outputs`, `decision_attempts`, and
`role_overrides` uses the literal path rules below. Review-output and
decision-attempt paths are globally unique and are disjoint from every manifest
`files` path. Every role-override path must occur exactly once in manifest
`files`. The ADR path must also occur exactly once in manifest `files`, and its
file SHA-256 must equal `adr.byte_sha256`. A final reviewer's ID must appear in
neither lineage array.

For `adr.id=ADR-NNNN`, `NNNN` is exactly four ASCII digits. The bound ADR
bytes must contain the exact metadata line `- ADR ID: ADR-NNNN` exactly once,
and their first line must begin exactly `# ADR-NNNN: ` followed by a
non-empty title. `adr.path` must match
`docs/adr/NNNN-<slug>.md`, where `<slug>` is a non-empty lowercase ASCII
letter-or-digit sequence separated only by single hyphens. The
`mutable_registry.path` must be `docs/reviews/adr-NNNN/README.md`. Proposal
validation and every mandatory live snapshot recheck parse the exact bound ADR
bytes and require all four representations to carry the same `NNNN`.

`prior_reviewer_ids` covers every reviewer of an earlier snapshot in the
same ADR candidate lineage. An identity-bearing `reviewer_id` is copied
byte-for-byte. For a same-lineage historical review that discloses no reviewer
ID, the snapshot uses the exact sentinel
`unidentified:<evidence-id>:<ordinal>`, where the evidence ID is the bound
record preserving that review and the ordinal starts at 1. Sentinels are sorted
with the other IDs, are never normalized, and are used by the closed freshness
assertion defined below.

The candidate-universe record uses schema
`llmgov.repository-candidate-universe/v5` and contains exactly `schema`,
`created_at`, `root_id`, `enumeration_profile`,
`excluded_file_paths`, and `files`. `root_id` is `repository-root`.
`enumeration_profile` is fixed to `working-tree-project-files/v4`:
recursively enumerate every filesystem entry below the repository root without
following symlinks; omit the root's implementation-metadata entry named
`.git`; and omit only the exact authorized entries in
`excluded_file_paths`. No other hidden name is special. A symlink, special
file, unreadable path, case collision, or undeclared omission makes the
universe invalid.

Each universe `excluded_file_paths` item contains exactly `path`, `role`,
`binding_id`, `reason`, and `expected_mode`. Each `files` item contains
exactly `mode`, `path`, and `sha256`. Both arrays are sorted by `path`,
paths are duplicate-free, and the arrays are disjoint. `mode` and
`expected_mode` are exactly `100644` or `100755`: `100755` means at
least one executable bit is set and `100644` means none is set.

The exclusion role vocabulary is closed to:

- `universe-self`;
- `proposal-snapshot`;
- `mutable-registry`;
- `review-body`;
- `review-report-record`;
- `review-persistence-attestation`;
- `owner-decision-request`;
- `decision-assessment`; and
- `approval-receipt`.

`binding_id` is `snapshot` for universe-self, proposal-snapshot,
mutable-registry, and review-output exclusions. It is the exact
`attempt_id` for the three outputs of a decision attempt.

The complete universe exclusion set must equal, with no additional or missing
item and with exact path, role, binding ID, reason, and mode:

1. `repository_basis.manifest_path` as `universe-self`, binding
   `snapshot`, reason `Manifest self-exclusion.`, and mode `100644`;
2. `repository_basis.snapshot_path` as `proposal-snapshot`, binding
   `snapshot`, reason `Snapshot derived from manifest.`, and mode `100644`;
3. the exact `mutable_registry` path, role, reason, and mode with binding
   `snapshot`;
4. every exact `review_outputs` path, role, reason, and mode with binding
   `snapshot`; and
5. for every `decision_attempts` item, its `request_path` as
   `owner-decision-request`, `assessment_path` as
   `decision-assessment`, and `receipt_path` as `approval-receipt`, all
   with the attempt's ID and mode. Their reasons are fixed respectively to
   `Predeclared OwnerDecisionRequest output.`,
   `Predeclared OwnerDecisionAssessment output.`, and
   `Predeclared ApprovalReceipt output.`.

Universe-self, proposal-snapshot, mutable-registry, and each review-output role
occur exactly once. Each decision-attempt role occurs exactly once for every
declared attempt and never with `binding_id=snapshot`. Therefore the author
cannot add an arbitrary excluded path. Every role has these required artifact
semantics:

- `universe-self` is the v5 candidate-universe JSON record;
- `proposal-snapshot` is the v5 ProposalSnapshot JSON record;
- `mutable-registry` is navigation-only UTF-8 Markdown;
- `review-body` is exact UTF-8 Markdown;
- `review-report-record` is a v2 ReviewReport;
- `review-persistence-attestation` is a v2 persistence attestation;
- `owner-decision-request` is a v1 OwnerDecisionRequest;
- `decision-assessment` is a v2 OwnerDecisionAssessment; and
- `approval-receipt` is a v4 ApprovalReceipt.

`manifest_entry_count` must exactly equal the number of universe `files`
items. At ProposalDigest computation, the universe-self, proposal-snapshot, and
mutable-registry paths must exist as regular files with their expected modes.
All review outputs and all decision-attempt outputs must be absent.

The three review outputs are always in exactly one closed state:

- `REVIEW_UNUSED`: body, ReviewReport, and attestation are absent. This is the
  required ProposalDigest-computation state.
- `REVIEW_BODY`: the exact body exists as a regular UTF-8 Markdown file with
  its expected mode; ReviewReport and attestation are absent.
- `REVIEW_REPORTED`: body and v2 ReviewReport exist with expected modes;
  attestation is absent. The report is closed, its ProposalDigest and body path
  match the snapshot, its body hash reproduces, its verdict follows the exact
  precedence, and its complete prior-report set resolves and rehashes.
- `REVIEW_ATTESTED`: all three outputs exist with expected modes, the v2
  attestation resolves the exact body and report, all cross-record values
  match, and all four preservation and fidelity booleans are true.

Only `REVIEW_UNUSED -> REVIEW_BODY -> REVIEW_REPORTED -> REVIEW_ATTESTED` is
permitted. Each arrow is one create-only write to the next predeclared absent
path, followed immediately by a live recheck of the resulting state. An
existing output is never deleted, overwritten, renamed, or retargeted. In
`REVIEW_BODY`, the post-write observed body hash becomes the required
construction input for the report. In `REVIEW_REPORTED`, every later recheck
recomputes the report identity and body hash. Any other presence combination,
mode, schema, path, digest, or transition is invalid and fails closed. A
failure after a create-only write preserves the output as historical evidence
and requires a new material ProposalSnapshot; it is not repaired in place.

That successor snapshot must select every created failed output by exact path,
mode, and byte hash, assign those dependency-selection paths the role
`failed-review-output-history`, and predeclare new review-output paths that
have never been written in this candidate lineage. The fresh successor
reviewer, not the coordinating author alone, revalidates each failed output:

- If a persisted report independently satisfies its declared closed schema,
  body binding, identity preimage, and complete prior-report exact-set rules,
  it is an earlier closed ReviewReport. Its recomputed ReviewReportDigest must
  enter the successor's prior-report set even if it was BLOCKED, unattested, or
  otherwise non-qualifying.
- If a persisted report fails any of those requirements, it is an exact opaque
  failed-output dependency, not an earlier closed ReviewReport. Its wrapper
  hash may identify the historical bytes but is not a ReviewReportDigest in
  the successor prior set. The successor review body must state the exact path,
  byte hash, independently reproduced failure, and exclusion from the set.
- A body without a conforming closed report remains body-only history and
  receives no invented ReviewReportDigest.

This classification cannot hide a valid BLOCKED or NOT_REVIEWABLE report: if
the fresh reviewer can validate the report, exact-set inclusion is mandatory.
Any disagreement, unavailable failed output, or ambiguous conformance is
`NOT_REVIEWABLE` and fails closed.

For common pre-decision validation, review outputs must be
`REVIEW_ATTESTED`, and every decision attempt must be in one of the exact
attempt states defined below. The mutable registry must exist with its expected
mode at proposal freeze, before and after every review-output or attempt write,
immediately before transition, and immediately after transition. Its bytes may
drift only for navigation entries and never become a gate input. A required
absence means no filesystem entry at the literal path; a directory or symlink
fails closed.

Except for `manifest_entry_count` and `planned_implementation.authorized`,
all ProposalSnapshot and universe leaf values are JSON strings. IDs, roles,
binding IDs, reasons, summaries, and discovery-method strings are non-empty.
The count is a non-negative JSON integer and `authorized` is a JSON boolean.
All declared closed objects reject missing, additional, and duplicate members.

`adr.byte_sha256`, every universe file `sha256`, and
`manifest_byte_sha256` identify exact stored file bytes.
`manifest_jcs_sha256` is SHA-256 of the RFC 8785 JCS bytes of the complete
universe object with no wrapper. Both manifest digests and the count must
reproduce before the snapshot qualifies.

The path syntax and resolution rules apply only to JSON members named `path`,
members whose names end in `_path`, and strings in members named `paths`.
A path is one literal repository-relative POSIX regular-file location using
`/`. Absolute paths, backslashes, empty segments, `.` or `..` segments,
traversal, globs, wildcards, symlinks, aliases, directory paths, and prefix
matching are forbidden. Resolution is case-sensitive from `repository-root`
and may never leave that root. Schema IDs, profile IDs, roles, reasons,
binding IDs, and the `.git` identifier are data, not paths.

The author proposes the manifest. The independent reviewer must repeat
repository-wide discovery and prove that the universe exclusion set is exactly
the authorized set rather than trusting the author declaration. Inaccessible
necessary scope is handled by the deterministic verdict precedence below.

The `ProposalDigest` preimage is exactly:

~~~json
{
  "schema": "llmgov.adr-proposal-digest-input/v5",
  "snapshot": "<the complete ProposalSnapshot JSON object>"
}
~~~

The illustrative `snapshot` string denotes the actual object. No other
member, prefix, suffix, BOM, or trailing LF enters the preimage.
`ProposalDigest` is lowercase hexadecimal SHA-256 of the RFC 8785 JCS bytes
of that exact object using ADR-0003.

All fields named `*_sha256` or `*_digest` in current profiles are exactly
64 lowercase hexadecimal SHA-256 characters. Times are RFC 3339 strings. The
v1 through v4 ProposalSnapshot and candidate-universe profiles are historical
proposal artifacts only; no v5 verifier accepts them as v5 or infers omitted
semantics from them. Review is valid only for the exact ProposalDigest. Any
candidate or selected dependency change produces a new digest and invalidates
earlier readiness.

### Verdicts

Every v2 ReviewReport records both `scope_complete` and
`blocking_finding_count`. The primary verdict is determined in this exact
precedence order:

1. If `scope_complete=false`, the verdict is `NOT_REVIEWABLE` regardless
   of the blocking-finding count. The review body must still preserve every
   blocking finding already discovered and every inaccessible necessary item.
2. Otherwise, if `blocking_finding_count` is greater than zero, the verdict
   is `BLOCKED`.
3. Otherwise the verdict is `READY_FOR_OWNER_DECISION`.

`NOT_REVIEWABLE` therefore means necessary scope was unavailable, not that no
defect was found. `BLOCKED` means complete necessary scope was available and
one or more blocking findings remain. `READY_FOR_OWNER_DECISION` means
complete necessary scope was reviewed and no blocking finding remains.
Missing, unreachable, ambiguous, or unpersisted review is never readiness.

### Report persistence and identity

Each review pass is a separate immutable-intent file. Earlier bodies, records,
and attestations are never overwritten or retargeted.

The human-readable review body is stored as exact UTF-8 Markdown bytes. A
closed `ReviewReport` JSON record has exactly these members:

- `schema`, fixed to `llmgov.review-report/v2`;
- `proposal_digest`;
- `reviewer_id` and `reviewer_freshness`;
- `reviewed_at`, `scope_complete`, `blocking_finding_count`, and
  `verdict`;
- `body_path` and `body_byte_sha256`; and
- `prior_report_digests`.

`scope_complete` is a JSON boolean.
`blocking_finding_count` is a non-negative JSON integer and counts every
blocking finding preserved in the body, including findings discovered before a
scope gap. All other scalar leaves are non-empty JSON strings, subject to the
common digest, time, path, and enum rules.

`reviewer_freshness` is a closed object with exactly:

- `profile`, fixed to `fresh-non-authoring/v1`;
- `did_not_author`, fixed to `true`;
- `did_not_review_prior_snapshot`, fixed to `true`;
- `legacy_reviews_not_performed`, fixed to `true`; and
- `unidentified_prior_review_sentinels`, the sorted duplicate-free exact
  array of every `unidentified:` sentinel in ProposalSnapshot
  `prior_reviewer_ids`.

The reviewer ID must be absent from ProposalSnapshot `author_ids` and
`prior_reviewer_ids`. The three true assertions and exact sentinel array are
mandatory record semantics, not free-form prose. They do not cryptographically
authenticate the reviewer; they make the asserted freshness claim closed and
machine-checkable.

`prior_report_digests` is the sorted duplicate-free exact set of
ReviewReportDigests for every earlier closed ReviewReport in the same ADR
candidate lineage that is discoverable in selected snapshot dependencies.
This includes historical v1 and v2 ReviewReports and every verdict. A verifier
must resolve each digest to exactly one selected record, parse that record
under its declared historical schema, recompute its identity digest, and
require exact set equality with all discoverable earlier records. Omitting a
BLOCKED or NOT_REVIEWABLE record, listing an unknown digest, or failing to reach
the complete historical set fails closed. A body-only legacy review has no
invented digest; its exact path and byte hash remain snapshot dependencies and
the current review body must identify it as body-only history.

For historical identity validation only, a record declaring
`llmgov.review-report/v1` is a closed object with exactly `schema`,
`proposal_digest`, `reviewer_id`, `reviewer_freshness`, `reviewed_at`,
`verdict`, `body_path`, `body_byte_sha256`, and
`prior_report_digests`. `schema` is fixed to
`llmgov.review-report/v1`; `reviewer_freshness` is a non-empty historical
string; `verdict` is `BLOCKED`, `NOT_REVIEWABLE`, or
`READY_FOR_OWNER_DECISION`; `reviewed_at` is RFC 3339; digest values are
64 lowercase hexadecimal characters; `body_path` follows the literal path
rules; and `prior_report_digests` is a lexically sorted, duplicate-free array
of digest values. Every other scalar is a non-empty JSON string. Missing,
additional, or duplicate members fail closed. The body path must resolve to
exactly one selected regular file whose byte SHA-256 equals
`body_byte_sha256`.

The historical v1 identity preimage is exactly:

~~~json
{
  "schema": "llmgov.review-report-input/v1",
  "report": "<the complete historical v1 ReviewReport JSON object>"
}
~~~

The illustrative `report` string denotes the actual object. The historical
`ReviewReportDigest` is lowercase hexadecimal SHA-256 of the RFC 8785 JCS
bytes of that exact wrapper. This preserved parser and preimage authorize only
identity reproduction and prior-set traversal. They do not retroactively add
v2 scope, count, or closed freshness semantics, make any v1 report qualifying,
or retarget a historical verdict.

The v2 ReviewReport identity preimage is exactly:

~~~json
{
  "schema": "llmgov.review-report-input/v2",
  "report": "<the complete ReviewReport JSON object>"
}
~~~

`ReviewReportDigest` is lowercase hexadecimal SHA-256 of the RFC 8785 JCS
bytes of that exact object.

The coordinating author may persist the read-only reviewer's body and record,
but neither qualifies immediately. The same reviewer must read both back and
issue a closed v2 `ReviewPersistenceAttestation` with exactly these members:
`schema`, `proposal_digest`, `review_report_digest`,
`report_record_path`, `body_path`, `body_byte_sha256`, `reviewer_id`,
`reviewer_freshness`, `scope_complete`, `blocking_finding_count`,
`verdict`, `inspected_scope_preserved`, `evidence_gaps_preserved`,
`findings_preserved`, `faithful`, and `readback_at`.

Its `schema` is
`llmgov.review-persistence-attestation/v2`. Freshness, scope completeness,
blocking count, reviewer ID, verdict, paths, body digest, and ProposalDigest
must exactly equal the v2 ReviewReport. The four preservation and fidelity
members are JSON booleans and must all be `true` before the record can
qualify.

Its identity preimage is exactly:

~~~json
{
  "schema": "llmgov.review-persistence-attestation-input/v2",
  "attestation": "<the complete ReviewPersistenceAttestation JSON object>"
}
~~~

`ReviewPersistenceAttestationDigest` is lowercase hexadecimal SHA-256 of the
RFC 8785 JCS bytes. A later body or record change invalidates the attestation.

Historical ReviewReport v1 and attestation v1 records remain exact lineage
evidence. They are never accepted as v2 or silently migrated. In particular,
the incompatible historical pass-01 attestation remains opaque body-bound
evidence as already recorded. Exact digests detect change but do not
cryptographically prove human or Subagent identity; signing and
tamper-resistant backend policy remain separate residual risks.

### Correction and fresh final review

The original reviewer may verify whether responses address its own findings.
That verification cannot issue the final approval-ready verdict after a
material correction.

After corrections, a different fresh, non-authoring Subagent must review the
entire new ProposalSnapshot and affected dependency chain, not only the diff.
Only its attested `READY_FOR_OWNER_DECISION` report can open the Phase A-OK
route. A routine wording-only correction may receive a lightweight independent
diff verification, but the resulting exact ProposalDigest must still be the
one reviewed and cited by a new, separately persisted and attested final
ReviewReport. An old report is never edited or retargeted.

### Mandatory live snapshot recheck

Immediately before constructing an owner-decision request, the verifier must:

1. recompute ProposalDigest from the stored ProposalSnapshot;
2. reproduce the repository `git_basis`, both universe-manifest digests and
   count, then rehash the live ADR and every selected dependency and compare
   them with the bound manifest;
3. reproduce exact set equality between universe exclusions and the snapshot's
   universe-self, proposal-snapshot, mutable-registry, review-output, and
   decision-attempt declarations, then compare the live path set;
4. reject deleted, added, renamed, mode-changed, or byte-changed paths except
   the unbound mutable-registry bytes and outputs valid in the exact current
   review or attempt lifecycle state; and
5. verify the complete v2 ReviewReport and attestation chain, closed freshness
   assertions, prior-report exact set, and append-only attempt states.

The mutable registry may contain generated or append-only navigation entries
only. It is an exact universe exclusion, must exist with its fixed mode in every
phase, and has no bound byte digest. Its status, authority, verdict, or
qualification statements are never gate inputs. Review, request, assessment,
and receipt outputs are accepted only at their predeclared paths, roles,
binding IDs, modes, schemas, and lifecycle states; they cannot replace or
shadow a selected dependency.

The complete live recheck is repeated before and after each append-only output
write and immediately before and after status transition. The post-transition
exception is limited to the exact three-line after-image defined below. Any
other dependency, exclusion-set, attempt-state, or path-set drift invalidates
readiness and fails closed.

### ADR-0005 bootstrap authority

E-0401 requires an independent review before the decision owner is asked to
approve ADR-0005. E-0409 requires mediated natural-language assessment, and
E-0413 requires removal of the self-acceptance cycle. Solely for ADR-0005
itself, these instructions authorize the coordinating caller to create and
verify:

- the exact ProposalSnapshot and candidate-universe records;
- one review body, v2 ReviewReport, and v2 persistence attestation;
- each predeclared v1 OwnerDecisionRequest and v2
  OwnerDecisionAssessment;
- at most one v4 ApprovalReceipt for the first non-ambiguous attempt; and
- the exact three-line Proposed-to-Accepted or Proposed-to-Rejected transition
  defined below.

This bootstrap is active only for the exact ADR-0005 candidate process. It does
not accept the ADR in advance, activate the repository-wide policy, publish or
implement schemas or commands, authorize other ADR transitions, or authorize
release, deployment, destructive work, or external writes.

### Owner decision request

A closed `OwnerDecisionRequest` has exactly these members:

- `schema`, fixed to `llmgov.owner-decision-request/v1`;
- `attempt_id`, `proposal_digest`, `decision_owner_id`,
  `request_kind`, and `created_at`;
- `review_report_path`, `review_report_digest`, and
  `review_body_sha256`;
- `review_persistence_attestation_path` and
  `review_persistence_attestation_digest`;
- `reproduced_evidence`, `unreproduced_evidence`,
  `recommendations`, and `risks`;
- `request_text` and `request_text_sha256`; and
- `packet_evidence`.

`attempt_id` must equal the currently eligible predeclared attempt.
`proposal_digest` must equal the recomputed ProposalDigest, and
`decision_owner_id` must equal
`ProposalSnapshot.adr.decision_owner_id`. The verifier checks both direct
source equalities when creating the request and during every later request
replay; record-to-record equality is not a substitute.
`review_report_path`, `review_report_digest`, `review_body_sha256`,
`review_persistence_attestation_path`, and
`review_persistence_attestation_digest` must likewise equal the exact live
qualifying review-chain identities at creation and every replay.
`request_kind` is exactly `approval-or-rejection` or `rejection-only`.
The four arrays contain non-empty JSON strings, preserve presentation order,
and are duplicate-free. An empty array is permitted only when the packet
truthfully has no item in that category. `request_text` is the exact natural-
language question shown to the owner.
`request_text_sha256` is SHA-256 of its exact Unicode scalar sequence encoded
as UTF-8, with no BOM, normalization, prefix, suffix, or added line ending.

`packet_evidence` is a closed object containing exactly
`capture_profile`, `media_type`, `content`, and `content_sha256`.
`capture_profile` is `llmgov.inline-utf8-text/v1` and `media_type` is
`text/plain;charset=utf-8`. Its exact `content` is deterministically
rendered from the typed request fields using this grammar, with one ASCII LF
after every displayed line including the final line:

~~~text
DecisionAttempt: <attempt_id>
ProposalDigest: <proposal_digest>
ReviewReport: <review_report_path>#sha256=<review_report_digest>
ReviewBodySHA256: <review_body_sha256>
ReviewPersistenceAttestation: <review_persistence_attestation_path>#sha256=<review_persistence_attestation_digest>
ReproducedEvidenceJCS: <JCS(reproduced_evidence)>
UnreproducedEvidenceJCS: <JCS(unreproduced_evidence)>
RecommendationsJCS: <JCS(recommendations)>
RisksJCS: <JCS(risks)>
RequestKind: <request_kind>
DecisionOwnerID: <decision_owner_id>
RequestTextJCS: <JCS(request_text)>
~~~

Angle-bracket expressions denote substitution, not literal bytes. Path and
digest values are inserted without quoting. Array values and `request_text`
use their RFC 8785 JCS UTF-8 representation. No heading, Markdown decoration,
indentation, blank line, carriage return, extra space, prefix, suffix, or
additional terminal LF is permitted. `content_sha256` is SHA-256 of those
exact UTF-8 bytes. The structural verifier regenerates the content and checks
both exact string equality and its digest. The semantic caller must present
this exact content to the owner; UI delivery and owner authentication remain
disclosed trust boundaries.

The request identity preimage is exactly:

~~~json
{
  "schema": "llmgov.owner-decision-request-input/v1",
  "request": "<the complete OwnerDecisionRequest JSON object>"
}
~~~

`OwnerDecisionRequestDigest` is lowercase hexadecimal SHA-256 of the RFC
8785 JCS bytes of this preimage.

All request scalar leaves are non-empty JSON strings; `created_at` is RFC 3339
and digest fields follow the common SHA-256 rule. The request and every nested
object reject missing, additional, and duplicate members.

### Owner decision assessment

The decision owner may respond in natural language. Clear, unconditional,
in-scope wording may be interpreted without requiring a particular token,
language, punctuation, or Unicode spelling. A machine caller may use an exact-
token profile as caller policy, not as a kernel requirement.

A closed `OwnerDecisionAssessment` has exactly:

- `schema`, fixed to `llmgov.owner-decision-assessment/v2`;
- `attempt_id`, `proposal_digest`, `decision_owner_id`,
  `request_kind`, and `assessed_at`;
- `owner_decision_request_path` and
  `owner_decision_request_digest`;
- `response_evidence`;
- `interpreter`;
- `result`; and
- `rationale`.

`response_evidence` has exactly `capture_profile`, `media_type`,
`content`, and `content_sha256` under the same inline UTF-8 profile.
`interpreter` has exactly `id` and `profile`. The caller profile is
versioned caller-owned logic, not a kernel natural-language grammar.
`result` is exactly `OK`, `DENY`, or `AMBIGUOUS` and records the
governance decision rather than grammatical polarity. An affirmative answer to
a `rejection-only` request maps to `DENY`.

The caller must evaluate the exact response in the context of the exact
OwnerDecisionRequest identified by path and digest. It returns `OK` only for
clear, unconditional, in-scope approval; `DENY` only for clear,
unconditional, in-scope rejection; and `AMBIGUOUS` for conditional,
conflicting, unrelated, incomplete, or unclear responses. It records exact
response bytes, time, interpreter identity and profile, result, and non-empty
rationale without fabricating a response token.

The assessment identity preimage is exactly:

~~~json
{
  "schema": "llmgov.owner-decision-assessment-input/v2",
  "assessment": "<the complete OwnerDecisionAssessment JSON object>"
}
~~~

`OwnerDecisionAssessmentDigest` is lowercase hexadecimal SHA-256 of the RFC
8785 JCS bytes. The structural verifier checks closure, enums, evidence digest,
attempt, request, proposal, and owner equalities. It does not claim to prove
the caller's natural-language conclusion.

All assessment leaves are non-empty JSON strings; `assessed_at` is RFC 3339,
and digest fields follow the common SHA-256 rule. The assessment and every
nested object reject missing, additional, and duplicate members.

### Approval receipt

A closed `ApprovalReceipt` has exactly these members:

- `schema`, fixed to `llmgov.approval-receipt/v4`;
- `attempt_id`, `adr_id`, `decision_owner_id`, `decision`, and
  `decided_at`;
- `proposal_digest`;
- `owner_decision_request_path` and
  `owner_decision_request_digest`;
- `review_report_path`, `review_report_digest`,
  `review_persistence_attestation_path`, and
  `review_persistence_attestation_digest`;
- `review_verdict`;
- `decision_assessment_path` and `decision_assessment_digest`.

Every receipt value is a JSON string. Paths, IDs, and profile-bearing values
are non-empty; `decided_at` is RFC 3339. `decision` is `OK` or `DENY`.
`OK` permits Accepted only with `review_verdict=READY_FOR_OWNER_DECISION`.
`DENY` permits Rejected with any faithfully persisted primary verdict.
Receipt decision must exactly equal the bound assessment result;
`AMBIGUOUS` can never create a receipt.

The receipt rejects missing, additional, and duplicate members.

Its identity preimage is exactly:

~~~json
{
  "schema": "llmgov.approval-receipt-input/v4",
  "receipt": "<the complete ApprovalReceipt JSON object>"
}
~~~

`ApprovalReceiptDigest` is lowercase hexadecimal SHA-256 of the RFC 8785 JCS
bytes.

### Append-only decision-attempt lifecycle

Every declared attempt is first classified into exactly one raw state without
assuming any later validation conclusion:

- `UNUSED`: request, assessment, and receipt paths are absent;
- `REQUESTED`: the request exists with its expected mode and parses as a
  closed v1 request for this attempt, while assessment and receipt are absent;
- `AMBIGUOUS`: request and assessment exist with expected modes, both parse as
  their declared closed profiles for this attempt, assessment result is
  `AMBIGUOUS`, and receipt is absent;
- `ASSESSED`: request and assessment exist with expected modes, both parse as
  their declared closed profiles for this attempt, assessment result is `OK`
  or `DENY`, and receipt is absent;
- `RECEIPT_RECORDED`: all three paths exist with expected modes, all three
  records parse as their declared closed profiles for this attempt, and
  assessment result and receipt decision are the same `OK` or `DENY`; or
- `INVALID`: every other presence, mode, parse, profile, attempt-ID, or basic
  assessment-to-receipt result combination.

Raw `ASSESSED` does not assert that pre-receipt validation succeeded, and raw
`RECEIPT_RECORDED` does not assert that Phase B succeeded. Successful
validation of raw `AMBIGUOUS` derives `AMBIGUOUS_COMPLETE`; successful
pre-receipt validation derives `RECEIPT_ELIGIBLE`; and successful Phase B
derives `DECIDED`. These conclusions are recomputed from exact live records
whenever used; they are not additional filesystem presence states.

Attempts are consumed in ascending attempt ID order. Before request creation
for attempt N, every earlier attempt must have the derived
`AMBIGUOUS_COMPLETE` conclusion and every attempt N or later must be
`UNUSED`. The verifier performs common pre-decision
validation, creates the exact OwnerDecisionRequest only at N's predeclared
request path, rechecks the live state, and the caller presents its exact
`packet_evidence.content`.

After the response, the caller creates exactly one assessment at N's
predeclared path and immediately rechecks the resulting raw state. For raw
`AMBIGUOUS`, the verifier repeats the common proposal, universe, dependency,
registry, review-chain, and live-path checks; requires earlier attempts
`AMBIGUOUS_COMPLETE`, attempt N raw `AMBIGUOUS`, and later attempts
`UNUSED`; validates request-to-assessment path, digest, attempt, proposal,
owner, and request-kind equality; requires both request and assessment
proposal digests to equal the recomputed ProposalDigest and both owner IDs to
equal `ProposalSnapshot.adr.decision_owner_id`; requires the request's typed
report, body, and attestation identities to equal the live qualifying review
chain; regenerates the request packet and hashes; validates response evidence;
requires result `AMBIGUOUS`; and requires the receipt path absent. Success
derives `AMBIGUOUS_COMPLETE`, creates no receipt, and makes only the next
declared attempt eligible. Failure derives no completion and permits neither
receipt nor a later attempt.

If the raw result is `OK` or `DENY`, the attempt is `ASSESSED`; no later
attempt is eligible, and the only potentially permitted next write is the
exact receipt at N's predeclared path after pre-receipt validation.

Before that receipt write, the verifier performs the exact pre-receipt checks:

- repeat the common proposal, universe, selected-dependency, mutable-registry,
  review body, v2 report, v2 attestation, freshness, fidelity, prior-report,
  and live-path identity checks;
- replace the pre-request eligibility condition with earlier attempts all
  `AMBIGUOUS_COMPLETE`, attempt N raw `ASSESSED`, and all later attempts
  `UNUSED`;
- require the recomputed request path and digest to equal the assessment;
- require request and assessment attempt, proposal, owner, and request kind to
  match;
- require both request and assessment proposal digests to equal the recomputed
  ProposalDigest and both decision-owner IDs to equal
  `ProposalSnapshot.adr.decision_owner_id`;
- regenerate the request packet and both request-text and packet-content
  hashes, and require its typed report, body, and attestation identities to
  equal the live qualifying review chain;
- validate the closed assessment response evidence and content digest;
- require result `OK` or `DENY`, with `OK` using
  `approval-or-rejection` and a READY report, and `DENY` using either request
  kind and any faithfully persisted primary verdict; and
- require the exact predeclared receipt path to be absent.

Success of all listed checks derives `RECEIPT_ELIGIBLE`; the checks require
only raw `ASSESSED`, never the `RECEIPT_ELIGIBLE` conclusion itself. Only
that derived conclusion authorizes the receipt write.

The verifier then creates a closed v4 receipt. It captures one new RFC 3339
`decided_at`; every other receipt value is copied exactly from the verified
ADR, request, review chain, and assessment. It writes the receipt once to the
absent predeclared path, requires the resulting raw state to be
`RECEIPT_RECORDED`, and immediately performs full Phase B validation. Phase B
success derives `DECIDED`; it never requires that conclusion as an input. A
malformed or substituted assessment or receipt produces raw `INVALID` and
fails closed; neither artifact may be repaired in place.

No request, assessment, or receipt may be deleted, overwritten, renamed, or
reused by another attempt. If every declared attempt derives
`AMBIGUOUS_COMPLETE`, a new
material ProposalSnapshot is required. That new snapshot must include the old
attempt outputs as exact historical dependencies and must receive a different
fresh full-snapshot review before another request. This is the only retry path
after declared attempts are exhausted. Raw `INVALID`, raw `AMBIGUOUS`
without `AMBIGUOUS_COMPLETE`, raw `ASSESSED` without
`RECEIPT_ELIGIBLE`, or raw `RECEIPT_RECORDED` without `DECIDED` permits
neither a later attempt nor transition and also requires a material successor
snapshot with exact historical output dependencies.

### Common pre-decision integrity validation

Before creating an eligible OwnerDecisionRequest, the verifier requires:

- recomputed ProposalDigest and complete exact universe exclusion-set equality;
- live ADR and every selected dependency path, mode, and byte digest match;
- the mutable registry exists with its expected mode and no registry statement
  is treated as gate authority;
- the v2 ReviewReport and v2 attestation exist at their exact declared paths;
- recomputed ProposalDigest equals both records;
- recomputed ReviewReportDigest and body SHA-256 equal the attestation;
- reviewer ID, closed freshness object, scope completeness, blocking count, and
  verdict exactly match;
- `scope_complete=true`, `blocking_finding_count=0`, and
  `verdict=READY_FOR_OWNER_DECISION` for an approval-or-rejection request;
- attestation `faithful` and all preservation booleans are true;
- reviewer ID is absent from both lineage arrays and the freshness sentinel
  array exactly equals the snapshot's unidentified sentinels;
- every prior ReviewReport digest resolves, rehashes, and the current
  `prior_report_digests` is exact-set-equal to all earlier closed reports;
- the attempt state sequence is valid and the current attempt is the first
  `UNUSED` attempt after zero or more attempts with a derived
  `AMBIGUOUS_COMPLETE` conclusion; and
- the mandatory live snapshot recheck succeeds.

A `rejection-only` request may use a faithfully persisted
`BLOCKED`, `NOT_REVIEWABLE`, or `READY_FOR_OWNER_DECISION` report, but
all structural, freshness, prior-chain, and attempt-state checks still apply.
Continued correction needs no owner decision; the rejection-only route exists
only when explicit rejection is sought.

### Phase B: non-ambiguous post-decision validation

Phase B is evaluated only from raw `RECEIPT_RECORDED`; it never requires a
pre-existing `DECIDED` conclusion. The verifier repeats every common
structural and identity check except the pre-request `UNUSED` eligibility
check, replaces that check with earlier attempts all
`AMBIGUOUS_COMPLETE`, the current attempt raw `RECEIPT_RECORDED`, and all
later attempts `UNUSED`, and also requires:

- the OwnerDecisionRequest path and recomputed digest exactly equal the values
  in both assessment and receipt;
- request, assessment, and receipt proposal digests each exactly equal the
  recomputed ProposalDigest;
- request, assessment, and receipt decision-owner IDs each exactly equal
  `ProposalSnapshot.adr.decision_owner_id`;
- receipt `adr_id` exactly equals `ProposalSnapshot.adr.id`;
- request attempt, proposal, owner, and request kind equal the assessment, and
  its typed review and attestation paths and digests equal the receipt;
- request `review_body_sha256` equals the recomputed body hash;
- request packet content exactly regenerates from the typed fields and both
  request-text and packet-content hashes reproduce;
- receipt report and attestation paths resolve to the exact v2 records whose
  recomputed digests equal the request and receipt;
- receipt review verdict equals the report and attestation verdict;
- assessment response evidence is closed and its content digest reproduces;
- receipt `decision_assessment_path` exactly equals the current attempt's
  predeclared assessment path; that exact assessment resolves, its v2 identity
  digest recomputes, and the result exactly equals
  `receipt.decision_assessment_digest`;
- assessment and receipt attempt, proposal, owner, and result or decision
  values exactly agree;
- `OK` uses `approval-or-rejection` and a READY report; `DENY` may use
  either request kind and any faithfully persisted primary verdict;
- the ApprovalReceiptDigest used by transition recomputes; and
- the mandatory live snapshot recheck succeeds immediately before the write.

Success of every Phase B check derives `DECIDED`. Immediately before
transition, the verifier reruns Phase B against the exact live raw
`RECEIPT_RECORDED` state and may use only the newly derived `DECIDED`
conclusion. Phase B failure derives no decision and authorizes no transition.

A missing or substituted request, report, body, attestation, assessment, or
receipt fails closed. Raw request text alone never substitutes for typed digest
equalities.

### Exact mechanical transition bytes

The pre-transition ADR must be UTF-8 without BOM, must use ASCII LF line
endings, and must contain each of the following exact LF-terminated byte
strings exactly once. This JSON array is notation: each `\n` denotes one
terminal ASCII LF, and the JSON quotes, commas, indentation, and backslash are
not part of a matched ADR line.

~~~json
[
  "- Status: Proposed\n",
  "- Reviewed Proposal: Pending\n",
  "- Approval Receipt: Pending\n"
]
~~~

For `OK`, replace them respectively with the byte strings denoted by:

~~~json
[
  "- Status: Accepted\n",
  "- Reviewed Proposal: sha256=<ProposalDigest>\n",
  "- Approval Receipt: <receipt_path>#sha256=<ApprovalReceiptDigest>\n"
]
~~~

For `DENY`, the first replacement is `- Status: Rejected` and the other
two replacements are identical in grammar. Angle-bracket expressions are
substituted without brackets. `receipt_path` is the exact predeclared path
for the decided attempt. Digests are 64 lowercase hexadecimal characters.
Each replacement has exactly one ASCII space after the colon and one terminal
LF. No quoting, extra delimiter, trailing space, carriage return, or additional
line is permitted.

The transition algorithm verifies the three exact before-lines, performs only
those three full-line replacements, and proves every other byte is identical.
Immediately before and after the write it rechecks the universe, selected
dependencies, mutable registry mode, review chain, request, assessment,
receipt, and attempt states. The post-write check permits only the exact
three-line ADR after-image and the already declared append-only outputs. Any
other byte or path-set change fails closed.

### Non-authorization boundary

The author prepares the Proposed ADR, evidence, planned implementation impact,
and planned change set only. A Proposed ADR, ProposalSnapshot, validation
result, review verdict, recommendation, test result, or Follow-up authorizes no:

- implementation or implementation mutation;
- root removal, garbage collection, or purge;
- destructive migration;
- release or deployment; or
- completion claim for the ADR or related task.

Such work may begin only after an `OK` ApprovalReceipt bound to the exact
reviewed proposal and a valid mechanical transition to Accepted. Additional
authorization may still be required for destructive, release, deployment, or
external-write actions; ADR acceptance does not broaden their scope.

### Claims and evidence

- **C-0401:** Independent review before owner decision reduces the chance that
  the decision owner is the first person to discover candidate defects.
  - **E-0401:** The decision owner explicitly required the separation.
- **C-0402:** Proposal and dependency digests prevent a verdict from moving to
  an unreviewed revision.
  - **E-0403:** The prior draft allowed an old verdict to be reused after
    candidate or dependency changes.
- **C-0403:** Immediate reviewer readback and report digest binding make author
  omission or weakening detectable before a report qualifies.
  - **E-0403:** Fidelity verification only on later re-review left zero-blocker
    initial reports unprotected.
- **C-0404:** A separate fresh full-snapshot final review prevents correction
  verification from becoming approval readiness by the original reviewer.
  - **E-0403:** The decision owner explicitly required a fresh final reviewer.
- **C-0405:** Exact ApprovalReceipt binding and a closed mechanical transition
  separate technical readiness from owner authority.
  - **E-0401:** The requested Subagent role precedes and does not replace owner
    approval.
- **C-0406:** Explicit non-authorization prevents Proposed or reviewed work from
  being mistaken for implementation or operational authority.
  - **E-0403:** The prior `relevant implementation changes` language was
    identified as unsafe.
- **C-0407:** A live path-and-byte recheck at owner request and transition time
  prevents internally consistent old review records from authorizing a drifted
  dependency set.
  - **E-0403:** Exact dependency and approval binding was required before owner
    decision.
  - **E-0404 / BF-03:** The first exact-snapshot review found
    that frozen records alone did not prevent post-review dependency drift.
- **C-0408:** Binding exact request and response evidence to a separate caller
  logical assessment preserves auditability without making one surface token a
  governance-kernel requirement.
  - **E-0409:** The decision owner required ADR-0005 review after rejecting the
    need for an exact token when a semantic caller mediates the decision.
- **C-0409:** Branch-specific output lifecycle rules preserve the fail-closed
  `AMBIGUOUS` path without making the non-ambiguous Phase B receipt optional.
  - **E-0411:** Proposal v8 exposed the contradiction created by requiring a
    receipt after every response while prohibiting one for `AMBIGUOUS`.
- **C-0414:** A narrowly scoped ADR-0005 bootstrap removes the self-acceptance
  cycle without activating the proposed repository-wide policy.
  - **E-0413 / BF-01:** Proposal v9 prohibited the receipt and transition that
    it required for its own acceptance.
- **C-0415:** A digest-bound OwnerDecisionRequest makes the exact report,
  attestation, evidence gaps, recommendations, risks, and request shown to the
  owner structurally inseparable from assessment and receipt.
  - **E-0413 / BF-02:** Proposal v9 allowed receipt-time report substitution.
- **C-0416:** Predeclared append-only attempts preserve ambiguous request and
  response history while permitting a bounded retry without overwrite.
  - **E-0413 / BF-03:** Proposal v9 could not re-enter Phase A after persisting
    an ambiguous assessment.
- **C-0417:** Closed freshness assertions prevent arbitrary equal strings from
  satisfying reviewer-separation checks.
  - **E-0413 / BF-04:** Proposal v9 left `reviewer_freshness` untyped.
- **C-0418:** Exact equality between the universe exclusion set and snapshot
  declarations prevents an author from hiding an arbitrary repository file.
  - **E-0413 / BF-05:** Proposal v9 constrained exclusions only in one
    direction.
- **C-0419:** Rehashing and exact-set comparison of every earlier closed
  ReviewReport prevents omission of historical blocking reports.
  - **E-0413 / BF-06:** Proposal v9 required sorting but not chain
    completeness.
- **C-0420:** Exact LF-terminated replacement lines make the status-transition
  after-image deterministic and byte-reviewable.
  - **E-0413 / BF-07:** Proposal v9 did not specify path/digest delimiters or
    exact replacement bytes.
- **C-0421:** Scope completeness and blocking count make primary verdict
  precedence deterministic while preserving findings discovered under partial
  scope.
  - **E-0413 / BF-08:** Proposal v9 allowed both `BLOCKED` and
    `NOT_REVIEWABLE` for the same observed state.
- **C-0422:** A closed create-only review-output state machine permits required
  after-write rechecks without accepting undeclared partial combinations.
  - **E-0414 / BF-V11-01:** Proposal v11 required body, report, and
    attestation writes but defined only the all-absent and all-present states.
- **C-0423:** Preserving the complete historical v1 ReviewReport parser and
  identity preimage makes prior-report exact-set validation reproducible
  without upgrading old verdicts.
  - **E-0414 / BF-V11-02:** Proposal v11 required rehashing v1 records whose
    closed contract and identity wrapper were not selected or defined.
- **C-0424:** Escaped byte-string notation preserves exact transition grammar
  without duplicating the literal metadata lines that the algorithm must match
  exactly once.
  - **E-0414 / BF-V11-03:** Proposal v11's illustrative fenced block made all
    three before-lines occur twice in the candidate bytes.
- **C-0425:** An explicit `ASSESSED` state makes the append-only interval
  between a non-ambiguous assessment write and receipt write valid and
  fail-closed.
  - **E-0414 / BF-V11-04:** Proposal v11 required an after-assessment recheck
    while the resulting presence combination matched no declared state.
- **C-0426:** Exact failed-output dependencies and independent conformance
  classification allow create-only recovery without overwriting mistakes or
  omitting valid unfavorable reports from the prior chain.
  - **E-0415:** Proposal v12 preserved a faithful READY body but failed before
    `REVIEW_REPORTED` because the persisted report substituted one prior
    digest; no attestation or owner request was permitted.
- **C-0427:** Separating raw presence states from derived validation
  conclusions lets pre-receipt and Phase B checks constructively establish
  authority without assuming their own result.
  - **E-0416 / BF-V13-01:** Proposal v13 defined `ASSESSED` and `DECIDED`
    partly by the same checks that required those conclusions as inputs.
- **C-0428:** Revalidating every receipt source binding during each Phase B
  replay prevents a recomputed receipt digest from legitimizing a substituted
  ADR identity or an unrelated assessment reference.
  - **E-0417 / BF-V14-01:** Proposal v14 omitted receipt ADR ID and assessment
    path and digest equalities from the checks that derive `DECIDED`.
- **C-0429:** Direct root equalities prevent mutually consistent decision
  records from substituting a proposal digest or decision-owner identity.
  - **E-0418 / BF-V15-01:** Proposal v15 required transitive record equality
    but did not bind the request's proposal and owner values to snapshot roots.
- **C-0430:** Binding ADR ID metadata, heading, path, and registry namespace
  prevents a receipt from naming a different ADR than the file transitioned.
  - **E-0419 / BF-V16-01:** Proposal v16 terminated receipt ADR equality at an
    unbound snapshot value and used an ambiguous source-mapping sentence.

## Alternatives

### Author self-review only

Not selected because it provides neither independence nor protection against
the author weakening its own persisted finding record.

### Review an ADR path without a dependency snapshot

Not selected because linked evidence or specifications could change while an
old verdict remains apparently current.

### Let the original reviewer issue final readiness after corrections

Not selected because response verification and fresh full-candidate review are
different checks.

### Treat a favorable review as approval

Not selected because technical review and decision authority are different
roles.

### Require exact owner-response tokens in every caller

Not selected because natural-language interpretation is a caller logical check,
not a structural kernel rule. It made clear mediated responses such as
`OKです。` structurally unusable without improving proposal or receipt binding.

### Store only the caller's interpreted decision

Not selected because a bare `OK` or `DENY` result cannot be audited against the
exact request and response that the caller interpreted.

### Bind only raw request text

Not selected because structural validation could not prove that the report and
attestation selected by the receipt were those typed into the owner packet.

### Delete or overwrite an ambiguous attempt

Not selected because it destroys exact request and response history. Attempts
are predeclared, immutable-intent, and append-only.

### Permit author-defined extra universe exclusions

Not selected because an extra exclusion can hide a necessary repository file
from the complete-path manifest.

### Use a free-form reviewer freshness string

Not selected because byte equality between two arbitrary strings does not
assert non-authorship or separation from prior and unidentified reviewers.

### Sign or seal every record in this ADR

Not selected here. Exact digests provide change detection, but authentication,
signing, and immutable backend policy require a separate decision.

## Consequences

Good:

- Owner approval requests bind one exact candidate, dependency closure, and
  qualifying report.
- Every persisted report receives immediate reviewer fidelity readback.
- Material corrections receive a different fresh full-snapshot reviewer.
- Proposed and review-ready states carry no implementation authority.
- Natural-language owner decisions remain usable through a recorded logical
  assessment bound to the exact typed request, displayed packet, and response
  evidence.
- Ambiguous attempts are retained append-only and can advance only to a
  predeclared next attempt.
- Universe exclusions and prior ReviewReport history are exact closed sets.
- Review body, report, and attestation writes advance through explicit
  create-only intermediate states.
- Non-ambiguous assessments remain auditable in an explicit `ASSESSED` state
  before deterministic receipt creation.
- Failed create-only review outputs remain exact dependencies and receive
  independent valid-report-versus-opaque-failure classification in a successor
  snapshot.
- Raw attempt presence states remain separate from the derived
  `RECEIPT_ELIGIBLE` and `DECIDED` validation conclusions.

Bad / Risk:

- ADR turnaround requires snapshot generation, report persistence readback,
  potentially two independent reviewers, and predeclared decision attempts.
- Dependency discovery can still miss semantic relationships; inaccessible
  necessary scope must become `NOT_REVIEWABLE`.
- Digest binding detects changes but does not authenticate reviewer or owner
  identity without a later signing/backend policy.
- The semantic caller and its interpretation profile become an explicit trust
  surface; structural validation cannot prove that its natural-language
  conclusion is correct.
- The v1 request and v2 assessment store exact packet and response text for
  replay;
  callers must avoid placing unrelated secrets or personal data in a decision
  exchange and apply any later retention policy explicitly.
- Exhausting all predeclared attempts requires a new material snapshot and
  fresh review before another owner request.

Neutral:

- Routine spelling or formatting corrections may use lighter diff review but
  still change the final ProposalDigest.
- Rejected ADR history remains historical and cannot satisfy a qualifying
  review for another ADR.
- Exact-token parsing remains available as an optional caller profile for a
  machine-to-machine interface, not as a kernel-wide requirement.

## Implementation Notes

No general implementation, published schema, reusable command, or
repository-wide transition policy is authorized while this ADR is Proposed.
The sole ADR-0005 bootstrap clause above does authorize its exact decision
artifacts and exact three-line Accepted or Rejected transition. Those artifacts
are evidence for deciding this ADR, not an implementation of the general
policy.

The planned implementation would publish closed record schemas and a
deterministic verifier after acceptance for ProposalSnapshot v5, universe v5,
ReviewReport and attestation v2, OwnerDecisionRequest v1,
OwnerDecisionAssessment v2, ApprovalReceipt v4, append-only attempt states,
create-only review-output states, the non-ambiguous `ASSESSED` state, and
failed-output recovery, raw attempt states, derived validation conclusions,
and exact transition bytes. It would not implement a kernel-owned
natural-language interpreter.

Review navigation uses the registry at
[`docs/reviews/adr-0005/README.md`](../reviews/adr-0005/README.md). Each pass and
attestation is a separate file. The registry is an exact mutable-registry
universe exclusion whose path and mode remain checked but whose bytes are not a
gate input. OwnerDecisionRequest and ApprovalReceipt bind the qualifying report
and attestation directly.

## Review

- Specialist review: E-0404, E-0405, E-0406, and E-0407 returned BLOCKED on
  successive ADR-0005-specific exact snapshots. Their findings are reflected
  in this revision. E-0405's immediate readback correctly failed persistence fidelity;
  E-0406 and E-0407 received faithful readback without making their BLOCKED
  verdicts qualifying. A different fresh reviewer must inspect the complete
  corrected snapshot before it can become ready for owner decision. The prior
  combined ADR-0004 history review remains historical context and does not
  qualify.
- Fresh final review: E-0408 returned `READY_FOR_OWNER_DECISION` for the prior
  exact-token proposal. E-0409 then required a material semantic change, so
  that readiness is historical. E-0410 returned `READY_FOR_OWNER_DECISION` for
  Proposal v8, but E-0411 then identified a blocking lifecycle contradiction.
  E-0412 returned readiness for Proposal v9; E-0413 subsequently supplied eight
  additional blocking findings in those exact ADR bytes. All three readiness
  records are historical and cannot qualify this correction. E-0414 then
  returned a faithfully attested `BLOCKED` verdict for Proposal v11 after
  reproducing its complete repository basis. Its four lifecycle and
  reproducibility findings are reflected in this revision. Proposal v12 then
  received a fresh READY body, but E-0415 records that report persistence
  failed before `REVIEW_REPORTED`; it has no attestation and cannot qualify.
  Proposal v13 then received the faithfully attested E-0416 BLOCKED report,
  which found self-reference between attempt states and their establishing
  checks. The failed-output recovery and raw-state-versus-derived-conclusion
  corrections are reflected in this revision. Proposal v14 then received the
  faithfully attested E-0417 BLOCKED report because Phase B omitted three
  receipt source-binding equalities. Those equalities are reflected in this
  revision. Proposal v15 then received the faithfully attested E-0418 BLOCKED
  report because proposal and owner values were only transitively equal. The
  direct root equalities are reflected in this revision. Proposal v16 then
  received the faithfully attested E-0419 BLOCKED report because ADR ID lacked
  a document root. The metadata, heading, path, and registry equalities are
  reflected in this revision. A different fresh reviewer must inspect the
  complete new snapshot.
- Non-specialist review: E-0403 returned BLOCKED on the prior ADR-0005 digest
  and supplied the corrections incorporated in this proposal.
- Root-chain review: No Accepted repository document defines the general
  transition policy. E-0401, E-0409, and E-0413 support only the bounded
  ADR-0005 bootstrap clause; general policy remains inactive until a bound
  request, assessment, receipt, and exact transition accept it.

## Follow-ups

These items are planning records, not work authorization while this ADR remains
Proposed:

- Freeze the corrected ADR-0005 ProposalSnapshot under E-0401, E-0409, and
  E-0413 after incorporating E-0414 through E-0419.
- Obtain an independent review, persist it separately, and obtain immediate
  reviewer digest readback.
- If corrections are needed, obtain a different fresh full-snapshot reviewer
  for the final readiness decision.
- Only after an exact OwnerDecisionRequest receives a bound non-ambiguous `OK`
  assessment and v4 receipt, apply the exact three-line Accepted transition and
  separately plan implementation of the general schemas and verifier.

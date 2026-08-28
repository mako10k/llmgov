# ADR-0005 structural verifier v1 conformance matrix

- Status: Implementation contract candidate
- Source decision: ADR-0005, Accepted
- Source baseline: `69cdf2546d1319168dfd3d6f645017c0b97d1e4e`
- Matrix version: 1
- Matrix date: 2026-08-28
- PERT task: `CONTRACT_MATRIX`

This matrix translates the Accepted ADR-0005 prose into an implementation and
test contract. It is subordinate to ADR-0005: if this document and the ADR
conflict, the ADR wins and this matrix must be corrected before implementation
continues.

## Scope and responsibility boundary

The first implementation stage is a read-only structural verifier. It parses,
identifies, resolves, and cross-checks already stored records and derives
lifecycle conclusions without writing records or modifying the governed ADR.
The later write stage is separately gated in the PERT plan.

The kernel does not interpret natural-language rules, review prose, or owner
responses. The semantic caller owns the logical `OK`, `DENY`, or `AMBIGUOUS`
assessment and records its exact response evidence, interpreter profile,
result, and rationale. The structural verifier checks only that the assessment
is closed, digest-bound, source-bound, and lifecycle-consistent.

Rejected ADR-0004 schemas and audit code are historical inputs only. Sidecar
mode (Issue #1), hierarchical rule contradiction checking, release,
deployment, remote writes, pull requests, merge, and push are outside this
contract.

Sources: `docs/adr/0005-independent-pre-approval-review-gate.md:190-198`,
`:802-853`, `:1113-1128`, and `:1356-1379`.

## Evidence chain

### Evidence

- **E-CONTRACT-001:** ADR-0005 is `Accepted` and names the exact reviewed
  ProposalDigest and ApprovalReceipt at
  `docs/adr/0005-independent-pre-approval-review-gate.md:1-18`.
- **E-CONTRACT-002:** On 2026-08-28, RFC 8785 JCS replay with
  `scripts/canonical-v1.mjs` reproduced all six domain-separated identities:
  Proposal `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3`,
  ReviewReport `baa78ecc78061889bbdaa7f1a52e95047707d9095c236d51864a463ceaabe2d6`,
  attestation `03d12a5df3bdad2fd131a2e6250415066733698323292722b0c90797bcf6b0df`,
  request `0b7e968db6b37b7e4c81af7a43d3f2f7c83e8f58f3540d8346adab5c1f9c0a0e`,
  assessment `6650b0021dc44d90a0a97aa2111ad95d5baa6049aed2fa87f74bea35f12eaad4`,
  and receipt `1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735`.
- **E-CONTRACT-003:** The same replay reproduced universe JCS SHA-256
  `444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee`;
  the stored universe byte SHA-256 is
  `9190a6691dc7614551129258352cf48787a34a0e1ccb86d991124574d70ac2ff`.
- **E-CONTRACT-004:** Every one of the 122 manifest `files` entries matches
  commit `69cdf2546d1319168dfd3d6f645017c0b97d1e4e` except the governed ADR.
  Reversing only the three accepted transition lines reconstructs ADR byte
  SHA-256 `81c6798fe3d2537a8ba28eda2eecaaed8fc4882f6d0afaa32e227770b56aad92`,
  exactly matching Proposal v17.

### Claims

- **C-CONTRACT-001 📜✅:** ADR-0005 and its exact accepted evidence chain are
  sufficient high-trust sources for a structural verifier contract.
  - References: E-CONTRACT-001, E-CONTRACT-002.
- **C-CONTRACT-002 📜✅:** The accepted record identities and the Proposed ADR
  before-image are mechanically reproducible from preserved repository
  artifacts.
  - References: E-CONTRACT-002, E-CONTRACT-003, E-CONTRACT-004.
- **C-CONTRACT-003 📜➖:** A structural implementation must preserve the
  caller-owned semantic boundary and must not promote review readiness, tests,
  or digest validity into owner authority.
  - References: E-CONTRACT-001 and ADR-0005 `:1113-1128`.

### Actions

- **A-CONTRACT-001 🚀 [実行済み]:** Publish this matrix as the implementation
  contract candidate.
  - References: C-CONTRACT-001, C-CONTRACT-002, C-CONTRACT-003.
- **A-CONTRACT-002 🚀 [提案]:** Implement closed schemas only after this matrix
  passes repository review.
  - References: C-CONTRACT-001, C-CONTRACT-003.
- **A-CONTRACT-003 🚀 [提案]:** Implement identity, lifecycle, and repository
  verification in the PERT order; do not add write operations to the read-only
  MVP.
  - References: C-CONTRACT-002, C-CONTRACT-003.

## Accepted package baseline

The byte SHA-256 column identifies the current stored file. The identity
column identifies the ADR-defined JCS wrapper, not the file bytes.

| Artifact | Stored byte SHA-256 | ADR-defined identity |
| --- | --- | --- |
| Accepted ADR | `c512d0a17caa24207d03eccd1edfd02864e57fd211b68869b722613f5e20deeb` | Proposed before-image SHA-256 `81c6798fe3d2537a8ba28eda2eecaaed8fc4882f6d0afaa32e227770b56aad92` |
| ProposalSnapshot v17 | `cd86ddf053e6fe7d48ade59af3f7de656d323ece75a3d23cbadc94fc1b795e74` | ProposalDigest `0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3` |
| Repository universe v17 | `9190a6691dc7614551129258352cf48787a34a0e1ccb86d991124574d70ac2ff` | unwrapped JCS SHA-256 `444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee` |
| ReviewReport pass 15 | `aa5ca4c17c762007f29e34ff06336d7c9a34e5670b5b749f2004947b7008add3` | ReviewReportDigest `baa78ecc78061889bbdaa7f1a52e95047707d9095c236d51864a463ceaabe2d6` |
| Persistence attestation pass 15 | `9e03e24145c78985c6a24da96d6cfbc1f28fc7c5518e69ec63978ce892d81727` | AttestationDigest `03d12a5df3bdad2fd131a2e6250415066733698323292722b0c90797bcf6b0df` |
| OwnerDecisionRequest attempt 1 | `bbb507d4f025d5b1ef8393beff5ea3e8bfe17a425b1d9206fea4f803902539ce` | RequestDigest `0b7e968db6b37b7e4c81af7a43d3f2f7c83e8f58f3540d8346adab5c1f9c0a0e` |
| OwnerDecisionAssessment attempt 1 | `53ddfc72afcbb62d2e2ada3d676dcba9fa187bfde54504d1c02c17b7a587e20d` | AssessmentDigest `6650b0021dc44d90a0a97aa2111ad95d5baa6049aed2fa87f74bea35f12eaad4` |
| ApprovalReceipt attempt 1 | `e8ee09e9b5bd4e2793043bd6cb33a34f00e82a8b7923872b75345da373815401` | ApprovalReceiptDigest `1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735` |

The golden conformance fixture must use the preserved acceptance package, not
assume that the current working tree still equals the proposal universe.
Commit `69cdf2546d1319168dfd3d6f645017c0b97d1e4e` plus the exact inverse of the
three-line transition reconstructs the manifest-bound Proposed input.

## Universal parsing and value rules

| ID | Requirement | Failure result | Source |
| --- | --- | --- | --- |
| U-01 | Decode exact stored bytes as UTF-8 where the profile requires text. Reject a BOM where explicitly forbidden. | invalid | ADR `:401-449`, `:1073-1085` |
| U-02 | Parse JSON with duplicate-member detection before ordinary object construction. Every declared closed object rejects missing, additional, and duplicate members. | invalid | ADR `:459-469`, `:720-800`, `:802-853`, `:855-890` |
| U-03 | Enforce I-JSON values and RFC 8785 JCS through ADR-0003. Do not normalize strings, paths, IDs, or sentinels. | invalid | ADR `:485-505`, `:591-650` |
| U-04 | Every current member named `*_sha256` or `*_digest` is exactly 64 lowercase hexadecimal characters. | invalid | ADR `:498-505` |
| U-05 | Every time is an RFC 3339 string. Timestamp syntax is structural; truth or actor authentication is not implied. | invalid syntax or residual trust risk | ADR `:498-505`, `:1323-1344` |
| U-06 | Non-empty-string, boolean, integer, ordering, uniqueness, and enum constraints are applied before identity acceptance. | invalid | ADR `:293-325`, `:459-469`, `:535-574` |
| U-07 | Identity hashing consumes only the stated wrapper or complete universe. No BOM, prefix, suffix, or trailing LF is added. | identity mismatch | ADR `:485-500`, `:591-650`, `:786-798`, `:837-851`, `:880-890` |

## Closed record members

All objects in this section have exactly the listed members.

### ProposalSnapshot v5

| Object | Exact members |
| --- | --- |
| ProposalSnapshot | `schema`, `created_at`, `adr`, `repository_basis`, `dependency_selection`, `discovery_methods`, `mutable_registry`, `review_outputs`, `decision_attempts`, `planned_implementation`, `review_lineage` |
| `adr` | `id`, `path`, `byte_sha256`, `decision_owner_id` |
| `repository_basis` | `kind`, `root_id`, `snapshot_path`, `manifest_schema`, `manifest_path`, `manifest_byte_sha256`, `manifest_jcs_sha256`, `manifest_entry_count`, `git_basis` |
| `dependency_selection` | `universe_rule`, `default_role`, `role_overrides` |
| each `role_overrides` item | `role`, `paths` |
| `mutable_registry` | `path`, `role`, `reason`, `expected_mode` |
| each `review_outputs` item | `path`, `role`, `reason`, `expected_mode` |
| each `decision_attempts` item | `attempt_id`, `request_path`, `assessment_path`, `receipt_path`, `expected_mode` |
| `planned_implementation` | `authorized`, `summary` |
| `review_lineage` | `author_ids`, `prior_reviewer_ids` |

Source: ADR `:244-325`.

### RepositoryCandidateUniverse v5

| Object | Exact members |
| --- | --- |
| universe | `schema`, `created_at`, `root_id`, `enumeration_profile`, `excluded_file_paths`, `files` |
| each `excluded_file_paths` item | `path`, `role`, `binding_id`, `reason`, `expected_mode` |
| each `files` item | `mode`, `path`, `sha256` |

Source: ADR `:326-399`.

### Review records

| Object | Exact members |
| --- | --- |
| ReviewReport v2 | `schema`, `proposal_digest`, `reviewer_id`, `reviewer_freshness`, `reviewed_at`, `scope_complete`, `blocking_finding_count`, `verdict`, `body_path`, `body_byte_sha256`, `prior_report_digests` |
| v2 `reviewer_freshness` | `profile`, `did_not_author`, `did_not_review_prior_snapshot`, `legacy_reviews_not_performed`, `unidentified_prior_review_sentinels` |
| historical ReviewReport v1 | `schema`, `proposal_digest`, `reviewer_id`, `reviewer_freshness`, `reviewed_at`, `verdict`, `body_path`, `body_byte_sha256`, `prior_report_digests` |
| ReviewPersistenceAttestation v2 | `schema`, `proposal_digest`, `review_report_digest`, `report_record_path`, `body_path`, `body_byte_sha256`, `reviewer_id`, `reviewer_freshness`, `scope_complete`, `blocking_finding_count`, `verdict`, `inspected_scope_preserved`, `evidence_gaps_preserved`, `findings_preserved`, `faithful`, `readback_at` |

Historical v1 parsing exists only to reproduce identity and traverse the prior
set. It does not qualify a v1 report for current readiness and does not infer
v2 members.

Source: ADR `:526-651`.

### Decision records

| Object | Exact members |
| --- | --- |
| OwnerDecisionRequest v1 | `schema`, `attempt_id`, `proposal_digest`, `decision_owner_id`, `request_kind`, `created_at`, `review_report_path`, `review_report_digest`, `review_body_sha256`, `review_persistence_attestation_path`, `review_persistence_attestation_digest`, `reproduced_evidence`, `unreproduced_evidence`, `recommendations`, `risks`, `request_text`, `request_text_sha256`, `packet_evidence` |
| request `packet_evidence` | `capture_profile`, `media_type`, `content`, `content_sha256` |
| OwnerDecisionAssessment v2 | `schema`, `attempt_id`, `proposal_digest`, `decision_owner_id`, `request_kind`, `assessed_at`, `owner_decision_request_path`, `owner_decision_request_digest`, `response_evidence`, `interpreter`, `result`, `rationale` |
| assessment `response_evidence` | `capture_profile`, `media_type`, `content`, `content_sha256` |
| assessment `interpreter` | `id`, `profile` |
| ApprovalReceipt v4 | `schema`, `attempt_id`, `adr_id`, `decision_owner_id`, `decision`, `decided_at`, `proposal_digest`, `owner_decision_request_path`, `owner_decision_request_digest`, `review_report_path`, `review_report_digest`, `review_persistence_attestation_path`, `review_persistence_attestation_digest`, `review_verdict`, `decision_assessment_path`, `decision_assessment_digest` |

Sources: ADR `:720-800`, `:802-853`, and `:855-890`.

## Fixed values, enums, collections, and scalar types

| Surface | Contract |
| --- | --- |
| Current schemas | `llmgov.adr-proposal-snapshot/v5`, `llmgov.repository-candidate-universe/v5`, `llmgov.review-report/v2`, `llmgov.review-persistence-attestation/v2`, `llmgov.owner-decision-request/v1`, `llmgov.owner-decision-assessment/v2`, `llmgov.approval-receipt/v4` |
| Historical identity schema | `llmgov.review-report/v1` only under its declared historical parser |
| Repository basis | `kind=complete-path-manifest`, `root_id=repository-root`, `manifest_schema=llmgov.repository-candidate-universe/v5`; `git_basis` is `unborn-head` or `commit:` plus 40 or 64 lowercase hexadecimal characters |
| Dependency selection | `universe_rule=all-manifest-files-except-exact-authorized-exclusions`; `default_role` is a non-empty string |
| Universe enumeration | `root_id=repository-root`, `enumeration_profile=working-tree-project-files/v4` |
| File modes | exactly `100644` or `100755`; `100755` means at least one executable bit is set, `100644` means none is set |
| Mutable registry | `role=mutable-registry`, reason `Append-only navigation registry; bytes are not gate input.`, mode `100644` |
| Review output roles | exactly one each: `review-body`, `review-report-record`, `review-persistence-attestation` |
| Exclusion roles | `universe-self`, `proposal-snapshot`, `mutable-registry`, `review-body`, `review-report-record`, `review-persistence-attestation`, `owner-decision-request`, `decision-assessment`, `approval-receipt` |
| Snapshot binding IDs | `snapshot` for universe-self, proposal snapshot, registry, and all review outputs; exact `attempt_id` for decision outputs |
| Fixed exclusion reasons | `Manifest self-exclusion.`, `Snapshot derived from manifest.`, registry and review-output reasons copied exactly, `Predeclared OwnerDecisionRequest output.`, `Predeclared OwnerDecisionAssessment output.`, `Predeclared ApprovalReceipt output.` |
| Attempts | at least two; contiguous `attempt-001`, `attempt-002`, ...; sorted with no skip or repetition |
| Proposed implementation flag | `planned_implementation.authorized=false`; `summary` is non-empty and grants no authority |
| Reviewer freshness | `profile=fresh-non-authoring/v1`; all three assertion booleans are `true`; sentinel array is exact |
| Review verdicts | `NOT_REVIEWABLE`, `BLOCKED`, `READY_FOR_OWNER_DECISION` |
| Request kind | `approval-or-rejection` or `rejection-only` |
| Inline evidence | `capture_profile=llmgov.inline-utf8-text/v1`; `media_type=text/plain;charset=utf-8` |
| Assessment result | `OK`, `DENY`, or `AMBIGUOUS` |
| Receipt decision | `OK` or `DENY`; never `AMBIGUOUS` |
| Proposal and universe leaves | all leaves are strings except non-negative integer `manifest_entry_count` and boolean `planned_implementation.authorized` |
| ReviewReport v2 leaves | `scope_complete` is boolean; `blocking_finding_count` is a non-negative integer; other scalar leaves are non-empty strings; freshness assertions are booleans |
| Attestation leaves | four preservation/fidelity values are booleans and must all be `true`; copied report scalars retain their types |
| Request, assessment, receipt | request scalar leaves are non-empty strings; its four arrays contain duplicate-free non-empty strings. Assessment leaves are non-empty strings. Every receipt value is a string. |

Ordering and uniqueness are semantic validation, not a JCS substitute:

- `discovery_methods`, every `paths` array, and both lineage arrays contain
  non-empty duplicate-free strings. Path and lineage arrays are Unicode-code-
  point sorted; discovery-method order is preserved.
- `role_overrides` is sorted by unique `role`; a path occurs in at most one
  override.
- `review_outputs` is sorted by `path`; attempts by `attempt_id`.
- universe exclusions and files are separately sorted by `path`, duplicate-
  free, and disjoint.
- `prior_report_digests` and freshness sentinels are sorted and duplicate-free.
- request evidence, recommendation, and risk arrays preserve presentation
  order and are duplicate-free; empty is allowed only when truthfully empty.

Sources: ADR `:257-325`, `:326-399`, `:459-469`, `:535-589`, `:722-800`,
`:809-853`, and `:857-890`.

## Canonical identities

The value placeholder below denotes the complete JSON object, not a string.

| Identity | Exact JCS input |
| --- | --- |
| ProposalDigest | `{"schema":"llmgov.adr-proposal-digest-input/v5","snapshot":<ProposalSnapshot>}` |
| Historical ReviewReportDigest v1 | `{"schema":"llmgov.review-report-input/v1","report":<ReviewReport-v1>}` |
| ReviewReportDigest v2 | `{"schema":"llmgov.review-report-input/v2","report":<ReviewReport-v2>}` |
| ReviewPersistenceAttestationDigest v2 | `{"schema":"llmgov.review-persistence-attestation-input/v2","attestation":<Attestation-v2>}` |
| OwnerDecisionRequestDigest v1 | `{"schema":"llmgov.owner-decision-request-input/v1","request":<Request-v1>}` |
| OwnerDecisionAssessmentDigest v2 | `{"schema":"llmgov.owner-decision-assessment-input/v2","assessment":<Assessment-v2>}` |
| ApprovalReceiptDigest v4 | `{"schema":"llmgov.approval-receipt-input/v4","receipt":<Receipt-v4>}` |
| Universe JCS SHA-256 | complete universe object, with no wrapper |

Every identity is lowercase hexadecimal SHA-256 of the RFC 8785 JCS UTF-8
bytes of exactly the listed input. Exact stored-byte SHA-256 remains separate.

Sources: ADR `:485-500`, `:591-650`, `:786-798`, `:837-851`, and `:880-890`.

## Repository, ADR, path, and mode validation

| ID | Requirement |
| --- | --- |
| P-01 | Enumerate every filesystem entry below the repository root without following symlinks. Omit only the root `.git` implementation-metadata entry and the exact declared exclusions. No other hidden name is special. |
| P-02 | A symlink, special file, unreadable path, case collision, undeclared omission, or undeclared addition invalidates the universe. |
| P-03 | A governed path is one literal, case-sensitive, repository-relative POSIX regular-file path. Reject absolute paths, backslashes, empty, `.` or `..` segments, traversal, globs, wildcards, aliases, directory paths, prefixes, and any resolution outside the root. |
| P-04 | Apply path syntax only to members named `path`, ending `_path`, or arrays named `paths`. Schema IDs, roles, reasons, binding IDs, and `.git` are data. |
| P-05 | `manifest_entry_count` equals `files.length`; byte and JCS manifest digests both reproduce; `git_basis` reproduces. |
| P-06 | Every role-override path and the ADR path occur exactly once in `files`; the ADR file hash equals `adr.byte_sha256`. |
| P-07 | Review-output and decision-attempt paths are globally unique and disjoint from manifest `files`. Every required absence means no entry of any kind at the literal path. |
| P-08 | The exclusion set is exact-set-equal to the mechanically derived universe-self, proposal-snapshot, registry, review-output, and every declared attempt output. No author-defined extra exclusion is accepted. |
| P-09 | Universe-self, snapshot, and registry exist with expected modes at ProposalDigest computation. Review and attempt outputs are absent then. |
| P-10 | Registry bytes are never gate input, but the exact path must exist with mode `100644` at freeze, around every output write, and around transition. |

ADR identity has a four-way root binding. For `ADR-NNNN`, `NNNN` is exactly
four ASCII digits; the bound bytes contain exactly one metadata line
`- ADR ID: ADR-NNNN`; the first line begins `# ADR-NNNN: ` with a non-empty
title; the path is `docs/adr/NNNN-<slug>.md` with a lowercase ASCII
letter/digit single-hyphen slug; and the registry is exactly
`docs/reviews/adr-NNNN/README.md`. All four representations must agree.
`decision_owner_id` comes from the separate `Decision Owner ID` metadata line;
the human-readable `Decision Owner` is display-only.

Sources: ADR `:249-399`, `:447-483`, and `:668-696`.

## Review-output lifecycle

| State | Body | Report | Attestation | Additional structural condition |
| --- | --- | --- | --- | --- |
| `REVIEW_UNUSED` | absent | absent | absent | required for ProposalDigest computation |
| `REVIEW_BODY` | valid expected-mode UTF-8 Markdown | absent | absent | observed body hash becomes report input |
| `REVIEW_REPORTED` | valid | valid closed v2 | absent | proposal/body bindings, verdict precedence, identity, and complete prior set reproduce |
| `REVIEW_ATTESTED` | valid | valid | valid closed v2 | all copied values match and four preservation/fidelity booleans are true |

Only adjacent create-only transitions are allowed. Existing outputs are never
deleted, overwritten, renamed, or retargeted. An invalid post-write state is
preserved as history and requires a material successor snapshot.

The successor selects every failed output by exact path, mode, and byte hash
as `failed-review-output-history` and declares new, never-written output paths.
A fresh reviewer independently classifies a failed report as either a closed
historical ReviewReport whose digest must enter the prior set, or opaque failed
bytes excluded from that set. A body without a conforming report receives no
invented digest. Disagreement or unavailable evidence is `NOT_REVIEWABLE`.

Sources: ADR `:401-449`.

## Verdict precedence and prior lineage

Verdict selection is deterministic:

1. `scope_complete=false` yields `NOT_REVIEWABLE`, regardless of count.
2. Otherwise a positive `blocking_finding_count` yields `BLOCKED`.
3. Otherwise the verdict is `READY_FOR_OWNER_DECISION`.

The body preserves every discovered blocking finding and every inaccessible
necessary item. `blocking_finding_count` counts findings even when scope is
incomplete.

The current prior set is exact-set-equal to every discoverable earlier closed
v1 or v2 ReviewReport in selected same-lineage dependencies, for every verdict.
Each listed digest resolves to exactly one record, the record is parsed under
its declared schema, and its identity is recomputed. Body-only history has no
invented digest. Historical v1 attestations remain opaque evidence and never
qualify as v2.

The current reviewer ID is absent from both snapshot lineage arrays. Every
unidentified historical reviewer is represented exactly as
`unidentified:<evidence-id>:<ordinal>` and the v2 freshness sentinel array is
exact-set-equal to those snapshot sentinels.

Sources: ADR `:293-325`, `:507-524`, and `:526-651`.

## Request packet contract

The structural verifier regenerates `packet_evidence.content` from the typed
request fields. Each displayed line, including the final line, ends in exactly
one ASCII LF:

```text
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
```

Path and digest substitutions are unquoted. Arrays and request text use their
JCS UTF-8 representation. No heading, Markdown, indentation, blank line, CR,
extra space, prefix, suffix, or additional terminal LF is permitted.
`request_text_sha256` hashes the exact Unicode scalar sequence encoded as
UTF-8 without BOM or normalization. `content_sha256` hashes the exact rendered
packet UTF-8 bytes. The caller must present this exact content, but delivery and
owner authentication remain external trust boundaries.

Source: ADR `:720-800`.

## Cross-record and source-root equalities

Record-to-record agreement never substitutes for a direct authoritative-root
check.

| Phase/surface | Required exact equalities |
| --- | --- |
| Snapshot ↔ ADR | `adr.id` equals metadata, heading, filename namespace, and registry namespace; `adr.path` and byte hash equal the manifest entry; `decision_owner_id` equals ADR metadata |
| Snapshot ↔ universe | manifest schema, root, stored-byte digest, unwrapped JCS digest, count, snapshot and manifest paths, exclusions, modes, and live file set all reproduce |
| Report ↔ snapshot/live | report `proposal_digest` equals recomputed ProposalDigest; report path and body path equal predeclared outputs; live body hash equals `body_byte_sha256`; reviewer freshness and prior set are complete |
| Attestation ↔ report/live | proposal, report digest/path, body path/hash, reviewer ID/freshness, scope flag, count, and verdict exactly match; all four booleans are true |
| Request ↔ snapshot roots | attempt and request path equal the currently eligible declaration; proposal equals recomputed ProposalDigest; owner equals snapshot ADR owner |
| Request ↔ live review | report path/digest, body hash, attestation path/digest equal the current qualifying chain at creation and every replay |
| Assessment ↔ request | request path/digest resolves; attempt, proposal, owner, and request kind match; proposal and owner also independently equal snapshot roots; response evidence digest reproduces |
| Receipt ↔ assessment | assessment path is the current attempt's predeclared path, identity recomputes, and digest, attempt, proposal, owner, and result/decision match |
| Receipt ↔ request/review | request path/digest, report path/digest, attestation path/digest, proposal, owner, and verdict match the exact live records |
| Receipt ↔ ADR | `adr_id` equals `ProposalSnapshot.adr.id`; direct metadata-heading-path-registry binding has already succeeded |
| Transition ↔ receipt | receipt digest recomputes; receipt path is the decided attempt's predeclared path; decision selects only the exact Accepted or Rejected after-line |

Additional decision constraints:

- `OK` requires `request_kind=approval-or-rejection`, assessment result and
  receipt decision `OK`, and review verdict `READY_FOR_OWNER_DECISION`.
- `DENY` accepts either request kind and any faithfully persisted primary
  verdict; assessment and receipt both say `DENY`.
- An affirmative semantic response to `rejection-only` maps to `DENY`.
- `AMBIGUOUS` never creates a receipt or authorizes a transition.

Sources: ADR `:668-696`, `:720-890`, `:921-991`, and `:1026-1069`.

## Decision-attempt raw states

Raw states are determined only from presence, mode, declared closed profile,
attempt ID, and the basic assessment-to-receipt result relation. They do not
assume a later validation conclusion.

| Raw state | Request | Assessment | Receipt | Required result relation |
| --- | --- | --- | --- | --- |
| `UNUSED` | absent | absent | absent | none |
| `REQUESTED` | valid v1 | absent | absent | request is for this attempt |
| `AMBIGUOUS` | valid v1 | valid v2 | absent | assessment result `AMBIGUOUS` |
| `ASSESSED` | valid v1 | valid v2 | absent | assessment result `OK` or `DENY` |
| `RECEIPT_RECORDED` | valid v1 | valid v2 | valid v4 | assessment result and receipt decision are the same `OK` or `DENY` |
| `INVALID` | any other combination | any other combination | any other combination | presence, mode, parse, profile, attempt, or basic result relation failed |

Source: ADR `:892-919`.

## Derived conclusions

| Conclusion | Constructive inputs | Authority produced |
| --- | --- | --- |
| `AMBIGUOUS_COMPLETE` | current raw `AMBIGUOUS`; earlier attempts already derive `AMBIGUOUS_COMPLETE`; later attempts raw `UNUSED`; full common/live checks; request/assessment/root/review/packet/response equalities; receipt absent | only the next declared attempt becomes eligible |
| `RECEIPT_ELIGIBLE` | current raw `ASSESSED`; earlier attempts derive `AMBIGUOUS_COMPLETE`; later attempts raw `UNUSED`; exact pre-receipt validation succeeds | only one create at the current predeclared receipt path |
| `DECIDED` | current raw `RECEIPT_RECORDED`; earlier attempts derive `AMBIGUOUS_COMPLETE`; later attempts raw `UNUSED`; full Phase B succeeds | only the exact mechanical transition becomes potentially eligible |

No conclusion is a filesystem presence state. Each is recomputed from exact
live records whenever used. Raw `ASSESSED` does not imply
`RECEIPT_ELIGIBLE`; raw `RECEIPT_RECORDED` does not imply `DECIDED`.
No derivation may require its own conclusion as an input.

Attempts are consumed in ascending order. Invalid, incomplete, or failed
derived states permit neither a later attempt nor transition and require a
material successor snapshot with exact historical dependencies. Exhausting all
declared ambiguous attempts has the same successor-snapshot requirement.

Sources: ADR `:892-993`.

## Validation phases

| Phase | Required input state | Required checks/result |
| --- | --- | --- |
| Proposal freeze / ProposalDigest | `REVIEW_UNUSED`; every attempt `UNUSED` | closed snapshot/universe, exact paths and exclusions, live manifest, digests, count, modes, ADR roots, registry presence, lineage |
| After review-body create | prior `REVIEW_UNUSED` | live recheck and exact `REVIEW_BODY`; observe body hash |
| After report create | prior `REVIEW_BODY` | live recheck and exact `REVIEW_REPORTED`; report identity, verdict, body, and prior set reproduce |
| After attestation create | prior `REVIEW_REPORTED` | live recheck and exact `REVIEW_ATTESTED`; same-reviewer readback and all fidelity values true |
| Common pre-decision | `REVIEW_ATTESTED`; first eligible attempt `UNUSED`; earlier `AMBIGUOUS_COMPLETE`; later `UNUSED` | common structural, root, live universe, review-chain, prior-set, registry, and attempt-sequence validation |
| After request create | current raw `REQUESTED` | repeat live checks; request path/profile/root/review identities and packet reproduce |
| After ambiguous assessment | current raw `AMBIGUOUS` | repeat common checks with current ambiguous state; request-assessment-root equality, packet, response evidence, and receipt absence; derive `AMBIGUOUS_COMPLETE` |
| Before receipt create | current raw `ASSESSED` | pre-receipt validation; derive `RECEIPT_ELIGIBLE` without assuming it |
| After receipt create | current raw `RECEIPT_RECORDED` | immediate full Phase B; derive `DECIDED` without assuming it |
| Immediately before transition | freshly re-read raw `RECEIPT_RECORDED` | rerun full Phase B; recompute receipt identity and `DECIDED` |
| Immediately after transition | exact Accepted or Rejected three-line after-image | repeat universe, selected dependency, registry mode, review, request, assessment, receipt, and attempts; permit only declared outputs and exact ADR after-image |

For `approval-or-rejection`, common validation additionally requires
`scope_complete=true`, zero blocking findings, and READY verdict. A
`rejection-only` request may use any faithfully persisted primary verdict but
still requires every structural, freshness, prior-chain, root, and attempt
check.

Sources: ADR `:668-696`, `:892-1069`, and `:1105-1111`.

## Exact transition bytes

Before transition, the ADR is UTF-8 without BOM, uses ASCII LF, and contains
each exact LF-terminated before-line exactly once:

```text
- Status: Proposed
- Reviewed Proposal: Pending
- Approval Receipt: Pending
```

For `OK`, their exact replacements are:

```text
- Status: Accepted
- Reviewed Proposal: sha256=<ProposalDigest>
- Approval Receipt: <receipt_path>#sha256=<ApprovalReceiptDigest>
```

For `DENY`, only the first replacement changes to `- Status: Rejected`.
Each line has one ASCII space after the colon, no trailing space or CR, and one
terminal LF. The algorithm performs only these three full-line replacements
and proves every other byte is identical. Path and digests come from the
freshly validated decided attempt.

Source: ADR `:1071-1111`.

## Fail-closed result distinctions

The verifier must preserve useful distinctions instead of collapsing them
into success or a generic unknown:

- missing required path versus path present with wrong kind;
- parse/closure/profile invalid versus identity mismatch;
- stale proposal, dependency, review, request, assessment, or receipt;
- scope-incomplete `NOT_REVIEWABLE` versus complete-scope `BLOCKED`;
- raw `AMBIGUOUS` versus derived `AMBIGUOUS_COMPLETE`;
- raw `ASSESSED` versus derived `RECEIPT_ELIGIBLE`;
- raw `RECEIPT_RECORDED` versus derived `DECIDED`;
- explicit `DENY` versus absent, unreachable, conflicting, or ambiguous owner
  result; and
- invalid authority chain or live drift versus a valid but non-authorizing
  record.

Every failed mandatory equality, inaccessible necessary artifact, ambiguous
conformance classification, unexpected presence combination, or live drift
fails closed. A digest match is evidence of byte identity only; it does not
authenticate an actor.

## Conformance gates

| Gate | Required evidence before completion |
| --- | --- |
| `SCHEMA_PROFILES` | Every object above has a closed schema; invalid additional, missing, duplicate, type, enum, sorting, uniqueness, time, digest, path, and mode fixtures fail |
| `RAW_IDENTITY_CORE` | Duplicate-aware raw parsing; I-JSON/JCS vectors; all eight identity rows; all accepted package identities reproduce |
| `LIFECYCLE_CORE` | Table-driven coverage of four review states, six raw attempt states, three derived conclusions, verdict precedence, and every forbidden transition |
| `REPOSITORY_VERIFIER` | Exact universe/exclusion equality, filesystem-kind/mode/path checks, ADR four-way binding, current/prior review resolution, common validation, and Phase B replay are read-only |
| `CONFORMANCE_KIT` | Proposal v17 golden replay, inverse three-line reconstruction, pass-10 failed-output case, stale/substituted direct-root cases, race/readback cases, and current 23-test regression gate |
| `READ_ONLY_INDEPENDENT_REVIEW` | Fresh non-authoring full-diff review of the exact candidate; persisted findings and digest; material correction invalidates the review |
| `READ_ONLY_MVP_ACCEPTANCE` | Explicit decision-owner result bound to the exact reviewed candidate; review readiness alone is insufficient |

## Non-goals and residual trust boundaries

The structural verifier v1 does not:

- decide whether natural-language rules conflict or whether an exception is
  substantively acceptable;
- re-perform or prove the semantic caller's natural-language conclusion;
- require a universal exact owner-response token;
- authenticate reviewer, caller, or owner identity cryptographically;
- provide signing, sealing, tamper-resistant storage, or retention policy;
- prove that human semantic dependency discovery was complete;
- treat mutable registry content as authority or gate input;
- activate Rejected ADR-0004 schemas or its candidate audit engine;
- implement sidecar binding to external canonical documents;
- authorize create, overwrite, delete, rename, transition, release,
  deployment, external write, pull request, merge, or push merely because a
  verification or test passed.

The later write stage may add only the exact create-only records and transition
already defined by ADR-0005, after its own contract, independent review, and
owner-acceptance gates. It must not broaden these non-goals.

Sources: ADR `:199-242`, `:640-651`, `:668-718`, `:802-853`,
`:1113-1128`, and `:1304-1354`.

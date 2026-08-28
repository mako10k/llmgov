# ADR-0006: Correct review lineage, lifecycle wording, and governance identity

- ADR ID: ADR-0006
- Status: Proposed
- Date: 2026-08-28
- Decision Owner: Repository owner
- Decision Owner ID: repository-owner
- Related Claims: C-0501, C-0502, C-0503, C-0504, C-0505, C-0506,
  C-0507, C-0508
- Related Evidence: E-0501, E-0502, E-0503, E-0504, E-0505, E-0506,
  E-0507, E-0508, E-0509
- Related Reviews: docs/reviews/adr-0006/README.md
- Reviewed Proposal: Pending
- Approval Receipt: Pending
- Amends: ADR-0005 if Accepted
- Supersedes: None
- Superseded by: None

## Context

Accepted ADR-0005 established an independently bound review gate before an ADR
candidate can be presented to its decision owner. Its preserved Proposal v17
and decision records remain exact historical evidence. A later read-only MVP
implementation review found material defects in the specification and its
candidate implementation.

The source mechanisms are not missing tests or late review:

- ADR-0005's three-line transition preserved proposal-time, present-tense prose
  after the ADR became Accepted;
- `author_ids`, `prior_reviewer_ids`, and role labels were author-provided while
  the contract treated them as a complete discovery and freshness boundary;
- the verifier scanned only two selected roles for historical ReviewReports;
  and
- governance records reused ADR-0003 wording even though ADR-0003's named
  profile is specific to normalized Rule and RuleBundle identities.

The missing adversarial cases allowed the implementation defects to escape,
but did not create them. The exact review and its reproductions are preserved
at
[`docs/reviews/adr-0005/read-only-mvp-independent-review-2026-08-28.md`](../reviews/adr-0005/read-only-mvp-independent-review-2026-08-28.md).

This ADR is phase-neutral. Statements beginning with "If Accepted" describe
the effect of an accepted decision; they are not claims that this proposal has
already been accepted or implemented. Current state is determined only by the
metadata and exact bound decision records above.

## Decision

If Accepted, this ADR amends ADR-0005. ADR-0005 and all of its hash-bound
artifacts remain immutable historical evidence. Where this ADR conflicts with
ADR-0005, this later explicit amendment governs new approval attempts. All
unaffected ADR-0005 authority and non-authorization boundaries remain in
force.

If Accepted, the amendment introduces current governance-record profiles.
Existing v5 and earlier ADR-0005 records remain historical identity and replay
inputs; they do not qualify a new proposal under this amendment.

### Phase-neutral decision documents

An ADR candidate governed by this amendment must keep all normative body prose
phase-neutral. Outside the exact transition fields, it may describe:

- historical facts with an explicit historical time or candidate identifier;
- invariants that apply in every status; or
- conditional effects using "If Accepted", "If Rejected", or equivalent
  status-qualified language.

It must not state that review, owner decision, or transition is currently
pending unless that sentence is itself an exact declared transition field.
The current status and decision bindings are represented only by:

- `Status`;
- `Reviewed Proposal`; and
- `Approval Receipt`.

The exact transition algorithm may replace those three full metadata lines and
no other ADR bytes. A candidate whose after-image would leave contradictory
current-state prose is `NOT_REVIEWABLE`.

Phase neutrality is a reviewer-owned semantic judgment recorded in the bound
ReviewReport scope and findings. The structural verifier checks the exact
report, verdict precedence, and bindings; it does not interpret prose or infer
phase neutrality itself.

If Accepted, ADR-0005's Review and Follow-ups sections are classified as
proposal-time historical evidence for Proposal v17. Their statements about a
then-future reviewer, owner decision, and transition are not current-state
requirements after the accepted transition recorded by its metadata and
receipt. This interpretation would correct current authority without rewriting
the hash-bound ADR-0005 bytes.

### Governance digest profile

The governance-record identity profile is
`llmgov-governance-jcs-sha256/v1`. It performs these operations in order:

1. parse exact UTF-8 JSON bytes with duplicate-member detection and I-JSON
   validation;
2. validate the complete record under its exact closed governance schema;
3. enforce every schema-specific set ordering and duplicate rule;
4. serialize the complete domain-separated preimage with RFC 8785 JCS; and
5. compute lowercase hexadecimal SHA-256 over those JCS bytes.

No ADR-0002 Rule or RuleBundle semantic-set normalization is applied.
Schema-defined arrays retain their already validated order. ADR-0003 remains
the accepted source for the RFC 8785 and SHA-256 primitive behavior and fixed
primitive vectors, but its named `llmgov-jcs-sha256/v1` Rule/Bundle profile is
not applied to governance records.

Every current identity uses an exact two-member wrapper and no other prefix,
suffix, BOM, or trailing LF. The second member is the complete validated record
object, not a string:

| Digest | Wrapper schema | Record member |
| --- | --- | --- |
| `ProposalDigest` | `llmgov.adr-proposal-digest-input/v6` | `snapshot` |
| `RepositoryUniverseDigest` | `llmgov.repository-candidate-universe-digest-input/v6` | `universe` |
| `ReviewAuthorityRootDigest` | `llmgov.adr-review-authority-root-digest-input/v1` | `root` |
| `ReviewerEligibilityPolicyDigest` | `llmgov.reviewer-eligibility-policy-digest-input/v1` | `policy` |
| `LineageSealDigest` | `llmgov.adr-review-lineage-seal-digest-input/v1` | `seal` |
| `ReviewerEligibilityEvidenceSetDigest` | `llmgov.reviewer-eligibility-evidence-set-digest-input/v1` | `evidence_set` |
| `ReviewerEligibilityAssessmentDigest` | `llmgov.reviewer-eligibility-assessment-digest-input/v1` | `eligibility_assessment` |
| `ReviewReportDigest` | `llmgov.review-report-digest-input/v3` | `report` |
| `ReviewPersistenceAttestationDigest` | `llmgov.review-persistence-attestation-digest-input/v3` | `attestation` |
| `OwnerDecisionRequestDigest` | `llmgov.owner-decision-request-digest-input/v2` | `request` |
| `OwnerDecisionAssessmentDigest` | `llmgov.owner-decision-assessment-digest-input/v3` | `owner_assessment` |
| `ApprovalReceiptDigest` | `llmgov.approval-receipt-digest-input/v5` | `receipt` |
| `GovernanceProfileActivationDigest` | `llmgov.governance-profile-activation-digest-input/v1` | `activation` |

For example, the exact ReviewReport v3 preimage is:

~~~json
{
  "schema": "llmgov.review-report-digest-input/v3",
  "report": "<the complete ReviewReport v3 object>"
}
~~~

The illustrative string denotes the actual object. Every other row uses the
same exact shape with its listed wrapper schema and member name.

### Stable ADR lineage

The stable lineage identifier for an exact `ADR-NNNN` within one governance
domain is the governance-profile digest of this preimage:

~~~json
{
  "schema": "llmgov.adr-lineage-id-input/v1",
  "governance_domain_id": "<exact authority-root domain ID>",
  "adr_id": "ADR-NNNN"
}
~~~

`NNNN` is the exact four-digit value already cross-bound among ADR metadata,
heading, path, and registry. `governance_domain_id` is supplied by the active
external authority root and is not candidate-selected. The resulting
`lineage_id` is independent of role labels, reviewer claims, record backend,
and address notation, and does not collide merely because two governance
domains both contain `ADR-NNNN`.

A historical ProposalSnapshot without a stored `lineage_id` maps to this
lineage only when its validated `adr.id` equals the current ADR ID. A current
ProposalSnapshot stores the independently recomputed `lineage_id`; claimed and
computed values must be equal.

### External authority root and activation

Approval-ready verification requires an externally supplied authenticated
authority context. It is not read from candidate-selected bytes. The context
contains exact bytes for:

- one active `llmgov.adr-review-authority-root/v1`;
- one active `llmgov.governance-profile-activation/v1`; and
- the authenticated current lineage-seal head digest for the candidate's
  recomputed lineage.

The backend supplies `authentication` as `AUTHENTICATED`, `UNAUTHENTICATED`, or
`UNKNOWN`. The kernel recomputes every digest and binding but does not perform
actor authentication. Only `AUTHENTICATED` can support an approval-ready
result; the other values are structurally reproducible but produce
`NOT_REVIEWABLE`.

The authority-root record is closed and contains exactly `schema`,
`governance_domain_id`, `policy_bindings`, and `authority_id`.
`policy_bindings` is a sorted, duplicate-free non-empty array of closed objects
containing exactly `policy_id` and `policy_digest`. A proposal may name one
binding, but the verifier requires exact membership in the externally supplied
root; candidate bytes cannot replace the root or add an authorized policy.
Each `policy_id` is an opaque logical backend identifier; the backend resolves
its bytes and the kernel recomputes `ReviewerEligibilityPolicyDigest`.
Authority-root or policy changes require a separately accepted and activated
successor root; v1 roots are not mutated in place.

The activation record is closed and contains exactly `schema`, `activated_at`,
`adr_id`, `adr_approval_receipt_digest`, `implementation_candidate_id`,
`implementation_candidate_digest`, `conformance_evidence_id`,
`conformance_evidence_digest`, `implementation_review_id`,
`implementation_review_digest`, `authority_root_digest`, `profile_ids`,
`decision_owner_id`, and `result`. Logical IDs are opaque backend identifiers;
the backend resolves their exact bytes and the kernel verifies the corresponding
raw byte SHA-256. `adr_id` is `ADR-0006`, `result` is `ACTIVE`, and
`profile_ids` is the sorted, duplicate-free exact union of the record schema
IDs under **Current record profiles**, every wrapper schema in the governance
digest table, and `llmgov.adr-lineage-id-input/v1`; no other profile ID is
permitted. The record is valid only after ADR-0006 has an accepted receipt and
the separately owner-accepted implementation candidate has passed the bound
conformance and independent review.

The corrected profiles become active at the exact `activated_at` and digest of
the authenticated activation record, not merely when an ADR file says
Accepted. ADR-0006 itself is reviewed and decided under the previously active
ADR-0005 bootstrap. After ADR-0006 acceptance and before activation, the gate
is on correction hold: no new owner decision request may be created. Any
unfinalized v5 attempt, including an unchanged pending attempt, must restart
under the current profiles after activation. Already finalized historical v5
receipts remain valid evidence. Any material retry after activation uses the
current profiles.

### Append-only lineage seals

The authenticated lineage head, not the candidate manifest or a role label, is
the completeness witness for reviewer history. A
`llmgov.adr-review-lineage-seal/v1` record is closed and contains exactly
`schema`, `governance_domain_id`, `lineage_id`, `generation`,
`previous_seal_digest`, and `events`.

Generation zero has `previous_seal_digest=null`. For a new lineage its
`events` array is empty. For a legacy lineage, generation zero contains the
exact independently reviewed bootstrap import of all known legacy reviews and
failed attempts before activation. Every successor has generation exactly one
greater, binds the prior seal digest, copies every prior event byte-for-byte in
the same order, and appends exactly one event. The `events` array is therefore
a cumulative append-only sequence. Cycles, gaps, changed prior events,
duplicate attempt IDs, or a head that differs from the authenticated backend
head fail closed.

Each event is a closed object containing exactly `sequence`, `kind`,
`attempt_id`, `proposal_digest`, `reviewer_id`, and `record_bindings`.
`record_bindings` is a role-sorted, duplicate-free non-empty array of closed
objects containing exactly `role`, `record_id`, `digest_profile`, and
`record_digest`.
`sequence` starts at one and is contiguous. `kind` is exactly one of:

- `LEGACY_REVIEW`, imported once into the generation-zero bootstrap evidence;
- `REVIEWER_RESERVED`, written before candidate bytes are delivered to that
  reviewer;
- `REVIEW_COMPLETED`, binding a valid attested ReviewReport.

`record_id` is an opaque logical backend identifier, not an address. The
backend resolves it to exact bytes and the kernel verifies `record_digest`
under the exact `digest_profile`. The profile is `raw-byte-sha256/v1` for
unstructured body or failure bytes, or the exact identity wrapper schema from
the governance digest table for identity-bearing JSON.
`REVIEWER_RESERVED` has exactly one `eligibility-assessment` binding.
`REVIEW_COMPLETED` has exactly one `review-report` and one
`review-persistence-attestation` binding. `LEGACY_REVIEW` bindings are closed to
`legacy-body`,
`historical-review-report`, `historical-attestation`, and
`legacy-evidence-set`, with at least one binding. Unknown, duplicated, missing,
or excessive roles fail closed.

The exact prior reviewer set is derived from every `LEGACY_REVIEW` and
`REVIEWER_RESERVED` event in the authenticated head before the current
reservation. A disclosed reviewer ID is copied byte-for-byte. An undisclosed
legacy identity uses the exact sentinel
`unidentified:<record_digest>:<sequence>`. “Earlier” means lower event sequence
in that authenticated cumulative seal; time strings and filenames do not order
review history.

The current reviewer must be absent from that derived set. Once reserved, a
reviewer remains part of the lineage even if later output fails, so failed or
body-only review cannot permit reuse. A report cannot disappear through file
deletion, role change, schema reclassification, or selected-set omission
because its completed or failed event remains in the externally anchored seal.
Every sealed record must resolve and validate; absence or mutation fails closed.

### Regular-file universe

The current candidate-universe enumeration profile is
`working-tree-project-regular-files/v5`.

The enumerator recursively traverses directories but never emits a directory
as a manifest member. The union of its `files` paths and
`excluded_file_paths` declaration paths contains exactly:

- every non-excluded regular file below `repository-root`; and
- every exact authorized exclusion path declared by the proposal, whether the
  predeclared create-only output is absent or is a regular file with the
  declared mode.

The `files` array contains only non-excluded regular files with mode `100644`
or `100755` and the SHA-256 of their stored bytes. The
`excluded_file_paths` array contains only exact authorized exclusions and their
expected modes. Directory entries are traversal structure, not file members.
The root `.git` implementation-metadata entry is omitted. Any symlink, special
file, unreadable path, case collision, directory used as a declared file path,
or undeclared omission makes the universe invalid.

Universe v6 retains the exact v5 top-level members, path grammar, ordering,
mode rules, exclusion equality, and binding semantics. It changes only the
enumeration profile above and adds these exact exclusion roles:

- `reviewer-eligibility-evidence-set`, reason
  `Caller eligibility evidence output; bytes are not candidate input.`, binding
  ID `review-output:reviewer-eligibility-evidence-set`;
- `reviewer-eligibility-assessment`, reason
  `Caller eligibility assessment output; bytes are not candidate input.`,
  binding ID `review-output:reviewer-eligibility-assessment`;
- `reviewer-reservation-seal`, reason
  `Append-only reviewer reservation; bytes are not candidate input.`, binding
  ID `review-output:reviewer-reservation-seal`; and
- `review-completion-seal`, reason
  `Append-only review completion; bytes are not candidate input.`, binding ID
  `review-output:review-completion-seal`.

Each has expected mode `100644`, artifact profile
`required-absent-at-snapshot/v1`, and exactly one matching ProposalSnapshot
output declaration. The existing review-body, report, attestation, decision
attempt, registry, universe-self, and proposal-snapshot exclusions retain v5
semantics.

Historical report recognition is closed to `llmgov.review-report/v1`, `/v2`,
and `/v3`. Seal resolution selects the schema recorded by the referenced
object; an unknown `llmgov.review-report/*` schema in a seal is
`NOT_REVIEWABLE`. Historical proposal recognition is closed to
`llmgov.adr-proposal-snapshot/v1` through `/v6` only where a sealed record
requires proposal replay. Each is validated and hashed under its exact
historical profile; no historical object is upgraded by inference.

The finite authenticated seal chain and finite candidate manifest are the sole
portable count and byte bounds in v1. No implementation may silently truncate
either. An implementation unable to process the complete inputs returns
`NOT_REVIEWABLE`; implementation-specific resource limits must be reported as
diagnostics and may not change a pass into success.

### Caller-owned authorship and legacy-body assessment

Whether a person authored candidate content cannot be derived from JSON shape,
file bytes, or a digest. Body-only historical reviews also lack a closed
ReviewReport from which reviewer identity can always be derived. These are
logical eligibility questions owned by the caller, not facts the structural
kernel may invent.

Before review output is accepted, the caller records a create-only
`llmgov.reviewer-eligibility-evidence-set/v1`. It is a closed object containing
exactly `schema`, `created_at`, `proposal_digest`, `lineage_id`, `reviewer_id`,
`policy_id`, `policy_digest`, and `items`. Each item contains exactly `kind`,
`evidence_id`, and `byte_sha256`. Items are sorted by `(kind, evidence_id)`, are
duplicate-free, and resolve through the configured backend to exact bytes with
the claimed byte hash.

`kind` is closed to `candidate-authorship` and `legacy-prior-review`. The item
set must contain at least one item of every exact kind required by the active
policy and no unrecognized kind. This proves structural kind coverage and byte
binding while leaving the truth and interpretation of each item to the caller.

The caller then records a create-only
`llmgov.reviewer-eligibility-assessment/v1` object with exactly:

- `schema`;
- `assessed_at`;
- `proposal_digest`;
- `lineage_id`;
- `reviewer_id`;
- `assessor_id`;
- `policy_id`;
- `policy_digest`;
- `profile`, fixed to `caller-recorded-reviewer-eligibility/v1`;
- `author_relation`, one of `NON_AUTHOR`, `AUTHOR`, or `UNKNOWN`;
- `body_only_prior_review_relation`, one of `NONE`, `PRESENT`, or `UNKNOWN`;
- `evidence_set_id`;
- `evidence_set_digest`; and
- `result`, one of `OK`, `DENY`, or `UNKNOWN`.

Strings are non-empty. Times, digests, and identities use the current common
governance constraints. `assessor_id` must differ from `reviewer_id`.
`evidence_set_id` is an opaque logical identifier, not an address. The kernel
resolves and validates the complete evidence-set object, recomputes its
identity, checks exact required-kind coverage, and requires equality with
`evidence_set_digest`. The kernel does not authenticate actors or decide the
two relations.

`policy_id` and `policy_digest` bind an externally authorized immutable
`llmgov.reviewer-eligibility-policy/v1` record. That closed record contains
exactly `schema`, `policy_id`, `authority_id`, `profile`, `assessor_ids`,
`required_evidence_kinds`, and `unknown_behavior`. `profile` is
`caller-reviewer-eligibility/v1`; `assessor_ids` is a sorted, duplicate-free
non-empty array; `required_evidence_kinds` is exactly the sorted set
`candidate-authorship` and `legacy-prior-review`; and `unknown_behavior` is
`FAIL_CLOSED`. The assessment `assessor_id` must occur in the policy, and both
policy roots must equal one exact binding in the authenticated external
authority root. ProposalSnapshot claims must equal that same external binding;
the proposal cannot authorize another policy. Policy truth and actor
authentication remain caller and backend concerns, but an unauthenticated or
non-member policy is structurally non-ready.

Result precedence is deterministic:

- if `author_relation=AUTHOR` or
  `body_only_prior_review_relation=PRESENT`, result is `DENY`;
- otherwise, if either relation is `UNKNOWN`, result is `UNKNOWN`; and
- otherwise both relations are favorable and result is `OK`.

The assessment must bind the current ProposalDigest, recomputed lineage ID,
current reviewer ID, and exact selected eligibility policy. Missing, invalid,
stale, `DENY`, or `UNKNOWN` assessment evidence cannot produce an
approval-ready review. The caller's logical result is recorded and
structurally checked; it is never recomputed from natural language by the
kernel.

Actor authentication remains record-backend policy. An unauthenticated backend
may reproduce structure and digests but must return `NOT_REVIEWABLE`; it may not
produce an approval-ready verdict or claim authenticated human identity.

### Current record profiles

After the exact activation event, new approval attempts use these current
profiles:

- `llmgov.adr-proposal-snapshot/v6`;
- `llmgov.repository-candidate-universe/v6`;
- `llmgov.adr-review-authority-root/v1`;
- `llmgov.governance-profile-activation/v1`;
- `llmgov.reviewer-eligibility-policy/v1`;
- `llmgov.reviewer-eligibility-evidence-set/v1`;
- `llmgov.reviewer-eligibility-assessment/v1`;
- `llmgov.adr-review-lineage-seal/v1`;
- `llmgov.review-report/v3`;
- `llmgov.review-persistence-attestation/v3`;
- `llmgov.owner-decision-request/v2`;
- `llmgov.owner-decision-assessment/v3`; and
- `llmgov.approval-receipt/v5`.

ProposalSnapshot v6 retains every v5 member except that:

- `repository_basis.manifest_schema` identifies universe v6;
- `repository_basis.manifest_jcs_sha256` is replaced by `manifest_digest`, the
  exact `RepositoryUniverseDigest` defined above; raw
  `manifest_byte_sha256` remains unchanged;
- `review_outputs` contains exactly seven roles:
  `reviewer-eligibility-evidence-set`, `reviewer-eligibility-assessment`,
  `reviewer-reservation-seal`, `review-body`, `review-report-record`,
  `review-persistence-attestation`, and `review-completion-seal`; and
- `review_lineage` contains exactly `governance_domain_id`, `lineage_id`,
  `authority_root_digest`, `eligibility_policy_id`,
  `eligibility_policy_digest`, `prior_lineage_seal_digest`,
  `eligibility_evidence_set_path`, `eligibility_assessment_path`,
  `reservation_seal_path`, and `completion_seal_path`.

Author-provided `author_ids` and `prior_reviewer_ids` are absent. Every stored
path equals the matching review-output declaration. Every domain, root,
policy, and prior-seal claim must equal the authenticated external context;
candidate bytes cannot choose the expected values.

All seven outputs are predeclared, create-only, excluded from the candidate
universe, and receive immediate byte, mode, schema, and identity readback.

The raw review-output state machine accepts only these prefix states:

1. `REVIEW_EMPTY`: all seven outputs absent;
2. `ELIGIBILITY_EVIDENCE_RECORDED`: only the evidence set is validly present;
3. `ELIGIBILITY_ASSESSED`: evidence set and `OK` assessment are validly
   present;
4. `REVIEWER_RESERVED`: a successor seal appending exactly one
   `REVIEWER_RESERVED` event is present and is the authenticated backend head;
5. `REVIEW_BODY_WRITTEN`: the exact body is additionally present;
6. `REVIEW_REPORTED`: a valid ReviewReport v3 is additionally present;
7. `REVIEW_ATTESTED`: a faithful attestation is additionally present; and
8. `REVIEW_COMPLETED`: a successor seal appending exactly one
   `REVIEW_COMPLETED` event is additionally present and is the authenticated
   backend head.

Each adjacent transition is create-exclusive. Before candidate bytes are
delivered to the reviewer, the state must be `REVIEWER_RESERVED`. Owner
decision request creation requires `REVIEW_COMPLETED`. Any non-prefix presence,
wrong output kind, invalid local record, head mismatch, overwrite, or skipped
transition is `INVALID` and produces no readiness conclusion.

If output fails after reservation, the reservation remains permanently in the
external seal and already prevents reviewer reuse. The failed paths are never
overwritten. A successor snapshot declares fresh output paths, selects every
failed byte as exact history, and resumes from the authenticated reservation
head. Unknown create or seal-head outcomes are reconciled by readback and are
never blindly retried.

ReviewReport v3 retains the v2 review, scope, verdict, body, and prior-report
members. It replaces `reviewer_freshness` with a closed object containing
exactly:

- `profile`, fixed to `eligibility-and-derived-history/v1`;
- `authority_authentication`, fixed to `AUTHENTICATED`;
- `authority_root_digest`;
- `eligibility_policy_digest`;
- `eligibility_evidence_set_digest`;
- `eligibility_assessment_digest`; and
- `prior_lineage_seal_digest`;
- `reservation_seal_digest`; and
- `derived_prior_reviewer_ids`, the mechanically derived exact set above.

ReviewReport v3 additionally binds `lineage_id`. Its `reviewer_id` must equal
the assessment reviewer, the assessment result must be `OK`, and the reviewer
must be absent from `derived_prior_reviewer_ids`. Its
`prior_report_digests` is the exact sorted set of every `REVIEW_COMPLETED`
report digest and every `historical-review-report` binding in a
`LEGACY_REVIEW` event in the authenticated prior seal. A role or selected path
cannot add to or remove from either derived set.

Attestation v3 retains the complete v2 object and directly adds exactly
`authority_root_digest`, `lineage_id`, `eligibility_policy_digest`,
`eligibility_evidence_set_digest`, `eligibility_assessment_digest`,
`prior_lineage_seal_digest`, and `reservation_seal_digest`.

Request v2 retains the complete request v1 object and directly adds those same
seven members plus `completion_seal_digest`. Owner assessment v3 retains the
complete owner assessment v2 object and directly adds the same eight members.
Receipt v5 retains the complete receipt v4 object and directly adds the same
eight members. The current versions replace their historical schema values;
all other inherited members remain required and unknown members are rejected.
Every phase requires exact equality of the roots available at that phase rather
than relying only on transitive equality through ReviewReportDigest.

The current schemas are closed: all declared members are required and unknown
members are rejected. Historical v1-v5 profiles remain identity-only or replay
inputs exactly as classified by ADR-0005; a verifier never upgrades a
historical record by inference.

### Applicability and legacy ADRs

If Accepted and activated by the exact record above, this amendment applies
prospectively to:

- every new ADR approval attempt whose ProposalSnapshot is created at or after
  the exact activation time;
- every material amendment to an Accepted or Rejected legacy ADR;
- every decision that supersedes a legacy ADR; and
- every retry whose candidate bytes or material evidence changed after a prior
  review.

ADR-0001 through ADR-0005 retain their recorded outcomes and are not
retroactively invalidated. A legacy decision is changed through a new ADR
governed by the current gate, not by silently rewriting its historical body.
An accepted amendment identifies the affected ADR and explicit override. A
superseding ADR identifies the old ADR. `Supersedes` and `Superseded by` fields
inside immutable ADR bytes are decision-time historical facts, not mutable
current-state pointers. Current precedence is derived from the newest Accepted
ADR's explicit amendment or supersession statement. The ADR index is a
rebuildable navigation projection of those Accepted decisions; if it
disagrees, the Accepted ADR chain governs and the index is invalid until
repaired. Historical hash-bound bytes remain preserved.

Pure navigation fixes that do not change decision meaning may update a mutable
index, but they cannot alter an ADR's status, authority, claims, evidence, or
hash-bound decision body.

### Conformance evidence

Every conformance record must bind:

- candidate commit and tree or another exact backend generation;
- every exact command executed, including environment prefixes and file globs;
- runtime and tool versions;
- test, failure, skip, cancellation, and todo counts; and
- schema and fixture counts with their discovery command.

Different commands with different discovery behavior are separate Evidence.
A count without its exact command is not a reproducible complete-gate claim.

### Non-authorization boundary

Neither an ADR candidate, its review, schemas, tests, plan, nor a favorable
technical verdict authorizes implementation mutation, status transition, owner
decision record, push, pull request, merge, release, deployment, external
write, or destructive action. Implementation begins only after an exact
independently reviewed proposal receives decision-owner acceptance through the
active gate.

## Alternatives

### Edit Accepted ADR-0005 in place

Not selected. Its bytes are bound by historical review and approval records;
rewriting them would destroy reproducibility and retarget old evidence.

### Continue trusting proposal author and reviewer arrays

Not selected. The independent review reproduced omission and reviewer-reuse
attacks after internally consistent identity recomputation.

### Derive authorship from Git author metadata

Not selected. It couples governance semantics to one backend, does not cover
uncommitted or imported content, and still does not prove who authored the
semantic candidate. The logical caller instead records the assessment.

### Use roles or filenames to find historical reports

Not selected. Both values are author-controlled classification and can hide a
still-selected report.

### Use the current selected files as their own completeness witness

Not selected. Deletion, selected-set omission, or schema reclassification can
erase the fact needed to detect missing history. The authenticated append-only
lineage head is the external completeness root instead.

### Let each candidate select its own eligibility policy

Not selected. Digest consistency would still permit a self-issued policy and
assessment. Candidates may claim only a policy already present in the
authenticated external authority root.

### Treat additional tests as the complete correction

Not selected. Tests improve escape detection but do not close the source
contract or discovery mechanism.

## Consequences

Good:

- prior reviews and reviewer reservation are derived from an externally
  anchored append-only seal, not author-assigned roles or claimed arrays;
- semantic authorship remains caller-owned but becomes exact recorded evidence;
- the phase-neutrality rule is designed to keep ADR after-images coherent;
- governance digest semantics no longer import Rule/Bundle normalization by
  ambiguity;
- directory traversal and manifest membership are distinct; and
- legacy ADR outcomes remain stable while future changes use the current gate.

Bad / Risk:

- the complete authenticated seal chain and every bound record must be
  resolved without silent truncation;
- current profiles require new schemas and new lifecycle equality checks;
- eligibility truth and actor authentication remain external trust surfaces;
- historical body-only reviewer eligibility cannot be structurally recovered
  and must fail closed through caller assessment when unknown; and
- a material correction requires a new exact proposal and different fresh
  reviewers before owner decision.

Neutral:

- roles remain useful for navigation and diagnostics but carry no lineage or
  eligibility authority;
- ADR-0005 records remain reproducible under their historical profiles; and
- backend and address notation stay replaceable under ADR-0001.

## Claims and evidence

- **E-0501:** The exact independent review of commit
  `3216915c34240089da30ff630d68b9efcda0c574` returned integrated `FAIL`.
- **E-0502:** Its ADR-internal scope identified contradictory Accepted
  after-image prose and incomplete lineage/authorship construction.
- **E-0503:** Its repository-wide scope reproduced role-based omission of a
  selected BLOCKED report.
- **E-0504:** Its repository-wide scope reproduced prior reviewer reuse after
  omission from the proposal-provided array.
- **E-0505:** Source readback located the role filter at
  `scripts/adr-repository-verifier-v1.mjs:675-680` and array-only freshness at
  lines 562-590.
- **E-0506:** ADR-0005 requires all discoverable earlier selected reports and
  complete prior reviewer coverage at lines 317-324 and 564-572.
- **E-0507:** The related-ADR scope identified governance-digest profile and
  legacy-applicability ambiguity.
- **E-0508:** Primary replay showed that `TMPDIR=/tmp node --test` and
  `TMPDIR=/tmp node --test test/*.test.mjs` have different discovery counts,
  while both passed.
- **E-0509:** ADR-0006 pass-01 three-scope review returned integrated `FAIL`
  and identified phase wording, external authority, append-only inventory,
  exact preimage, lifecycle, resource-bound, and evidence-kind closure gaps.

- **C-0501 📜❌:** Current role-filtered report discovery does not satisfy
  ADR-0005's exact selected-dependency requirement.
  - References: E-0501, E-0503, E-0505, E-0506.
- **C-0502 📜❌:** Proposal-provided reviewer arrays cannot establish a
  complete, independently reproducible freshness set.
  - References: E-0501, E-0502, E-0504, E-0505, E-0506.
- **C-0503 📜➖:** Authorship is a caller-owned logical fact that the
  structural kernel can bind and validate but cannot infer from repository
  bytes.
  - References: E-0502, E-0504.
- **C-0504 🧠➖:** A governance-domain lineage plus externally authenticated
  append-only reservation seal is the proposed mechanism for removing the
  author-controlled completeness boundary. This Claim does not assert
  sufficiency; exact-candidate review evidence is separate.
  - References: E-0503, E-0505, E-0506, E-0509.
- **C-0505 📜❌:** Three-line transitions require phase-neutral body prose
  to produce an internally coherent after-image.
  - References: E-0501, E-0502.
- **C-0506 📜➖:** Governance identities require a named profile distinct
  from ADR-0003's normalized Rule/Bundle profile.
  - References: E-0507.
- **C-0507 🧠➖:** The explicit activation record and decision-time
  supersession interpretation are proposed to preserve existing ADR outcomes
  while routing new material changes to the corrected gate. This Claim does not
  assert sufficiency; exact-candidate review evidence is separate.
  - References: E-0507, E-0509.
- **C-0508 📜➖:** Exact commands are necessary to reproduce aggregate
  conformance counts.
  - References: E-0508.

## Implementation Notes

If Accepted, implementation requires:

- current closed schemas for every profile named above;
- external authenticated authority-root and activation inputs;
- governance-domain lineage, append-only reservation/completion seals, and
  exact prior reviewer reconciliation;
- create-only eligibility evidence and assessment with immediate readback;
- direct authority, policy, eligibility, and seal roots through report,
  attestation, request, assessment, and receipt;
- adversarial tests for role reassignment, report deletion, schema
  reclassification, prior reviewer omission, self-issued policy, seal rollback,
  non-prefix output states, and eligibility evidence `UNKNOWN`; and
- conformance evidence containing exact commands and runtime versions.

The existing v5 read-only verifier remains a historical replay candidate. It
must not be promoted to the accepted current API before this amendment is
decided and implemented.

## Review

Every exact Proposed candidate is eligible for owner consideration only after
fresh three-scope independent review. Any material correction invalidates the
earlier review and requires a different fresh full-candidate review. A
favorable review is evidence for decision-owner consideration, not acceptance.

## Follow-ups

If Accepted:

- publish the current schemas and conformance matrix;
- implement the read-only verifier correction before resuming the existing
  `READ_ONLY_INDEPENDENT_REVIEW` milestone;
- run the exact command-bound conformance gate; and
- obtain a fresh full-candidate implementation review before requesting
  read-only MVP acceptance.

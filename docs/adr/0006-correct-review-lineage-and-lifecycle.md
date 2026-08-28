# ADR-0006: Correct review lineage, lifecycle wording, and governance identity

- ADR ID: ADR-0006
- Status: Proposed
- Date: 2026-08-28
- Decision Owner: Repository owner
- Decision Owner ID: repository-owner
- Related Claims: C-0501, C-0502, C-0503, C-0504, C-0505, C-0506,
  C-0507, C-0508
- Related Evidence: E-0501, E-0502, E-0503, E-0504, E-0505, E-0506,
  E-0507, E-0508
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

### Stable ADR lineage

The stable lineage identifier for an exact `ADR-NNNN` is the governance-profile
digest of this preimage:

~~~json
{
  "schema": "llmgov.adr-lineage-id-input/v1",
  "adr_id": "ADR-NNNN"
}
~~~

`NNNN` is the exact four-digit value already cross-bound among ADR metadata,
heading, path, and registry. The resulting `lineage_id` is independent of role
labels, reviewer claims, record backend, and address notation.

A historical ProposalSnapshot without a stored `lineage_id` maps to this
lineage only when its validated `adr.id` equals the current ADR ID. A current
ProposalSnapshot stores the independently recomputed `lineage_id`; claimed and
computed values must be equal.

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

### Role-independent closed-report discovery

The verifier discovers prior closed ReviewReports from every regular file in
the selected manifest dependency set. Role, path suffix, directory name, and
filename are classification hints only and may not exclude a file from
discovery.

For each selected file, the verifier attempts duplicate-aware JSON parsing. A
parse failure means only that the file is not a JSON record. If a parsed object
declares any recognized historical or current ReviewReport schema, the
verifier must:

1. validate the complete object under the declared exact schema;
2. recompute its ReviewReportDigest;
3. resolve `proposal_digest` to exactly one selected, valid
   ProposalSnapshot;
4. derive that snapshot's lineage from its validated ADR ID or current
   `lineage_id`;
5. resolve and hash-check the bound review body; and
6. classify the report as same-lineage exactly when the derived lineage equals
   the current lineage.

A recognized report that is invalid, has an unresolved or ambiguous proposal,
or has an unresolved body fails closed. A valid report for another derived ADR
lineage is not part of the current prior set. Role changes cannot change either
result.

Every valid same-lineage report for an earlier proposal enters the sorted,
duplicate-free exact `prior_report_digests` set, regardless of verdict. The
derived `prior_reviewer_ids` set is the sorted, duplicate-free set of the exact
`reviewer_id` from every such report. Multiple records with one identity,
identity collisions, cycles, unresolved prior digests, missing reports, or an
excessive claimed set fail closed.

The current reviewer ID must be absent from the derived prior reviewer set.
Proposal-authored `prior_reviewer_ids` and role-filtered discovery are removed
from current profiles.

### Caller-owned authorship and legacy-body assessment

Whether a person authored candidate content cannot be derived from JSON shape,
file bytes, or a digest. Body-only historical reviews also lack a closed
ReviewReport from which reviewer identity can always be derived. These are
logical eligibility questions owned by the caller, not facts the structural
kernel may invent.

Before review output is accepted, the caller records a create-only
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
resolves it through the configured record backend, hashes the returned exact
bytes, and requires equality with `evidence_set_digest`; the evidence-set bytes
remain caller-profile data and are not interpreted by the kernel. The kernel
does not authenticate actors or decide the two relations.

`policy_id` and `policy_digest` bind a selected immutable
`llmgov.reviewer-eligibility-policy/v1` record. That closed record contains
exactly `schema`, `policy_id`, `authority_id`, `profile`, `assessor_ids`,
`required_evidence_kinds`, and `unknown_behavior`. `profile` is
`caller-reviewer-eligibility/v1`; `assessor_ids` is a sorted, duplicate-free
non-empty array; `required_evidence_kinds` is exactly the sorted set
`candidate-authorship` and `body-only-prior-review`; and `unknown_behavior` is
`FAIL_CLOSED`. The assessment `assessor_id` must occur in the selected policy,
and both policy roots must equal the ProposalSnapshot bindings. Policy truth,
authority, and actor authentication remain caller and backend concerns, but
the exact policy used is reviewable and cannot be silently substituted.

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

Actor authentication and the authority of `assessor_id` remain record-backend
policy. An unauthenticated backend may reproduce structure and digests but may
not claim authenticated human identity.

### Current record profiles

New approval attempts use these current profiles:

- `llmgov.adr-proposal-snapshot/v6`;
- `llmgov.repository-candidate-universe/v6`;
- `llmgov.reviewer-eligibility-policy/v1`;
- `llmgov.reviewer-eligibility-assessment/v1`;
- `llmgov.review-report/v3`;
- `llmgov.review-persistence-attestation/v3`;
- `llmgov.owner-decision-request/v2`;
- `llmgov.owner-decision-assessment/v3`; and
- `llmgov.approval-receipt/v5`.

ProposalSnapshot v6 retains every v5 member except that:

- `repository_basis.manifest_schema` identifies universe v6;
- `review_outputs` contains exactly four roles by adding
  `reviewer-eligibility-assessment`; and
- `review_lineage` contains exactly `lineage_id`, `eligibility_policy_path`,
  `eligibility_policy_id`, `eligibility_policy_digest`, and
  `eligibility_assessment_path`; author-provided `author_ids` and
  `prior_reviewer_ids` are absent.

The eligibility path equals the review-output path carrying the
`reviewer-eligibility-assessment` role. It is predeclared, create-only,
excluded from the candidate universe, and receives immediate byte and digest
readback.

ReviewReport v3 retains the v2 review, scope, verdict, body, and prior-report
members. It replaces `reviewer_freshness` with a closed object containing
exactly:

- `profile`, fixed to `eligibility-and-derived-history/v1`;
- `eligibility_assessment_digest`; and
- `derived_prior_reviewer_ids`, the mechanically derived exact set above.

ReviewReport v3 additionally binds `lineage_id`. Its `reviewer_id` must equal
the assessment reviewer, the assessment result must be `OK`, and the reviewer
must be absent from `derived_prior_reviewer_ids`.

Attestation v3, request v2, assessment v3, and receipt v5 retain their prior
semantics and directly add the current eligibility-policy digest,
eligibility-assessment digest, and lineage ID. Every phase requires exact
equality of those roots rather than relying only on transitive equality through
ReviewReportDigest.

The current schemas are closed: all declared members are required and unknown
members are rejected. Historical v1-v5 profiles remain identity-only or replay
inputs exactly as classified by ADR-0005; a verifier never upgrades a
historical record by inference.

### Applicability and legacy ADRs

If Accepted, this amendment applies prospectively to:

- every new ADR approval attempt started after its activation;
- every material amendment to an Accepted or Rejected legacy ADR;
- every decision that supersedes a legacy ADR; and
- every retry whose candidate bytes or material evidence changed after a prior
  review.

ADR-0001 through ADR-0005 retain their recorded outcomes and are not
retroactively invalidated. A legacy decision is changed through a new ADR
governed by the current gate, not by silently rewriting its historical body.
An accepted amendment identifies the affected ADR and explicit override. A
superseding ADR identifies the old ADR and the index records current
precedence. Historical hash-bound bytes remain preserved.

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

This Proposed ADR, its review, schemas, tests, plan, or a favorable technical
verdict authorizes no implementation mutation, status transition, owner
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

### Treat additional tests as the complete correction

Not selected. Tests improve escape detection but do not close the source
contract or discovery mechanism.

## Consequences

Good:

- prior closed reports and reviewer reuse are derived from selected bytes, not
  author-assigned roles or claimed arrays;
- semantic authorship remains caller-owned but becomes exact recorded evidence;
- ADR bodies no longer contradict their accepted after-images;
- governance digest semantics no longer import Rule/Bundle normalization by
  ambiguity;
- directory traversal and manifest membership are distinct; and
- legacy ADR outcomes remain stable while future changes use the current gate.

Bad / Risk:

- each selected regular file must be considered for record discovery;
- current profiles require new schemas and new lifecycle equality checks;
- eligibility truth and actor authentication remain external trust surfaces;
- historical body-only reviewer eligibility cannot be structurally recovered
  and must fail closed through caller assessment when unknown; and
- a material correction requires a new exact proposal and different fresh
  reviewers before owner decision.

Neutral:

- roles remain useful for navigation and diagnostics but carry no authority to
  exclude a selected file from report discovery;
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
- **C-0504 📜➖:** A stable ADR-ID-derived lineage and all-selected-file
  discovery close the author-controlled structural boundary.
  - References: E-0503, E-0505, E-0506.
- **C-0505 📜❌:** Three-line transitions require phase-neutral body prose
  to produce an internally coherent after-image.
  - References: E-0501, E-0502.
- **C-0506 📜➖:** Governance identities require a named profile distinct
  from ADR-0003's normalized Rule/Bundle profile.
  - References: E-0507.
- **C-0507 📜➖:** Existing ADR outcomes can remain stable while all new
  material changes use the corrected gate prospectively.
  - References: E-0507.
- **C-0508 📜➖:** Exact commands are necessary to reproduce aggregate
  conformance counts.
  - References: E-0508.

## Implementation Notes

If Accepted, implementation requires:

- current closed schemas for every profile named above;
- role-independent selected-file report and snapshot discovery;
- ADR-ID-derived lineage and exact prior reviewer reconciliation;
- create-only eligibility assessment with immediate readback;
- direct eligibility and lineage roots through report, attestation, request,
  assessment, and receipt;
- adversarial tests for role reassignment, prior reviewer omission, malformed
  recognized reports, ambiguous proposal resolution, and body-only eligibility
  `UNKNOWN`; and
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

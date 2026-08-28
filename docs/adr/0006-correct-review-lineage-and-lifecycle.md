# ADR-0006: Correct review lineage, lifecycle wording, and governance identity

- ADR ID: ADR-0006
- Status: Accepted
- Date: 2026-08-28
- Decision Owner: Repository owner
- Decision Owner ID: repository-owner
- Related Claims: C-0501, C-0502, C-0503, C-0504, C-0505, C-0506,
  C-0507, C-0508
- Related Evidence: E-0501, E-0502, E-0503, E-0504, E-0505, E-0506,
  E-0507, E-0508, E-0509, E-0510, E-0511, E-0512, E-0513, E-0514,
  E-0515, E-0516, E-0517, E-0518
- Related Reviews: docs/reviews/adr-0006/README.md
- Reviewed Proposal: sha256=c55ddb69edd48dea680b62bae73d6f843927f8ecb1f280acfdbc33986772302a
- Approval Receipt: docs/approvals/adr-0006-attempt-001-receipt.json#sha256=376a652d8eedf251bc1ae659dd835cd3c94d78aa64c1bc53d7ed4d0d49beb7ef
- Amends: ADR-0005 only after a separately accepted activation decision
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

If Accepted, this ADR approves a successor contract for correcting ADR-0005,
but does not activate that contract. ADR-0005 and all of its hash-bound
artifacts remain immutable historical evidence and remain the active gate until
a separately reviewed and accepted activation decision names the exact
implementation, migration evidence, effective instant, and cutover rules.

The profiles below are staged successor profiles. They are normative
implementation targets after acceptance, but no new approval attempt may claim
them as active merely because this ADR becomes Accepted. Existing v5 and earlier
ADR-0005 records remain historical identity and replay inputs.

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

If Accepted and later activated, ADR-0005's Review and Follow-ups sections are
classified as proposal-time historical evidence for Proposal v17. Their
statements about a then-future reviewer, owner decision, and transition are not
current-state requirements after the accepted transition recorded by its
metadata and receipt. This interpretation would correct current authority
without rewriting the hash-bound ADR-0005 bytes.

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

Every staged identity uses an exact two-member wrapper and no other prefix,
suffix, BOM, or trailing LF. The second member is the complete validated record
object, not a string. The mapping is closed:

| Digest | Record schema | Wrapper schema | Record member |
| --- | --- | --- | --- |
| `LineageIdDigest` | `llmgov.adr-lineage/v1` | `llmgov.adr-lineage-id-input/v1` | `lineage` |
| `ProposalDigest` | `llmgov.adr-proposal-snapshot/v6` | `llmgov.adr-proposal-digest-input/v6` | `snapshot` |
| `RepositoryUniverseDigest` | `llmgov.repository-candidate-universe/v6` | `llmgov.repository-candidate-universe-digest-input/v6` | `universe` |
| `RepositoryGenerationDigest` | `llmgov.repository-regular-file-generation/v1` | `llmgov.repository-regular-file-generation-digest-input/v1` | `generation` |
| `ReviewAuthorityRootDigest` | `llmgov.adr-review-authority-root/v1` | `llmgov.adr-review-authority-root-digest-input/v1` | `root` |
| `GovernanceDomainLineageRegistryDigest` | `llmgov.governance-domain-lineage-registry-generation/v1` | `llmgov.governance-domain-lineage-registry-digest-input/v1` | `registry` |
| `GovernanceOutputRecordIdAllocationDigest` | `llmgov.governance-output-record-id-allocation/v1` | `llmgov.governance-output-record-id-allocation-digest-input/v1` | `allocation` |
| `LegacyAdrIdentityMappingDigest` | `llmgov.legacy-adr-identity-mapping/v1` | `llmgov.legacy-adr-identity-mapping-digest-input/v1` | `mapping` |
| `ReceiptGateBoundaryDigest` | `llmgov.receipt-gate-boundary/v1` | `llmgov.receipt-gate-boundary-digest-input/v1` | `boundary` |
| `LegacyAcceptedDecisionAdmissionDigest` | `llmgov.legacy-accepted-decision-admission/v1` | `llmgov.legacy-accepted-decision-admission-digest-input/v1` | `admission` |
| `ReviewerEligibilityPolicyDigest` | `llmgov.reviewer-eligibility-policy/v1` | `llmgov.reviewer-eligibility-policy-digest-input/v1` | `policy` |
| `LegacyReviewGenesisManifestDigest` | `llmgov.legacy-review-genesis-manifest/v1` | `llmgov.legacy-review-genesis-manifest-digest-input/v1` | `manifest` |
| `LegacyReviewEvidenceSetDigest` | `llmgov.legacy-review-evidence-set/v1` | `llmgov.legacy-review-evidence-set-digest-input/v1` | `evidence_set` |
| `LineageSealDigest` | `llmgov.adr-review-lineage-seal/v1` | `llmgov.adr-review-lineage-seal-digest-input/v1` | `seal` |
| `ReviewerEligibilityEvidenceSetDigest` | `llmgov.reviewer-eligibility-evidence-set/v1` | `llmgov.reviewer-eligibility-evidence-set-digest-input/v1` | `evidence_set` |
| `ReviewerEligibilityAssessmentDigest` | `llmgov.reviewer-eligibility-assessment/v1` | `llmgov.reviewer-eligibility-assessment-digest-input/v1` | `eligibility_assessment` |
| `ReviewReportDigest` | `llmgov.review-report/v3` | `llmgov.review-report-digest-input/v3` | `report` |
| `ReviewPersistenceAttestationDigest` | `llmgov.review-persistence-attestation/v3` | `llmgov.review-persistence-attestation-digest-input/v3` | `attestation` |
| `OwnerDecisionRequestDigest` | `llmgov.owner-decision-request/v2` | `llmgov.owner-decision-request-digest-input/v2` | `request` |
| `OwnerDecisionAssessmentDigest` | `llmgov.owner-decision-assessment/v3` | `llmgov.owner-decision-assessment-digest-input/v3` | `owner_assessment` |
| `ApprovalReceiptDigest` | `llmgov.approval-receipt/v5` | `llmgov.approval-receipt-digest-input/v5` | `receipt` |

For example, the exact ReviewReport v3 preimage is:

~~~json
{
  "schema": "llmgov.review-report-digest-input/v3",
  "report": "<the complete ReviewReport v3 object>"
}
~~~

The illustrative string denotes the actual object. Every other row uses the
same exact shape with its listed wrapper schema and member name.

Every staged array described as sorted uses
`llmgov-unicode-code-point-order/v1`: compare the exact Unicode scalar-value
sequences lexicographically, with the shorter sequence first when one is a
prefix. Tuple keys compare components from left to right under that same rule.
Numeric `sequence` order compares JSON integer values instead. This array
comparator is distinct from RFC 8785's JSON object-member serialization order.
An inherited Universe v6 or ProposalSnapshot v6 array keeps the exact ADR-0005
Unicode-code-point key and uniqueness rule; byte-for-byte copied seal event
prefixes retain append order and are not re-sorted.

The staged array keys are closed:

| Array | Unique key and order |
| --- | --- |
| authority-root `policy_bindings` | `policy_id` |
| governance-output allocation `outputs` | `role`; `path` and `record_id` are also independently unique |
| domain-registry generation `lineages` | `lineage_id`; `adr_id` and `adr_path` are also independently unique |
| domain-registry generation `file_classifications` | `path`; `record_id` is also independently unique |
| file-classification `event_refs` | tuple `(lineage_id, event_id, source_role)` |
| receipt-gate boundary `pre_gate_nodes` | `adr_id`; `adr_path` and `adr_byte_sha256` are also independently unique |
| any `lineage_ids`, `event_ids`, `assessor_ids`, `required_evidence_kinds`, `derived_prior_reviewer_ids`, or `prior_report_digests` | the scalar value |
| manifest `inventory` and `unresolved_review_candidates` | `path` |
| source-generation `entries` and `excluded_entries` | `path`; the two arrays are also mutually path-disjoint |
| seal `events` and manifest `ordered_legacy_events` | numeric `sequence`; `event_id` is also independently unique |
| event `record_bindings`, legacy-admission `decision_evidence_bindings`, or legacy-mapping `owner_mapping_evidence_bindings` | `role` |
| legacy evidence-set `source_items` | `path`; `record_id` is also independently unique |
| eligibility evidence-set `items` | tuple `(kind, evidence_id)` |

A repeated unique key is invalid even when every other member is equal. Arrays
whose exact cardinality is zero or one require no additional ordering rule.

### Stable ADR lineage

The stable lineage record for an exact `ADR-NNNN` within one governance domain
is the closed object:

~~~json
{
  "schema": "llmgov.adr-lineage/v1",
  "governance_domain_id": "<exact authority-root domain ID>",
  "adr_id": "ADR-NNNN"
}
~~~

`lineage_id` is `LineageIdDigest` of the exact two-member wrapper named in the
table. The lineage record is the value of its `lineage` member. There is no
direct three-member digest exception.

`NNNN` is the exact four-digit value already cross-bound among ADR metadata,
heading, path, and registry. `governance_domain_id` is supplied by the active
external authority root and is not candidate-selected. The resulting
`lineage_id` is independent of role labels, reviewer claims, record backend,
and address notation, and does not collide merely because two governance
domains both contain `ADR-NNNN`.

No historical ProposalSnapshot is mapped by ADR ID alone. Legacy membership is
established only by the closed genesis manifest below, which binds both the
governance domain and the exact source generation. A current ProposalSnapshot
stores the independently recomputed `lineage_id`; claimed and computed values
must be equal.

### External authenticated read context

The staged structural verifier requires an externally supplied authenticated
read context. It is not read from candidate-selected bytes. The context
contains exact bytes for:

- one `llmgov.adr-review-authority-root/v1`;
- the authenticated current
  `llmgov.governance-domain-lineage-registry-generation/v1` head and complete
  finite registry-generation set needed to traverse it to generation zero;
- every `llmgov.repository-regular-file-generation/v1` named by those registry
  generations;
- every authenticated `llmgov.legacy-adr-identity-mapping/v1` referenced by
  that registry;
- one authenticated `llmgov.receipt-gate-boundary/v1`;
- one `llmgov.governance-output-record-id-allocation/v1` issued before the
  ProposalDigest is computed; and
- one authenticated current lineage-seal head digest for every lineage in the
  current registry and the complete finite immutable seal-record sets needed to
  traverse those heads to generation zero. For the candidate lineage, the
  context also identifies the exact snapshot-time head that precedes the
  current reservation.

The context is an input for conformance testing and future activation evidence;
ADR-0006 does not authorize creating or replacing any of these records. The
backend supplies authentication as `AUTHENTICATED`, `UNAUTHENTICATED`, or
`UNKNOWN`. Authentication means provenance and authorization for the declared
authority, not byte integrity alone. The kernel recomputes every digest and
binding but does not authenticate actors. Only `AUTHENTICATED` can support an
approval-ready structural conclusion; the other states produce
`NOT_REVIEWABLE`.

Every non-null value of a field named `*_id`, `*_key`, `policy_id`,
`authority_id`, `record_id`, or `governance_domain_id` in an identity-bearing
governance record is a non-empty portable governance key. Its exact Unicode
scalar sequence is allocated by governance policy and survives backend and
address migration byte-for-byte. It is not a path, URI, database primary key,
object handle, or other adapter locator. The only nullable ID fields are
`change.added_lineage_id` in the `GENESIS` and `SOURCE_REFRESH` variants and a
lineage entry's `legacy_identity_mapping_id` in the
`current-adr-metadata/v1` variant. Every other ID or key field is a string.

Portable keys have schema-typed namespaces. Actor and semantic keys such as
`authority_id`, `reviewer_id`, `assessor_id`, `lineage_id`, and `attempt_id` do
not resolve record bytes unless an exact schema rule says otherwise. Resolution
keys are closed to:

| Typed namespace | Resolution key | Exact immutable target |
| --- | --- | --- |
| raw governance record | `record_id` | one byte sequence |
| output allocation | `allocation_id` | one `llmgov.governance-output-record-id-allocation/v1` record |
| legacy ADR mapping | `mapping_id` | one `llmgov.legacy-adr-identity-mapping/v1` record |
| receipt-gate boundary | `boundary_id` | one `llmgov.receipt-gate-boundary/v1` record |
| legacy decision admission | `admission_id` | one `llmgov.legacy-accepted-decision-admission/v1` record |
| genesis manifest | `genesis_manifest_key` | one `llmgov.legacy-review-genesis-manifest/v1` record |
| repository generation | tuple `(source_repository_key, source_generation_key)` or the equal tuple `(source_repository_key, generation_key)` | one `llmgov.repository-regular-file-generation/v1` record |
| eligibility policy | `policy_id` | one `llmgov.reviewer-eligibility-policy/v1` record |
| eligibility evidence set | `evidence_set_id` and the directly equal eligibility-evidence output `record_id` | one `llmgov.reviewer-eligibility-evidence-set/v1` record |
| eligibility evidence item | tuple `(kind, evidence_id)` | one immutable evidence byte sequence |

Within one governance domain and typed namespace, a resolution key resolves to
exactly one immutable byte sequence and recomputed digest across the complete
authenticated context, every registry generation, and every referenced record.
Repetition is valid only where this ADR requires cross-reference to that same
identity and exact bytes. Reusing a key for different bytes or issuing it as a
later new identity is invalid. An exact direct-equality rule can place
differently named fields in one typed namespace; absent that rule, the same
scalar spelling in two different typed namespaces creates no equality.
Adapter-private locators exist only in the
supplied resolution context outside digest preimages. Moving identical keyed
bytes between conformant backends must preserve every governance digest and
verification result.

The authority-root record is closed and contains exactly `schema`,
`governance_domain_id`, `policy_bindings`, and `authority_id`.
`policy_bindings` is a non-empty array of closed objects containing exactly
`policy_id` and `policy_digest`, sorted in ascending Unicode code-point order by
unique `policy_id`. Repeating a `policy_id` is invalid regardless of whether
the associated digest is equal or different. A proposal may name one binding,
but the verifier requires exact membership in the external root.
Each portable `policy_id` resolves to exact immutable bytes and the kernel
recomputes `ReviewerEligibilityPolicyDigest`.

The output-allocation record is independently authenticated as issued by the
authority-root `authority_id`. It is closed and contains exactly `schema`,
`allocation_id`, `governance_domain_id`, `lineage_id`,
`allocator_authority_id`, `issued_at`, `candidate_adr_byte_sha256`,
`repository_universe_digest`, `uniqueness_assertion`, and `outputs`.
`uniqueness_assertion` is fixed to `RESERVED_UNIQUE_AT_ISSUE`. Each closed
`outputs` item contains exactly `role`, `path`, and `record_id`. The role-sorted
set is exactly:

- one `universe-self` and one `proposal-snapshot` item;
- the five ProposalSnapshot v6 review-output roles; and
- for every declared owner decision attempt, one role each named
  `owner-decision-request:<attempt_id>`,
  `decision-assessment:<attempt_id>`, and
  `approval-receipt:<attempt_id>`.

Its cardinality is therefore `7 + 3 * decision_attempts.length`; roles, paths,
and record IDs are independently unique. Its domain, lineage, allocator,
candidate ADR byte hash, and recomputed universe digest equal the external root
and exact candidate inputs directly. Every allocated record ID is
absent from every file-classification record ID in the complete registry chain,
every legacy-mapping or legacy-admission evidence binding, the prior seal, and
every earlier authenticated allocation in the authority's complete allocation
history. Authentication
of the record means the allocation authority warrants that complete uniqueness
at `issued_at`; backend resolution or a previously unused spelling is not an
allocation witness. The proposal copies the exact allocation ID, digest, and
every tuple into the matching repository-basis, review-output, or
decision-attempt member and cannot self-allocate another key.

Construction is acyclic and ordered. The registry source generation is captured
first; Universe v6 is then created and its digest recomputed. The authority next
issues the allocation from that Universe digest, candidate ADR byte hash,
lineage, and the exact predeclared output path/role set. The allocation contains
no ProposalDigest, ProposalSnapshot byte hash, or lineage event digest. Only
after allocation does the caller construct ProposalSnapshot v6, which copies the
allocation and yields ProposalDigest. The later reservation event binds the
already-created Universe and ProposalSnapshot records under their allocated
portable IDs.

The domain-lineage registry is append-only. Each closed
`llmgov.governance-domain-lineage-registry-generation/v1` contains exactly
`schema`, `governance_domain_id`, `generation`, `previous_registry_digest`,
`source_repository_key`, `source_generation_key`, `source_generation_digest`,
`change`, `lineages`, and `file_classifications`. `change` is closed with
exactly `kind` and `added_lineage_id`. Generation zero uses `GENESIS` and null;
a successor uses exactly `SOURCE_REFRESH` and null or `LINEAGE_ADDED` and the
one added lineage ID. Successors increment generation by one and bind the prior
registry digest. Gaps, cycles, changed prior lineage-entry bytes, removals, or
more than one added lineage are invalid.

Each generation's source key resolves the complete repository generation
defined below; repository/generation keys and the recomputed
`RepositoryGenerationDigest` equal directly. `lineages` is sorted by unique
`lineage_id`; each closed item contains exactly `adr_id`, `adr_path`,
`decision_owner_id`, `lineage_id`, `adr_root_profile`,
`legacy_identity_mapping_id`, `legacy_identity_mapping_digest`,
`admitted_registry_generation`, `genesis_manifest_key`,
`genesis_manifest_digest`, and `generation_zero_seal_digest`.
`adr_root_profile` is exactly `legacy-adr-identity-mapping/v1` or
`current-adr-metadata/v1`. The legacy value requires non-null mapping ID and
digest; the current value requires both null. Existing entries remain
byte-for-byte identical as a set in every successor. A
`SOURCE_REFRESH` keeps the lineage set exact; `LINEAGE_ADDED` adds exactly one
entry whose `admitted_registry_generation` is the successor generation. Every
generation-zero entry has `admitted_registry_generation=0`.

The mechanically discovered set of every valid `docs/adr/NNNN-<slug>.md` in
that generation equals the registry `(adr_id, adr_path, lineage_id)` set.
Generation zero admits the complete cutover set. Later source changes append a
refresh generation; a new Proposed ADR first receives one authenticated
lineage-addition generation and its own immutable genesis records. Old genesis
digests never change merely because the current registry head advances.
Duplicate IDs, invalid root-profile bindings, a changed existing entry, or an
omitted ADR is `NOT_REVIEWABLE`.

`file_classifications` is sorted by unique source-generation path and has exact
path, mode, and byte-hash equality with every source-generation `entries` item.
Each closed item contains exactly `path`, `mode`, `byte_sha256`, one
authenticated portable `record_id`, `classification`, `lineage_ids`, and
`event_refs`; record IDs are unique within the generation. Each closed
`event_refs` item contains exactly `lineage_id`, `event_id`, `event_kind`,
`source_role`, `record_schema`, `digest_profile`, and `record_digest`.
The registry authority allocates them, so neither a lineage manifest nor an ADR
candidate can invent or replace them. Classification is `adr-record`,
`lineage-review`, `lineage-support`, `not-governance-review`, or `unresolved`;
`adr-record` has exactly one lineage ID; `lineage-review` and
`lineage-support` have one or more; `not-governance-review` has none; and
`unresolved` has zero or more candidate lineage IDs. `event_refs` is non-empty
only for `lineage-review` and `lineage-support`, and each of their lineage IDs
occurs in at least one event reference; every event-reference lineage ID occurs
in that same item's `lineage_ids`, and its event ID is interpreted only within
that lineage. Every other classification has an empty event-reference array.
Any unresolved item, unknown lineage reference, missing
file, or unresolved event reference makes the current context
`NOT_REVIEWABLE`. Candidate-selected discovery roots do not exist.

Registry refresh and seal history are joined bidirectionally. For this join,
the repository-source projection of a seal event is closed:

- `LEGACY_REVIEW` contributes every legacy evidence-set `source_item`. A source
  item recognized as the historical report, historical attestation, or legacy
  body uses that unique binding's role, schema, profile, and digest. Every other
  source item uses `source_role=legacy-source-item`, `record_schema=opaque`,
  `digest_profile=raw-byte-sha256/v1`, and its byte hash as record digest;
- `REVIEWER_RESERVED` contributes its repository-universe, proposal-snapshot,
  eligibility-evidence-set, and eligibility-assessment bindings;
- `REVIEW_COMPLETED` contributes its body, report, and attestation bindings;
- `REVIEW_ABORTED` contributes each raw `aborted-output:<role>` binding and
  does not duplicate the matching structured identity binding;
- `OWNER_ATTEMPT_RECORDED` contributes its request, assessment, and optional
  receipt bindings; and
- `OWNER_ATTEMPT_ABORTED` contributes each raw
  `aborted-owner-output:<role>` binding and does not duplicate a matching
  structured identity binding.

For every non-legacy source, `source_role`, `record_schema`, `digest_profile`,
and `record_digest` equal the selected event binding directly. Its `path` and
`mode` are derived from the exact ProposalSnapshot declaration and authorized
Universe exclusion cross-bound to that binding; aborted raw bindings use the
same declared output and expected mode. Legacy path and mode come from the
evidence-set source item and admitting source generation directly.

Each projected item is the complete tuple `(lineage_id, event_id, event_kind,
source_role, path, mode, record_id, record_schema, digest_profile,
record_digest, byte_sha256)`. For the candidate lineage, the coverage boundary
is the exact snapshot-time seal head preceding the current reservation; for
every other lineage it is the authenticated head supplied with the registry
snapshot. The set of projected tuples through those heads equals the set of
tuples produced by every `event_refs` occurrence across the complete registry
chain: the classification supplies `path`, `mode`, `record_id`, and
`byte_sha256`, while the closed event reference supplies the other fields. Each
reference's event kind equals the referenced event, and all supplied fields
equal that event's unique source projection directly. Repetition of the same
complete tuple across unchanged source generations collapses as a set; any
conflicting, aliased, relocated, role-substituted, or type-substituted tuple is
invalid.

Consequently, every new or changed `lineage-review` or `lineage-support` item
in a `SOURCE_REFRESH` has at least one exact, already sealed source binding, and
every such `(classification, event_ref)` pair resolves exactly one projected
tuple at that classification's own literal path and mode. A new or changed
review/support candidate without that join is
`unresolved` and fails closed. Removal or reclassification in a later source
generation cannot erase its prior immutable registry occurrence or seal
binding. The current universe-self, ProposalSnapshot, five review outputs, and
owner-decision outputs are absent at registry source capture and are joined
separately by the reservation, review-terminal, or owner-terminal event-output
mappings; before any later proposal they must enter a `SOURCE_REFRESH` under
the rules above.

The kernel proves current full path coverage and registry-chain equality; it
does not infer whether prose is review-related. The independent reviewer
inspects the complete current classification and every registry transition;
ReviewReport v3 `scope_complete=true` asserts neither was truncated. An
authenticated but semantically false classification remains an external-
authority risk and cannot be replaced by a candidate declaration.

ADR-root selection is closed. `current-adr-metadata/v1` applies only when exact
`ADR ID` and `Decision Owner ID` metadata lines are both present and requires
metadata, heading, path, registry entry, and display owner to cross-bind under
the current rules. `legacy-adr-identity-mapping/v1` applies only when both ID
metadata lines are absent; partial or repeated root fields are invalid and
profile choice is never inferred from dates.

A closed authenticated `llmgov.legacy-adr-identity-mapping/v1` contains exactly
`schema`, `mapping_id`, `governance_domain_id`, `authority_id`, `adr_path`,
`adr_byte_sha256`, `index_path`, `index_byte_sha256`, `heading_adr_id`,
`path_adr_id`, `index_adr_id`, `registry_adr_id`, `resolved_adr_id`,
`decision_owner_display`, `decision_owner_id`,
`owner_mapping_evidence_bindings`, and `issued_at`. The five ADR IDs are exact
and equal: heading parses the literal `ADR-NNNN`, path parses the four digits,
the unique `docs/adr/README.md` table row whose link target equals `adr_path`
supplies the link-label ID, and the registry supplies its entry ID.
`index_path` is exactly `docs/adr/README.md`; its byte hash and the ADR byte hash
equal their exact file classifications in the registry generation that first
admits the lineage. `decision_owner_display` is the exact value after the
unique legacy `- Decision Owner: ` prefix and is non-empty. Duplicate headings,
owner fields, or matching index rows are invalid. The portable
`decision_owner_id` is allocated by the authenticated authority and supported by a non-empty role-sorted
binding array whose closed items and exact resolution rules equal lineage-event
record bindings. Roles are contiguous
`owner-mapping-evidence:0001`, `owner-mapping-evidence:0002`, and so on, with
no skip or repetition. Mapping domain/authority/path/hash equal the root and
exact immutable legacy ADR. The matching registry entry's ADR ID, path,
decision-owner ID, legacy mapping ID, and legacy mapping digest equal the
mapping's resolved ID, path, portable owner ID, mapping ID, and recomputed
digest directly. Later legacy admissions bind the same mapping identity; the
legacy ADR bytes are never rewritten.

The authenticated `llmgov.receipt-gate-boundary/v1` is closed and contains
exactly `schema`, `boundary_id`, `governance_domain_id`, `authority_id`,
`gate_adr_id`, `gate_adr_path`, `gate_adr_byte_sha256`, `gate_receipt_digest`,
`pre_gate_nodes`, and `issued_at`. The gate ADR is exact Accepted ADR-0005 and
the receipt digest is its bound bootstrap ApprovalReceiptDigest.
`pre_gate_nodes` is the exact independently reviewed set of Accepted decisions
that became effective before that gate: each closed item contains exactly
`adr_id`, `adr_path`, `adr_byte_sha256`, and
`legacy_identity_mapping_digest`. For this cutover it equals ADR-0001 through
ADR-0003. Membership, not a free-form timestamp comparison, selects the legacy
admission profile. Domain, authority, ADR bytes, receipt, mappings, set
completeness, and boundary digest are all recomputed and authenticated.

ADR-0006 itself is reviewed and decided under the general Accepted ADR-0005 v5
gate, not ADR-0005's self-limited bootstrap. Its v5 decision records are
constructed and replayed under ADR-0005. No staged profile in this ADR
authorizes ADR-0006's own status transition.

### Append-only lineage seals

The authenticated lineage head, not the candidate manifest or a role label, is
the completeness witness for reviewer history. A
`llmgov.adr-review-lineage-seal/v1` record is closed and contains exactly
`schema`, `governance_domain_id`, `lineage_id`, `generation`,
`genesis_manifest_digest`, `previous_seal_digest`, and `events`.

Every lineage, including a new lineage with no historical review, has one
closed `llmgov.legacy-review-genesis-manifest/v1`. It contains exactly
`schema`, `governance_domain_id`, `lineage_id`, `source_repository_key`,
`source_generation_key`, `source_generation_digest`,
`admitted_registry_generation`, `admitted_registry_previous_digest`, `inventory`,
`unresolved_review_candidates`, and `ordered_legacy_events`. The source keys
and digest equal the registry generation that first admitted this lineage; its
generation and previous digest equal the manifest fields, and its lineage entry
binds this manifest digest. Thus generation-zero manifests require
`admitted_registry_previous_digest=null`; later admissions require the exact
prior registry digest. `inventory` is the path-sorted exact set of every
admitting-generation file classification that names this lineage. Each
item contains exactly `path`, `mode`, `byte_sha256`, `record_id`,
`classification`, and `event_ids`; the first five values equal that registry
generation directly, and `event_ids` equals the event-ID projection of that
classification's `event_refs` whose lineage ID is this manifest lineage.
Every `lineage-review` or `lineage-support` item has a non-empty sorted event-ID
set; `adr-record` has an empty set. `unresolved_review_candidates` equals the
path-sorted exact projection of admitting-generation `unresolved` items whose
`lineage_ids` contain this lineage.
Approval-ready verification requires it to be empty.

The source generation is an immutable
`llmgov.repository-regular-file-generation/v1` containing exactly `schema`,
`source_repository_key`, `generation_key`, `captured_at`, `entries`, and
`excluded_entries`. Entries are sorted by unique path and contain exactly
`path`, `mode`, and `byte_sha256`. Each excluded item contains exactly `path`,
`reason`, and `expected_mode`; arrays are path-sorted, path-unique, and disjoint.
The enumerator recursively visits the whole repository root without following
symlinks and omits the root `.git` implementation-metadata entry. When a source
generation is named by a domain-registry snapshot, `excluded_entries` contains
exactly the current candidate's ADR-0005-derived `mutable_registry` path with
reason `Mutable navigation registry excluded from source identity.` and its
exact expected mode. That path must exist as a regular file at capture. Every
other then-present regular file is in `entries`; an absent future output has no
source entry or source exclusion. Directories are traversal structure. Any
symlink, special or unreadable entry, case collision, discretionary exclusion,
or undeclared omission is invalid. Modes and literal paths use Universe v6
rules.

Generation zero has `previous_seal_digest=null`, binds the exact manifest named
by the admitting registry entry, and has events byte-for-byte equal to
`ordered_legacy_events`. Every generation-zero event is `LEGACY_REVIEW`; a new
lineage has an empty event array. Every successor has generation exactly one
greater, repeats the genesis digest, binds the prior seal digest, copies every
prior event byte-for-byte in the same order, and appends exactly one event.
The admitting registry generation, its unchanged entry in every descendant
registry head, manifest, generation-zero seal, and current lineage-seal head
must all resolve and cross-bind the same lineage. Registry advancement never
changes genesis identity. Cycles, gaps, changed prior events, or a changed
genesis digest fail closed.

For every legacy manifest, the set of unique event IDs in
`ordered_legacy_events` equals the union of every manifest-inventory `event_ids`
set. Each inventory event ID resolves to exactly one `LEGACY_REVIEW` event in
that array, and every ordered event is referenced by at least one
`lineage-review` or `lineage-support` item. For each event, define its
reverse-reference projection as the exact `(path, mode, byte_sha256, record_id)`
projection of manifest items whose `event_ids` contain that event. The event's
legacy evidence-set `source_items` equal that projection exactly. Consequently,
the union of all source-item projections equals exactly the corresponding
projection of every manifest `lineage-review` and `lineage-support` item. A
dangling inventory reference, an orphan ordered event, a multiply defined event
ID, a non-authoritative or repeated record ID, or either direction of projected
source-set mismatch is invalid. When `ordered_legacy_events` is empty, all
inventory `event_ids` sets are empty, there are no `lineage-review` or
`lineage-support` inventory items, and there is no legacy evidence set.

Each event is a closed object containing exactly `sequence`, `event_id`,
`kind`, `attempt_id`, `proposal_digest`, `reviewer_id`, `record_bindings`, and
`failure`. `record_bindings` is a role-sorted, duplicate-free array of
closed objects containing exactly `role`, `record_id`, `record_schema`,
`digest_profile`, `record_digest`, and `byte_sha256`.
`sequence` starts at one and is contiguous. `event_id` is the exact
`event-%08d` rendering of `sequence` and is unique only within its lineage;
the governance-wide event key is `(lineage_id, event_id)`. `attempt_id`
identifies one logical attempt and may repeat only in the reservation/terminal
pair defined below. `kind` is exactly one of:

- `LEGACY_REVIEW`, imported once into generation zero;
- `REVIEWER_RESERVED`, written before candidate bytes are delivered to that
  reviewer;
- `REVIEW_COMPLETED`, binding a valid attested ReviewReport;
- `REVIEW_ABORTED`, permanently binding every output created after reservation
  for a review attempt that cannot complete;
- `OWNER_ATTEMPT_RECORDED`, binding one structurally complete owner attempt; or
- `OWNER_ATTEMPT_ABORTED`, permanently binding every output created for an
  owner attempt that cannot complete.

`failure` is JSON null except for `REVIEW_ABORTED` and
`OWNER_ATTEMPT_ABORTED`. For either aborted kind it is a closed object
containing exactly non-empty `code`, `failed_transition`, and `observed_state`.
`record_bindings` may be empty only for an aborted kind, so cancellation before
the first output still has a valid sealed terminal. Every record ID is a
portable governance key. Resolution
returns exact immutable bytes. `byte_sha256` always binds those stored bytes;
`record_digest` is separately recomputed under `digest_profile`. For
`raw-byte-sha256/v1`, `record_schema` is `opaque` and the two digests are equal.

The admitted historical identity mapping is closed:

| Record schema | Digest profile / wrapper | Member | Allowed purpose |
| --- | --- | --- | --- |
| `llmgov.review-report/v1` | `llmgov.review-report-input/v1` | `report` | legacy event |
| `llmgov.review-report/v2` | `llmgov.review-report-input/v2` | `report` | legacy event |
| `llmgov.review-persistence-attestation/v2` | `llmgov.review-persistence-attestation-input/v2` | `attestation` | legacy event |

Every row uses its complete historical validator and exact JCS wrapper from
ADR-0005. Attestation v1 and any other
incompatible historical JSON are opaque evidence under
`raw-byte-sha256/v1`; they are not silently promoted to a structured identity.
Unknown schema/profile pairs fail closed.

The kernel attempts the admitted validators against every legacy evidence-set
source item. A source item whose exact bytes validate as historical report v1,
report v2, or attestation v2 must have exactly one corresponding typed binding
in its event; omission or a conflicting type is invalid. Each such structured
source item has exactly one manifest `event_id`, and one event may contain at
most one admitted report and at most one admitted attestation. Bytes that do not
validate an admitted profile remain opaque support evidence and acquire no
structured digest by assertion. This recognition rule, not a role supplied by
the manifest author, determines entry into `prior_report_digests`.

Binding roles and cardinality are closed by event kind:

- `LEGACY_REVIEW` has exactly one `legacy-evidence-set`, exactly one
  `legacy-body`, zero or one `historical-review-report`, and zero or one
  `historical-attestation`. A historical
  attestation is permitted only when a historical v2 report binding is also
  present. The evidence-set binding uses only
  `LegacyReviewEvidenceSetDigest`; its separate
  `byte_sha256` binds stored bytes. That closed record contains exactly `schema`,
  `governance_domain_id`, `lineage_id`, `event_id`, and `source_items`;
  source items are sorted by unique `path` and contain exactly `path`, `mode`,
  `byte_sha256`, and `record_id`. Its domain, lineage, and event equal the
  enclosing event. Its source-item set is the exact projection defined above.
  The body, report, and attestation bindings each name the unique corresponding
  source item's authenticated `record_id` and byte hash. Report and attestation
  binding presence is exactly the validator-derived recognition result; support
  files require no additional event binding. Thus an arbitrary number of
  support files remains representable without making typed recognition optional.
- `REVIEWER_RESERVED` has exactly one `repository-universe`, one
  `proposal-snapshot`, one `eligibility-evidence-set`, and one
  `eligibility-assessment` binding. The first two use
  `RepositoryUniverseDigest` and `ProposalDigest`; the latter two use their
  staged profiles.
- `REVIEW_COMPLETED` has exactly one `review-body` raw binding, one
  `review-report` v3 binding, and one `review-persistence-attestation` v3
  binding.
- `REVIEW_ABORTED` has exactly one raw `aborted-output:<role>` binding for each
  present declared post-reservation output, no binding for an absent output,
  and permits zero when no output exists. It additionally has
  `aborted-review-report-identity` exactly when the report output validates as
  v3, and `aborted-attestation-identity` exactly when the attestation output
  validates as v3; each identity binding names the same record ID and byte hash
  as its raw output binding. The allowed raw suffixes are `review-body`,
  `review-report-record`, and `review-persistence-attestation`.
- `OWNER_ATTEMPT_RECORDED` has exactly one `owner-decision-request`, one
  `owner-decision-assessment`, and zero or one `approval-receipt` binding under
  the staged v2/v3/v5 profiles. The receipt binding exists exactly when the
  assessment result is `OK` or `DENY`; `AMBIGUOUS` has none.
- `OWNER_ATTEMPT_ABORTED` has exactly one raw
  `aborted-owner-output:<role>` binding for every present declared owner output,
  no binding for an absent output, and permits zero. It also has the matching
  `aborted-owner-request-identity`, `aborted-owner-assessment-identity`, or
  `aborted-owner-receipt-identity` exactly when those present bytes validate
  under v2, v3, or v5. Each identity binding uses the same record ID and byte
  hash as its raw binding. The allowed raw suffixes are
  `owner-decision-request`, `decision-assessment`, and `approval-receipt`.

For each current attempt there is exactly one `REVIEWER_RESERVED` event and at
most one later terminal event, `REVIEW_COMPLETED` or `REVIEW_ABORTED`, with the
same `attempt_id`, `proposal_digest`, and `reviewer_id`. The reservation's
assessment and evidence roots equal the current ProposalSnapshot and review
records. A terminal event sequence is greater than its reservation. No other
review event may repeat that attempt ID. A review-event `attempt_id` is a
portable key in a namespace separate from an owner-attempt ID; no equality
between those fields exists.

One completed review may support multiple append-only owner attempts. Each
terminal owner attempt has exactly one later `OWNER_ATTEMPT_RECORDED` or
`OWNER_ATTEMPT_ABORTED` event keyed by `(proposal_digest, attempt_id)`. Its
`attempt_id` equals the current predeclared ProposalSnapshot decision-attempt ID
and also equals the parsed OwnerDecisionRequest attempt ID when that request is
valid; its `proposal_digest` and `reviewer_id` equal the completed review event
and ReviewReport directly. The event sequence follows the review completion and
every earlier owner-attempt event for that proposal in declared attempt order.
For `OWNER_ATTEMPT_RECORDED`, the seal generation containing it has
`previous_seal_digest` equal to the request's `decision_prior_seal_digest`; no
other lineage event may intervene. Every `OWNER_ATTEMPT_ABORTED` seal instead
has `previous_seal_digest` equal to the authenticated current head immediately
before the abort is appended, whether the request is absent, malformed,
substituted, stale, or still current. If a request is fully valid and no event
intervened, these two canonical heads are equal; otherwise the abort-time head
takes precedence and no request-derived prior-head equality is claimed. A
schema-valid request, assessment, or receipt preserved by an abort is identity
evidence only and never becomes decision-authoritative through that binding.
Here, fully valid means that the request validates as v2 and satisfies every
applicable direct matrix equality, packet-regeneration and presentation rule,
including equality to the authenticated head at presentation; schema-valid
alone is insufficient.

`OWNER_ATTEMPT_RECORDED` requires exact raw state `AMBIGUOUS` or
`RECEIPT_RECORDED` under the decision-state rules below and binds the unique
parsed request, assessment, and conditional receipt records. An ambiguous
attempt has no receipt and permits the next declared attempt only after this
event is sealed. An `OK` or `DENY` attempt binds its receipt and is terminal for
that proposal. `OWNER_ATTEMPT_ABORTED` binds the exact present outputs and
cannot support authority or a success conclusion. Owner-attempt events never
enter the derived prior-reviewer or prior-report set.

A legacy event with a historical proposal
uses its exact ProposalDigest. A body-only legacy event has
`proposal_digest=null` and
`attempt_id=legacy:<legacy-evidence-set-record-digest>`; otherwise
`proposal_digest` is never null. A legacy attempt ID occurs in exactly one
`LEGACY_REVIEW` event.

Structured legacy equality is direct and closed. If a
`historical-review-report` binding is present, it resolves exactly one admitted
v1 or v2 report; the event `proposal_digest` and `reviewer_id` equal the parsed
report values, and the binding `record_digest` equals the recomputed historical
ReviewReportDigest. The report `body_path` identifies exactly one evidence-set
source item whose `byte_sha256` equals `body_byte_sha256`; the required
`legacy-body` binding names that same source item's `record_id` and byte hash.
If a `historical-attestation` binding is present, it resolves exactly one
admitted v2 attestation and the paired report is v2. Its `proposal_digest` and
`reviewer_id` equal both the paired report and the enclosing event directly.
Its `reviewer_freshness`, `scope_complete`, `blocking_finding_count`, and
`verdict` equal the paired report directly. Its `body_path` and
`body_byte_sha256` equal both the paired report and the exact body source item
directly; `review_report_digest` equals the recomputed report digest; and
`report_record_path` equals the evidence-set source-item path named by the
report binding. Its own binding digest equals the recomputed historical
ReviewPersistenceAttestationDigest. If no historical report is present, no
historical attestation is permitted and the body-only null-proposal and
deterministic-attempt rules above apply.

The exact prior reviewer set is derived from every `LEGACY_REVIEW` and
`REVIEWER_RESERVED` event in the authenticated head before the current
reservation. A disclosed reviewer ID is copied byte-for-byte. An undisclosed
legacy identity uses the exact sentinel
`unidentified:<legacy-evidence-set-record-digest>:<sequence>`. “Earlier” means
lower event sequence in that authenticated cumulative seal; time strings and
filenames do not order review history.

The current reviewer must be absent from that derived set. Once reserved, a
reviewer remains part of the lineage even if later output fails, so failed or
body-only review cannot permit reuse. For read-only verification, a reservation
without exactly one later `REVIEW_COMPLETED` or `REVIEW_ABORTED` terminal is
`NOT_REVIEWABLE`; this ADR does not define or authorize the write used to repair
it. A report cannot disappear through deletion, role change, schema
reclassification, or selected-set omission because its completed or aborted
event remains in the external seal. Every sealed record must resolve and
validate; absence or mutation fails closed.

### Regular-file universe

The staged candidate-universe enumeration profile is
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
mode rules, exclusion equality, fixed role/reason/binding-ID membership, and
required-absence-at-snapshot semantics. It changes the enumeration profile
above, adds these exact exclusion roles:

- `reviewer-eligibility-evidence-set`, reason
  `Caller eligibility evidence output; bytes are not candidate input.`, binding
  ID `review-output:reviewer-eligibility-evidence-set`;
- `reviewer-eligibility-assessment`, reason
  `Caller eligibility assessment output; bytes are not candidate input.`,
  binding ID `review-output:reviewer-eligibility-assessment`.

Each has expected mode `100644`, artifact profile
`required-absent-at-snapshot/v1`, and exactly one matching ProposalSnapshot
output declaration. Universe v6 also replaces the v5 artifact-schema mapping
with this closed mapping:

| Exclusion role | Universe v6 artifact semantics |
| --- | --- |
| `universe-self` | `llmgov.repository-candidate-universe/v6` |
| `proposal-snapshot` | `llmgov.adr-proposal-snapshot/v6` |
| `mutable-registry` | navigation-only UTF-8 Markdown, unchanged |
| `reviewer-eligibility-evidence-set` | `llmgov.reviewer-eligibility-evidence-set/v1` |
| `reviewer-eligibility-assessment` | `llmgov.reviewer-eligibility-assessment/v1` |
| `review-body` | exact UTF-8 Markdown |
| `review-report-record` | `llmgov.review-report/v3` |
| `review-persistence-attestation` | `llmgov.review-persistence-attestation/v3` |
| `owner-decision-request` | `llmgov.owner-decision-request/v2` |
| `decision-assessment` | `llmgov.owner-decision-assessment/v3` |
| `approval-receipt` | `llmgov.approval-receipt/v5` |

ADR-0005 path, role, reason, binding-ID, mode, absence-at-snapshot, globally
unique output path, decision-attempt ordering, and explicitly retained presence
rules continue to apply. Its v5 three-output `REVIEW_UNUSED` through
`REVIEW_ATTESTED` recognition and v1/v2/v4 artifact-schema mapping do not apply
to v6; the staged five-output and seal-based classifications below replace
them. No unstated v5 artifact semantic is inherited.

Registry freshness uses the closed profile
`registry-source-to-universe/v1`. The current registry source generation is
captured after the candidate ADR and every ordinary repository input are final,
but before creating the current universe-self and ProposalSnapshot files. Its
`entries` array equals Universe v6 `files` item-for-item on path, mode, and byte
hash. Its one `excluded_entries` item equals the ProposalSnapshot
`mutable_registry` declaration on path and mode and has the fixed source
exclusion reason above. At source capture the universe-self, ProposalSnapshot,
all five review outputs, and every current decision-attempt output are absent.

The caller then creates universe-self, obtains the governance-output allocation
in the acyclic order above, and creates ProposalSnapshot at their exact
authorized exclusion paths. At ProposalDigest computation both snapshot files
exist, the mutable registry remains a regular file at its expected mode, and the
review and decision outputs remain absent under the inherited rules. No ordinary
file path, mode, or byte hash may differ from the registry source generation.
Thus the only repository file-population change between source capture and
ProposalDigest computation is creation of the two self-describing snapshot
records; the external allocation is not a repository path, and mutable-registry
content remains excluded from both identities. The ProposalSnapshot copies the
current registry's exact source-generation key and recomputed digest. A registry
head whose source generation does not satisfy these direct equalities is stale
and produces `NOT_REVIEWABLE`, even when the head itself is authenticated.

The same Universe v6 live-snapshot rules continue after review and decision
outputs are created. The current universe-self, ProposalSnapshot, review, and
decision paths remain authorized exclusions and are joined by their exact
lifecycle events. On any later materially different proposal those prior paths
are ordinary input files, so they must appear in the next registry source,
Universe `files`, classification, and seal-event join rather than remaining
silently excluded.

Report and attestation recognition is exactly the current and historical
schema/profile mappings in this ADR. Seals never require an unlisted
ProposalSnapshot profile. No historical object is upgraded by inference.

The finite authenticated seal chains, complete domain-registry chain, every
referenced full source generation, genesis inventory, candidate manifest, and
resolved binding arrays are the portable count and byte bounds in v1. No
implementation may silently truncate any of them. An implementation unable to
process the complete inputs returns `NOT_REVIEWABLE`; implementation-specific
resource limits must be reported as diagnostics and may not change a pass into
success.

### Caller-owned authorship and legacy-body assessment

Whether a person authored candidate content cannot be derived from JSON shape,
file bytes, or a digest. Body-only historical reviews also lack a closed
ReviewReport from which reviewer identity can always be derived. These are
logical eligibility questions owned by the caller, not facts the structural
kernel may invent.

Before review output is accepted, the read context supplies an immutable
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

The read context also supplies the caller's immutable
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

Strings are non-empty. Times, digests, and identities use the staged common
governance constraints. `assessor_id` must differ from `reviewer_id`.
`evidence_set_id` is a portable governance key, not an address. The kernel
resolves and validates the complete evidence-set object, recomputes its
identity, checks exact required-kind coverage, and requires equality with
`evidence_set_digest`. The assessment `evidence_set_id` also equals the exact
`record_id` of the ProposalSnapshot eligibility-evidence-set output. The
evidence set and assessment equal each other directly on `proposal_digest`,
`lineage_id`, `reviewer_id`, `policy_id`, and `policy_digest`, in addition to
the canonical-source equalities below. The kernel does not authenticate actors
or decide the two relations.

`policy_id` and `policy_digest` bind an externally authorized immutable
`llmgov.reviewer-eligibility-policy/v1` record. That closed record contains
exactly `schema`, `policy_id`, `authority_id`, `profile`, `assessor_ids`,
`required_evidence_kinds`, and `unknown_behavior`. `profile` is
`caller-reviewer-eligibility/v1`; `assessor_ids` is a sorted, duplicate-free
non-empty array; `required_evidence_kinds` is exactly the sorted set
`candidate-authorship` and `legacy-prior-review`; and `unknown_behavior` is
`FAIL_CLOSED`. The assessment `assessor_id` must occur in the policy, and both
policy roots must equal one exact binding in the authenticated external
authority root. The policy `authority_id` equals the root `authority_id`
directly. ProposalSnapshot claims must equal that same external binding;
the proposal cannot authorize another policy. Policy truth and actor
authentication remain caller and backend concerns, but an unauthenticated or
non-member policy is structurally non-ready.

Result precedence is deterministic:

- if `author_relation=AUTHOR` or
  `body_only_prior_review_relation=PRESENT`, result is `DENY`;
- otherwise, if either relation is `UNKNOWN`, result is `UNKNOWN`; and
- otherwise both relations are favorable and result is `OK`.

Both eligibility records must bind the current ProposalDigest, recomputed
lineage ID, current reservation reviewer ID, and exact selected eligibility
policy directly. Missing, invalid, stale, `DENY`, or `UNKNOWN` assessment
evidence cannot produce an approval-ready review. The caller's logical result
is recorded and structurally checked; it is never recomputed from natural
language by the kernel.

Actor authentication remains record-backend policy. An unauthenticated backend
may reproduce structure and digests but must return `NOT_REVIEWABLE`; it may not
produce an approval-ready verdict or claim authenticated human identity.

### Staged record profiles

The staged successor contract contains these record profiles:

- `llmgov.adr-proposal-snapshot/v6`;
- `llmgov.repository-candidate-universe/v6`;
- `llmgov.repository-regular-file-generation/v1`;
- `llmgov.adr-lineage/v1`;
- `llmgov.adr-review-authority-root/v1`;
- `llmgov.governance-domain-lineage-registry-generation/v1`;
- `llmgov.governance-output-record-id-allocation/v1`;
- `llmgov.legacy-adr-identity-mapping/v1`;
- `llmgov.receipt-gate-boundary/v1`;
- `llmgov.legacy-accepted-decision-admission/v1`;
- `llmgov.legacy-review-genesis-manifest/v1`;
- `llmgov.legacy-review-evidence-set/v1`;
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
  `manifest_byte_sha256` remains unchanged; `repository_basis` additionally
  contains exactly `manifest_record_id` and `snapshot_record_id`;
- `review_outputs` contains exactly five filesystem roles:
  `reviewer-eligibility-evidence-set`, `reviewer-eligibility-assessment`,
  `review-body`, `review-report-record`, and
  `review-persistence-attestation`; every closed v6 output item retains the v5
  members and adds exactly one portable `record_id`; its five role/path/record-ID
  tuples equal the authenticated allocation record directly;
- every closed `decision_attempts` item retains its v5 members and adds exactly
  `request_record_id`, `assessment_record_id`, and `receipt_record_id`;
  its three attempt-qualified allocation tuples equal its three paths and IDs
  directly; and
- `review_lineage` contains exactly `governance_domain_id`, `lineage_id`,
  `authority_root_digest`, `domain_lineage_registry_digest`,
  `registry_source_generation_key`, `registry_source_generation_digest`,
  `output_record_id_allocation_id`, `output_record_id_allocation_digest`,
  `eligibility_policy_id`,
  `eligibility_policy_digest`, `prior_lineage_seal_digest`,
  `eligibility_evidence_set_path`, and `eligibility_assessment_path`.

Author-provided `author_ids` and `prior_reviewer_ids` are absent. Review outputs
retain v5 path sorting and unique-role/path rules in addition to unique record
IDs. The allocation was issued before the ProposalDigest and is not a
candidate-selected uniqueness claim. Every stored path equals the matching
repository-basis, review-output, or decision-attempt declaration. Every domain,
registry, registry-source, root, policy, and seal claim must equal the
authenticated external read context; candidate bytes cannot choose the expected
values. The five review outputs are exact universe exclusions. Seal records are
immutable backend records resolved by digest and are not repository paths or
universe exclusions.

For a current review attempt, snapshot and review-output equality is closed by
this mapping:

| Allocated ProposalSnapshot source | Required event and binding role | Required record schema / binding `digest_profile` |
| --- | --- | --- |
| repository basis `universe-self` | reservation / `repository-universe` | `llmgov.repository-candidate-universe/v6` / `llmgov.repository-candidate-universe-digest-input/v6` |
| repository basis `proposal-snapshot` | reservation / `proposal-snapshot` | `llmgov.adr-proposal-snapshot/v6` / `llmgov.adr-proposal-digest-input/v6` |
| `reviewer-eligibility-evidence-set` | reservation / `eligibility-evidence-set` | `llmgov.reviewer-eligibility-evidence-set/v1` / `llmgov.reviewer-eligibility-evidence-set-digest-input/v1` |
| `reviewer-eligibility-assessment` | reservation / `eligibility-assessment` | `llmgov.reviewer-eligibility-assessment/v1` / `llmgov.reviewer-eligibility-assessment-digest-input/v1` |
| `review-body` | completed terminal / `review-body` | `opaque` and `raw-byte-sha256/v1` |
| `review-report-record` | completed terminal / `review-report` | `llmgov.review-report/v3` / `llmgov.review-report-digest-input/v3` |
| `review-persistence-attestation` | completed terminal / `review-persistence-attestation` | `llmgov.review-persistence-attestation/v3` / `llmgov.review-persistence-attestation-digest-input/v3` |

For every row, the binding `record_id` equals the allocation and matching
repository-basis or review-output record ID; the binding resolves byte-for-byte
to the regular file at the declared literal path and expected mode;
`byte_sha256` equals the hash of those live bytes; and `record_digest` equals
the digest recomputed under the listed exact profile.
The completed report binding digest equals the canonical
`review_report_digest`, and the completed attestation binding digest equals the
canonical `review_persistence_attestation_digest`. The report `body_path` and
`body_byte_sha256` equal the declared body path and live byte hash directly;
the attestation's report path, body path, body hash, proposal digest, reviewer
ID, complete freshness value, scope flag, blocking count, and verdict equal
those exact declared outputs and parsed report fields directly.

For `REVIEW_ABORTED`, each present post-reservation output has exactly one raw
binding whose suffix is its ProposalSnapshot role and whose record ID, bytes,
mode, and byte hash equal that declared output directly. Each absent output has
no binding. If present report or attestation bytes validate under v3, the
corresponding identity binding is mandatory and uses the same record ID and
byte hash while recomputing its structured digest; otherwise no structured
identity is invented. These direct mappings apply even though an aborted event
cannot support an owner request.

Owner-attempt output equality is separately closed:

| ProposalSnapshot decision-attempt source | Recorded binding role | Required record schema / binding `digest_profile` |
| --- | --- | --- |
| `request_path` / `request_record_id` | `owner-decision-request` | `llmgov.owner-decision-request/v2` / `llmgov.owner-decision-request-digest-input/v2` |
| `assessment_path` / `assessment_record_id` | `owner-decision-assessment` | `llmgov.owner-decision-assessment/v3` / `llmgov.owner-decision-assessment-digest-input/v3` |
| `receipt_path` / `receipt_record_id` | conditional `approval-receipt` | `llmgov.approval-receipt/v5` / `llmgov.approval-receipt-digest-input/v5` |

Each recorded binding's ID equals the attempt-qualified allocation and
ProposalSnapshot ID; its bytes, literal path, expected mode, byte hash, parsed
schema, and recomputed digest equal the live declared file directly. The
receipt row exists exactly for a non-ambiguous assessment. For
`OWNER_ATTEMPT_ABORTED`, every present declared file has the same direct ID,
path, mode, and byte-hash equality in its raw binding, and every validating
structured identity uses that same ID and byte hash. No decision event may bind
an undeclared or differently allocated output.

The staged verifier is read-only and derives exactly one classification from
the supplied bytes and external heads:

- `REVIEW_COMPLETED` requires valid eligibility evidence, an `OK` assessment,
  one reservation event after the claimed prior head, valid body/report/
  attestation outputs, and one later `REVIEW_COMPLETED` terminal event. The
  report and attestation reservation digests must equal the reservation seal,
  and `completion_seal_digest` is the digest of that terminal seal. The
  authenticated current head is either that seal or a descendant whose exact
  suffix contains only valid, declared-order `OWNER_ATTEMPT_RECORDED` or
  `OWNER_ATTEMPT_ABORTED` events for this proposal.
- `REVIEW_ABORTED_HISTORY` requires one reservation and one later
  `REVIEW_ABORTED` terminal for the same attempt, with the terminal digest equal
  the authenticated current head. It preserves history but never supports an
  owner request.
- every absent, partial, malformed, mismatched, unterminated, rolled-back,
  unauthenticated, or otherwise non-complete combination is `NOT_REVIEWABLE`.

Only `REVIEW_COMPLETED` can support `READY_FOR_OWNER_DECISION`. This ADR does
not authorize creation, compare-and-set, retry, repair, transition, owner-event
sealing, or recovery of any filesystem or backend record. Those write semantics
are deliberately deferred to a separate ADR so that a read-only structural
contract cannot silently become mutation authority.

ReviewReport v3 is a closed object containing exactly `schema`,
`proposal_digest`, `lineage_id`, `reviewer_id`, `reviewer_freshness`,
`reviewed_at`, `scope_complete`, `blocking_finding_count`, `verdict`,
`body_path`, `body_byte_sha256`, and `prior_report_digests`. Its schema is
`llmgov.review-report/v3`. Its `reviewer_freshness` is a closed object
containing exactly:

- `profile`, fixed to `eligibility-and-derived-history/v1`;
- `authority_authentication`, fixed to `AUTHENTICATED`;
- `authority_root_digest`;
- `domain_lineage_registry_digest`;
- `registry_source_generation_key`;
- `registry_source_generation_digest`;
- `output_record_id_allocation_digest`;
- `eligibility_policy_digest`;
- `eligibility_evidence_set_digest`;
- `eligibility_assessment_digest`;
- `prior_lineage_seal_digest`;
- `reservation_seal_digest`; and
- `derived_prior_reviewer_ids`, the mechanically derived exact set above.

All non-replaced v2 scalar, path, digest, time, sorting, body-resolution, scope,
count, and deterministic verdict-precedence rules remain exact requirements.
Its `reviewer_id` must equal
the assessment reviewer, the assessment result must be `OK`, and the reviewer
must be absent from `derived_prior_reviewer_ids`. Its
`prior_report_digests` is the exact sorted set of every `REVIEW_COMPLETED`
report digest and every `historical-review-report` binding in a
`LEGACY_REVIEW` event, plus every `aborted-review-report-identity` binding, in
the authenticated prior seal. Thus a valid blocking report remains prior
history even if later attestation or terminal completion failed. A role or
selected path cannot add to or remove from either derived set.

Attestation v3 is a closed object containing exactly `schema`,
`proposal_digest`, `review_report_digest`, `report_record_path`, `body_path`,
`body_byte_sha256`, `reviewer_id`, `reviewer_freshness`, `scope_complete`,
`blocking_finding_count`, `verdict`, `inspected_scope_preserved`,
`evidence_gaps_preserved`, `findings_preserved`, `faithful`, `readback_at`,
`authority_root_digest`, `domain_lineage_registry_digest`, `lineage_id`,
`registry_source_generation_key`, `registry_source_generation_digest`,
`output_record_id_allocation_digest`,
`eligibility_policy_digest`,
`eligibility_evidence_set_digest`, `eligibility_assessment_digest`,
`prior_lineage_seal_digest`, and `reservation_seal_digest`. Its schema is
`llmgov.review-persistence-attestation/v3`. Its `reviewer_freshness` is the
exact v3 object above, byte-for-byte equal as a JSON value to ReviewReport v3;
it does not retain the v2 freshness shape. Its `proposal_digest`, `body_path`,
`body_byte_sha256`, `reviewer_id`, `scope_complete`,
`blocking_finding_count`, and `verdict` equal the named ReviewReport v3 fields
directly. Each top-level authority, registry-source, eligibility, and seal root
equals its canonical source in the matrix below. The four preservation and
fidelity members remain JSON `true`; there is no unnamed shared-field rule.

Request v2 retains request v1, replaces its schema, and adds exactly
`authority_root_digest`, `domain_lineage_registry_digest`,
`registry_source_generation_key`, `registry_source_generation_digest`,
`output_record_id_allocation_digest`, `lineage_id`,
`eligibility_policy_digest`, `eligibility_evidence_set_digest`,
`eligibility_assessment_digest`, `prior_lineage_seal_digest`,
`reservation_seal_digest`, `completion_seal_digest`, and
`decision_prior_seal_digest`. Owner assessment v3
retains owner assessment v2, replaces its schema, and adds those thirteen members
plus `review_report_digest` and
`review_persistence_attestation_digest`. Receipt v5 retains receipt v4,
replaces its schema, and adds the same thirteen lineage/root members added to the
request; its inherited v4 members already include both review digests. All
inherited and added members remain required and unknown members are rejected.

Request v2 keeps the four closed `packet_evidence` members, replaces
`capture_profile` with the fixed value `llmgov.owner-decision-packet/v2`, and
replaces the inherited v1 `content` rendering. The media type remains
`text/plain;charset=utf-8`. All v1 encoding, JCS substitution, ASCII-LF,
no-decoration, exact-regeneration, content-hash, and exact-presentation rules
remain, but the complete line grammar is:

~~~text
DecisionAttempt: <attempt_id>
ProposalDigest: <proposal_digest>
AuthorityRootDigest: <authority_root_digest>
DomainLineageRegistryDigest: <domain_lineage_registry_digest>
RegistrySourceGenerationKey: <registry_source_generation_key>
RegistrySourceGenerationDigest: <registry_source_generation_digest>
OutputRecordIdAllocationDigest: <output_record_id_allocation_digest>
LineageID: <lineage_id>
EligibilityPolicyDigest: <eligibility_policy_digest>
EligibilityEvidenceSetDigest: <eligibility_evidence_set_digest>
EligibilityAssessmentDigest: <eligibility_assessment_digest>
PriorLineageSealDigest: <prior_lineage_seal_digest>
ReservationSealDigest: <reservation_seal_digest>
CompletionSealDigest: <completion_seal_digest>
DecisionPriorSealDigest: <decision_prior_seal_digest>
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

There is one ASCII LF after every displayed line, including the final line, and
no other byte. The caller must present these exact regenerated bytes to the
owner. A v1 packet cannot qualify a v2 request, and a packet that omits any
added authority, registry-source, lineage, eligibility, or seal member is
invalid.

Direct equality is closed by this canonical-source matrix; transitive equality
through another record is never a substitute:

| Member | Canonical source | Records that must equal it |
| --- | --- | --- |
| `governance_domain_id` | authenticated authority root | lineage preimage, every domain-registry generation, output allocation, every legacy identity mapping, receipt-gate boundary, every genesis manifest, every seal, every legacy evidence set, every legacy accepted-decision admission, ProposalSnapshot `review_lineage` |
| `authority_id` / `allocator_authority_id` | authenticated authority root | output allocation, selected eligibility policy, every legacy identity mapping, receipt-gate boundary, every legacy accepted-decision admission |
| `output_record_id_allocation_id` | authenticated output allocation | ProposalSnapshot `review_lineage` |
| `output_record_id_allocation_digest` | recomputed authenticated output allocation | ProposalSnapshot `review_lineage`, report freshness, attestation, request, owner assessment, receipt |
| `candidate_adr_byte_sha256` / `adr.byte_sha256` | exact bound ADR candidate bytes | output allocation, ProposalSnapshot |
| `repository_universe_digest` / `manifest_digest` | recomputed Universe v6 | output allocation, ProposalSnapshot |
| allocated `(role, path, record_id)` | authenticated output allocation | ProposalSnapshot repository-basis IDs, review outputs, decision-attempt IDs, and every corresponding reservation, review-terminal, or owner-terminal binding under the event/output tables |
| `policy_id` / `eligibility_policy_id` | selected unique authority-root policy binding | selected policy, ProposalSnapshot `review_lineage`, eligibility evidence set, eligibility assessment |
| `proposal_digest` | recomputed ProposalSnapshot v6 | eligibility evidence set, eligibility assessment, report, attestation, request, owner assessment, receipt, reservation event, review-terminal event, owner-terminal event |
| `authority_root_digest` | authenticated external authority root | ProposalSnapshot, report freshness, attestation, request, owner assessment, receipt |
| `domain_lineage_registry_digest` | recomputed authenticated current domain-registry head | ProposalSnapshot, report freshness, attestation, request, owner assessment, receipt |
| `source_repository_key` / `repository_basis.root_id` / Universe `root_id` | current registry head `source_repository_key` | current source generation, Universe v6, ProposalSnapshot repository basis |
| `registry_source_generation_key` / source `generation_key` | current registry head `source_generation_key` | current source generation, ProposalSnapshot, report freshness, attestation, request, owner assessment, receipt |
| `registry_source_generation_digest` / registry `source_generation_digest` | recomputed current registry source generation | current registry head, ProposalSnapshot, report freshness, attestation, request, owner assessment, receipt |
| `lineage_id` | recomputed LineageIdDigest | registry entry, output allocation, manifest, every seal, every legacy evidence set, ProposalSnapshot, eligibility evidence set, eligibility assessment, report, attestation, request, owner assessment, receipt |
| `reviewer_id` | current reservation event | eligibility evidence set, eligibility assessment, review-terminal event, every owner-terminal event for the proposal, report, attestation |
| `reviewer_freshness.derived_prior_reviewer_ids` | mechanical derivation from the exact seal prefix through `prior_lineage_seal_digest` | ReviewReport v3 and attestation v3 nested freshness members |
| `prior_report_digests` | mechanical report-identity derivation from that same prior seal prefix | ReviewReport v3 top-level member |
| complete `reviewer_freshness` JSON value | exact validated `ReviewReport.reviewer_freshness` | `ReviewPersistenceAttestation.reviewer_freshness` |
| `scope_complete` | exact validated `ReviewReport.scope_complete` | `ReviewPersistenceAttestation.scope_complete` |
| `blocking_finding_count` | exact validated `ReviewReport.blocking_finding_count` | `ReviewPersistenceAttestation.blocking_finding_count` |
| `eligibility_policy_digest` | recomputed selected policy equal to its exact authority-root binding | ProposalSnapshot, eligibility evidence set, eligibility assessment, report freshness, attestation, request, owner assessment, receipt |
| `evidence_set_id` / eligibility-evidence `record_id` | ProposalSnapshot eligibility-evidence output declaration | eligibility assessment `evidence_set_id`, reservation event's unique `eligibility-evidence-set` binding `record_id` |
| `eligibility_evidence_set_digest` | recomputed exact declared live evidence output | eligibility assessment; reservation event's unique `eligibility-evidence-set` binding `record_digest`; report freshness; attestation; request; owner assessment; receipt |
| `eligibility_assessment_digest` | recomputed exact declared live `OK` assessment output | reservation event's unique `eligibility-assessment` binding `record_digest`; report freshness; attestation; request; owner assessment; receipt |
| `prior_lineage_seal_digest` | ProposalSnapshot claim equal to the authenticated head before reservation | reservation seal's `previous_seal_digest`; report freshness; attestation; request; owner assessment; receipt |
| `reservation_seal_digest` | recomputed seal containing the current reservation | report freshness, attestation, request, owner assessment, receipt |
| `completion_seal_digest` | recomputed seal containing the proposal's `REVIEW_COMPLETED` event | request, owner assessment, receipt |
| `decision_prior_seal_digest` | authenticated current lineage head immediately before the owner request | request, owner assessment, receipt, every `OWNER_ATTEMPT_RECORDED` seal's `previous_seal_digest`, and an `OWNER_ATTEMPT_ABORTED` seal's `previous_seal_digest` only when the complete request remains valid and no lineage event intervened |
| owner-abort `previous_seal_digest` | authenticated current lineage head immediately before the abort append | every `OWNER_ATTEMPT_ABORTED` seal; this abort-time source takes precedence when the request is missing, malformed, substituted, or stale |
| `body_path` | ProposalSnapshot `review-body` output path | report, attestation |
| `review_body_sha256` / `body_byte_sha256` | exact declared live body bytes | completed event's `review-body` binding `record_digest` and `byte_sha256`, report, attestation, request `review_body_sha256` |
| `review_report_path` / `report_record_path` | ProposalSnapshot `review-report-record` output path | attestation, request, receipt |
| `review_report_digest` | recomputed exact declared live ReviewReport v3 | completed event's `review-report` binding `record_digest`, attestation, request, owner assessment, receipt |
| `review_persistence_attestation_path` | ProposalSnapshot attestation output path | request, receipt |
| `review_persistence_attestation_digest` | recomputed exact declared live attestation v3 | completed event's attestation binding `record_digest`, request, owner assessment, receipt |
| owner `attempt_id` | current eligible predeclared ProposalSnapshot decision attempt | owner-terminal event, request, owner assessment, receipt; never a seal-event review-attempt ID |
| `decision_owner_id` | ProposalSnapshot `adr.decision_owner_id` | request, owner assessment, receipt |
| `adr_id` | ProposalSnapshot `adr.id` | receipt |
| `request_kind` | validated request v2 | owner assessment |
| `owner_decision_request_path` | current ProposalSnapshot decision-attempt `request_path` | owner assessment, receipt |
| `owner_decision_request_digest` | recomputed exact request v2 at that path | owner assessment, receipt |
| `review_verdict` / `verdict` | exact ReviewReport v3 verdict | attestation, receipt `review_verdict` |
| assessment `result` / receipt `decision` | valid non-ambiguous owner assessment v3 result | receipt decision |
| `decision_assessment_path` | current ProposalSnapshot decision-attempt `assessment_path` | receipt |
| `decision_assessment_digest` | recomputed exact owner assessment v3 at that path | receipt |

This matrix includes every retained ADR-0005 Phase B direct-source equality;
there is no additional implicit “shared fields” rule. An assessment result of
`AMBIGUOUS` cannot have a receipt. `OK` requires an
`approval-or-rejection` request and a `READY_FOR_OWNER_DECISION` report;
`DENY` may use either request kind and any faithfully persisted primary verdict.
Request packet regeneration, response-evidence digest validation, receipt-path
presence, ApprovalReceiptDigest reproduction, and the immediate live snapshot
recheck remain mandatory non-equality checks.

For supplied decision-attempt files, ADR-0005's raw `UNUSED`, `REQUESTED`,
`AMBIGUOUS`, `ASSESSED`, `RECEIPT_RECORDED`, and `INVALID` presence
classification, attempt ordering, result precedence, and derived replay
conclusions are retained, substituting request v2, owner assessment v3, receipt
v5, and the direct matrix above. This is read-only recognition; it grants no
permission to create the next file or transition the ADR.

Request v2 `decision_prior_seal_digest` equals the authenticated current head
before that request is presented. It remains equal in the assessment and
conditional receipt. No lineage event may intervene before an
`OWNER_ATTEMPT_RECORDED` event is appended. If one does intervene, or if the
request is missing, malformed, or substituted, a recorded event is forbidden;
only `OWNER_ATTEMPT_ABORTED` can close the attempt, using the exact abort-time
head and treating any recognized output as identity-only evidence. Raw
`AMBIGUOUS` or `RECEIPT_RECORDED` without its matching recorded terminal event
derives `OWNER_EVENT_PENDING`, not
`AMBIGUOUS_COMPLETE` or `DECIDED`. Exact `OWNER_ATTEMPT_RECORDED` at the
authenticated current head converts the corresponding raw state to the retained
final conclusion and alone permits the next ambiguous retry or exact three-line
ADR transition. `OWNER_ATTEMPT_ABORTED` preserves its files but produces no
decision conclusion and never permits retry or transition. The event binds the
assessment and receipt rather than the receipt attempting to bind its later
event digest, so the identity construction has no cycle.

The staged schemas are closed: all declared members are required and unknown
members are rejected. Historical v1-v5 profiles remain identity-only or replay
inputs exactly as classified by ADR-0005; a verifier never upgrades a
historical record by inference.

### Applicability and legacy ADRs

Acceptance of this ADR alone changes no active attempt. ADR-0005 v5 attempts
remain governed by ADR-0005, and no staged v6 record may qualify an owner
request. A future activation decision may apply the amendment prospectively to:

- every new ADR approval attempt whose ProposalSnapshot is created at or after
  the exact activation time;
- every material amendment to an Accepted or Rejected legacy ADR;
- every decision that supersedes a legacy ADR; and
- every retry whose candidate bytes or material evidence changed after a prior
  review.

That future activation decision is a separate ADR and must be independently
reviewed and owner-accepted before any cutover. At minimum, its exact contract
must bind:

- a portable-key decision-chain manifest that resolves ADR-0006's complete v5
  ProposalSnapshot, universe and selected dependencies, review body, report,
  attestation, owner request, owner assessment, receipt, schema/profile,
  identity digest, and stored-byte hash, and replays every ADR-0005 direct-source
  equality;
- an exact implementation-candidate byte manifest, conformance evidence, and a
  fresh independent implementation review whose non-authorship, prior-review
  lineage, authenticated reviewer identity, complete scope, report bytes, and
  faithful readback attestation are all structural inputs;
- the authenticated current domain-registry head and complete chain to
  generation zero, every referenced source generation and legacy identity
  mapping, the receipt-gate boundary, every genesis manifest and generation-zero
  seal, the authenticated output-record-ID allocation history, and authority
  procedures for appending source refreshes, admitting one new lineage, and
  reserving collision-free portable output IDs after cutover without
  candidate-selected omission or allocation;
- a complete accepted-decision graph migration manifest that binds each node to
  exactly one valid receipt or authenticated-boundary legacy admission;
- an exact activation request and deterministic owner packet binding every
  candidate, evidence, review, registry, profile, cutover time, and risk; a
  natural-language owner response assessment bound to that request without
  requiring an exact response token; and an activation receipt with explicit
  field-by-field equality rather than an unqualified “shared fields” rule;
- separate closed inventories for record schemas, wrapper schemas, and every
  operational profile, including `llmgov-governance-jcs-sha256/v1`,
  `raw-byte-sha256/v1`, `llmgov-unicode-code-point-order/v1`,
  `llmgov.owner-decision-packet/v2`, `registry-source-to-universe/v1`, typed
  portable-key resolution, enumeration, discovery, allocation, legacy-node
  admission, eligibility, and verdict profiles; and
- append-only activation attempts, partial-write readback, `OK`, `DENY`, and
  `AMBIGUOUS` terminals, compare-and-set reconciliation, fresh immutable retry
  identities, the exact v5/v6 cutover state of every in-flight attempt, and an
  explicitly authorized recovery-amendment route if activation cannot finish.

These are acceptance criteria for a future decision, not activation semantics
supplied or authorized by this ADR.

An accepted decision-graph node is admitted under exactly one boundary-selected
profile. `legacy-pre-receipt-gate/v1` applies if and only if the node's exact
`(adr_id, adr_path, adr_byte_sha256, legacy_identity_mapping_digest)` item is a
member of the authenticated receipt-gate boundary `pre_gate_nodes` set. It
requires one independently authenticated
`llmgov.legacy-accepted-decision-admission/v1` and never creates or implies a
retrospective ADR-0005 receipt. `receipt-gated/v1` applies to every other
Accepted node and requires that node's exact valid ApprovalReceipt. Profile
selection uses exact set membership only; ADR dates, receipt times, filenames,
and registry generation do not select it.

The legacy admission record is closed and contains exactly `schema`,
`admission_id`, `governance_domain_id`, `authority_id`,
`legacy_identity_mapping_id`, `legacy_identity_mapping_digest`,
`receipt_gate_boundary_digest`, `adr_id`, `adr_path`, `adr_byte_sha256`,
`recorded_status`, `decision_owner_display`, `decision_owner_id`,
`decision_evidence_bindings`, and `admitted_at`. `recorded_status` is
`Accepted`. Evidence bindings are a non-empty role-sorted array with the same
closed record-binding members and exact resolution rules as lineage events.
Roles are the contiguous sequence `decision-owner-evidence:0001`,
`decision-owner-evidence:0002`, and so on, with no skip or repetition. They bind
the immutable evidence by which an independent migration reviewer confirmed
the recorded decision-owner outcome; an ADR status line alone is not sufficient
evidence.

The admission's domain and authority equal the authenticated root. Its mapping
ID and digest equal the unique mapping bound by the registry entry; its boundary
digest equals the recomputed authenticated boundary; and its ADR ID, path, byte
hash, display owner, and portable owner ID equal the exact mapping, registry
entry, ADR bytes, and unique boundary member directly. Missing boundary
membership, membership under a different mapping digest, or any direct mismatch
is invalid. Backend authentication establishes that the governing authority
issued the admission; the kernel recomputes all bytes and digests but does not
infer the historical human decision.

The future activation decision's complete decision-graph migration manifest
must enumerate every applicable accepted node and bind either its exact receipt
or its exact legacy admission digest, never both. It must include ADR-0001
through ADR-0003 as legacy roots and ADR-0005 through its bounded bootstrap
receipt. That exact membership is also recomputed against the authenticated
boundary rather than inferred from dates. A missing node, an inapplicable
profile, insufficient or unresolved legacy evidence, a duplicate admission,
boundary omission, or a profile overlap makes activation and dependent
authority fail closed.

ADR-0001 through ADR-0005 retain their recorded outcomes and are not
retroactively invalidated. A legacy decision is changed through a new ADR
governed by the current gate, not by silently rewriting its historical body.
An accepted amendment identifies each affected ADR and exact override; a
superseding ADR identifies every replaced ADR. Authority comes only from the
applicable valid admission evidence: either an Accepted receipt or a legacy
admission bound to the exact ADR bytes and authenticated boundary membership.
`Supersedes` and
`Superseded by` fields inside immutable ADR bytes are decision-time historical
facts, not mutable current-state pointers.

Precedence is a directed graph of exact accepted decision nodes. An explicit
amendment or supersession statement creates `B -> A` when successor B overrides
predecessor A; B overrides A exactly when `B ->+ A`. Dates, ADR numbers,
filenames, registry order, and receipt creation time create no edge. A decision
governs only the exact rules it explicitly overrides. The graph must be
acyclic. For each governed rule, the active authority is the unique applicable
node N for which no distinct applicable node C has `C ->+ N`. Two incomparable
active nodes
with overlapping effect, a cycle, missing evidence required by the node's
applicable admission profile, a profile overlap, or an edge to an unresolvable
predecessor makes that rule's authority `AMBIGUOUS` and every dependent
operation fails closed. A missing receipt alone does not invalidate a valid
node selected by authenticated pre-gate membership; a legacy admission cannot
qualify a node absent from that boundary set. A later accepted reconciliation
can resolve a branch only by explicitly naming every conflicting predecessor
and the exact combined effect.

The ADR index is a rebuildable navigation projection of the authenticated
accepted decision graph. If it disagrees, the graph governs and the index is
invalid until repaired. Historical hash-bound bytes remain preserved.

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

### Define write recovery and activation in this ADR

Not selected. Reservation/terminal compare-and-set, activation retries, owner
activation packets, migration, and cutover are mutation contracts with different
authority and failure states. This ADR fixes the read-only structural target and
records exact acceptance criteria for later decisions without implicitly
authorizing those writes.

## Consequences

Good:

- prior reviews and reviewer reservation are derived from an externally
  anchored append-only seal, not author-assigned roles or claimed arrays;
- semantic authorship remains caller-owned but becomes exact recorded evidence;
- the phase-neutrality rule is designed to keep ADR after-images coherent;
- governance digest semantics no longer import Rule/Bundle normalization by
  ambiguity;
- directory traversal and manifest membership are distinct; and
- read-only structural verification cannot silently authorize seal or
  activation mutation; and
- legacy ADR outcomes remain stable while future changes use the current gate.

Bad / Risk:

- the complete authenticated seal chain and every bound record must be
  resolved without silent truncation;
- staged profiles require new schemas and new lifecycle equality checks;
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
- **E-0510:** ADR-0006 pass-02 at commit
  `9fffaef0fee4adf8fe668217c4a0d67d45297a1c` and ADR byte SHA-256
  `00b2bd5ab006a2a6fd73bebb453ad9483a712be452814867e2f0d9c9039e52e2`
  returned integrated `FAIL`. It identified the invalid ADR-0005 bootstrap
  route, incomplete genesis and failure preservation, conflicting attempt and
  lineage identities, incomplete historical profiles, under-bound activation,
  backend-portability, hold, precedence, recovery, and attestation gaps.
  The exact integrated report is
  [`docs/reviews/adr-0006/pass-02-three-scope-review.md`](../reviews/adr-0006/pass-02-three-scope-review.md).
- **E-0511:** ADR-0006 pass-03 at commit
  `e286187ac52690ef3db986f61bad94c0a4e0c014` and ADR byte SHA-256
  `6e9c8a92a16c1c5a82936a6f117a87dc7629c700f749574c147c6913e0c6b797`
  returned integrated `FAIL`. It identified activation authority and replay
  gaps, candidate-bounded lineage discovery, evidence identity contradiction,
  event-ID collision, terminal recovery dead ends, incomplete implementation
  review independence, profile inventory, precedence direction, and equality
  gaps. The exact report is
  [`docs/reviews/adr-0006/pass-03-three-scope-review.md`](../reviews/adr-0006/pass-03-three-scope-review.md).
- **E-0512:** ADR-0006 pass-04 at commit
  `46bdcc94afd41257576a56d07f941723ee28741b` and ADR byte SHA-256
  `344a5e2df7fc3f03532324b8a2f143d59b5176976895a0cc148aae72067426b1`
  returned integrated `FAIL`. It supported the staged read-only/activation
  separation but identified incomplete legacy reference closure and structured
  equality, an impossible matrix locator, missing owner-assessment members, and
  an under-specified policy-binding order/key contract. The exact report is
  [`docs/reviews/adr-0006/pass-04-three-scope-review.md`](../reviews/adr-0006/pass-04-three-scope-review.md).
- **E-0513:** ADR-0006 pass-05 at commit
  `8206a8e37388a25df4ddd09ff9e0b752f2693580` and ADR byte SHA-256
  `0135001a18d9aa562fcec46e1fcf0e2dce726f9c1ba8820e854676b11e11a336`
  returned integrated `FAIL`. Its related-ADR scope passed, while the other
  scopes identified a non-isomorphic legacy source projection, unjoined live
  output and seal identities, incomplete eligibility/domain/authority subject
  equalities, optional structured legacy recognition, and incomplete common
  ordering rules. The exact report is
  [`docs/reviews/adr-0006/pass-05-three-scope-review.md`](../reviews/adr-0006/pass-05-three-scope-review.md).
- **E-0514:** ADR-0006 pass-06 at commit
  `59037614a4c81f2a3c5f9bd9afc2a60aa1460909` and ADR byte SHA-256
  `bbb0e900183e93a242afaf87b18bd1fdf0c7c5a1194cad0d458237b107f0e832`
  returned integrated `FAIL` while independently confirming E-0513's six
  findings closed. It identified pre-gate decision admission, artifact-version
  inheritance, output-key allocation authority, owner-packet presentation, and
  inherited decision-equality gaps. The exact report is
  [`docs/reviews/adr-0006/pass-06-three-scope-review.md`](../reviews/adr-0006/pass-06-three-scope-review.md).
- **E-0515:** ADR-0006 pass-07 at commit
  `be429cb866453a6343a232d1610974b3649f1c13`, tree
  `f9e53eb866f2ce7e3190b185a62268d4041e9c83`, and ADR byte SHA-256
  `d835e8d4faba4d3e5528a43024617011a4c16731da4e88637d66770c4c1613ee`
  returned integrated `FAIL` while confirming the pass-06 findings closed. It
  identified the fixed full-domain inventory's inability to admit later
  lineages, missing authenticated identity mapping for legacy ADR metadata, and
  undefined receipt-gate boundary selection. The exact report is
  [`docs/reviews/adr-0006/pass-07-three-scope-review.md`](../reviews/adr-0006/pass-07-three-scope-review.md).
- **E-0516:** ADR-0006 pass-08 at commit
  `14cd160a2e7d826a80aad12c993a926937fdd317`, tree
  `6837a06565a54dd2e5e4919f55d61c17fc6de55d`, and ADR byte SHA-256
  `36cfa73a3556cc283d8d0076529498968e7c6e5b3ba88075d500c02b6c35091f`
  returned integrated `FAIL`; its related-ADR scope passed. It identified a
  nullable portable-key contradiction, stale registry-head acceptance,
  unjoined post-genesis review classifications, incomplete portable resolution
  namespaces, and omitted canonical-source rows. The exact report is
  [`docs/reviews/adr-0006/pass-08-three-scope-review.md`](../reviews/adr-0006/pass-08-three-scope-review.md).
- **E-0517:** ADR-0006 pass-09 at commit
  `a632edd0d75a8a45f32805850320abda754b2ec4`, tree
  `2b34e70ffa46fe9295d435cb4cf451ac23cdbfe4`, and ADR byte SHA-256
  `87e98b614f3b84e47fbcdeda8e398af95f7281ffe90c7196061e23543d18f5b0`
  returned integrated `FAIL`; its ADR-internal and related-ADR scopes passed.
  The repository scope identified that prior owner request, assessment, and
  receipt outputs were required in a successor registry join but had no closed
  lineage event kind or source projection. The exact report is
  [`docs/reviews/adr-0006/pass-09-three-scope-review.md`](../reviews/adr-0006/pass-09-three-scope-review.md).
- **E-0518:** ADR-0006 pass-10 at commit
  `1296d519aa2bd0eeba7254608d509d662c602577`, tree
  `1adb20bbeea71843c5b5d979e6f0fb041946d7e0`, and ADR byte SHA-256
  `f52638a262a840328b61a3cb333895cb22aa79009751acc01828c109cb3c1cc8`
  returned integrated `FAIL`; its related-ADR and repository-wide scopes
  passed. The ADR-internal scope identified a path/type-losing successor
  projection and an unconditional request-time prior-seal equality that
  contradicted no-valid-request and stale-request aborts. The exact report is
  [`docs/reviews/adr-0006/pass-10-three-scope-review.md`](../reviews/adr-0006/pass-10-three-scope-review.md).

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
  - References: E-0503, E-0505, E-0506, E-0509, E-0510, E-0511, E-0512,
    E-0513, E-0514, E-0515, E-0516, E-0517, E-0518.
- **C-0505 📜❌:** Three-line transitions require phase-neutral body prose
  to produce an internally coherent after-image.
  - References: E-0501, E-0502.
- **C-0506 📜➖:** Governance identities require a named profile distinct
  from ADR-0003's normalized Rule/Bundle profile.
  - References: E-0507.
- **C-0507 🧠➖:** Separating the staged read-only contract from a future exact
  activation decision, together with explicit decision-graph precedence, is
  proposed to preserve existing ADR outcomes without granting implicit cutover
  authority. This Claim does not assert sufficiency; exact-candidate review
  evidence is separate.
  - References: E-0507, E-0509, E-0510, E-0511, E-0512, E-0513, E-0514,
    E-0515, E-0516, E-0517, E-0518.
- **C-0508 📜➖:** Exact commands are necessary to reproduce aggregate
  conformance counts.
  - References: E-0508.

## Implementation Notes

If Accepted, implementation requires:

- closed schemas for every staged profile named above;
- external authenticated authority root, complete append-only domain registry,
  source-to-Universe freshness alignment, legacy identity mappings,
  receipt-gate boundary, genesis manifests,
  authenticated output-record-ID allocations, portable governance keys,
  append-only reservation, review completion/abortion, and owner-attempt
  recorded/aborted seals, boundary-selected legacy decision admissions, and
  exact prior reviewer reconciliation;
- read-only validation of supplied eligibility evidence and assessment;
- direct authority, policy, eligibility, and seal roots through report,
  attestation, request, assessment, and receipt;
- adversarial tests for incomplete genesis, role reassignment, report deletion,
  schema reclassification, prior reviewer omission, self-issued policy, seal
  rollback, lineage omission, dangling and orphan event references, event-ID
  collision, duplicate record and policy IDs, structured legacy recognition and
  equality mismatch, current output/event substitution, eligibility subject
  substitution, authority-domain and policy-ID substitution, non-ASCII and
  tuple ordering disagreement, unterminated attempts, zero-output abortion,
  matrix-locator mismatch, unauthorized output-ID allocation, registry source
  refresh, authenticated-but-stale registry heads, source/Universe path-mode-
  hash mismatch, post-genesis review/support addition without an event join,
  removal or reclassification after a sealed binding, one-lineage addition,
  prior-entry mutation or removal, and genesis preservation across registry
  generations, nullable ID variants, typed-key cross-record collision, legacy ID
  metadata absence and partial presence, heading/path/index/registry ID mismatch,
  owner-display mapping mismatch, boundary-set omission or overlap, time-based
  profile-selection attempts, derived reviewer/report-set substitution,
  report-to-attestation freshness/scope/count substitution, v5/v6 artifact
  inheritance conflict, omitted owner-packet roots, inherited owner equality
  substitution, owner-output allocation substitution, unsealed owner output,
  owner-event omission or substitution, receipt/event state mismatch,
  decision-prior-seal rollback or intervening event, ambiguous retry before its
  terminal event, accepted/rejected transition before its receipt-bearing
  terminal event, successor source refresh after owner outputs, successor path,
  mode, role, schema, or profile aliasing, zero-output owner abort, malformed or
  substituted request abort, stale-request abort after an intervening seal,
  boundary-selected missing-receipt handling, backend migration, precedence
  ambiguity, historical profile pairs, and eligibility evidence `UNKNOWN`; and
- conformance evidence containing exact commands and runtime versions.

The existing v5 read-only verifier remains a historical replay candidate. A v6
implementation may be built after acceptance, but neither implementation nor
conformance activates it. Write workflow and activation remain separate ADRs.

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
  read-only MVP acceptance;
- decide the append-only write/recovery contract in a separate ADR; and
- decide activation only after the accepted read-only implementation and exact
  migration evidence exist.

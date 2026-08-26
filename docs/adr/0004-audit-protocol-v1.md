# ADR-0004: Define the structural audit protocol v1

- Status: Rejected
- Date: 2026-08-26
- Decision Owner: Repository owner
- Related Claims: Historical candidate claims C-0301, C-0302, C-0303,
  C-0304, C-0305, C-0306
- Related Evidence: ADR-0001, ADR-0002, ADR-0003, E-0301, E-0302, E-0303, E-0304, E-0305, E-0306, E-0307, E-0308, E-0309
- Related Reviews: docs/process/audit-v1-validation.md,
  docs/reviews/2026-08-26-adr-0004-history-review.md
- Supersedes: None
- Superseded by: None

## Context

The accepted Rule and RuleBundle contracts fix exact rule generations, graph
closure, and bundle identity. They do not yet define the exchange boundary
between the `llmgov` structural kernel and a caller-owned logical checker.

The kernel must be able to determine which checks are required, reject stale
or ambiguous records, and derive a governance state without claiming that it
can understand caller-owned scope or statement profiles. The caller must be
able to record applicability, containment, compatibility, and exception
reasoning without gaining an implicit ability to supersede an upper rule.

The missing-parent problem requires special treatment. Generating checks only
from declared ancestor edges would make an omitted applicable upper rule
invisible. ADR-0002 therefore retained disconnected rules in the complete
bundle candidate universe.

### Evidence

- **E-0301:** The decision owner assigned structural checking to `llmgov` and
  assigned logical contradiction, scope containment, relationship omission,
  and exception evaluation to the caller, with the caller's result recorded.
- **E-0302:** The decision owner required every applicable upper rule to
  constrain the lower rule, allowed multiple uppers by default, and prohibited
  ordinary lower-rule supersede or precedence over an upper rule.
- **E-0303:** Accepted ADR-0001 through ADR-0003 provide backend-independent
  exact RuleRevision and BundleDigest values to which audit evidence can bind.
- **E-0304:** The candidate reference implementation passed thirteen
  audit-specific state and failure-mode tests; the complete local suite passed
  twenty-three tests with zero failures.
- **E-0305:** An independent Python replay reproduced all five fixed obligation
  digests and all six fixed receipt digests without invoking the Node.js
  reference implementation.
- **E-0306:** All ten repository JSON Schemas passed meta-validation, and the
  generated obligation, receipt, grant, assessment, evidence-set, and
  GovernanceState instances passed their applicable schemas.
- **E-0307:** On 2026-08-26, the decision owner required a mechanism preventing
  broad or accumulated lower-rule exceptions from neutralizing most of an
  upper rule and thereby acting as an effective supersede.
- **E-0308:** For the covered fixtures, the revised candidate tests demonstrate
  that missing, unknown, failed, partial-set, or temporally stale aggregate
  assessments do not produce `accepted_with_exceptions`; an independent replay
  reproduced the new grant, excepted-receipt, and assessment digests. The
  rejected candidate artifact tree is identified by Git tree digest
  `f7e975e1e5165fd090715fd856492f1c01cc3c64`.
- **E-0309:** On 2026-08-26, the decision owner explicitly rejected ADR-0004.
  The aggregate-scope design assumed the wrong workflow: an exception outside
  delegated upper permission should become an exact proposal and be reviewed
  recursively toward higher authority, ending in explicit OK or DENY.

## Rejection

The decision owner rejected this ADR on 2026-08-26. The design and validation
below are retained as historical evidence only. They are not an active contract
and must not be treated as authority for implementation, receipt persistence,
or governance-state claims.

Any replacement must be a new ADR. It must distinguish a pre-delegated
exception that can be approved locally from an out-of-authority proposal that
must be escalated recursively for explicit approval or denial.

Any individual exception request, or any aggregate effect of otherwise
individually eligible exceptions, that exceeds explicitly delegated approval
authority must become an exact proposal. Every such proposal must bind at
least the target upper RuleRevision, the exact request or active-grant set
being evaluated, the evaluation time, and the checker-declared history range
used for the assessment. The set is a singleton for an individual request and
the complete evaluated set for an aggregate effect. The proposal must be
reviewed recursively toward higher authority until every applicable authority
chain ends in explicit OK or DENY. Each applicable upper requires independent
authorization; one DENY prevents approval, missing or unreachable review is
never OK, and an authority-chain cycle is invalid and fails closed.

## Rejected candidate decision

The proposed audit protocol consists of deterministic `AuditObligation`
records, caller-authored `AuditReceipt` records, bounded `ExceptionGrant`
records, non-waivable aggregate `ExceptionAssessment` records, an
`AuditEvidenceSet` evaluation input, and a derived `GovernanceState` result.

### Obligation generation

The bundle entry points are the v1 lower-rule subject population. For each
entry point, the kernel computes its transitive ancestor closure and emits the
following unique obligations:

- `compatibility` for the lower rule and every declared ancestor;
- `scope_containment` for the lower rule and every declared ancestor; and
- `relation_coverage` for every other rule in the complete bundle candidate
  universe that is neither the lower rule itself nor one of its ancestors.

`relation_coverage` asks whether the candidate upper rule is genuinely not
applicable. If the caller determines that it is applicable, the current bundle
is missing an inherited relationship and the receipt is `fail`. Repairing that
failure requires a new bundle with an exact parent path; it cannot dynamically
add a `compatibility` obligation to the already identified bundle.

The kernel does not filter coverage candidates by domain, namespace, source
file, or address spelling in v1. Such a filter could silently hide a missing
cross-domain relationship. Authors control the candidate universe through the
complete normalized import closure.

Duplicate obligations produced by multiple entry points are one set member.
Obligation order has no semantic effect. The obligation identity is SHA-256 of
this domain-separated JCS preimage:

```json
{
  "schema": "llmgov.audit-obligation-input/v1",
  "bundle_digest": {},
  "kind": "compatibility",
  "lower": {},
  "upper": {}
}
```

The `upper` field is an established ancestor for `compatibility` and
`scope_containment`; it is only a candidate upper for `relation_coverage`.
An implementation may impose an explicit resource limit, but reaching it must
fail closed with no partial-plan success claim; it must not silently truncate
the candidate universe.

### Receipts

An `AuditReceipt` binds directly to the exact BundleDigest and obligation
digest. It records a profiled checker identity/configuration, a profiled
evidence value, a check time, and exactly one outcome:

- `compatibility`: `pass`, `fail`, `unknown`, or `excepted`;
- `scope_containment`: `pass`, `fail`, or `unknown`; and
- `relation_coverage`: `not_applicable`, `fail`, or `unknown`.

`unknown` is never successful. `not_applicable` is successful only for
`relation_coverage`. A receipt cannot claim that a declared ancestor is not
applicable. The receipt identity is SHA-256 of a domain-separated JCS preimage
containing every receipt field except its own digest.

Checker semantics and trust remain caller policy. The kernel records the exact
checker profile and rejects malformed bindings, but it does not decide whether
that checker correctly interpreted a rule profile.

### Exception grants

Only a `compatibility` obligation may be `excepted`. The receipt must reference
one exact `ExceptionGrant`. The grant binds the same BundleDigest and
obligation digest, has a finite half-open validity interval, and records
profiled exception scope, grantor, justification, and terms values. The scope
is mandatory even when the upper rule's exception constraints are broad.

The exception policy of the obligation's exact upper rule controls eligibility.
The upper rule must specify `exception_policy.mode=allow`. A lower rule cannot
permit its own conflict by changing its own exception policy. The caller's
`excepted` receipt attests that the grant satisfies the upper rule's opaque
constraints; the kernel verifies only the exact binding, eligible upper policy,
record shape, and time interval.

An exception never changes `fail` into `pass`, never removes the obligation,
and never changes the graph. An individually eligible grant is only a
candidate exception until the aggregate non-supersession gate below passes.

The grant identity is SHA-256 of a domain-separated JCS preimage containing
every grant field except its own digest.

### Non-waivable aggregate exception guard

Per-grant bounds are insufficient. One broad grant, many narrow grants over
many lower rules, or rolling grants over time may collectively remove nearly
all practical force from an upper rule even though each grant satisfies the
upper rule's own `allow` constraints.

For every exact upper RuleRevision with one or more currently exercised,
individually eligible exception grants, the kernel derives one required
assessment context consisting of:

- the exact BundleDigest;
- the exact upper RuleRevisionRef; and
- the sorted, duplicate-free set of every active grant digest exercised
  against that upper by current `excepted` receipts.

The caller must provide exactly one matching `ExceptionAssessment`. It records
a profiled checker and evidence, a check time, and `pass`, `fail`, or `unknown`.
Its domain-separated JCS/SHA-256 identity commits to the complete assessment
context and result.

The assessment's proposition is that the union and practical effect of the
exception scopes, together with the relevant exception history required by the
checker profile, remains a bounded deviation and does not make the upper rule
materially ineffective. Domain-specific coverage thresholds, scope algebra,
subject populations, and historical windows remain logical-checker work
because the kernel does not interpret opaque scope profiles.

This guard is not controlled by any rule's `exception_policy` and cannot itself
be excepted. A broad upper `allow` policy therefore cannot waive it. Missing or
`unknown` assessment evidence prevents acceptance; `fail` makes the state
nonconformant. `accepted_with_exceptions` is available only when every required
aggregate assessment is `pass` and every other obligation is satisfied.

An assessment must be made no earlier than all receipts it covers and while
every referenced grant is valid. A different active grant set requires a new
assessment digest. An otherwise valid assessment for a prior grant set is stale
history and cannot satisfy the current gate.

### Completeness, freshness, and state

The kernel regenerates the complete obligation set from the verified bundle.
It does not trust a caller-supplied plan as completeness authority.

For the current bundle:

- a missing receipt leaves the evaluation incomplete;
- more than one receipt for the same obligation is ambiguous and invalid;
- an unknown obligation reference is invalid;
- a receipt or grant whose own digest does not verify is invalid;
- an assessment whose own digest does not verify is invalid;
- a record bound to another BundleDigest is stale history, is reported, and
  cannot satisfy a current obligation;
- a referenced grant must exist exactly once and be valid both at receipt time
  and evaluation time;
- an unused current grant has no effect and is reported as unused;
- every exact upper with active eligible exceptions has one matching aggregate
  assessment; and
- duplicate current assessments for the same upper and active grant set are
  ambiguous and invalid.

Receipt age alone does not make a receipt stale in v1. Exact BundleDigest and
obligation binding define structural freshness. A deployment may impose a
stricter checker allowlist, maximum receipt age, signature requirement, or
revocation rule outside this kernel contract.

The derived state is one of:

- `conformant`: every obligation is `pass` or `not_applicable` as permitted;
- `accepted_with_exceptions`: otherwise successful, with at least one valid
  `excepted` compatibility result and all required aggregate assessments
  passing;
- `nonconformant`: at least one receipt or assessment is `fail`, or an attempted
  exception is not structurally eligible or current;
- `unknown`: no known failure exists, but at least one required receipt or
  assessment is missing or `unknown`; or
- `invalid`: the current evidence set is structurally ambiguous or corrupt.

The result separately reports `complete`, obligation outcome counts, aggregate
assessment counts, stale record counts, and diagnostics so a known failure
does not hide missing evidence.

### Rejected candidate claims and evidence

- **C-0301:** Regenerating obligations from the exact bundle makes completeness
  a kernel property instead of a caller assertion.
  - **E-0303:** The accepted BundleDigest commits the entry points, complete
    candidate universe, and exact ancestor graph.
- **C-0302:** Coverage obligations over unlinked candidates expose omitted
  applicable upper rules.
  - **E-0301:** Relationship omission is a required logical check, while
    ADR-0002 deliberately preserves disconnected candidates.
- **C-0303:** Separate outcome domains prevent `not_applicable` or an exception
  from being used to bypass a declared containment or compatibility check.
  - **E-0301:** The caller owns logical results, but the kernel owns their
    structural completeness and valid placement.
- **C-0304:** Letting the exact upper rule control exception eligibility
  preserves upper-rule authority.
  - **E-0302:** A lower rule must not ordinarily supersede or weaken its upper
    rules.
- **C-0305:** Direct BundleDigest and obligation-digest binding prevents audit
  evidence from moving across rule generations, backends, or address aliases.
  - **E-0303:** ADR-0001 and ADR-0003 provide backend-independent exact
    identities for this purpose.
- **C-0306:** A mandatory aggregate guard prevents rule-owned exception policy
  from being used as authority to waive the prohibition on effective
  supersede.
  - **E-0307:** The owner explicitly identified broad and accumulated
    exceptions as a path to de facto supersede that must be prevented.
  - **E-0308:** The revised evaluator requires one exact assessment over all
    exercised grants for an upper before exception acceptance.

## Alternatives

### Generate obligations only from declared parent edges

Not selected because an omitted applicable parent would produce no evidence
gap and could silently pass.

### Let an applicability receipt dynamically add obligations to the same plan

Not selected for v1. A missing applicable relationship changes the normalized
governance graph and therefore requires a corrected BundleDigest before the
new inherited checks can be authoritative.

### Treat every outcome as generic pass or fail

Not selected because `not_applicable`, unresolved reasoning, and authorized
nonconformance have materially different governance meaning.

### Let the lower rule control exception eligibility

Not selected because a lower rule could authorize its own weakening of an
upper constraint.

### Accept the newest receipt when duplicates exist

Not selected because timestamps and backend enumeration order are not
governance precedence. Receipt selection must be explicit outside v1 or the
input must contain exactly one current receipt per obligation.

### Rely only on each upper rule's exception constraints

Not selected because an upper rule could declare an effectively unlimited
allow policy, after which lower rules could neutralize it while still
satisfying that policy.

### Put a universal numeric coverage limit in the structural kernel

Not selected because scopes are intentionally profiled and opaque. A
percentage over services, time, subjects, operations, or semantic effect is not
comparable without domain logic. The kernel instead makes the aggregate
non-supersession check mandatory and non-exceptable.

## Consequences

Good:

- Missing applicable relationships remain observable.
- Receipt completeness and staleness are deterministic and backend-neutral.
- Exceptions remain distinguishable from conformance.
- Broad and accumulated exceptions require one explicit upper-level impact
  assessment and cannot be accepted only from per-grant permission.
- Multiple upper rules continue to constrain independently.

Bad / Risk:

- Exhaustive coverage is quadratic in entry-point count times candidate count.
- The complete import closure must be curated; irrelevant candidates require
  explicit `not_applicable` receipts.
- The kernel can verify that a checker was recorded, not that it was competent
  or honest.
- Historical rolling-exception detection depends on the assessment checker and
  its evidence source providing the required history window.
- A new bundle invalidates all prior v1 receipts, even if many obligations are
  semantically unchanged.

Neutral:

- Exclusive-group ancestry remains an earlier structural Bundle check.
- Receipt signatures, checker authorization, revocation, and retention are not
  selected in v1.
- Record backends may index the same immutable records differently.

## Implementation Notes

The rejected candidate implementation added closed Draft 2020-12 schemas, a
pure Node.js reference planner/evaluator, fixed fixtures, and tests covering exact
generation, missing/unknown/failing receipts, stale binding, duplicate
evidence, outcome-kind restrictions, valid/invalid exception use, and
non-waivable aggregate assessment across multiple lower rules. Exact results
are recorded in
[`docs/process/audit-v1-validation.md`](../process/audit-v1-validation.md).

The rejected reference implementation consumed already parsed JSON. As in
ADR-0003, a
conforming raw decoder must reject duplicate object member names before the
ordinary object model loses that fact.

At rejection time this repository had no package manifest or public export
surface. The audit-v1 schemas, script, fixtures, and tests remain historical
candidate artifacts only. They must not be exported, published, or referenced
as a supported API. Their exact artifact set is the Git tree identified in
E-0308: seven audit schemas, the audit script and test, and four audit fixtures.
It excludes this ADR, the specification, validation notes, and shared
canonical dependencies. Any later modification requires new evidence rather
than reusing the recorded test claims.

## Review

- Specialist review: The candidate passed the reference tests, closed-schema
  checks, and independent obligation, receipt, grant, and assessment digest
  replays recorded in the related validation document.
- Decision-owner review: Completed on 2026-08-26. The decision owner rejected
  the proposed exception workflow because out-of-authority deviations must be
  escalated as exact proposals through the authority chain for explicit OK or
  DENY, including when individually eligible exceptions exceed delegated
  authority only through their aggregate effect.
- Root-chain review: ADR-0001 through ADR-0003 remain unchanged; this proposal
  consumes their exact identities and does not select a backend or logical
  checker.

## Follow-ups

- Replace this rejected design with a separately reviewed recursive exception-
  proposal protocol that preserves the individual and cumulative requirements
  recorded in the Rejection section; do not revive this ADR by changing its
  status.
- Define checker trust/signature policy separately from structural receipt
  verification.
- Define source mapping and authoring diagnostics without adding them to rule
  or audit identity.

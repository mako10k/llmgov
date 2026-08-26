# ADR-0002: Define normalized Rule and RuleBundle v1 contracts

- Status: Accepted
- Date: 2026-08-26
- Decision Owner: Repository owner
- Related Claims: C-0101, C-0102, C-0103, C-0104
- Related Evidence: ADR-0001, E-0101, E-0102, E-0103
- Related Reviews: None
- Supersedes: None
- Superseded by: None

## Context

ADR-0001 separates governance identity and semantics from record backends and
external address notation. The kernel now needs one closed, versioned input
shape from which it can resolve the rule hierarchy, derive structural audit
obligations, and bind later audit receipts to exact reviewed content.

The model must permit multiple upper rules, must not treat parent ordering as
precedence, and must make deliberately exclusive upper groups structural. It
must also retain the boundary that scope containment, logical compatibility,
and exception justification are evaluated by callers rather than inferred by
the kernel.

### Evidence

- **E-0101:** On 2026-08-26, the decision owner required every lower rule to be
  checked against every applicable upper rule, allowed multiple upper rules by
  default, and required explicit upper exclusivity to reject simultaneous
  membership.
- **E-0102:** Accepted ADR-0001 requires exact rule revisions and bundle
  digests to remain independent from record backends and address rendering.
- **E-0103:** On 2026-08-26, the decision owner reviewed the candidate contract,
  confirmed it with "OK", and authorized the next follow-up.

## Decision

The accepted v1 normalized model consists of three closed JSON Schema
contracts:

- `Llmgov.Common.v1` owns logical keys, digest references, exact rule revision
  references, and profiled values.
- `Llmgov.Rule.v1` owns one exact rule revision envelope.
- `Llmgov.RuleBundle.v1` owns one complete active snapshot and its exact import
  closure.

A `RuleKey` is the tuple of one ASCII `domain`, zero or more ASCII `namespace`
segments, and one ASCII local `name`. Its equality does not depend on file
location or rendered qualified-name notation.

A `RuleRevisionRef` contains both a `RuleKey` and a digest reference. Every
normalized parent edge uses this exact reference. A successful address
resolution therefore cannot silently move an already normalized child to a
different parent generation.

A rule revision contains:

- its claimed revision digest;
- one logical key;
- an unordered, duplicate-free set of exact parent revision references;
- a profiled, kernel-opaque scope value;
- a profiled, kernel-opaque statement value; and
- an explicit exception policy.

The exception policy is closed. `deny` has no additional fields. `allow`
requires a profiled constraints value. It does not grant an exception; it only
makes a later exact `ExceptionGrant` eligible for caller evaluation. The model
has no `supersede`, override, priority, or declaration-order relation.

A rule bundle contains:

- its claimed bundle digest;
- one or more exact entry-point revision references;
- one or more complete rule revision records; and
- zero or more explicitly named exclusive groups of exact rule revisions.

The bundle is one active snapshot. It contains exactly one rule revision for
each `RuleKey`. Historical revisions belong to historical bundles or a record
backend, not beside the active revision in the same normalized bundle.

The following invariants are structural kernel checks beyond JSON Schema:

- every entry point, parent, and exclusive-group member resolves to exactly one
  bundle rule with the same key and revision digest;
- rule keys, revision digests, and exclusive-group keys are unique;
- the parent graph is acyclic and contains no self-parent;
- parent and entry-point arrays have set semantics and no ordering meaning;
- a lower rule's transitive ancestor set intersects each exclusive group in at
  most one member; and
- unknown fields and relation kinds fail closed.

Rules in the complete import closure need not already be reachable from an
entry point. An unlinked rule may be a candidate upper rule whose applicability
and missing parent relation still require caller evaluation. Excluding such a
rule merely because the declared graph cannot reach it would make relationship
omissions structurally invisible.

An exclusive group expresses only an at-most-one constraint. Exhaustive
coverage requires a defined subject population and remains a caller-owned
logical audit obligation in v1.

The normalized bundle intentionally excludes import spelling, source file
paths, source spans, display names, backend handles, mutable aliases, audit
receipts, and exception grants. These may be carried in separate source maps,
repositories, or future result contracts without changing the normalized rule
identity.

The schemas define digest-reference shape but do not yet make digest claims
verifiable. Canonical serialization, the supported digest profile, digest
coverage, and fixed vectors remain the next separate contract. Until that
contract is accepted, the `revision` and `bundle_digest` fields are unverified
claims and must not authorize durable receipt reuse.

### Claims and evidence

- **C-0101:** Exact parent revision references prevent address or alias changes
  from silently rebinding a normalized hierarchy.
  - **E-0102:** ADR-0001 requires receipts and normalized relationships to bind
    exact reviewed generations independently from address rendering.
- **C-0102:** Multiple unordered parents plus transitive closure represent all
  applicable upper rules without inventing a winner.
  - **E-0101:** The owner explicitly allowed more than one upper rule and
    required every applicable upper to be checked.
- **C-0103:** First-class exclusive groups provide the kernel enough structure
  to reject simultaneous ancestry while leaving other scope logic external.
  - **E-0101:** Exclusivity is opt-in and simultaneous membership under
    explicitly exclusive uppers is forbidden.
- **C-0104:** Profiled opaque scope and statement values preserve the boundary
  between structural kernel checks and caller-owned logical checks.
  - **E-0101:** Logical contradiction, containment, and completeness checks were
    assigned to callers, with results recorded for kernel verification.

## Alternatives

### Store only parent RuleKeys

Not selected because the effective parent generation could change after
normalization without changing the child record.

### Include multiple historical revisions of one RuleKey in a bundle

Not selected for v1 because entry-point and parent resolution would require an
additional active-selection model. Exact historical snapshots can remain
separate immutable bundles.

### Make scope and statement syntax kernel-native

Not selected because it would move logical compatibility and containment into
the structural kernel and couple the kernel to one governance domain.

### Add general cardinality groups

Not selected for v1. At-most-one ancestry is structurally decidable. At-least-
one coverage requires a defined subject population and logical applicability
semantics.

### Include source paths and address spellings in normalized rules

Not selected because moving a file or changing a rendering codec would change
governance identity without changing the rule.

## Consequences

Good:

- A normalized child has an exact and reproducible upper-rule basis.
- Multiple inheritance is deterministic and source order does not grant
  precedence.
- Explicit exception eligibility and exclusive groups fail closed.
- Logical checker profiles can evolve without changing the kernel schema.

Bad / Risk:

- Rule authors cannot inspect source locations from the normalized bundle
  alone; a separate source map is needed.
- JSON Schema cannot enforce graph closure, acyclicity, reachability, or
  cross-record uniqueness; the kernel needs explicit structural checks.
- Digest claims remain non-authoritative until canonical serialization is
  accepted.

Neutral:

- The model does not decide which candidate upper rules were omitted.
- An imported rule may be intentionally disconnected or may reveal a missing
  applicability relation; that distinction is a caller audit result.
- The model does not define AuditReceipt or ExceptionGrant persistence.
- The model does not select a rule authoring DSL or address notation.

## Implementation Notes

The accepted schemas are:

- [`schemas/Llmgov.Common.v1.schema.json`](../../schemas/Llmgov.Common.v1.schema.json)
- [`schemas/Llmgov.Rule.v1.schema.json`](../../schemas/Llmgov.Rule.v1.schema.json)
- [`schemas/Llmgov.RuleBundle.v1.schema.json`](../../schemas/Llmgov.RuleBundle.v1.schema.json)

The normative semantic invariants and schema-validation boundary are in
[`docs/specs/normalized-rule-bundle-v1.md`](../specs/normalized-rule-bundle-v1.md).
Fixtures include multiple parents, an unknown supersede field, and an invalid
unconstrained exception policy.

Acceptance evidence includes schema meta-validation, expected fixture
outcomes, a manual trace of the non-JSON-Schema structural invariants, and the
owner confirmation recorded as E-0103.

## Review

- Specialist review: Schema meta-validation, fixture outcomes, exact reference
  resolution, cycle, disconnected-candidate, and exclusive-parent probes
  passed before acceptance.
- Non-specialist review: The owner confirmed the contract and authorized the
  canonical serialization follow-up on 2026-08-26.
- Root-chain review: ADR-0001 remains accepted; ADR-0002 specializes its first
  follow-up without selecting a backend or notation.

## Follow-ups

- Review and accept the canonical serialization, digest coverage, and fixed
  vectors proposed by [ADR-0003](0003-canonical-json-sha256-v1.md).
- Define the source-map result separately from normalized identity.
- Define AuditObligation, AuditReceipt, and ExceptionGrant result contracts.
- Define the address codec and resolver contract against `RuleRevisionRef`.

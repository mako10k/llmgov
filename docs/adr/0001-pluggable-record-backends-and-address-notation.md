# ADR-0001: Separate the governance kernel from record backends and address notation

- Status: Accepted
- Date: 2026-08-26
- Decision Owner: Repository owner
- Related Claims: C-0001, C-0002, C-0003
- Related Evidence: E-0001
- Related Reviews: None
- Supersedes: None
- Superseded by: None

## Context

`llmgov` needs to compose hierarchical rules across domains, namespaces, and
files; derive the complete set of structural audit obligations; and verify that
logical audit results are complete and bound to the exact rules that were
checked.

The governance semantics must not depend on one filesystem layout, database,
content-addressed graph, mutable reference implementation, or human-facing
reference spelling. Candidate backends include memory, loose files, Git,
SQLite, RefGraph, SealGraph, and remote services. Candidate address notations
include a human-oriented qualified name, a URI, a SealGraph reference, and a
content identifier.

Using a backend locator or rendered address as governance identity would make
rule identity, bundle digests, and audit receipts drift when the backend or
notation changes. It would also let storage capabilities implicitly change
which governance operations are considered valid.

## Decision

The `llmgov` governance kernel owns the normalized rule model, rule hierarchy,
structural closure, audit-obligation generation, audit-receipt completeness,
and governance-state derivation. It does not own a concrete record backend or
one mandatory external address notation.

The architecture separates these identities:

- `RuleKey` is the stable logical identity of a rule.
- `RuleRevision` is the exact normalized content generation of that rule.
- `BundleDigest` binds one complete normalized rule bundle and import closure.
- `Address` is an external spelling or locator that resolves to a logical rule
  or an exact rule revision.
- A backend-specific handle is adapter-private and is never governance
  identity.

An audit receipt binds to the exact `RuleRevision` values it evaluated and to
the exact `BundleDigest`. It never binds only to a mutable `RuleKey`, alias,
file path, or display address.

Address handling is provided through a replaceable codec and resolver
boundary. The first human-oriented notation may use
`domain::namespace::rule`, but that spelling is not canonical governance
identity and does not enter canonical rule or receipt digests. Parsing,
resolution, and rendering remain separate operations.

Record access is provided through a replaceable backend boundary. The minimal
read capability loads an exact immutable record and resolves an entry point.
Optional capabilities may provide immutable append, version enumeration,
mutable aliases, compare-and-set updates, transactions, indexes, or garbage
collection. Optional capabilities do not change rule or audit semantics.

Operations fail closed when their required backend capability is unavailable.
For example, a read-only backend may support structural checking, audit
planning, receipt verification, and explanation, while activation of a new
rule revision requires an explicit mutation capability with the concurrency
guard required by its future contract.

Canonical normalized serialization and its digest profile must be versioned
and backend-independent. Their exact byte-level contract is deferred, but no
backend is conformant for durable audit receipts until that contract is fixed.

The kernel does not infer storage authority, mutation authority, logical
conformance, or exception approval from a successful address resolution or
record write.

### Claims and evidence

- **C-0001:** A backend-independent normalized model allows storage adoption or
  migration without changing governance semantics.
  - **E-0001:** On 2026-08-26, the decision owner explicitly confirmed that
    record backends and address notation are to remain replaceable.
- **C-0002:** Separating logical identity, exact revision identity, and display
  notation prevents aliases and formatting changes from invalidating or
  silently reusing audit evidence.
  - **E-0001:** The same owner confirmation accepted the separation as the
    architecture boundary to fix.
- **C-0003:** Capability-gated backend operations preserve fail-closed behavior
  without forcing every backend to implement mutation, indexing, or garbage
  collection.
  - **E-0001:** The confirmed boundary assigns governance semantics to the
    kernel and storage behavior to replaceable adapters.

## Alternatives

### Fix one loose-file backend and one qualified-name notation

Not selected because filesystem paths and rendered names would become durable
governance identity and make later migration a semantic change.

### Use backend-native identifiers as rule revision identity

Not selected because equivalent normalized rules could receive different
identities after storage migration, and audit receipts would become
backend-specific.

### Make RefGraph or SealGraph a mandatory kernel dependency

Not selected. Their immutable graph and provenance concepts are relevant
adapter candidates, but `llmgov` must retain an independent semantic contract
and permit other storage implementations.

### Require every backend to implement the complete mutation surface

Not selected because read-only and append-only backends remain useful and
should not emulate unsafe mutation capabilities.

## Consequences

Good:

- Governance semantics and audit result contracts can be tested in memory.
- Storage and address notation can evolve independently.
- Audit receipts remain tied to exact reviewed content rather than mutable
  aliases.
- Read-only backends can expose useful functionality without claiming write
  guarantees.

Bad / Risk:

- The project needs explicit adapter conformance tests.
- Canonical serialization must be specified before durable receipt storage.
- Resolution errors and backend capability errors require distinct diagnostics.
- Cross-backend migration needs identity and content readback rather than a
  blind copy of backend handles.

Neutral:

- This decision does not select the first durable backend.
- This decision does not select a transport, authorization model, or deployment
  topology.
- This decision does not make logical auditing a kernel responsibility.

## Implementation Notes

The first implementation should keep the kernel pure and accept a normalized
bundle as input. Backend and address adapters should sit outside the kernel.

Before durable storage is implemented, a separate contract must fix:

- canonical normalized serialization and digest versioning;
- the exact `RuleKey`, `RuleRevision`, and `BundleDigest` schemas;
- address parse, resolve, and render error boundaries;
- backend capability discovery and fail-closed operation mapping;
- adapter conformance cases proving semantic parity across at least two
  backends and two address renderings.

Changing only address rendering must leave normalized rule identity, bundle
digests, audit obligations, and audit receipt validity unchanged. Moving the
same normalized records between conformant backends must preserve the same
observable governance result.

## Review

- Specialist review: Pending implementation-contract review.
- Non-specialist review: Decision owner confirmed the replaceability boundary
  on 2026-08-26.
- Root-chain review: The governance kernel remains the owner of normalized
  rule and audit semantics; adapters provide storage and notation only.

## Follow-ups

- Review and accept the versioned normalized rule and bundle schemas proposed
  by [ADR-0002](0002-normalized-rule-bundle-v1.md).
- Define canonical serialization and digest vectors.
- Define address codec and resolver contracts.
- Define record-backend capabilities and conformance cases.
- Select the first development backend without making it normative.

# ADR-0003: Define JCS and SHA-256 canonical identity profile v1

- Status: Accepted
- Date: 2026-08-26
- Decision Owner: Repository owner
- Related Claims: C-0201, C-0202, C-0203, C-0204
- Related Evidence: ADR-0001, ADR-0002, E-0201, E-0202, E-0203, E-0204, E-0205
- Related Reviews: docs/process/canonical-v1-validation.md
- Supersedes: None
- Superseded by: None

## Context

Accepted ADR-0001 requires rule and bundle identity to remain independent from
record backends and address rendering. Accepted ADR-0002 fixes normalized Rule
and RuleBundle v1 shapes but deliberately leaves their digest claims
unverified until a canonical byte contract, digest coverage, and fixed vectors
exist.

Generic JSON text is not stable identity. Whitespace, object-member order, and
number spelling can vary without changing parsed JSON. Conversely, several
arrays in the normalized contracts have set semantics, while arrays inside
caller-owned profiled values may have order-sensitive meaning.

### Evidence

- **E-0201:** On 2026-08-26, the decision owner accepted ADR-0002 and
  authorized the canonical serialization and digest-vector follow-up.
- **E-0202:** [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785) defines the JSON
  Canonicalization Scheme over I-JSON, including deterministic recursive
  property sorting, ECMAScript primitive serialization, unchanged array order,
  UTF-8 output, no emitted whitespace, and rejection of invalid Unicode and
  non-finite numbers.
- **E-0203:** Local SealGraph and RefGraph reference designs both separate
  canonical immutable identity from replaceable references and derived state,
  while using different canonical encodings. This supports a `llmgov`-owned
  identity profile rather than adopting either storage representation as a
  mandatory backend contract.
- **E-0204:** The candidate validation in
  [`docs/process/canonical-v1-validation.md`](../process/canonical-v1-validation.md)
  passed ten reference tests, two fixed vector cases, and an independent Python
  replay of the current Rule and Bundle application vectors.
- **E-0205:** On 2026-08-26, after reviewing the role of JCS, the decision owner
  explicitly approved this profile with "OKです。" and asked for the next
  task.

## Decision

The canonical identity profile is `llmgov-jcs-sha256/v1`.

The profile accepts only normalized instances that already satisfy the
applicable JSON Schema, ADR-0002 structural invariants, and RFC 8785 I-JSON
input requirements. Duplicate JSON property names must be rejected before an
ordinary object model loses that fact. Unicode strings are preserved exactly
and are never normalized. Numbers must be finite IEEE 754 double-precision
values; domains needing greater precision represent them through a profiled
string or object.

The profile uses RFC 8785 JCS for JSON object and primitive canonicalization.
JCS does not reorder arrays. Before JCS, `llmgov` sorts only arrays whose
semantics ADR-0002 defines as sets:

- `rule.parents`, `bundle.entrypoints`, and exclusive-group `members` are
  sorted by unsigned bytewise comparison of each element's JCS UTF-8 bytes;
- `bundle.rules` is sorted by the JCS UTF-8 bytes of each RuleKey;
- `bundle.exclusive_groups` is sorted by the JCS UTF-8 bytes of each group key;
  and
- duplicate canonical set elements are rejected before hashing, not silently
  removed.

Namespace segment order and every array inside `scope`, `statement`, or
exception constraints retain their original order.

Rule revision identity is computed from this domain-separated preimage:

```json
{
  "schema": "llmgov.rule-revision-input/v1",
  "rule": "<normalized Rule body with sorted parents>"
}
```

The illustrative string above denotes the Rule body object, not a literal
string. The `Llmgov.Rule.v1` envelope's `revision` claim and envelope `schema`
field do not enter the preimage. The distinct input-schema member provides
type and version separation without creating a self-referential digest.

Bundle identity is computed from this domain-separated preimage:

```json
{
  "schema": "llmgov.rule-bundle-input/v1",
  "entrypoints": "<sorted exact references>",
  "rules": "<sorted complete Llmgov.Rule.v1 envelopes>",
  "exclusive_groups": "<sorted groups with sorted members>"
}
```

Again, the illustrative strings denote their JSON values. The top-level
`bundle_digest` claim and `llmgov.rule-bundle/v1` envelope schema do not enter
the preimage. Each included Rule envelope retains its exact `revision` claim,
so the bundle commits to both every normalized rule body and its claimed exact
generation. Bundle verification recomputes every Rule revision before
accepting the Bundle digest.

For both identities:

```text
canonical_bytes = RFC8785_JCS(preimage)
digest_value = lowercase_hex(SHA-256(canonical_bytes))
DigestRef = {"algorithm":"sha256","value":digest_value}
```

Canonical bytes contain no BOM, prefix, suffix, or trailing LF. The preimage
schema value supplies domain separation. The canonical bytes are identity
input, not a required record-backend storage representation.

Within this profile, a DigestRef must use `algorithm=sha256` and exactly 64
lowercase hexadecimal characters even though `Llmgov.Common.v1` retains a
generic digest-reference shape for future profiles.

The fixed vectors are stored in
[`test/vectors/canonical-v1.json`](../../test/vectors/canonical-v1.json). The
dependency-free reference implementation is
[`scripts/canonical-v1.mjs`](../../scripts/canonical-v1.mjs). The specification,
not the script, is normative.

### Claims and evidence

- **C-0201:** RFC 8785 plus explicit semantic-set sorting gives one backend-
  independent byte sequence without reordering caller-owned arrays.
  - **E-0202:** JCS fixes object and primitive serialization while explicitly
    preserving array order, allowing `llmgov` to add only its known set rules.
- **C-0202:** Exact input-schema members prevent Rule and Bundle preimages from
  sharing an untyped hash domain.
  - **E-0201:** The accepted v1 model requires exact generation and bundle
    binding suitable for durable audit receipts.
- **C-0203:** Excluding the digest claim from its own preimage avoids recursive
  identity while retaining every semantic field.
  - **E-0201:** ADR-0002 explicitly deferred digest coverage because its
    revision and bundle fields were unverified self-claims.
- **C-0204:** A `llmgov`-owned JCS profile preserves adapter neutrality better
  than requiring either SealGraph storage JSON or RefGraph DAG-CBOR.
  - **E-0203:** The two reference graph systems use different valid canonical
    storage approaches, so neither representation is a universal governance
    requirement.

## Alternatives

### Hash the received JSON bytes

Not selected because insignificant whitespace, member order, and number
spelling would change identity.

### Define a new fixed-member-order JSON encoder

Not selected because profiled values contain recursively arbitrary object
members. Reusing JCS avoids an unnecessary second general JSON canonicalizer.

### Use DAG-CBOR and CID as the mandatory v1 identity

Not selected because it would make a RefGraph-compatible storage encoding part
of the governance kernel and would not directly preserve the accepted JSON
contracts.

### Use a Git blob envelope before hashing

Not selected because Git-compatible object identity is a SealGraph storage
property, not a backend-independent `llmgov` requirement.

### Sort every array

Not selected because order inside caller-owned scope and statement values may
be semantically meaningful.

## Consequences

Good:

- Rule and Bundle digests are reproducible across conformant backends.
- Source formatting, object-member order, and semantic-set input order do not
  alter identity.
- Domain-specific arrays retain their declared order.
- Exact fixed vectors can detect canonicalizer drift across implementations.

Bad / Risk:

- Input decoders must preserve I-JSON validity and reject duplicate property
  names before ordinary JSON parsing erases them.
- Implementations outside ECMAScript need an RFC 8785-compatible number and
  UTF-16 property-order implementation.
- A new canonical profile is required to change hashing, preimage coverage, or
  semantic-set sorting.

Neutral:

- The v1 schema remains generic enough to represent other digest algorithms,
  but this profile accepts only SHA-256.
- Storage backends may store different bytes if they can reproduce and verify
  the same normalized identities.
- This decision does not select a backend, address codec, authoring DSL, or
  logical checker.

## Implementation Notes

The reference tool consumes parsed JSON and therefore does not serve as a raw
JSON duplicate-member detector. A conformant linker or decoder must perform
that check before invoking canonicalization.

Acceptance is supported by:

- independent RFC 8785 primitive and property-order probes;
- exact Rule and Bundle vector digest and byte-length replay;
- set-order invariance for parents, rules, entry points, groups, and members;
- order sensitivity for arrays inside profiled values;
- rejection of digest mismatch, unresolved exact reference, cycles, duplicate
  set members, exclusive-parent conflicts, invalid Unicode, and non-finite
  numbers; and
- replay under at least one implementation independent from the reference
  script before publication as a stable external contract.

## Review

- Specialist review: Reference tests and fixed vectors passed. A separate
  Python implementation reproduced both application vector digests and byte
  lengths; its deliberately bounded JCS subset does not replace a future full
  independent RFC 8785 conformance replay.
- Non-specialist review: The profile preserves the accepted distinction among
  logical identity, exact revision, external address, and backend handle.
- Root-chain review: ADR-0001 and ADR-0002 remain unchanged; this ADR activates
  their previously deferred digest-verification boundary only after acceptance.

## Follow-ups

- Add a full implementation-independent RFC 8785 replay before any stable
  release claim; the current independent replay covers the application vectors
  whose property names are ASCII and values contain no floating-point numbers.
- Define the source-map result separately from normalized identity.
- Define AuditObligation, AuditReceipt, and ExceptionGrant contracts that bind
  these verified digests.

# Normalized Rule and RuleBundle v1

## 1. Purpose

This specification defines the backend- and notation-independent input to the
`llmgov` structural kernel. It fixes data shape and graph invariants. It does
not define a rule authoring language, logical rule semantics, canonical bytes,
or durable audit receipt authority.

Accepted ADR-0002 is the decision record for this contract.

## 2. Contract identities

| Contract | Identity |
| --- | --- |
| Common definitions | `urn:llmgov:schema:common:v1` |
| Rule revision | `urn:llmgov:schema:rule:v1` |
| Rule bundle | `urn:llmgov:schema:rule-bundle:v1` |

All schemas use JSON Schema Draft 2020-12 and reject unknown fields in their
closed objects.

## 3. Logical identity

`RuleKey` is a structural tuple:

```json
{
  "domain": "delivery",
  "namespace": ["service", "auth"],
  "name": "NO_DIRECT_DEPLOY"
}
```

Equality compares the three normalized fields. A notation such as
`delivery::service::auth::NO_DIRECT_DEPLOY` is only one possible rendering and
is not stored as identity.

Identifier segments are ASCII, begin with an ASCII letter, contain only ASCII
letters, digits, `_`, or `-`, and contain at most 64 characters. A namespace
may be empty and contains at most 32 segments.

## 4. Exact revision reference

`RuleRevisionRef` combines a logical key with an exact digest reference:

```json
{
  "key": {
    "domain": "delivery",
    "namespace": ["organization"],
    "name": "NO_DIRECT_DEPLOY"
  },
  "revision": {
    "algorithm": "sha256",
    "value": "1111111111111111111111111111111111111111111111111111111111111111"
  }
}
```

The schema permits a bounded lowercase algorithm token and lowercase
hexadecimal value. The supported algorithm, canonical input bytes, and digest
coverage are deliberately not activated by this specification.

## 5. Rule revision

`Llmgov.Rule.v1` is a self-identifying envelope containing the claimed digest
and normalized rule body.

The body has exactly five fields:

- `key` identifies the rule logically;
- `parents` names every declared direct upper rule by exact revision;
- `scope` is a profiled object whose logical interpretation belongs to the
  caller;
- `statement` is a profiled object whose logical interpretation belongs to the
  caller; and
- `exception_policy` explicitly denies exceptions or allows constrained future
  exception grants.

An empty `parents` array declares a structural root. Parent order is never
priority. `allow` does not create an exception and requires a non-empty
structural constraints envelope, although profile-specific content may still
require caller validation.

There is no normalized field for override, supersede, priority, source order,
file location, or mutable alias.

## 6. Rule bundle

`Llmgov.RuleBundle.v1` represents one complete active rule snapshot. Its
`rules` array contains exactly one revision for every active `RuleKey` in the
snapshot. Its `entrypoints` identify the lower rules from which the complete
upper closure is required.

The `rules` array is also the candidate universe supplied by the complete
import closure. A rule need not already be parent-reachable from an entry
point. Disconnected rules remain available for caller-owned applicability and
missing-relation checks; the kernel must not erase them as irrelevant merely
because the declared hierarchy omitted an edge.

Every entry point and parent reference must resolve by both logical key and
revision digest. Referencing only a matching key is insufficient.

`exclusive_groups` contain exact upper rule revisions. For every lower rule,
the intersection of its transitive ancestor set and any exclusive group must
contain at most one member. Absence of a group does not imply exclusivity.

Arrays that represent references or groups have set semantics. Their JSON
order has no semantic effect. Canonical ordering is deferred to the canonical
serialization contract.

## 7. Validation boundary

JSON Schema validates:

- required and unknown fields;
- closed object shapes;
- identifier, profile, algorithm, and digest lexical forms;
- non-empty bundle, entry-point, rule, and exclusive-group member arrays;
- exact exception-policy alternatives; and
- duplicate byte-identical array values through `uniqueItems`.

The structural kernel additionally validates:

- unique RuleKeys and selected revisions;
- exact reference resolution;
- graph acyclicity and no self-parent;
- unique exclusive-group keys;
- exclusive ancestor membership; and
- diagnostics for every failure without invoking logical rule evaluation.

Logical callers validate:

- applicability of candidate upper rules;
- whether an imported but unlinked candidate reveals a missing parent edge;
- scope containment, overlap, and completeness;
- logical compatibility and inherited contradiction;
- profile-specific scope and statement content; and
- the justification and bounds of any future exception grant.

## 8. Digest limitation

The `revision` and `bundle_digest` fields in v1 instances are digest
claims. Shape validation does not verify them. Until canonical serialization
and fixed vectors are accepted, an implementation must report digest
verification as unavailable and must not treat a shaped instance as durable
audit authority.

## 9. Source and addressing boundary

Authoring files may contain imports, aliases, comments, display text, and
source positions. A linker may use any supported address codec and record
backend to produce the normalized bundle. None of those inputs enters the v1
normalized contracts unless it changes the normalized semantic fields.

Source maps and resolution traces are separate presentation or diagnostic
results. Changing them alone must not change a RuleRevision or BundleDigest.

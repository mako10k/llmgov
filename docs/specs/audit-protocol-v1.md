# Structural audit protocol v1

## 1. Purpose and status

This specification preserves the rejected ADR-0004 structural audit candidate
for historical review. It is non-normative, is not an active contract, and must
not authorize implementation or durable receipt reuse. A replacement protocol
will use a new ADR and specification.

The kernel verifies exact records, derives the complete audit obligation set,
and reduces structurally valid outcomes. It does not evaluate the meaning of a
profiled scope, statement, checker, evidence value, or exception constraint.

## 2. Contract identities

| Contract | Schema value | JSON Schema |
| --- | --- | --- |
| Audit obligation | `llmgov.audit-obligation/v1` | `Llmgov.AuditObligation.v1.schema.json` |
| Audit receipt | `llmgov.audit-receipt/v1` | `Llmgov.AuditReceipt.v1.schema.json` |
| Exception grant | `llmgov.exception-grant/v1` | `Llmgov.ExceptionGrant.v1.schema.json` |
| Exception assessment | `llmgov.exception-assessment/v1` | `Llmgov.ExceptionAssessment.v1.schema.json` |
| Evidence set | `llmgov.audit-evidence-set/v1` | `Llmgov.AuditEvidenceSet.v1.schema.json` |
| Governance state | `llmgov.governance-state/v1` | `Llmgov.GovernanceState.v1.schema.json` |

Every identity-bearing digest in this protocol uses SHA-256 over the
domain-separated RFC 8785 JCS preimage defined below. The RuleBundle must first
verify under `llmgov-jcs-sha256/v1`.

## 3. Obligation generation

Let `S` be the set of exact entry-point RuleRevisionRefs. For every `lower` in
`S`, let `A(lower)` be its strict transitive ancestor set and let `R` be every
exact rule revision in `bundle.rules`.

The unique obligation set is:

```text
{ compatibility(lower, upper)       | lower in S, upper in A(lower) }
union
{ scope_containment(lower, upper)    | lower in S, upper in A(lower) }
union
{ relation_coverage(lower, candidate)| lower in S,
                                              candidate in R,
                                              candidate != lower,
                                              candidate not in A(lower) }
```

Each obligation contains the exact BundleDigest, kind, lower RuleRevisionRef,
upper RuleRevisionRef, and its claimed obligation digest. The `upper` field of
`relation_coverage` denotes a candidate, not an established ancestor.

Multiple entry points may generate the same structural tuple. It appears once.
The emitted list is sorted by obligation digest for reproducible presentation;
list order is not semantic.

Resource-bounded implementations may stream obligations or reject an
oversized evaluation. They must never treat a truncated obligation set as
complete.

## 4. Obligation identity

Construct exactly:

```json
{
  "schema": "llmgov.audit-obligation-input/v1",
  "bundle_digest": {},
  "kind": "compatibility",
  "lower": {},
  "upper": {}
}
```

The abbreviated objects are their complete accepted values. Compute the
lowercase SHA-256 hexadecimal digest of the RFC 8785 JCS UTF-8 bytes. The
`AuditObligation` envelope's own `schema` and `obligation_digest` fields are
excluded.

## 5. Receipt contract and identity

A receipt has these semantic fields:

- exact `bundle_digest` and `obligation_digest`;
- `checker`, a profiled value identifying logical semantics, implementation,
  and relevant configuration;
- `outcome`;
- `evidence`, a profiled value owned by the caller;
- RFC 3339 `checked_at` with an explicit offset, no leap-second spelling, and
  at most nine fractional-second digits; and
- `exception_grant_digest`, present only when `outcome=excepted`.

Allowed outcomes are:

| Obligation kind | Allowed outcomes | Successful outcome |
| --- | --- | --- |
| `compatibility` | `pass`, `fail`, `unknown`, `excepted` | `pass`, or valid `excepted` |
| `scope_containment` | `pass`, `fail`, `unknown` | `pass` |
| `relation_coverage` | `not_applicable`, `fail`, `unknown` | `not_applicable` |

Construct the receipt preimage from every semantic field above, omitting
`exception_grant_digest` when it is absent, and add
`schema=llmgov.audit-receipt-input/v1`. Exclude the envelope `schema` and
`receipt_digest`. Hash its JCS bytes with SHA-256.

## 6. Exception grant contract and identity

An exception grant contains:

- exact `bundle_digest` and `obligation_digest`;
- profiled `scope`, `grantor`, `justification`, and `terms` values;
- timestamps in the same bounded RFC 3339 form for `issued_at`, `not_before`,
  and `not_after`; and
- its claimed `grant_digest`.

The interval is half-open: `not_before <= time < not_after`. The structural
order must satisfy `issued_at <= not_before < not_after`.

Construct the grant preimage from every semantic field above, add
`schema=llmgov.exception-grant-input/v1`, exclude the envelope `schema` and
`grant_digest`, and hash its JCS bytes with SHA-256.

A grant is structurally usable only when:

1. its BundleDigest and obligation digest are current and exact;
2. the obligation kind is `compatibility`;
3. the exact upper Rule revision has `exception_policy.mode=allow`;
4. the receipt references the grant and was checked inside the interval;
5. the evaluation time is inside the interval; and
6. the grant digest and timestamp ordering verify.

The caller's `excepted` receipt states that profiled grant terms satisfy the
upper rule's profiled exception constraints. This logical claim is not
re-evaluated by the kernel.

## 7. Aggregate non-supersession assessment

Individually eligible exceptions are grouped by their exact upper
RuleRevisionRef. For each upper with at least one exercised exception, derive
one current assessment context:

```json
{
  "bundle_digest": {},
  "upper": {},
  "grant_digests": []
}
```

`grant_digests` is the sorted, duplicate-free set of every grant referenced by
an individually eligible `excepted` receipt for that upper. Sort by unsigned
bytewise comparison of each DigestRef's JCS UTF-8 bytes. A changed set is a new
assessment context.

An `ExceptionAssessment` contains that context plus:

- profiled `checker` and `evidence` values;
- `outcome=pass|fail|unknown`;
- `checked_at`; and
- its claimed `assessment_digest`.

Construct its preimage from every semantic field, add
`schema=llmgov.exception-assessment-input/v1`, exclude the envelope `schema`
and `assessment_digest`, and hash its JCS bytes with SHA-256.

The logical proposition is non-waivable: considering the union of all listed
exception scopes and the historical window required by the checker profile,
the upper rule retains material normative effect and has not been replaced in
practice. The evidence should expose the profile-specific coverage measure,
population, time window, prior grants, and threshold used. The kernel records
but does not interpret those values.

An assessment is current only if:

1. BundleDigest, upper revision, and active grant set match exactly;
2. it is checked at or after every covered receipt;
3. its check time and the evaluation time are inside every covered grant's
   validity interval; and
4. exactly one assessment exists for the context.

This assessment cannot be disabled by `exception_policy`, cannot be excepted,
and is required even when the upper rule's profiled constraints are effectively
unrestricted.

## 8. Evidence set

An `AuditEvidenceSet` is a closed evaluation-input envelope containing:

- the current BundleDigest it intends to evaluate;
- one reproducible `evaluated_at` instant;
- zero or more receipts;
- zero or more exception grants; and
- zero or more exception assessments.

It is not completeness authority and has no governance digest. The kernel
always regenerates obligations from the verified bundle.

Records bound to another BundleDigest are stale history. They are counted and
ignored for current satisfaction. A current record with a self-digest mismatch
or an unknown current obligation is invalid. Assessments for an earlier active
grant set are stale and cannot satisfy the current aggregate guard.

## 9. State reduction

The kernel returns one closed `GovernanceState` with counts and diagnostics.

Reduction precedence is:

1. structurally corrupt or ambiguous current evidence -> `invalid`;
2. any receipt `fail`, unusable attempted exception, or assessment `fail` ->
   `nonconformant`;
3. otherwise any missing or `unknown` receipt or required assessment ->
   `unknown`;
4. otherwise any valid `excepted` receipt with all required assessments
   passing -> `accepted_with_exceptions`;
5. otherwise -> `conformant`.

`complete` is true only when every generated obligation has exactly one current
receipt with a non-`unknown` outcome and every required aggregate assessment is
present with a non-`unknown` outcome. It may therefore be false even when a
known failure makes the top-level state `nonconformant`.

The counts cover generated obligations only:

```text
total = pass + fail + unknown + excepted + not_applicable + missing
```

Invalid or kind-incompatible receipt outcomes do not enter a successful count.
Assessment counts are reported separately as `required`, `pass`, `fail`,
`unknown`, and `missing`.

## 10. Freshness and trust boundary

Rule or Bundle changes produce a different BundleDigest, so old receipts and
grants cannot satisfy the new obligation set. Address rendering, file paths,
and backend handles never enter the binding.

Receipt age is not a v1 freshness rule. Checker allowlists, signatures,
revocation, maximum age, and evidence retention belong to a later caller or
deployment policy. Consequently, a structurally `conformant` result means that
the presented records are complete and correctly bound; it is not independent
proof that the external logical checker was trustworthy or correct.

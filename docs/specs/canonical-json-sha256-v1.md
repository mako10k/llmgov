# Canonical JSON and SHA-256 identity profile v1

## 1. Purpose and status

This specification defines the accepted `llmgov-jcs-sha256/v1` identity
profile for `Llmgov.Rule.v1` and `Llmgov.RuleBundle.v1` instances. ADR-0003 is
the decision record. Durable receipt reuse still requires the separately
defined receipt contract and freshness rules.

The JSON canonicalization dependency is
[RFC 8785 JSON Canonicalization Scheme](https://www.rfc-editor.org/rfc/rfc8785).

## 2. Preconditions

Before computing or accepting an identity, an implementation must:

1. validate the applicable JSON Schema;
2. validate the ADR-0002 structural invariants;
3. reject duplicate JSON object member names before parsed-object conversion;
4. validate the RFC 8785 I-JSON input constraints;
5. preserve every Unicode string exactly without normalization; and
6. require every existing DigestRef used by this profile to have `algorithm`
   `sha256` and a 64-character lowercase hexadecimal `value`.

Schema success alone is insufficient identity verification.

## 3. JCS operation

After the `llmgov` set normalization in Section 4, apply RFC 8785 recursively:

- emit no whitespace outside string content;
- serialize primitives using the RFC 8785 ECMAScript rules;
- sort object property names as unsigned UTF-16 code-unit sequences;
- preserve array element order;
- reject lone Unicode surrogates, NaN, and infinity; and
- encode the result as UTF-8 without BOM or trailing bytes.

Unicode normalization is forbidden. Canonically equivalent Unicode spellings
remain different strings and therefore may produce different identities.

## 4. Llmgov semantic-set normalization

JCS intentionally preserves arrays, but these normalized v1 arrays have set
semantics:

| Array | Element sort key |
| --- | --- |
| `rule.parents` | JCS UTF-8 bytes of the complete `RuleRevisionRef` |
| `bundle.entrypoints` | JCS UTF-8 bytes of the complete `RuleRevisionRef` |
| `bundle.rules` | JCS UTF-8 bytes of `rule.key` |
| `bundle.exclusive_groups` | JCS UTF-8 bytes of the group `key` |
| `exclusive_group.members` | JCS UTF-8 bytes of the complete `RuleRevisionRef` |

Compare sort keys as unsigned byte sequences, lexicographically. If two sort
keys are byte-identical where uniqueness is required, reject the input. Do not
silently deduplicate it.

Do not sort:

- `RuleKey.namespace`;
- any array inside `scope.value`;
- any array inside `statement.value`; or
- any array inside exception constraint values.

## 5. RuleRevision preimage

Normalize and sort the Rule body, then construct exactly this JSON value:

```json
{
  "schema": "llmgov.rule-revision-input/v1",
  "rule": {
    "key": {},
    "parents": [],
    "scope": {},
    "statement": {},
    "exception_policy": {}
  }
}
```

The abbreviated objects above contain their complete accepted v1 values. The
preimage excludes the `Llmgov.Rule.v1` envelope's `schema` and `revision`
members.

Compute:

```text
RuleRevision.value = lowercase_hex(
  SHA-256(RFC8785_JCS(rule_revision_preimage))
)
```

## 6. RuleBundle preimage

Verify every contained RuleRevision, normalize all semantic sets, then
construct exactly this JSON value:

```json
{
  "schema": "llmgov.rule-bundle-input/v1",
  "entrypoints": [],
  "rules": [],
  "exclusive_groups": []
}
```

The arrays contain their complete normalized values. Each `rules` element is a
complete `Llmgov.Rule.v1` envelope including its verified revision claim. The
preimage excludes the outer `Llmgov.RuleBundle.v1` envelope's `schema` and
`bundle_digest` members.

Compute:

```text
BundleDigest.value = lowercase_hex(
  SHA-256(RFC8785_JCS(rule_bundle_preimage))
)
```

## 7. Verification order

Verification proceeds fail-closed in this order:

1. schema and I-JSON validation;
2. normalization and structural graph validation;
3. recomputation of every RuleRevision;
4. exact comparison with every Rule revision claim;
5. BundleDigest recomputation; and
6. exact comparison with the Bundle digest claim.

A mismatch or unavailable operation is not `unknown` logical conformance. It
is an identity-verification failure and the bundle cannot carry durable audit
authority.

## 8. Fixed vectors

[`test/vectors/canonical-v1.json`](../../test/vectors/canonical-v1.json) binds
the fixture inputs to exact Rule and Bundle SHA-256 values and canonical byte
lengths. [`scripts/canonical-v1.mjs`](../../scripts/canonical-v1.mjs) is a
dependency-free executable reference and vector verifier.

The valid fixtures deliberately cover:

- parent input order different from canonical parent order;
- rule input order different from canonical RuleKey order;
- exact parent revisions;
- an allowed exception with profiled constraints;
- multiple parents without exclusivity; and
- an imported rule that is not ancestor-reachable from the entry point.

The fixture files are readable JSON representations. Their original
whitespace and object-member order do not enter the computed identities.

## 9. Non-identity data

The preimages exclude source paths, source spans, import spelling, aliases,
address rendering, backend handles, audit receipts, exception grants, derived
ancestors, diagnostics, and timestamps. A future identity-bearing field
requires a new normalized schema and, when preimage coverage changes, a new
canonical profile.

# Canonical identity profile v1 candidate validation

- Date: 2026-08-26
- Profile: `llmgov-jcs-sha256/v1`
- Decision: ADR-0003, Accepted
- Repository state: Initial uncommitted design tree

## Scope

This record supplied the pre-acceptance validation for the canonicalization
profile and fixed vectors. Decision-owner acceptance is recorded as E-0205 in
ADR-0003. This record does not publish a release, select a runtime, or by itself
authorize durable audit receipt reuse.

## Reference implementation

The dependency-free Node.js reference implementation is
[`scripts/canonical-v1.mjs`](../../scripts/canonical-v1.mjs). It performs JCS
serialization, semantic-set normalization, exact Rule and Bundle digest
verification, and structural fail-closed checks.

The built-in Node.js test suite passed ten cases:

- two exact bundle vector replays;
- parent, Rule, entry-point, exclusive-group, and group-member order
  invariance;
- profiled-value array order sensitivity;
- claimed digest mismatch;
- unresolved exact parent revision;
- parent cycle;
- duplicate set value;
- exclusive parent conflict;
- RFC 8785 primitive and UTF-16 property ordering; and
- invalid Unicode and non-finite number rejection.

Observed result:

```text
tests 10
pass 10
fail 0
```

The vector verifier also passed:

```json
{
  "profile": "llmgov-jcs-sha256/v1",
  "jcs_vector_case_count": 2,
  "vector_case_count": 2,
  "verified": true
}
```

## Fixed application vectors

The current exact bundle results are:

| Case | Bundle digest | Canonical bytes |
| --- | --- | ---: |
| `multiple-parents` | `7e18581286709e9d7e8a66a13e1cf5e5a8d626e8b3e1b6fd3651bb0e68a29c12` | 2203 |
| `unlinked-candidate` | `571444f981783d3b66a0a638b08a9cdfa7d8b93ac5872e7a2fe969dff3517190` | 1219 |

Exact Rule digests and byte lengths are recorded in
[`test/vectors/canonical-v1.json`](../../test/vectors/canonical-v1.json).

## Independent replay

A separate Python implementation reproduced the Rule and Bundle digest and
canonical byte length for both application cases without importing or invoking
the Node.js reference implementation.

Observed results:

```text
INDEPENDENT PASS multiple-parents 7e18581286709e9d7e8a66a13e1cf5e5a8d626e8b3e1b6fd3651bb0e68a29c12 2203
INDEPENDENT PASS unlinked-candidate 571444f981783d3b66a0a638b08a9cdfa7d8b93ac5872e7a2fe969dff3517190 1219
```

This replay is deliberately bounded to the current application fixtures,
whose property names are ASCII and whose values contain no floating-point
numbers. RFC 8785 primitive number formatting and UTF-16 property ordering are
bound to the official RFC examples and the Node.js tests, but still require a
full independent JCS implementation replay before a stable external release
claim.

## Boundary

- ADR-0002 is accepted independently of this candidate.
- ADR-0003 was accepted by the decision owner on 2026-08-26.
- No backend or address codec was selected.
- No record was persisted outside the repository files.
- No commit, tag, release, or remote write was performed by this validation.

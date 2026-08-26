# Structural audit protocol v1 candidate validation

- Date: 2026-08-26
- Protocol: `llmgov-audit/v1`
- Decision: ADR-0004, Rejected
- Repository state: Initial uncommitted design tree

## Scope

This record preserves validation of the subsequently rejected obligation,
receipt, exception grant, aggregate exception assessment, and state candidate.
It does not authorize a logical checker, select a record backend, publish a
stable external receipt contract, or make the rejected design active.

## Reference implementation

[`scripts/audit-v1.mjs`](../../scripts/audit-v1.mjs) is a dependency-free
Node.js reference planner and evaluator. It imports the accepted bundle
verifier, regenerates obligations from a verified Bundle, verifies audit record
self-digests, and reduces current evidence to a GovernanceState.

The audit-specific test suite passed thirteen cases:

- exact ancestor and disconnected-candidate obligation generation;
- replay of fixed evidence fixtures and receipt digests;
- complete conformant reduction;
- relationship-coverage outcome restrictions;
- missing and unknown evidence;
- stale cross-bundle receipt rejection;
- duplicate and digest-corrupt receipt rejection;
- mandatory aggregate assessment before exception acceptance;
- aggregate assessment `fail` and `unknown` handling;
- aggregation of all exercised grants for one upper across multiple lower
  rules, including exact-set ordering, duplicate rejection, and stale partial
  assessment handling;
- upper deny-policy exception rejection;
- expired exception rejection; and
- prohibition of exceptions for scope-containment obligations.

Together with the accepted canonicalization tests, the full suite passed:

```text
tests 23
pass 23
fail 0
```

The accepted canonical vectors were replayed again and remained unchanged:

```json
{
  "profile": "llmgov-jcs-sha256/v1",
  "jcs_vector_case_count": 2,
  "vector_case_count": 2,
  "verified": true
}
```

## Fixed obligation results

The multiple-parent fixture produces exactly four obligations:

| Kind | Upper | Obligation digest |
| --- | --- | --- |
| `compatibility` | `SECURITY_BASELINE` | `03470f23c2538a7c51762c84cbfeae9fb3758517a4fd4282e3796a9fcae71dfa` |
| `scope_containment` | `SECURITY_BASELINE` | `191fa315c985ceb7d09431b4a32de950022f756918e9bfc1b8bd2be277419cbf` |
| `scope_containment` | `OPERATIONS_BASELINE` | `6adc9143e23c80f7339ce3fa87f3b9af62923fe49bc1db517b1cb28616e5f4b7` |
| `compatibility` | `OPERATIONS_BASELINE` | `a9995f7ae5de7439847024351c49767edced2cb5d16a6844f3269786445ebccd` |

The disconnected-candidate fixture produces one `relation_coverage`
obligation:

```text
2a2ccfaf2c8e1b795ed2807a6128850257e450ebc3cfdd86427e066cb32b87a3
```

The fixed complete evidence reduces the first Bundle to:

```json
{
  "status": "conformant",
  "complete": true,
  "counts": {
    "total": 4,
    "pass": 4,
    "fail": 0,
    "unknown": 0,
    "excepted": 0,
    "not_applicable": 0,
    "missing": 0
  },
  "exception_assessments": {
    "required": 0,
    "pass": 0,
    "fail": 0,
    "unknown": 0,
    "missing": 0
  }
}
```

The schema-valid coverage receipt using generic `pass` reduces to `invalid`
with `OUTCOME_KIND_MISMATCH`; it cannot masquerade as `not_applicable`.

## Aggregate exception guard results

An individually eligible exception without an aggregate assessment reduces to
`unknown`, not `accepted_with_exceptions`. An assessment result of `fail`
reduces to `nonconformant`; `unknown` remains `unknown`; only `pass` permits
`accepted_with_exceptions`.

The multiple-lower test exercises two distinct grants against the same exact
upper rule. The evaluator requires one assessment containing both grant
digests. An otherwise valid assessment containing only one digest is reported
as stale and leaves the required assessment missing.

The generated record probes produced these exact identities:

| Record | Digest |
| --- | --- |
| ExceptionGrant with explicit scope | `8c7001895187786cfaddbb331b494c664d1bd019907ef2ff1adebeca1ef9c0dc` |
| Excepted AuditReceipt | `28b817f3b4543f64b4e5a9d3e43ba42147b77d72d20c76bc2529357023a065e2` |
| ExceptionAssessment | `520a192454f6762f5655ee5b399da87c9076f7269ed206528e5a3af9e0f72b4e` |

## Schema validation

All ten repository JSON Schemas passed Draft 2020-12 meta-validation. The
following instances passed their applicable closed schemas:

- four generated AuditObligations;
- three AuditEvidenceSet fixtures;
- one derived GovernanceState;
- one generated ExceptionGrant;
- one generated `excepted` AuditReceipt; and
- one generated ExceptionAssessment.

The `invalid-coverage-pass-evidence.json` fixture is intentionally JSON-Schema
valid. Its failure depends on resolving the referenced obligation kind and is
therefore a structural kernel check rather than a local shape check.

## Independent replay

A separate Python implementation, without importing or invoking the Node.js
reference implementation, replayed the ASCII/integer-only JCS subset exercised
by the audit fixtures. It reproduced all five fixed obligation digests and all
six fixed receipt digests:

```text
INDEPENDENT OBLIGATION PASS multiple 4
INDEPENDENT OBLIGATION PASS unlinked 1
INDEPENDENT RECEIPT PASS 6
```

The independent implementation also replayed the new scoped-grant,
excepted-receipt, and aggregate-assessment preimages:

```text
INDEPENDENT GRANT PASS 8c7001895187786cfaddbb331b494c664d1bd019907ef2ff1adebeca1ef9c0dc
INDEPENDENT EXCEPTED RECEIPT PASS 28b817f3b4543f64b4e5a9d3e43ba42147b77d72d20c76bc2529357023a065e2
INDEPENDENT ASSESSMENT PASS 520a192454f6762f5655ee5b399da87c9076f7269ed206528e5a3af9e0f72b4e
```

This replay does not replace the broader RFC 8785 release gate retained by
ADR-0003. It independently checks the audit-specific preimage composition and
set construction used by the current fixtures.

## Boundary

- ADR-0004 was explicitly rejected by the decision owner on 2026-08-26.
- The reference schemas, implementation, fixtures, and tests are retained only
  as evidence about the rejected candidate and must not be treated as the
  current protocol.
- The reference evaluator checks structural receipt placement and binding; it
  does not endorse fixture checker correctness or production checker trust.
- An exception is accepted only as `accepted_with_exceptions`, never as
  conformance, and only after its exact upper-level aggregate assessment
  passes.
- The evaluator makes the non-supersession assessment structurally mandatory;
  the external checker remains responsible for interpreting scope coverage and
  providing the relevant historical window.
- No backend, address codec, signature system, retention policy, or revocation
  mechanism was selected.
- No commit, tag, release, remote write, or external record persistence was
  performed.

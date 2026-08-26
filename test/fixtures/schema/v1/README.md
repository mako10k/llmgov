# Normalized schema v1 fixtures

| Fixture | JSON Schema result | Purpose |
| --- | --- | --- |
| `valid-multiple-parents.json` | valid | Multiple exact parents are permitted when no exclusive group forbids them |
| `valid-unlinked-candidate.json` | valid | Imported candidate rules need not already be reachable from an entry point |
| `invalid-supersede-field.json` | invalid | Unknown override or supersede relations fail closed |
| `invalid-unconstrained-exception.json` | invalid | An allowed exception policy requires explicit profiled constraints |

The valid fixture digest values are fixed vectors for the
`llmgov-jcs-sha256/v1` profile accepted by ADR-0003. Invalid fixture digest
values are lexical placeholders because those instances fail before identity
verification. The vectors are bounded test evidence, not independent
authorization for an audit, release, or deployment.

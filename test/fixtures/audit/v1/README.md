# Audit protocol v1 fixtures

- `valid-multiple-parents-evidence.json` supplies one passing receipt for each
  compatibility and scope-containment obligation generated from
  `test/fixtures/schema/v1/valid-multiple-parents.json`.
- `valid-unlinked-not-applicable-evidence.json` records that the disconnected
  candidate in `valid-unlinked-candidate.json` is not an applicable upper rule.
- `invalid-coverage-pass-evidence.json` is schema-valid but structurally
  invalid for the generated obligation: coverage requires `not_applicable`,
  `fail`, or `unknown`, never generic `pass`.

All receipt digests are exact `llmgov.audit-receipt-input/v1` JCS/SHA-256
values. Fixture checker and evidence profiles are opaque test values and do not
assert production checker trust.

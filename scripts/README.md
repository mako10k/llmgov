# Script status

- `canonical-v1.mjs` is the reference implementation for accepted ADR-0003.
- `json-input-v1.mjs` is the duplicate-aware raw JSON and opaque-address byte
  reader core for the ADR-0005 verifier candidate.
- `adr-identity-v1.mjs` is the backend-neutral domain-separated identity core
  for the ADR-0005 verifier candidate.
- `adr-lifecycle-v1.mjs` is the pure, fail-closed review and decision-attempt
  lifecycle core for the ADR-0005 verifier candidate.
- `adr-schema-runtime-v1.mjs` executes the published closed ADR-0005 schema
  profiles against caller-supplied schema records.
- `repository-reader-v1.mjs` provides read-only local filesystem and immutable
  Git-tree adapters. The filesystem adapter uses `lstat`, never follows a
  symlink, and exposes no mutation method.
- `adr-repository-verifier-v1.mjs` verifies the exact universe and exclusions,
  live path/mode/byte hashes, four-way ADR root, current and historical review
  chain, request packet, direct decision roots, common pre-decision integrity,
  and Phase B. `verifyCommonPreDecision`, `verifyPhaseB`, and
  `verifyProposalRepository` return explicit pass/fail diagnostics and perform
  no writes.
- `audit-v1.mjs` is executable historical evidence for rejected ADR-0004.

The ADR-0005 candidate modules are read-only libraries. Repository and schema
retrieval are injected, so an alternate backend or address notation can
implement the same reader contract. The local adapters are concrete profiles,
not kernel assumptions. These modules do not publish schemas, decide
natural-language semantics, write records, or perform an ADR transition. Their
supported status begins only after the read-only MVP review and owner-
acceptance gates in `plans/adr-0005-verifier-v1.pert`.

The repository conformance entry point is
`test/adr-conformance-kit-v1.test.mjs`. It replays the immutable Accepted
Proposal v17 tree and the exact pass-10 failed-output history, then applies
bounded adversarial mutations. The evidence and scope limits are recorded in
`docs/process/adr-0005-read-only-conformance-v1.md`.

`audit-v1.mjs` and its named exports are not a supported llmgov API. Do not use
them to authorize current governance results. They remain runnable only for
reproduction and review of the rejected candidate.

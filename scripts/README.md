# Script status

- `canonical-v1.mjs` is the reference implementation for accepted ADR-0003.
- `json-input-v1.mjs` is the duplicate-aware raw JSON and opaque-address byte
  reader core for the ADR-0005 verifier candidate.
- `adr-identity-v1.mjs` is the backend-neutral domain-separated identity core
  for the ADR-0005 verifier candidate.
- `adr-lifecycle-v1.mjs` is the pure, fail-closed review and decision-attempt
  lifecycle core for the ADR-0005 verifier candidate.
- `audit-v1.mjs` is executable historical evidence for rejected ADR-0004.

The ADR-0005 candidate modules are read-only libraries. They do not publish
schemas, decide natural-language semantics, write records, or perform an ADR
transition. Their supported status begins only after the read-only MVP review
and owner-acceptance gates in `plans/adr-0005-verifier-v1.pert`.

`audit-v1.mjs` and its named exports are not a supported llmgov API. Do not use
them to authorize current governance results. They remain runnable only for
reproduction and review of the rejected candidate.

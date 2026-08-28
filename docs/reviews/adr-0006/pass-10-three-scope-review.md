# ADR-0006 pass 10 three-scope independent review

- Status: Completed; integrated verdict `FAIL`
- Date: 2026-08-28
- Candidate commit: `1296d519aa2bd0eeba7254608d509d662c602577`
- Candidate tree: `1adb20bbeea71843c5b5d979e6f0fb041946d7e0`
- Candidate blob: `482c861994b4bd18349d0178efc31be73eb2c6eb`
- Candidate ADR byte SHA-256:
  `f52638a262a840328b61a3cb333895cb22aa79009751acc01828c109cb3c1cc8`
- Candidate size: 1,693 lines / 105,111 bytes
- Target: `docs/adr/0006-correct-review-lineage-and-lifecycle.md`

Three different fresh non-authoring Subagents independently reproduced the
same candidate and performed ADR-internal, related-ADR, and repository-wide
read-only reviews. They did not edit repository files or receive another
pass-10 reviewer's conclusions.

This report is technical evidence only. It is not owner acceptance or
implementation authority and cannot be retargeted to a corrected candidate.

## Separate results

### ADR-internal — `FAIL`

1. **P2 / F-0721:** The successor refresh projection reduces each sealed output
   to `(lineage_id, event_id, record_id, byte_sha256)`. It omits path, mode,
   event kind, binding role, record schema, and digest profile. An alias path
   with the same bytes and record ID can therefore carry the event reference
   while the original allocated owner-output path is omitted, reclassified, or
   substituted. This contradicts the requirement that the prior output path
   itself enter the successor refresh.
2. **P2 / F-0722:** The event rules explicitly permit an
   `OWNER_ATTEMPT_ABORTED` event without a valid request and require it to
   follow the abort-time observed head. The canonical-source matrix nevertheless
   requires every owner-terminal seal's previous digest to equal the head before
   the owner request. A zero-output abort has no such request-time head, and a
   stale request after an intervening event has a different abort-time head.

The internal reviewer found no additional P0-P3 issue in the construction
order, recorded-owner binding cardinalities, or phase/authority language.

### Related ADRs — `PASS`

No P0-P3 finding was reported. The reviewer independently reproduced
ADR-0005's active v17/v5 decision chain and confirmed ADR-0001 portability,
ADR-0003 primitive boundaries, ADR-0004 rejection, the non-activating amendment
route, historical profile preservation, graph-based precedence, and separation
of future write and activation authority.

### Repository-wide — `PASS`

No P0-P3 finding was reported. The reviewer confirmed that pass-09 F-0711 is
closed on its reviewed axis by authority-allocated portable IDs, recorded and
aborted owner terminal events, bidirectional owner-output projection, direct
file/event equality, successor refresh, and exclusion of owner events from the
reviewer/report derivation. The reviewer inspected all 170 Git files. On Node
`v25.1.0`, `TMPDIR=/tmp node --test` passed 95/95 and the explicit test glob
passed 93/93. Those commands are historical v5 evidence only and do not prove
the staged v6 contract or close F-0721/F-0722.

## Integrated verdict

The two supported P2 findings make the integrated result `FAIL`; reviewer
headcount is not a vote. F-0721 and F-0722 require a material successor
candidate and a different fresh full review.

## Root and escape separation

Root/design mechanisms:

- the registry/seal join authenticates record bytes and identity but discards
  the location and typed binding dimensions that the successor path-coverage
  claim depends on; and
- one unconditional owner-terminal equality was applied to both authoritative
  recorded decisions and non-authoritative abort preservation despite their
  intentionally different request-validity and prior-head premises.

Escape causes:

- executable schemas and tests remain v5-only; and
- the candidate listed path substitution and intervening-event adversarial tests
  as future implementation work without expressing the two required normative
  distinctions in the contract itself.

Tests would improve detection but cannot replace either source-cause correction.

## Claims and actions

- **C-0721 📜❌:** Pass 10 closes F-0711 on the reviewed repository axis but
  does not preserve output path/type identity through successor refresh and
  contradicts the allowed no-valid-request abort.
  - References: F-0721, F-0722, and all three scope results.

- **A-0721 🚀 [実行済み]:** Persist pass 10 without changing the reviewed
  candidate.
  - References: C-0721.
- **A-0722 🧪 [提案]:** Make the successor projection and registry join directly
  preserve allocated path, expected mode, event kind, binding role, record
  schema, digest profile, record ID, and byte hash for recorded and aborted
  owner outputs.
  - References: C-0721.
- **A-0723 🧪 [提案]:** Split recorded-decision prior-seal equality from abort
  observation equality, including exact precedence for missing, malformed,
  substituted, and stale requests.
  - References: C-0721.
- **A-0724 ⛔ [保留]:** Do not request owner acceptance or implement staged
  profiles until a corrected candidate receives no P0-P3 finding.
  - References: C-0721.

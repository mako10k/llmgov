# E-0402: Decision-owner review of rejected ADR-0004 history

- Captured: 2026-08-26
- Source: Decision-owner message in the active llmgov design conversation
- Captured by: Coordinating author
- Authentication: Conversation provenance only; no cryptographic signature

## Review result supplied by the decision owner

### Overall assessment

The decision owner stated that the essential earlier findings had been
reflected:

- ADR-0004 was explicitly Rejected.
- The old design was prohibited as implementation authority.
- Out-of-authority exceptions must become recursive proposals ending in OK or
  DENY rather than relying only on `ExceptionAssessment`.
- A replacement must use a new ADR rather than reviving ADR-0004.

The history-preservation direction was considered nearly appropriate, subject
to the following corrections.

### Required correction 1: Review contradicted Status

The stale review entry said:

> Non-specialist review: Pending decision-owner review of obligation and
> exception semantics.

The decision owner had already rejected ADR-0004. The review therefore needed
to record the completed rejection and the reason: out-of-authority deviations
must be escalated as exact proposals through the authority chain for explicit
OK or DENY.

### Required correction 2: Preserve cumulative-exception requirements

E-0307 covered both a single excessively broad exception and exception sets
that are individually eligible but cumulatively make an upper rule materially
ineffective. The successor requirements therefore needed to state:

- individual or aggregate effects beyond delegated authority become exact
  proposals to higher authority;
- an aggregate proposal identity binds its target upper, exact grant set,
  evaluation time, and necessary history range;
- lack of authority at one upper recursively escalates further;
- multiple uppers require independent approval;
- any required-chain DENY prevents approval;
- missing or unreachable review is not OK; and
- an authority-chain cycle is invalid and fails closed.

The decision owner supplied this replacement language:

> Any individual exception request, or any aggregate effect of otherwise
> individually eligible exceptions, that exceeds explicitly delegated approval
> authority must become an exact proposal. The proposal must be reviewed
> recursively toward higher authority until every applicable authority chain
> ends in explicit OK or DENY.

### Recommended correction 1: Mark candidate claims historical

The decision owner recommended renaming `Decision` and `Claims and evidence`
as rejected-candidate sections or otherwise making claims from the rejected ADR
non-authoritative. C-0306 was specifically identified as vulnerable to being
misread as a current claim.

### Recommended correction 2: Weaken test language

`The revised candidate tests prove that ...` was too strong. The decision owner
recommended stating that the tests demonstrate behavior only for covered
fixtures and binding the evidence to a commit or tree digest.

### Recommended correction 3: Use past tense and isolate artifacts

`The candidate implementation adds ...` needed past tense. The decision owner
also requested checking that the rejected implementation and schemas were not
left exposed as a normal supported API.

## Decision-owner conclusion

The rejected ADR's central history treatment was acceptable only after fixing
the stale Pending review and carrying the cumulative-exception requirement
into the successor. The review was limited to the supplied Markdown; it did
not independently reproduce the implementation, tests, schemas, or digest
replays claimed by E-0304 through E-0308.

## Evidentiary boundary

This repository record is a faithful structured capture of the decision-owner
review. The original conversation event was not cryptographically signed or
exported into the repository. Exact proposal review must therefore record this
capture as reproduced text with external authorship not independently proven.

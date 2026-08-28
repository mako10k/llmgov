# Decision evidence

This directory preserves decision-owner instructions and reviews that are
referenced by ADR claims.

Each record distinguishes:

- text supplied by the decision owner;
- capture metadata produced by the coordinating author; and
- evidence that was not independently authenticated or reproduced.

Repository capture makes the text reviewable and snapshot-addressable. It does
not create a cryptographic signature or prove authorship. A later approval
receipt may cite these records, but must bind the exact reviewed proposal and
qualifying review report separately.

## Records

- [E-0401](E-0401-decision-owner-preapproval-review-instruction.md): require
  independent review before decision-owner approval.
- [E-0402](E-0402-adr-0004-decision-owner-review.md): decision-owner review of
  rejected ADR-0004 history.
- [E-0403](E-0403-adr-0005-decision-owner-review.md): initial blocking review
  of ADR-0005.
- [E-0409](E-0409-mediated-owner-decision-interpretation.md): require mediated
  natural-language assessment instead of a kernel-wide exact token.
- E-0410: fresh Proposal v8 review, closed ReviewReport, and faithful readback
  attestation. The `READY_FOR_OWNER_DECISION` verdict became historical when
  E-0411 identified a blocking lifecycle contradiction. See
  [`pass-06-final-review.md`](../reviews/adr-0005/pass-06-final-review.md),
  [`review-report-pass-06.json`](../reviews/adr-0005/review-report-pass-06.json),
  and [`attestation-pass-06.json`](../reviews/adr-0005/attestation-pass-06.json).
- [E-0411](E-0411-adr-0005-ambiguous-assessment-lifecycle-conflict.md): the
  Proposal v8 lifecycle both required and prohibited a receipt after an
  `AMBIGUOUS` assessment.
- E-0412: fresh Proposal v9 review, closed ReviewReport, and faithful readback
  attestation. The `READY_FOR_OWNER_DECISION` verdict became historical when
  E-0413 supplied eight new blocking findings. See
  [`pass-07-final-review.md`](../reviews/adr-0005/pass-07-final-review.md),
  [`review-report-pass-07.json`](../reviews/adr-0005/review-report-pass-07.json),
  and [`attestation-pass-07.json`](../reviews/adr-0005/attestation-pass-07.json).
- [E-0413](E-0413-owner-supplied-adr-0005-blocked-review.md): owner-supplied
  `BLOCKED` review of the exact Proposal v9 ADR bytes, identifying bootstrap,
  request binding, retry, freshness, exclusion-set, review-chain, transition,
  and verdict-precedence defects.
- [E-0414](E-0414-adr-0005-v11-blocked-review.md): fresh full-snapshot review
  of Proposal v11, with exact v2 report and faithful same-reviewer attestation;
  four lifecycle and reproducibility defects keep the proposal `BLOCKED`.
- [E-0415](E-0415-adr-0005-pass-10-persistence-failure.md): Proposal v12
  review body was READY and faithfully preserved, but the create-only pass-10
  report contained one substituted prior digest and failed before
  `REVIEW_REPORTED`; no attestation or owner request is permitted.
- [E-0416](E-0416-adr-0005-v13-blocked-review.md): fresh full-snapshot review
  of Proposal v13, with a faithful v2 report chain; one self-referential
  `ASSESSED`/`DECIDED` validation defect keeps the proposal `BLOCKED`.
- [E-0417](E-0417-adr-0005-v14-blocked-review.md): fresh full-snapshot review
  of Proposal v14, with a faithful v2 report chain; Phase B omitted three
  ApprovalReceipt source-binding equalities and remains `BLOCKED`.
- [E-0418](E-0418-adr-0005-v15-blocked-review.md): fresh full-snapshot review
  of Proposal v15, with a faithful v2 report chain; request proposal and owner
  values lacked direct authoritative snapshot equalities.
- [E-0419](E-0419-adr-0005-v16-blocked-review.md): fresh full-snapshot review
  of Proposal v16, with a faithful v2 report chain; the snapshot ADR ID lacked
  an unambiguous metadata, heading, path, and registry root.

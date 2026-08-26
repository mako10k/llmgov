#!/usr/bin/env node

import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

import { canonicalizeJcs, verifyBundle } from './canonical-v1.mjs'

export const AUDIT_PROTOCOL = 'llmgov-audit/v1'

const OBLIGATION_SCHEMA = 'llmgov.audit-obligation/v1'
const OBLIGATION_INPUT_SCHEMA = 'llmgov.audit-obligation-input/v1'
const RECEIPT_SCHEMA = 'llmgov.audit-receipt/v1'
const RECEIPT_INPUT_SCHEMA = 'llmgov.audit-receipt-input/v1'
const GRANT_SCHEMA = 'llmgov.exception-grant/v1'
const GRANT_INPUT_SCHEMA = 'llmgov.exception-grant-input/v1'
const ASSESSMENT_SCHEMA = 'llmgov.exception-assessment/v1'
const ASSESSMENT_INPUT_SCHEMA = 'llmgov.exception-assessment-input/v1'
const EVIDENCE_SET_SCHEMA = 'llmgov.audit-evidence-set/v1'
const STATE_SCHEMA = 'llmgov.governance-state/v1'

const OBLIGATION_KINDS = new Set([
  'compatibility',
  'scope_containment',
  'relation_coverage',
])

const ALLOWED_OUTCOMES = new Map([
  ['compatibility', new Set(['pass', 'fail', 'unknown', 'excepted'])],
  ['scope_containment', new Set(['pass', 'fail', 'unknown'])],
  ['relation_coverage', new Set(['not_applicable', 'fail', 'unknown'])],
])

export function generateAuditObligations(bundle) {
  verifyBundle(bundle)
  const rulesByRef = new Map(
    bundle.rules.map((envelope) => [referenceToken(reference(envelope)), envelope]),
  )
  const generated = new Map()

  for (const lower of bundle.entrypoints) {
    const lowerToken = referenceToken(lower)
    const ancestors = ancestorTokens(lowerToken, rulesByRef)

    for (const upperToken of ancestors) {
      const upper = reference(rulesByRef.get(upperToken))
      addObligation(generated, makeObligation(bundle.bundle_digest, 'compatibility', lower, upper))
      addObligation(
        generated,
        makeObligation(bundle.bundle_digest, 'scope_containment', lower, upper),
      )
    }

    for (const envelope of bundle.rules) {
      const upper = reference(envelope)
      const upperToken = referenceToken(upper)
      if (upperToken === lowerToken || ancestors.has(upperToken)) continue
      addObligation(
        generated,
        makeObligation(bundle.bundle_digest, 'relation_coverage', lower, upper),
      )
    }
  }

  return [...generated.values()].sort((left, right) =>
    left.obligation_digest.value.localeCompare(right.obligation_digest.value),
  )
}

export function computeObligationDigest(obligation) {
  const normalized = normalizeObligation(obligation, { verifyClaim: false })
  return hashJcs({
    schema: OBLIGATION_INPUT_SCHEMA,
    bundle_digest: normalized.bundle_digest,
    kind: normalized.kind,
    lower: normalized.lower,
    upper: normalized.upper,
  })
}

export function verifyAuditObligation(obligation) {
  return normalizeObligation(obligation, { verifyClaim: true })
}

export function buildAuditReceipt(fields) {
  const envelope = {
    schema: RECEIPT_SCHEMA,
    receipt_digest: sha256Placeholder(),
    bundle_digest: fields.bundle_digest,
    obligation_digest: fields.obligation_digest,
    checker: fields.checker,
    outcome: fields.outcome,
    evidence: fields.evidence,
    checked_at: fields.checked_at,
    ...(fields.exception_grant_digest
      ? { exception_grant_digest: fields.exception_grant_digest }
      : {}),
  }
  envelope.receipt_digest = computeReceiptDigest(envelope)
  return normalizeReceipt(envelope, { verifyClaim: true })
}

export function computeReceiptDigest(receipt) {
  const normalized = normalizeReceipt(receipt, { verifyClaim: false })
  return hashJcs(receiptPreimage(normalized))
}

export function verifyAuditReceipt(receipt) {
  return normalizeReceipt(receipt, { verifyClaim: true })
}

export function buildExceptionGrant(fields) {
  const envelope = {
    schema: GRANT_SCHEMA,
    grant_digest: sha256Placeholder(),
    bundle_digest: fields.bundle_digest,
    obligation_digest: fields.obligation_digest,
    scope: fields.scope,
    grantor: fields.grantor,
    justification: fields.justification,
    terms: fields.terms,
    issued_at: fields.issued_at,
    not_before: fields.not_before,
    not_after: fields.not_after,
  }
  envelope.grant_digest = computeGrantDigest(envelope)
  return normalizeGrant(envelope, { verifyClaim: true })
}

export function computeGrantDigest(grant) {
  const normalized = normalizeGrant(grant, { verifyClaim: false })
  return hashJcs({
    schema: GRANT_INPUT_SCHEMA,
    bundle_digest: normalized.bundle_digest,
    obligation_digest: normalized.obligation_digest,
    scope: normalized.scope,
    grantor: normalized.grantor,
    justification: normalized.justification,
    terms: normalized.terms,
    issued_at: normalized.issued_at,
    not_before: normalized.not_before,
    not_after: normalized.not_after,
  })
}

export function verifyExceptionGrant(grant) {
  return normalizeGrant(grant, { verifyClaim: true })
}

export function buildExceptionAssessment(fields) {
  const envelope = {
    schema: ASSESSMENT_SCHEMA,
    assessment_digest: sha256Placeholder(),
    bundle_digest: fields.bundle_digest,
    upper: fields.upper,
    grant_digests: fields.grant_digests,
    checker: fields.checker,
    outcome: fields.outcome,
    evidence: fields.evidence,
    checked_at: fields.checked_at,
  }
  envelope.assessment_digest = computeAssessmentDigest(envelope)
  return normalizeAssessment(envelope, { verifyClaim: true })
}

export function computeAssessmentDigest(assessment) {
  const normalized = normalizeAssessment(assessment, { verifyClaim: false })
  return hashJcs({
    schema: ASSESSMENT_INPUT_SCHEMA,
    bundle_digest: normalized.bundle_digest,
    upper: normalized.upper,
    grant_digests: normalized.grant_digests,
    checker: normalized.checker,
    outcome: normalized.outcome,
    evidence: normalized.evidence,
    checked_at: normalized.checked_at,
  })
}

export function verifyExceptionAssessment(assessment) {
  return normalizeAssessment(assessment, { verifyClaim: true })
}

export function evaluateGovernance(bundle, evidenceSet) {
  const bundleVerification = verifyBundle(bundle)
  const evidence = normalizeEvidenceSet(evidenceSet)
  const obligations = generateAuditObligations(bundle)
  const obligationByDigest = new Map(
    obligations.map((item) => [item.obligation_digest.value, item]),
  )
  const rulesByRef = new Map(
    bundle.rules.map((envelope) => [referenceToken(reference(envelope)), envelope]),
  )
  const diagnostics = []
  const staleRecords = { receipts: 0, exception_grants: 0, exception_assessments: 0 }
  let invalid = false

  if (!digestEqual(evidence.bundle_digest, bundle.bundle_digest)) {
    invalid = true
    diagnostic(
      diagnostics,
      'EVIDENCE_SET_BUNDLE_MISMATCH',
      'error',
      'Evidence set BundleDigest does not match the verified bundle.',
    )
  }

  const receiptsByObligation = new Map()
  for (const rawReceipt of evidence.receipts) {
    let receipt
    try {
      receipt = normalizeReceipt(rawReceipt, { verifyClaim: true })
    } catch (error) {
      invalid = true
      diagnostic(diagnostics, 'INVALID_RECEIPT', 'error', error.message, {
        record_digest: maybeDigest(rawReceipt.receipt_digest),
      })
      continue
    }
    if (!digestEqual(receipt.bundle_digest, bundle.bundle_digest)) {
      staleRecords.receipts += 1
      diagnostic(
        diagnostics,
        'STALE_RECEIPT',
        'info',
        'Receipt is bound to another BundleDigest and was ignored.',
        { record_digest: receipt.receipt_digest },
      )
      continue
    }
    const obligationToken = receipt.obligation_digest.value
    if (!obligationByDigest.has(obligationToken)) {
      invalid = true
      diagnostic(
        diagnostics,
        'UNKNOWN_OBLIGATION_RECEIPT',
        'error',
        'Current receipt references an obligation not generated by this bundle.',
        {
          obligation_digest: receipt.obligation_digest,
          record_digest: receipt.receipt_digest,
        },
      )
      continue
    }
    const list = receiptsByObligation.get(obligationToken) ?? []
    list.push(receipt)
    receiptsByObligation.set(obligationToken, list)
  }

  const grantsByDigest = new Map()
  for (const rawGrant of evidence.exception_grants) {
    let grant
    try {
      grant = normalizeGrant(rawGrant, { verifyClaim: true })
    } catch (error) {
      invalid = true
      diagnostic(diagnostics, 'INVALID_EXCEPTION_GRANT', 'error', error.message, {
        record_digest: maybeDigest(rawGrant.grant_digest),
      })
      continue
    }
    if (!digestEqual(grant.bundle_digest, bundle.bundle_digest)) {
      staleRecords.exception_grants += 1
      diagnostic(
        diagnostics,
        'STALE_EXCEPTION_GRANT',
        'info',
        'Exception grant is bound to another BundleDigest and was ignored.',
        { record_digest: grant.grant_digest },
      )
      continue
    }
    if (!obligationByDigest.has(grant.obligation_digest.value)) {
      invalid = true
      diagnostic(
        diagnostics,
        'UNKNOWN_OBLIGATION_GRANT',
        'error',
        'Current exception grant references an obligation not generated by this bundle.',
        {
          obligation_digest: grant.obligation_digest,
          record_digest: grant.grant_digest,
        },
      )
      continue
    }
    const list = grantsByDigest.get(grant.grant_digest.value) ?? []
    list.push(grant)
    grantsByDigest.set(grant.grant_digest.value, list)
  }

  const assessmentsByDigest = new Map()
  for (const rawAssessment of evidence.exception_assessments) {
    let assessment
    try {
      assessment = normalizeAssessment(rawAssessment, { verifyClaim: true })
    } catch (error) {
      invalid = true
      diagnostic(diagnostics, 'INVALID_EXCEPTION_ASSESSMENT', 'error', error.message, {
        record_digest: maybeDigest(rawAssessment.assessment_digest),
      })
      continue
    }
    if (!digestEqual(assessment.bundle_digest, bundle.bundle_digest)) {
      staleRecords.exception_assessments += 1
      diagnostic(
        diagnostics,
        'STALE_EXCEPTION_ASSESSMENT',
        'info',
        'Exception assessment is bound to another BundleDigest and was ignored.',
        { record_digest: assessment.assessment_digest },
      )
      continue
    }
    if (!rulesByRef.has(referenceToken(assessment.upper))) {
      invalid = true
      diagnostic(
        diagnostics,
        'UNKNOWN_ASSESSMENT_UPPER',
        'error',
        'Current exception assessment references an unknown upper rule revision.',
        { record_digest: assessment.assessment_digest },
      )
      continue
    }
    const list = assessmentsByDigest.get(assessment.assessment_digest.value) ?? []
    list.push(assessment)
    assessmentsByDigest.set(assessment.assessment_digest.value, list)
  }

  for (const [obligationToken, receipts] of receiptsByObligation) {
    if (receipts.length <= 1) continue
    invalid = true
    diagnostic(
      diagnostics,
      'DUPLICATE_CURRENT_RECEIPT',
      'error',
      'More than one current receipt exists for the same obligation.',
      { obligation_digest: obligationByDigest.get(obligationToken).obligation_digest },
    )
  }
  for (const grants of grantsByDigest.values()) {
    if (grants.length <= 1) continue
    invalid = true
    diagnostic(
      diagnostics,
      'DUPLICATE_CURRENT_GRANT',
      'error',
      'More than one current grant has the same grant digest.',
      { record_digest: grants[0].grant_digest },
    )
  }
  for (const assessments of assessmentsByDigest.values()) {
    if (assessments.length <= 1) continue
    invalid = true
    diagnostic(
      diagnostics,
      'DUPLICATE_CURRENT_ASSESSMENT_RECORD',
      'error',
      'More than one current assessment has the same assessment digest.',
      { record_digest: assessments[0].assessment_digest },
    )
  }

  const counts = {
    total: obligations.length,
    pass: 0,
    fail: 0,
    unknown: 0,
    excepted: 0,
    not_applicable: 0,
    missing: 0,
  }
  const usedGrantDigests = new Set()
  const eligibleExceptionsByUpper = new Map()
  const evaluatedAt = parseTimestamp(evidence.evaluated_at, '$evidence.evaluated_at')

  for (const obligation of obligations) {
    const obligationToken = obligation.obligation_digest.value
    const receipts = receiptsByObligation.get(obligationToken) ?? []
    if (receipts.length === 0) {
      counts.missing += 1
      diagnostic(diagnostics, 'MISSING_RECEIPT', 'warning', 'No current receipt exists.', {
        obligation_digest: obligation.obligation_digest,
      })
      continue
    }
    if (receipts.length > 1) {
      counts.missing += 1
      continue
    }

    const receipt = receipts[0]
    if (!ALLOWED_OUTCOMES.get(obligation.kind).has(receipt.outcome)) {
      invalid = true
      counts.missing += 1
      diagnostic(
        diagnostics,
        'OUTCOME_KIND_MISMATCH',
        'error',
        `Outcome ${receipt.outcome} is not valid for ${obligation.kind}.`,
        {
          obligation_digest: obligation.obligation_digest,
          record_digest: receipt.receipt_digest,
        },
      )
      continue
    }

    if (receipt.outcome !== 'excepted') {
      counts[receipt.outcome] += 1
      continue
    }

    const grantToken = receipt.exception_grant_digest.value
    const grants = grantsByDigest.get(grantToken) ?? []
    usedGrantDigests.add(grantToken)
    const checkedAt = parseTimestamp(receipt.checked_at, '$receipt.checked_at')
    const exceptionFailure = exceptionFailureReason({
      obligation,
      grants,
      rulesByRef,
      checkedAt,
      evaluatedAt,
    })
    if (exceptionFailure) {
      counts.fail += 1
      diagnostic(
        diagnostics,
        'UNUSABLE_EXCEPTION',
        'error',
        exceptionFailure,
        {
          obligation_digest: obligation.obligation_digest,
          record_digest: receipt.receipt_digest,
        },
      )
    } else {
      counts.excepted += 1
      const upperToken = referenceToken(obligation.upper)
      const list = eligibleExceptionsByUpper.get(upperToken) ?? []
      list.push({ obligation, receipt, grant: grants[0] })
      eligibleExceptionsByUpper.set(upperToken, list)
    }
  }

  for (const [grantToken, grants] of grantsByDigest) {
    if (grants.length === 1 && !usedGrantDigests.has(grantToken)) {
      diagnostic(
        diagnostics,
        'UNUSED_EXCEPTION_GRANT',
        'info',
        'Current exception grant is not referenced by an excepted receipt.',
        { record_digest: grants[0].grant_digest },
      )
    }
  }

  const assessmentCounts = {
    required: eligibleExceptionsByUpper.size,
    pass: 0,
    fail: 0,
    unknown: 0,
    missing: 0,
  }
  const uniqueAssessments = [...assessmentsByDigest.values()]
    .filter((items) => items.length === 1)
    .map((items) => items[0])
  const handledAssessmentDigests = new Set()

  for (const entries of eligibleExceptionsByUpper.values()) {
    const upper = entries[0].obligation.upper
    const grantDigests = normalizeDigestSet(
      entries.map((entry) => entry.grant.grant_digest),
      '$derived_exception_context.grant_digests',
    )
    const contextToken = assessmentContextToken(upper, grantDigests)
    const matches = uniqueAssessments.filter(
      (assessment) =>
        assessmentContextToken(assessment.upper, assessment.grant_digests) === contextToken,
    )
    if (matches.length === 0) {
      assessmentCounts.missing += 1
      diagnostic(
        diagnostics,
        'MISSING_EXCEPTION_ASSESSMENT',
        'warning',
        'Active exceptions for this upper rule have no current aggregate assessment.',
      )
      continue
    }
    for (const assessment of matches) {
      handledAssessmentDigests.add(assessment.assessment_digest.value)
    }
    if (matches.length > 1) {
      invalid = true
      assessmentCounts.missing += 1
      diagnostic(
        diagnostics,
        'DUPLICATE_CURRENT_ASSESSMENT',
        'error',
        'More than one current assessment matches the same upper and active grant set.',
      )
      continue
    }
    const assessment = matches[0]
    const temporalFailure = assessmentTemporalFailure({
      assessment,
      entries,
      evaluatedAt,
    })
    if (temporalFailure) {
      staleRecords.exception_assessments += 1
      assessmentCounts.missing += 1
      diagnostic(
        diagnostics,
        'STALE_EXCEPTION_ASSESSMENT',
        'warning',
        temporalFailure,
        { record_digest: assessment.assessment_digest },
      )
      continue
    }
    assessmentCounts[assessment.outcome] += 1
  }

  for (const assessment of uniqueAssessments) {
    if (handledAssessmentDigests.has(assessment.assessment_digest.value)) continue
    staleRecords.exception_assessments += 1
    diagnostic(
      diagnostics,
      'STALE_EXCEPTION_ASSESSMENT',
      'info',
      'Assessment does not match the current active exception set and was ignored.',
      { record_digest: assessment.assessment_digest },
    )
  }

  const complete =
    !invalid && counts.missing === 0 && counts.unknown === 0 &&
    assessmentCounts.missing === 0 && assessmentCounts.unknown === 0
  let status
  if (invalid) status = 'invalid'
  else if (counts.fail > 0 || assessmentCounts.fail > 0) status = 'nonconformant'
  else if (
    counts.missing > 0 || counts.unknown > 0 ||
    assessmentCounts.missing > 0 || assessmentCounts.unknown > 0
  ) status = 'unknown'
  else if (counts.excepted > 0) status = 'accepted_with_exceptions'
  else status = 'conformant'

  return {
    schema: STATE_SCHEMA,
    bundle_digest: bundleVerification.bundle_digest,
    evaluated_at: evidence.evaluated_at,
    status,
    complete,
    counts,
    exception_assessments: assessmentCounts,
    stale_records: staleRecords,
    diagnostics,
  }
}

function makeObligation(bundleDigest, kind, lower, upper) {
  const obligation = {
    schema: OBLIGATION_SCHEMA,
    obligation_digest: sha256Placeholder(),
    bundle_digest: clone(bundleDigest),
    kind,
    lower: clone(lower),
    upper: clone(upper),
  }
  obligation.obligation_digest = computeObligationDigest(obligation)
  return normalizeObligation(obligation, { verifyClaim: true })
}

function addObligation(obligations, obligation) {
  const existing = obligations.get(obligation.obligation_digest.value)
  if (existing && !canonicalizeJcs(existing).equals(canonicalizeJcs(obligation))) {
    throw new Error(`obligation digest collision: ${obligation.obligation_digest.value}`)
  }
  obligations.set(obligation.obligation_digest.value, obligation)
}

function normalizeObligation(obligation, { verifyClaim }) {
  assertObjectKeys(
    obligation,
    ['schema', 'obligation_digest', 'bundle_digest', 'kind', 'lower', 'upper'],
    '$obligation',
  )
  if (obligation.schema !== OBLIGATION_SCHEMA) {
    throw new Error(`$obligation.schema must be ${OBLIGATION_SCHEMA}`)
  }
  if (!OBLIGATION_KINDS.has(obligation.kind)) {
    throw new Error('$obligation.kind is unsupported')
  }
  const normalized = {
    schema: OBLIGATION_SCHEMA,
    obligation_digest: normalizeSha256(obligation.obligation_digest, '$obligation.obligation_digest'),
    bundle_digest: normalizeSha256(obligation.bundle_digest, '$obligation.bundle_digest'),
    kind: obligation.kind,
    lower: normalizeRuleRevisionRef(obligation.lower, '$obligation.lower'),
    upper: normalizeRuleRevisionRef(obligation.upper, '$obligation.upper'),
  }
  if (referenceToken(normalized.lower) === referenceToken(normalized.upper)) {
    throw new Error('$obligation.lower and upper must differ')
  }
  if (verifyClaim) {
    assertDigestClaim(normalized.obligation_digest, computeObligationDigest(normalized), 'obligation')
  }
  return normalized
}

function normalizeReceipt(receipt, { verifyClaim }) {
  if (!isPlainObject(receipt)) throw new Error('$receipt must be an object')
  const hasGrant = Object.hasOwn(receipt, 'exception_grant_digest')
  const expected = [
    'schema',
    'receipt_digest',
    'bundle_digest',
    'obligation_digest',
    'checker',
    'outcome',
    'evidence',
    'checked_at',
    ...(hasGrant ? ['exception_grant_digest'] : []),
  ]
  assertObjectKeys(receipt, expected, '$receipt')
  if (receipt.schema !== RECEIPT_SCHEMA) {
    throw new Error(`$receipt.schema must be ${RECEIPT_SCHEMA}`)
  }
  if (!new Set(['pass', 'fail', 'unknown', 'excepted', 'not_applicable']).has(receipt.outcome)) {
    throw new Error('$receipt.outcome is unsupported')
  }
  if (receipt.outcome === 'excepted' && !hasGrant) {
    throw new Error('$receipt.exception_grant_digest is required for excepted')
  }
  if (receipt.outcome !== 'excepted' && hasGrant) {
    throw new Error('$receipt.exception_grant_digest is allowed only for excepted')
  }
  const normalized = {
    schema: RECEIPT_SCHEMA,
    receipt_digest: normalizeSha256(receipt.receipt_digest, '$receipt.receipt_digest'),
    bundle_digest: normalizeSha256(receipt.bundle_digest, '$receipt.bundle_digest'),
    obligation_digest: normalizeSha256(receipt.obligation_digest, '$receipt.obligation_digest'),
    checker: normalizeProfiledValue(receipt.checker, '$receipt.checker'),
    outcome: receipt.outcome,
    evidence: normalizeProfiledValue(receipt.evidence, '$receipt.evidence'),
    checked_at: normalizeTimestamp(receipt.checked_at, '$receipt.checked_at'),
    ...(hasGrant
      ? {
          exception_grant_digest: normalizeSha256(
            receipt.exception_grant_digest,
            '$receipt.exception_grant_digest',
          ),
        }
      : {}),
  }
  if (verifyClaim) {
    assertDigestClaim(normalized.receipt_digest, computeReceiptDigest(normalized), 'receipt')
  }
  return normalized
}

function receiptPreimage(receipt) {
  return {
    schema: RECEIPT_INPUT_SCHEMA,
    bundle_digest: receipt.bundle_digest,
    obligation_digest: receipt.obligation_digest,
    checker: receipt.checker,
    outcome: receipt.outcome,
    evidence: receipt.evidence,
    checked_at: receipt.checked_at,
    ...(receipt.exception_grant_digest
      ? { exception_grant_digest: receipt.exception_grant_digest }
      : {}),
  }
}

function normalizeGrant(grant, { verifyClaim }) {
  assertObjectKeys(
    grant,
    [
      'schema',
      'grant_digest',
      'bundle_digest',
      'obligation_digest',
      'scope',
      'grantor',
      'justification',
      'terms',
      'issued_at',
      'not_before',
      'not_after',
    ],
    '$grant',
  )
  if (grant.schema !== GRANT_SCHEMA) {
    throw new Error(`$grant.schema must be ${GRANT_SCHEMA}`)
  }
  const normalized = {
    schema: GRANT_SCHEMA,
    grant_digest: normalizeSha256(grant.grant_digest, '$grant.grant_digest'),
    bundle_digest: normalizeSha256(grant.bundle_digest, '$grant.bundle_digest'),
    obligation_digest: normalizeSha256(grant.obligation_digest, '$grant.obligation_digest'),
    scope: normalizeProfiledValue(grant.scope, '$grant.scope'),
    grantor: normalizeProfiledValue(grant.grantor, '$grant.grantor'),
    justification: normalizeProfiledValue(grant.justification, '$grant.justification'),
    terms: normalizeProfiledValue(grant.terms, '$grant.terms'),
    issued_at: normalizeTimestamp(grant.issued_at, '$grant.issued_at'),
    not_before: normalizeTimestamp(grant.not_before, '$grant.not_before'),
    not_after: normalizeTimestamp(grant.not_after, '$grant.not_after'),
  }
  const issuedAt = parseTimestamp(normalized.issued_at, '$grant.issued_at')
  const notBefore = parseTimestamp(normalized.not_before, '$grant.not_before')
  const notAfter = parseTimestamp(normalized.not_after, '$grant.not_after')
  if (!(issuedAt <= notBefore && notBefore < notAfter)) {
    throw new Error('$grant timestamps must satisfy issued_at <= not_before < not_after')
  }
  if (verifyClaim) {
    assertDigestClaim(normalized.grant_digest, computeGrantDigest(normalized), 'grant')
  }
  return normalized
}

function normalizeAssessment(assessment, { verifyClaim }) {
  assertObjectKeys(
    assessment,
    [
      'schema',
      'assessment_digest',
      'bundle_digest',
      'upper',
      'grant_digests',
      'checker',
      'outcome',
      'evidence',
      'checked_at',
    ],
    '$assessment',
  )
  if (assessment.schema !== ASSESSMENT_SCHEMA) {
    throw new Error(`$assessment.schema must be ${ASSESSMENT_SCHEMA}`)
  }
  if (!new Set(['pass', 'fail', 'unknown']).has(assessment.outcome)) {
    throw new Error('$assessment.outcome must be pass, fail, or unknown')
  }
  if (!Array.isArray(assessment.grant_digests) || assessment.grant_digests.length === 0) {
    throw new Error('$assessment.grant_digests must be a non-empty array')
  }
  const normalized = {
    schema: ASSESSMENT_SCHEMA,
    assessment_digest: normalizeSha256(
      assessment.assessment_digest,
      '$assessment.assessment_digest',
    ),
    bundle_digest: normalizeSha256(assessment.bundle_digest, '$assessment.bundle_digest'),
    upper: normalizeRuleRevisionRef(assessment.upper, '$assessment.upper'),
    grant_digests: normalizeDigestSet(assessment.grant_digests, '$assessment.grant_digests'),
    checker: normalizeProfiledValue(assessment.checker, '$assessment.checker'),
    outcome: assessment.outcome,
    evidence: normalizeProfiledValue(assessment.evidence, '$assessment.evidence'),
    checked_at: normalizeTimestamp(assessment.checked_at, '$assessment.checked_at'),
  }
  if (verifyClaim) {
    assertDigestClaim(
      normalized.assessment_digest,
      computeAssessmentDigest(normalized),
      'assessment',
    )
  }
  return normalized
}

function normalizeEvidenceSet(evidence) {
  assertObjectKeys(
    evidence,
    [
      'schema',
      'bundle_digest',
      'evaluated_at',
      'receipts',
      'exception_grants',
      'exception_assessments',
    ],
    '$evidence',
  )
  if (evidence.schema !== EVIDENCE_SET_SCHEMA) {
    throw new Error(`$evidence.schema must be ${EVIDENCE_SET_SCHEMA}`)
  }
  if (!Array.isArray(evidence.receipts)) throw new Error('$evidence.receipts must be an array')
  if (!Array.isArray(evidence.exception_grants)) {
    throw new Error('$evidence.exception_grants must be an array')
  }
  if (!Array.isArray(evidence.exception_assessments)) {
    throw new Error('$evidence.exception_assessments must be an array')
  }
  return {
    schema: EVIDENCE_SET_SCHEMA,
    bundle_digest: normalizeSha256(evidence.bundle_digest, '$evidence.bundle_digest'),
    evaluated_at: normalizeTimestamp(evidence.evaluated_at, '$evidence.evaluated_at'),
    receipts: evidence.receipts,
    exception_grants: evidence.exception_grants,
    exception_assessments: evidence.exception_assessments,
  }
}

function exceptionFailureReason({ obligation, grants, rulesByRef, checkedAt, evaluatedAt }) {
  if (grants.length === 0) return 'Excepted receipt has no current matching ExceptionGrant.'
  if (grants.length > 1) return 'Excepted receipt has an ambiguous matching ExceptionGrant.'
  const grant = grants[0]
  if (grant.obligation_digest.value !== obligation.obligation_digest.value) {
    return 'ExceptionGrant is bound to another obligation.'
  }
  const authority = rulesByRef.get(referenceToken(obligation.upper))
  if (!authority || authority.rule.exception_policy.mode !== 'allow') {
    return 'The exact upper rule does not allow exceptions.'
  }
  const notBefore = parseTimestamp(grant.not_before, '$grant.not_before')
  const notAfter = parseTimestamp(grant.not_after, '$grant.not_after')
  if (!(notBefore <= checkedAt && checkedAt < notAfter)) {
    return 'Receipt check time is outside the ExceptionGrant validity interval.'
  }
  if (!(notBefore <= evaluatedAt && evaluatedAt < notAfter)) {
    return 'ExceptionGrant is not current at evaluation time.'
  }
  return null
}

function assessmentContextToken(upper, grantDigests) {
  return canonicalizeJcs({
    upper,
    grant_digests: normalizeDigestSet(grantDigests, '$assessment_context.grant_digests'),
  }).toString('hex')
}

function assessmentTemporalFailure({ assessment, entries, evaluatedAt }) {
  const assessmentAt = parseTimestamp(assessment.checked_at, '$assessment.checked_at')
  if (assessmentAt > evaluatedAt) {
    return 'Exception assessment was produced after the requested evaluation time.'
  }
  for (const entry of entries) {
    const receiptAt = parseTimestamp(entry.receipt.checked_at, '$receipt.checked_at')
    if (assessmentAt < receiptAt) {
      return 'Exception assessment predates a covered excepted receipt.'
    }
    const notBefore = parseTimestamp(entry.grant.not_before, '$grant.not_before')
    const notAfter = parseTimestamp(entry.grant.not_after, '$grant.not_after')
    if (!(notBefore <= assessmentAt && assessmentAt < notAfter)) {
      return 'Exception assessment time is outside a covered grant validity interval.'
    }
  }
  return null
}

function ancestorTokens(lowerToken, rulesByRef) {
  const found = new Set()
  const pending = rulesByRef.get(lowerToken).rule.parents.map((item) => referenceToken(item))
  while (pending.length > 0) {
    const parentToken = pending.pop()
    if (found.has(parentToken)) continue
    found.add(parentToken)
    pending.push(...rulesByRef.get(parentToken).rule.parents.map((item) => referenceToken(item)))
  }
  return found
}

function reference(envelope) {
  return {
    key: clone(envelope.rule.key),
    revision: clone(envelope.revision),
  }
}

function normalizeRuleRevisionRef(item, path) {
  assertObjectKeys(item, ['key', 'revision'], path)
  assertObjectKeys(item.key, ['domain', 'namespace', 'name'], `${path}.key`)
  if (!Array.isArray(item.key.namespace)) throw new Error(`${path}.key.namespace must be an array`)
  if (item.key.namespace.length > 32) throw new Error(`${path}.key.namespace has too many segments`)
  for (const [index, segment] of item.key.namespace.entries()) {
    assertIdentifier(segment, `${path}.key.namespace[${index}]`)
  }
  assertIdentifier(item.key.domain, `${path}.key.domain`)
  assertIdentifier(item.key.name, `${path}.key.name`)
  return {
    key: {
      domain: item.key.domain,
      namespace: [...item.key.namespace],
      name: item.key.name,
    },
    revision: normalizeSha256(item.revision, `${path}.revision`),
  }
}

function normalizeProfiledValue(profiled, path) {
  assertObjectKeys(profiled, ['profile', 'value'], path)
  if (
    typeof profiled.profile !== 'string' || profiled.profile.length > 96 ||
    !/^[a-z][a-z0-9.-]*\/v[1-9][0-9]*$/.test(profiled.profile)
  ) {
    throw new Error(`${path}.profile is invalid`)
  }
  if (!isPlainObject(profiled.value)) throw new Error(`${path}.value must be an object`)
  canonicalizeJcs(profiled)
  return { profile: profiled.profile, value: clone(profiled.value) }
}

function normalizeSha256(item, path) {
  assertObjectKeys(item, ['algorithm', 'value'], path)
  if (item.algorithm !== 'sha256') throw new Error(`${path}.algorithm must be sha256`)
  if (typeof item.value !== 'string' || !/^[0-9a-f]{64}$/.test(item.value)) {
    throw new Error(`${path}.value must be 64 lower-case hexadecimal characters`)
  }
  return { algorithm: 'sha256', value: item.value }
}

function normalizeDigestSet(items, path) {
  const normalized = items.map((item, index) => normalizeSha256(item, `${path}[${index}]`))
  normalized.sort((left, right) => Buffer.compare(canonicalizeJcs(left), canonicalizeJcs(right)))
  for (let index = 1; index < normalized.length; index += 1) {
    if (digestEqual(normalized[index - 1], normalized[index])) {
      throw new Error(`${path} contains a duplicate digest`)
    }
  }
  return normalized
}

function normalizeTimestamp(value, path) {
  parseTimestamp(value, path)
  return value
}

function parseTimestamp(value, path) {
  if (typeof value !== 'string') throw new Error(`${path} must be an RFC 3339 string`)
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,9}))?(Z|([+-])(\d{2}):(\d{2}))$/.exec(value)
  if (!match) throw new Error(`${path} must be an RFC 3339 timestamp with an explicit offset`)
  const [, yearText, monthText, dayText, hourText, minuteText, secondText, fraction = '', zone, sign, offsetHourText, offsetMinuteText] = match
  const year = Number(yearText)
  const month = Number(monthText)
  const day = Number(dayText)
  const hour = Number(hourText)
  const minute = Number(minuteText)
  const second = Number(secondText)
  const offsetHour = zone === 'Z' ? 0 : Number(offsetHourText)
  const offsetMinute = zone === 'Z' ? 0 : Number(offsetMinuteText)
  const monthEnd = new Date(0)
  monthEnd.setUTCFullYear(year, month, 0)
  monthEnd.setUTCHours(0, 0, 0, 0)
  const maxDay = monthEnd.getUTCDate()
  if (
    month < 1 || month > 12 || day < 1 || day > maxDay || hour > 23 || minute > 59 ||
    second > 59 || offsetHour > 23 || offsetMinute > 59
  ) {
    throw new Error(`${path} contains an invalid date or time`)
  }
  const instant = new Date(0)
  instant.setUTCFullYear(year, month - 1, day)
  instant.setUTCHours(hour, minute, second, 0)
  const utcMilliseconds = instant.getTime()
  const signedOffsetMinutes = zone === 'Z'
    ? 0
    : (sign === '+' ? 1 : -1) * (offsetHour * 60 + offsetMinute)
  const epochSeconds = BigInt(Math.trunc(utcMilliseconds / 1000) - signedOffsetMinutes * 60)
  const nanoseconds = BigInt((fraction + '000000000').slice(0, 9))
  return epochSeconds * 1000000000n + nanoseconds
}

function assertIdentifier(value, path) {
  if (typeof value !== 'string' || !/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(value)) {
    throw new Error(`${path} is not an llmgov identifier`)
  }
}

function assertObjectKeys(value, expected, path) {
  if (!isPlainObject(value)) throw new Error(`${path} must be an object`)
  const actual = Object.keys(value).sort()
  const wanted = [...expected].sort()
  if (actual.length !== wanted.length || actual.some((key, index) => key !== wanted[index])) {
    throw new Error(`${path} must contain exactly [${wanted.join(', ')}]`)
  }
}

function assertDigestClaim(claimed, computed, label) {
  if (!digestEqual(claimed, computed)) {
    throw new Error(`${label} digest mismatch: claimed ${claimed.value}, computed ${computed.value}`)
  }
}

function digestEqual(left, right) {
  return left.algorithm === right.algorithm && left.value === right.value
}

function hashJcs(value) {
  return {
    algorithm: 'sha256',
    value: createHash('sha256').update(canonicalizeJcs(value)).digest('hex'),
  }
}

function sha256Placeholder() {
  return { algorithm: 'sha256', value: '0'.repeat(64) }
}

function referenceToken(item) {
  return canonicalizeJcs(item).toString('hex')
}

function maybeDigest(value) {
  try {
    return normalizeSha256(value, '$record.digest')
  } catch {
    return undefined
  }
}

function diagnostic(diagnostics, code, severity, detail, optional = {}) {
  diagnostics.push({ code, severity, ...optional, detail })
}

function clone(value) {
  return structuredClone(value)
}

function isPlainObject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

async function main(argv) {
  const [command, firstFilename, secondFilename] = argv
  if (!command || !firstFilename) {
    throw new Error('usage: audit-v1.mjs plan BUNDLE | evaluate BUNDLE EVIDENCE | compute-receipt FILE | compute-grant FILE | compute-assessment FILE')
  }
  const first = JSON.parse(await readFile(firstFilename, 'utf8'))
  if (command === 'plan') {
    const obligations = generateAuditObligations(first)
    process.stdout.write(`${JSON.stringify({ protocol: AUDIT_PROTOCOL, obligations }, null, 2)}\n`)
    return
  }
  if (command === 'evaluate') {
    if (!secondFilename) throw new Error('evaluate requires BUNDLE and EVIDENCE files')
    const evidence = JSON.parse(await readFile(secondFilename, 'utf8'))
    process.stdout.write(`${JSON.stringify(evaluateGovernance(first, evidence), null, 2)}\n`)
    return
  }
  if (command === 'compute-receipt') {
    process.stdout.write(`${JSON.stringify(computeReceiptDigest(first), null, 2)}\n`)
    return
  }
  if (command === 'compute-grant') {
    process.stdout.write(`${JSON.stringify(computeGrantDigest(first), null, 2)}\n`)
    return
  }
  if (command === 'compute-assessment') {
    process.stdout.write(`${JSON.stringify(computeAssessmentDigest(first), null, 2)}\n`)
    return
  }
  throw new Error(`unknown command: ${command}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    process.stderr.write(`${error.message}\n`)
    process.exitCode = 1
  })
}

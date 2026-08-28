import assert from 'node:assert/strict'
import test from 'node:test'

import {
  classifyDecisionAttempt,
  classifyReviewOutputs,
  deriveAmbiguousComplete,
  deriveDecided,
  deriveReceiptEligible,
  findEligibleRequestAttempt,
  isPermittedAttemptWriteTransition,
  isPermittedReviewTransition,
} from '../scripts/adr-lifecycle-v1.mjs'

const pass = Object.freeze({ status: 'pass' })
const fail = Object.freeze({ status: 'fail' })
const absent = Object.freeze({ presence: 'absent' })
const declaration = Object.freeze({ attempt_id: 'attempt-001', expected_mode: '100644' })
const reviewDeclarations = Object.freeze({
  body: { expected_mode: '100644' },
  report: { expected_mode: '100644' },
  attestation: { expected_mode: '100644' },
})

test('classifies all four closed review-output states', () => {
  assert.equal(review({ body: absent, report: absent, attestation: absent }).state, 'REVIEW_UNUSED')
  assert.equal(review({ body: body(), report: absent, attestation: absent }).state, 'REVIEW_BODY')
  assert.equal(
    review({ body: body(), report: report(), attestation: absent }, { report: pass }).state,
    'REVIEW_REPORTED',
  )
  assert.equal(
    review(
      { body: body(), report: report(), attestation: attestation() },
      { report: pass, attestation: pass },
    ).state,
    'REVIEW_ATTESTED',
  )
})

test('fails closed on partial review combinations and unknown binding validation', () => {
  assert.equal(review({ body: absent, report: report(), attestation: absent }).state, 'INVALID')
  const unknown = review({ body: body(), report: report(), attestation: absent })
  assert.equal(unknown.state, 'INVALID')
  assert.equal(unknown.diagnostics[0].code, 'LIFE_VALIDATION_UNKNOWN')
  const failed = review(
    { body: body(), report: report(), attestation: attestation() },
    { report: pass, attestation: fail },
  )
  assert.equal(failed.state, 'INVALID')
  assert.equal(failed.diagnostics.some((item) => item.code === 'LIFE_VALIDATION_FAILED'), true)

  const missingDeclaration = classifyReviewOutputs(
    { body: undefined, report: reviewDeclarations.report, attestation: reviewDeclarations.attestation },
    { body: absent, report: absent, attestation: absent },
  )
  assert.equal(missingDeclaration.state, 'INVALID')
  assert.equal(missingDeclaration.diagnostics[0].code, 'LIFE_EXPECTED_MODE_MISSING')
})

test('fails closed on review mode, kind, profile, and raw validation errors', () => {
  const wrongMode = review({ body: body({ mode: '100755' }), report: absent, attestation: absent })
  assert.equal(wrongMode.diagnostics[0].code, 'LIFE_MODE_MISMATCH')
  const wrongKind = review({ body: body({ kind: 'symlink' }), report: absent, attestation: absent })
  assert.equal(wrongKind.diagnostics[0].code, 'LIFE_ARTIFACT_KIND_INVALID')
  const wrongSchema = review(
    { body: body(), report: report({ schema: 'llmgov.review-report/v1' }), attestation: absent },
    { report: pass },
  )
  assert.equal(wrongSchema.diagnostics.some((item) => item.code === 'LIFE_RECORD_SCHEMA_MISMATCH'), true)
  const unknown = review({ body: body({ validation: undefined }), report: absent, attestation: absent })
  assert.equal(unknown.diagnostics[0].code, 'LIFE_VALIDATION_UNKNOWN')
})

test('classifies all decision-attempt raw states', () => {
  assert.equal(attempt({ request: absent, assessment: absent, receipt: absent }).state, 'UNUSED')
  assert.equal(attempt({ request: request(), assessment: absent, receipt: absent }).state, 'REQUESTED')
  assert.equal(
    attempt({ request: request(), assessment: assessment('AMBIGUOUS'), receipt: absent }).state,
    'AMBIGUOUS',
  )
  assert.equal(
    attempt({ request: request(), assessment: assessment('OK'), receipt: absent }).state,
    'ASSESSED',
  )
  assert.equal(
    attempt({ request: request(), assessment: assessment('DENY'), receipt: receipt('DENY') }).state,
    'RECEIPT_RECORDED',
  )
})

test('classifies invalid attempt presence and result combinations as INVALID', () => {
  assert.equal(attempt({ request: absent, assessment: assessment('OK'), receipt: absent }).state, 'INVALID')
  const mismatch = attempt({ request: request(), assessment: assessment('OK'), receipt: receipt('DENY') })
  assert.equal(mismatch.state, 'INVALID')
  assert.equal(mismatch.diagnostics[0].code, 'LIFE_ASSESSMENT_RECEIPT_MISMATCH')
  const ambiguousReceipt = attempt({
    request: request(),
    assessment: assessment('AMBIGUOUS'),
    receipt: receipt('OK'),
  })
  assert.equal(ambiguousReceipt.state, 'INVALID')
})

test('requires explicit local validation, exact mode, schema, and attempt ID', () => {
  const unknown = attempt({
    request: request({ validation: undefined }),
    assessment: absent,
    receipt: absent,
  })
  assert.equal(unknown.state, 'INVALID')
  assert.equal(unknown.diagnostics[0].code, 'LIFE_VALIDATION_UNKNOWN')

  const wrongAttempt = attempt({
    request: request({ attempt_id: 'attempt-002' }),
    assessment: absent,
    receipt: absent,
  })
  assert.equal(wrongAttempt.diagnostics.some((item) => item.code === 'LIFE_ATTEMPT_ID_MISMATCH'), true)

  assert.equal(
    classifyDecisionAttempt(
      { attempt_id: 'attempt-001' },
      { request: absent, assessment: absent, receipt: absent },
    ).state,
    'INVALID',
  )
})

test('constructively derives each conclusion without accepting it as an input', () => {
  const prefix = { raw_state: 'AMBIGUOUS', ambiguous_validation: pass }
  const unused = { raw_state: 'UNUSED' }

  assert.deepEqual(
    deriveAmbiguousComplete([prefix, { raw_state: 'AMBIGUOUS' }, unused], 1, pass),
    { conclusion: 'AMBIGUOUS_COMPLETE', derived: true, diagnostics: [] },
  )
  assert.deepEqual(
    deriveReceiptEligible([prefix, { raw_state: 'ASSESSED' }, unused], 1, pass),
    { conclusion: 'RECEIPT_ELIGIBLE', derived: true, diagnostics: [] },
  )
  assert.deepEqual(
    deriveDecided([prefix, { raw_state: 'RECEIPT_RECORDED' }, unused], 1, pass),
    { conclusion: 'DECIDED', derived: true, diagnostics: [] },
  )
})

test('never derives from failed, unknown, wrong-current, prior, or later state', () => {
  const valid = [{ raw_state: 'AMBIGUOUS', ambiguous_validation: pass }, { raw_state: 'ASSESSED' }]
  assert.equal(deriveReceiptEligible(valid, 1, fail).derived, false)
  assert.equal(deriveReceiptEligible(valid, 1, undefined).derived, false)
  assert.equal(deriveDecided(valid, 1, pass).derived, false)
  assert.equal(
    deriveReceiptEligible([{ raw_state: 'AMBIGUOUS' }, { raw_state: 'ASSESSED' }], 1, pass).derived,
    false,
  )
  assert.equal(
    deriveReceiptEligible(
      [{ raw_state: 'ASSESSED' }, { raw_state: 'REQUESTED' }],
      0,
      pass,
    ).derived,
    false,
  )
})

test('finds only the first UNUSED attempt after ambiguous completions', () => {
  const sequence = [
    { raw_state: 'AMBIGUOUS', ambiguous_validation: pass },
    { raw_state: 'UNUSED' },
    { raw_state: 'UNUSED' },
  ]
  assert.deepEqual(findEligibleRequestAttempt(sequence, pass), {
    eligible_index: 1,
    diagnostics: [],
  })
  assert.equal(findEligibleRequestAttempt(sequence, undefined).eligible_index, null)
  assert.equal(
    findEligibleRequestAttempt(
      [{ raw_state: 'AMBIGUOUS' }, { raw_state: 'UNUSED' }],
      pass,
    ).eligible_index,
    null,
  )
  assert.equal(
    findEligibleRequestAttempt(
      [{ raw_state: 'AMBIGUOUS', ambiguous_complete: true }, { raw_state: 'UNUSED' }],
      pass,
    ).eligible_index,
    null,
  )
  assert.equal(
    findEligibleRequestAttempt(
      [{ raw_state: 'AMBIGUOUS', ambiguous_validation: pass }],
      pass,
    ).eligible_index,
    null,
  )
})

test('permits only adjacent create-only review and attempt transitions', () => {
  assert.equal(isPermittedReviewTransition('REVIEW_UNUSED', 'REVIEW_BODY'), true)
  assert.equal(isPermittedReviewTransition('REVIEW_UNUSED', 'REVIEW_REPORTED'), false)
  assert.equal(isPermittedReviewTransition('REVIEW_ATTESTED', 'REVIEW_BODY'), false)
  assert.equal(isPermittedAttemptWriteTransition('UNUSED', 'REQUESTED'), true)
  assert.equal(isPermittedAttemptWriteTransition('REQUESTED', 'AMBIGUOUS'), true)
  assert.equal(isPermittedAttemptWriteTransition('REQUESTED', 'ASSESSED'), true)
  assert.equal(isPermittedAttemptWriteTransition('ASSESSED', 'RECEIPT_RECORDED'), true)
  assert.equal(isPermittedAttemptWriteTransition('AMBIGUOUS', 'REQUESTED'), false)
  assert.equal(isPermittedAttemptWriteTransition('UNUSED', 'RECEIPT_RECORDED'), false)
})

function review(observations, validations) {
  return classifyReviewOutputs(reviewDeclarations, observations, validations)
}

function attempt(observations) {
  return classifyDecisionAttempt(declaration, observations)
}

function body(overrides = {}) {
  return present(undefined, overrides)
}

function report(overrides = {}) {
  return present({ schema: 'llmgov.review-report/v2' }, overrides)
}

function attestation(overrides = {}) {
  return present({ schema: 'llmgov.review-persistence-attestation/v2' }, overrides)
}

function request(overrides = {}) {
  return present(
    { schema: 'llmgov.owner-decision-request/v1', attempt_id: 'attempt-001' },
    overrides,
  )
}

function assessment(result, overrides = {}) {
  return present(
    {
      schema: 'llmgov.owner-decision-assessment/v2',
      attempt_id: 'attempt-001',
      result,
    },
    overrides,
  )
}

function receipt(decision, overrides = {}) {
  return present(
    {
      schema: 'llmgov.approval-receipt/v4',
      attempt_id: 'attempt-001',
      decision,
    },
    overrides,
  )
}

function present(value, overrides) {
  const result = {
    presence: 'present',
    kind: 'regular-file',
    mode: '100644',
    validation: pass,
    value,
    ...overrides,
  }
  if (overrides && Object.prototype.hasOwnProperty.call(overrides, 'schema')) {
    result.value = { ...value, schema: overrides.schema }
    delete result.schema
  }
  if (overrides && Object.prototype.hasOwnProperty.call(overrides, 'attempt_id')) {
    result.value = { ...value, attempt_id: overrides.attempt_id }
    delete result.attempt_id
  }
  return result
}

export const REVIEW_OUTPUT_STATES = Object.freeze([
  'REVIEW_UNUSED',
  'REVIEW_BODY',
  'REVIEW_REPORTED',
  'REVIEW_ATTESTED',
  'INVALID',
])

export const ATTEMPT_RAW_STATES = Object.freeze([
  'UNUSED',
  'REQUESTED',
  'AMBIGUOUS',
  'ASSESSED',
  'RECEIPT_RECORDED',
  'INVALID',
])

export const DERIVED_CONCLUSIONS = Object.freeze([
  'AMBIGUOUS_COMPLETE',
  'RECEIPT_ELIGIBLE',
  'DECIDED',
])

const REVIEW_TRANSITIONS = new Set([
  'REVIEW_UNUSED->REVIEW_BODY',
  'REVIEW_BODY->REVIEW_REPORTED',
  'REVIEW_REPORTED->REVIEW_ATTESTED',
])

const ATTEMPT_WRITE_TRANSITIONS = new Set([
  'UNUSED->REQUESTED',
  'REQUESTED->AMBIGUOUS',
  'REQUESTED->ASSESSED',
  'ASSESSED->RECEIPT_RECORDED',
])

/**
 * Classify the three predeclared review outputs. A present artifact must carry
 * an explicit successful raw/schema validation. REVIEW_REPORTED and
 * REVIEW_ATTESTED additionally require explicit successful binding checks.
 */
export function classifyReviewOutputs(declarations, observations, validations = {}) {
  const body = inspectArtifact('review-body', declarations?.body, observations?.body)
  const report = inspectArtifact('review-report', declarations?.report, observations?.report, {
    schema: 'llmgov.review-report/v2',
  })
  const attestation = inspectArtifact(
    'review-attestation',
    declarations?.attestation,
    observations?.attestation,
    { schema: 'llmgov.review-persistence-attestation/v2' },
  )
  const diagnostics = [...body.diagnostics, ...report.diagnostics, ...attestation.diagnostics]
  if (diagnostics.length > 0) return classified('INVALID', diagnostics)

  const presence = [body, report, attestation].map((item) => item.status === 'valid')
  if (same(presence, [false, false, false])) return classified('REVIEW_UNUSED')
  if (same(presence, [true, false, false])) return classified('REVIEW_BODY')
  if (same(presence, [true, true, false])) {
    const reportBinding = requireValidation('review-report-binding', validations.report)
    return reportBinding.diagnostics.length === 0
      ? classified('REVIEW_REPORTED')
      : classified('INVALID', reportBinding.diagnostics)
  }
  if (same(presence, [true, true, true])) {
    const reportBinding = requireValidation('review-report-binding', validations.report)
    const attestationBinding = requireValidation(
      'review-attestation-binding',
      validations.attestation,
    )
    const bindingDiagnostics = [
      ...reportBinding.diagnostics,
      ...attestationBinding.diagnostics,
    ]
    return bindingDiagnostics.length === 0
      ? classified('REVIEW_ATTESTED')
      : classified('INVALID', bindingDiagnostics)
  }
  return classified('INVALID', [
    diagnostic(
      'LIFE_REVIEW_PRESENCE_COMBINATION',
      'review-outputs',
      'review output presence does not match a closed state',
      { actual: presence },
    ),
  ])
}

/**
 * Classify one decision attempt from raw presence and local record validity.
 * Cross-record and source-root checks deliberately do not enter raw state.
 */
export function classifyDecisionAttempt(declaration, observations) {
  const attemptId = declaration?.attempt_id
  if (typeof attemptId !== 'string' || attemptId.length === 0) {
    return classified('INVALID', [
      diagnostic(
        'LIFE_ATTEMPT_DECLARATION_INVALID',
        'attempt',
        'attempt declaration must contain a non-empty attempt ID',
      ),
    ])
  }
  if (!['100644', '100755'].includes(declaration.expected_mode)) {
    return classified('INVALID', [
      diagnostic(
        'LIFE_ATTEMPT_DECLARATION_INVALID',
        attemptId,
        'attempt declaration must contain a valid expected mode',
        { actual: declaration.expected_mode },
      ),
    ])
  }
  const request = inspectArtifact('request', declaration, observations?.request, {
    schema: 'llmgov.owner-decision-request/v1',
    attemptId,
  })
  const assessment = inspectArtifact('assessment', declaration, observations?.assessment, {
    schema: 'llmgov.owner-decision-assessment/v2',
    attemptId,
  })
  const receipt = inspectArtifact('receipt', declaration, observations?.receipt, {
    schema: 'llmgov.approval-receipt/v4',
    attemptId,
  })
  const diagnostics = [...request.diagnostics, ...assessment.diagnostics, ...receipt.diagnostics]
  if (diagnostics.length > 0) return classified('INVALID', diagnostics)

  const presence = [request, assessment, receipt].map((item) => item.status === 'valid')
  if (same(presence, [false, false, false])) return classified('UNUSED')
  if (same(presence, [true, false, false])) return classified('REQUESTED')
  if (same(presence, [true, true, false])) {
    const result = assessment.value.result
    if (result === 'AMBIGUOUS') return classified('AMBIGUOUS')
    if (result === 'OK' || result === 'DENY') return classified('ASSESSED')
    return classified('INVALID', [
      diagnostic('LIFE_ASSESSMENT_RESULT_INVALID', 'assessment', 'invalid assessment result', {
        actual: result,
      }),
    ])
  }
  if (same(presence, [true, true, true])) {
    const result = assessment.value.result
    const decision = receipt.value.decision
    if ((result === 'OK' || result === 'DENY') && result === decision) {
      return classified('RECEIPT_RECORDED')
    }
    return classified('INVALID', [
      diagnostic(
        'LIFE_ASSESSMENT_RECEIPT_MISMATCH',
        'receipt',
        'assessment result and receipt decision must be the same OK or DENY',
        { expected: result, actual: decision },
      ),
    ])
  }
  return classified('INVALID', [
    diagnostic(
      'LIFE_ATTEMPT_PRESENCE_COMBINATION',
      attemptId ?? 'attempt',
      'attempt artifact presence does not match a raw state',
      { actual: presence },
    ),
  ])
}

export function deriveAmbiguousComplete(attempts, currentIndex, validation) {
  return deriveConclusion(
    'AMBIGUOUS_COMPLETE',
    'AMBIGUOUS',
    attempts,
    currentIndex,
    validation,
  )
}

export function deriveReceiptEligible(attempts, currentIndex, validation) {
  return deriveConclusion(
    'RECEIPT_ELIGIBLE',
    'ASSESSED',
    attempts,
    currentIndex,
    validation,
  )
}

export function deriveDecided(attempts, currentIndex, validation) {
  return deriveConclusion(
    'DECIDED',
    'RECEIPT_RECORDED',
    attempts,
    currentIndex,
    validation,
  )
}

/**
 * Find the only attempt that may receive a new request. Earlier attempts must
 * have raw AMBIGUOUS plus an explicit successful replay validation; all
 * remaining attempts must be raw UNUSED. The common validation result must be
 * an explicit pass. A self-claimed derived conclusion is not an input.
 */
export function findEligibleRequestAttempt(attempts, commonValidation) {
  const diagnostics = requireValidation('common-pre-decision', commonValidation).diagnostics
  if (!Array.isArray(attempts) || attempts.length === 0) {
    diagnostics.push(
      diagnostic('LIFE_ATTEMPT_SEQUENCE_REQUIRED', 'attempts', 'attempt sequence is required'),
    )
    return { eligible_index: null, diagnostics }
  }

  let eligibleIndex = null
  for (let index = 0; index < attempts.length; index += 1) {
    const entry = attempts[index]
    if (eligibleIndex === null && isAmbiguousComplete(entry)) continue
    if (eligibleIndex === null && rawState(entry) === 'UNUSED') {
      eligibleIndex = index
      continue
    }
    if (eligibleIndex !== null && rawState(entry) === 'UNUSED') continue
    diagnostics.push(
      diagnostic(
        eligibleIndex === null ? 'LIFE_PRIOR_NOT_AMBIGUOUS_COMPLETE' : 'LIFE_LATER_NOT_UNUSED',
        `attempts[${index}]`,
        eligibleIndex === null
          ? 'attempt before the eligible request is not AMBIGUOUS_COMPLETE'
          : 'attempt after the eligible request is not UNUSED',
        { actual: rawState(entry) },
      ),
    )
  }
  if (eligibleIndex === null) {
    diagnostics.push(
      diagnostic('LIFE_ATTEMPTS_EXHAUSTED', 'attempts', 'all declared attempts are exhausted'),
    )
  }
  return { eligible_index: diagnostics.length === 0 ? eligibleIndex : null, diagnostics }
}

export function isPermittedReviewTransition(from, to) {
  return REVIEW_TRANSITIONS.has(`${from}->${to}`)
}

export function isPermittedAttemptWriteTransition(from, to) {
  return ATTEMPT_WRITE_TRANSITIONS.has(`${from}->${to}`)
}

function deriveConclusion(conclusion, requiredCurrentState, attempts, currentIndex, validation) {
  const diagnostics = []
  if (!Array.isArray(attempts) || !Number.isInteger(currentIndex) || currentIndex < 0 || currentIndex >= attempts.length) {
    return {
      conclusion: null,
      derived: false,
      diagnostics: [
        diagnostic('LIFE_CURRENT_ATTEMPT_INVALID', 'attempts', 'current attempt index is invalid', {
          actual: currentIndex,
        }),
      ],
    }
  }
  for (let index = 0; index < currentIndex; index += 1) {
    if (!isAmbiguousComplete(attempts[index])) {
      diagnostics.push(
        diagnostic(
          'LIFE_PRIOR_NOT_AMBIGUOUS_COMPLETE',
          `attempts[${index}]`,
          'earlier attempt must be AMBIGUOUS_COMPLETE',
          { actual: rawState(attempts[index]) },
        ),
      )
    }
  }
  if (rawState(attempts[currentIndex]) !== requiredCurrentState) {
    diagnostics.push(
      diagnostic(
        'LIFE_CURRENT_RAW_STATE_MISMATCH',
        `attempts[${currentIndex}]`,
        `current raw state must be ${requiredCurrentState}`,
        { expected: requiredCurrentState, actual: rawState(attempts[currentIndex]) },
      ),
    )
  }
  for (let index = currentIndex + 1; index < attempts.length; index += 1) {
    if (rawState(attempts[index]) !== 'UNUSED') {
      diagnostics.push(
        diagnostic(
          'LIFE_LATER_NOT_UNUSED',
          `attempts[${index}]`,
          'later attempt must be UNUSED',
          { expected: 'UNUSED', actual: rawState(attempts[index]) },
        ),
      )
    }
  }
  diagnostics.push(...requireValidation(conclusion.toLowerCase(), validation).diagnostics)
  return {
    conclusion: diagnostics.length === 0 ? conclusion : null,
    derived: diagnostics.length === 0,
    diagnostics,
  }
}

function inspectArtifact(name, declaration, observation, { schema = null, attemptId = null } = {}) {
  if (!observation || !['absent', 'present'].includes(observation.presence)) {
    return invalidArtifact(
      diagnostic('LIFE_ARTIFACT_PRESENCE_UNKNOWN', name, 'artifact presence is missing or unknown'),
    )
  }
  const diagnostics = []
  if (!declaration || !['100644', '100755'].includes(declaration.expected_mode)) {
    diagnostics.push(
      diagnostic('LIFE_EXPECTED_MODE_MISSING', name, 'valid expected mode declaration is missing'),
    )
  }
  if (observation.presence === 'absent') {
    return diagnostics.length === 0
      ? { status: 'absent', diagnostics: [] }
      : invalidArtifact(...diagnostics)
  }
  if (observation.kind !== 'regular-file') {
    diagnostics.push(
      diagnostic('LIFE_ARTIFACT_KIND_INVALID', name, 'present artifact is not a regular file', {
        expected: 'regular-file',
        actual: observation.kind,
      }),
    )
  }
  if (diagnostics.length === 0 && observation.mode !== declaration.expected_mode) {
    diagnostics.push(
      diagnostic('LIFE_MODE_MISMATCH', name, 'artifact mode does not match declaration', {
        expected: declaration.expected_mode,
        actual: observation.mode,
      }),
    )
  }
  diagnostics.push(...requireValidation(`${name}-raw-schema`, observation.validation).diagnostics)
  if (schema) {
    if (observation.value === null || typeof observation.value !== 'object' || Array.isArray(observation.value)) {
      diagnostics.push(
        diagnostic('LIFE_RECORD_VALUE_MISSING', name, 'validated record object is missing'),
      )
    } else {
      if (observation.value.schema !== schema) {
        diagnostics.push(
          diagnostic('LIFE_RECORD_SCHEMA_MISMATCH', name, 'record schema does not match', {
            expected: schema,
            actual: observation.value.schema,
          }),
        )
      }
      if (attemptId !== null && observation.value.attempt_id !== attemptId) {
        diagnostics.push(
          diagnostic('LIFE_ATTEMPT_ID_MISMATCH', name, 'record attempt ID does not match', {
            expected: attemptId,
            actual: observation.value.attempt_id,
          }),
        )
      }
    }
  }
  return diagnostics.length === 0
    ? { status: 'valid', value: observation.value, diagnostics: [] }
    : invalidArtifact(...diagnostics)
}

function requireValidation(subject, validation) {
  if (validation?.status === 'pass') return { diagnostics: [] }
  const status = validation?.status ?? 'unknown'
  return {
    diagnostics: [
      diagnostic(
        status === 'fail' ? 'LIFE_VALIDATION_FAILED' : 'LIFE_VALIDATION_UNKNOWN',
        subject,
        status === 'fail' ? 'required validation failed' : 'required validation is unavailable',
        { actual: status, causes: validation?.diagnostics ?? [] },
      ),
    ],
  }
}

function rawState(entry) {
  return entry?.raw_state ?? entry?.state ?? null
}

function isAmbiguousComplete(entry) {
  return rawState(entry) === 'AMBIGUOUS' && entry?.ambiguous_validation?.status === 'pass'
}

function classified(state, diagnostics = []) {
  return { state, diagnostics }
}

function invalidArtifact(...diagnostics) {
  return { status: 'invalid', diagnostics }
}

function diagnostic(code, subject, message, data = {}) {
  return { code, subject, message, ...data }
}

function same(left, right) {
  return left.length === right.length && left.every((value, index) => value === right[index])
}

import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  buildAuditReceipt,
  buildExceptionAssessment,
  buildExceptionGrant,
  evaluateGovernance,
  generateAuditObligations,
} from '../scripts/audit-v1.mjs'
import { computeBundleDigest, computeRuleRevision } from '../scripts/canonical-v1.mjs'

const multipleParents = await fixture('fixtures/schema/v1/valid-multiple-parents.json')
const unlinkedCandidate = await fixture('fixtures/schema/v1/valid-unlinked-candidate.json')
const multipleParentsEvidence = await fixture(
  'fixtures/audit/v1/valid-multiple-parents-evidence.json',
)
const unlinkedEvidence = await fixture(
  'fixtures/audit/v1/valid-unlinked-not-applicable-evidence.json',
)
const invalidCoverageEvidence = await fixture(
  'fixtures/audit/v1/invalid-coverage-pass-evidence.json',
)

const CHECKED_AT = '2026-08-26T12:00:00+09:00'
const EVALUATED_AT = '2026-08-26T13:00:00+09:00'

test('generates exact ancestor and disconnected-candidate obligations', () => {
  const inherited = generateAuditObligations(multipleParents)
  assert.deepEqual(
    inherited.map((item) => [item.kind, item.upper.key.name, item.obligation_digest.value]),
    [
      ['compatibility', 'SECURITY_BASELINE', '03470f23c2538a7c51762c84cbfeae9fb3758517a4fd4282e3796a9fcae71dfa'],
      ['scope_containment', 'SECURITY_BASELINE', '191fa315c985ceb7d09431b4a32de950022f756918e9bfc1b8bd2be277419cbf'],
      ['scope_containment', 'OPERATIONS_BASELINE', '6adc9143e23c80f7339ce3fa87f3b9af62923fe49bc1db517b1cb28616e5f4b7'],
      ['compatibility', 'OPERATIONS_BASELINE', 'a9995f7ae5de7439847024351c49767edced2cb5d16a6844f3269786445ebccd'],
    ],
  )

  const coverage = generateAuditObligations(unlinkedCandidate)
  assert.equal(coverage.length, 1)
  assert.equal(coverage[0].kind, 'relation_coverage')
  assert.equal(coverage[0].upper.key.name, 'POTENTIAL_BASELINE')
  assert.equal(
    coverage[0].obligation_digest.value,
    '2a2ccfaf2c8e1b795ed2807a6128850257e450ebc3cfdd86427e066cb32b87a3',
  )
})

test('verifies fixed evidence fixtures and their exact receipt digests', () => {
  assert.equal(evaluateGovernance(multipleParents, multipleParentsEvidence).status, 'conformant')
  assert.equal(evaluateGovernance(unlinkedCandidate, unlinkedEvidence).status, 'conformant')
  assert.equal(evaluateGovernance(unlinkedCandidate, invalidCoverageEvidence).status, 'invalid')
})

test('reduces a complete inherited audit to conformant', () => {
  const obligations = generateAuditObligations(multipleParents)
  const receipts = obligations.map((obligation) => receipt(obligation, 'pass'))
  const state = evaluateGovernance(multipleParents, evidenceSet(multipleParents, receipts))
  assert.equal(state.status, 'conformant')
  assert.equal(state.complete, true)
  assert.deepEqual(state.counts, {
    total: 4,
    pass: 4,
    fail: 0,
    unknown: 0,
    excepted: 0,
    not_applicable: 0,
    missing: 0,
  })
})

test('requires not_applicable, fail, or unknown for relationship coverage', () => {
  const [obligation] = generateAuditObligations(unlinkedCandidate)

  const accepted = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [receipt(obligation, 'not_applicable')]),
  )
  assert.equal(accepted.status, 'conformant')
  assert.equal(accepted.counts.not_applicable, 1)

  const omitted = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [receipt(obligation, 'fail')]),
  )
  assert.equal(omitted.status, 'nonconformant')
  assert.equal(omitted.complete, true)

  const invalid = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [receipt(obligation, 'pass')]),
  )
  assert.equal(invalid.status, 'invalid')
  assert.equal(invalid.complete, false)
  assert(invalid.diagnostics.some((item) => item.code === 'OUTCOME_KIND_MISMATCH'))
})

test('never treats missing or unknown logical evidence as success', () => {
  const [obligation] = generateAuditObligations(unlinkedCandidate)
  const missing = evaluateGovernance(unlinkedCandidate, evidenceSet(unlinkedCandidate))
  assert.equal(missing.status, 'unknown')
  assert.equal(missing.counts.missing, 1)

  const unresolved = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [receipt(obligation, 'unknown')]),
  )
  assert.equal(unresolved.status, 'unknown')
  assert.equal(unresolved.counts.unknown, 1)
})

test('reports another bundle generation as stale and does not reuse it', () => {
  const [obligation] = generateAuditObligations(unlinkedCandidate)
  const stale = buildAuditReceipt({
    ...receiptFields(obligation, 'not_applicable'),
    bundle_digest: multipleParents.bundle_digest,
  })
  const state = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [stale]),
  )
  assert.equal(state.status, 'unknown')
  assert.equal(state.counts.missing, 1)
  assert.equal(state.stale_records.receipts, 1)

  const corruptStale = structuredClone(stale)
  corruptStale.receipt_digest.value = '0'.repeat(64)
  const corruptState = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [corruptStale]),
  )
  assert.equal(corruptState.status, 'invalid')
  assert.equal(corruptState.stale_records.receipts, 0)
})

test('fails closed on duplicate or digest-corrupt current receipts', () => {
  const [obligation] = generateAuditObligations(unlinkedCandidate)
  const first = receipt(obligation, 'not_applicable')
  const duplicate = receipt(obligation, 'fail')
  const ambiguous = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [first, duplicate]),
  )
  assert.equal(ambiguous.status, 'invalid')
  assert(ambiguous.diagnostics.some((item) => item.code === 'DUPLICATE_CURRENT_RECEIPT'))

  const corrupt = structuredClone(first)
  corrupt.receipt_digest.value = '0'.repeat(64)
  const invalid = evaluateGovernance(
    unlinkedCandidate,
    evidenceSet(unlinkedCandidate, [corrupt]),
  )
  assert.equal(invalid.status, 'invalid')
  assert(invalid.diagnostics.some((item) => item.code === 'INVALID_RECEIPT'))
})

test('requires a non-waivable aggregate assessment before accepting an exception', () => {
  const bundle = bundleWithAllowedSecurityException()
  const obligations = generateAuditObligations(bundle)
  const exceptionObligation = obligations.find(
    (item) => item.kind === 'compatibility' && item.upper.key.name === 'SECURITY_BASELINE',
  )
  const grant = exceptionGrant(exceptionObligation)
  const receipts = obligations.map((obligation) =>
    obligation.obligation_digest.value === exceptionObligation.obligation_digest.value
      ? receipt(obligation, 'excepted', grant.grant_digest)
      : receipt(obligation, 'pass'),
  )
  const unassessed = evaluateGovernance(bundle, evidenceSet(bundle, receipts, [grant]))
  assert.equal(unassessed.status, 'unknown')
  assert.equal(unassessed.complete, false)
  assert.equal(unassessed.exception_assessments.missing, 1)

  const earlyAssessment = exceptionAssessment(
    [{ obligation: exceptionObligation, grant }],
    'pass',
    undefined,
    '2026-08-26T11:00:00+09:00',
  )
  const earlyState = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, [grant], [earlyAssessment]),
  )
  assert.equal(earlyState.status, 'unknown')
  assert.equal(earlyState.stale_records.exception_assessments, 1)

  const assessment = exceptionAssessment(
    [{ obligation: exceptionObligation, grant }],
    'pass',
  )
  const state = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, [grant], [assessment]),
  )
  assert.equal(state.status, 'accepted_with_exceptions')
  assert.equal(state.complete, true)
  assert.equal(state.counts.excepted, 1)
  assert.equal(state.exception_assessments.pass, 1)
})

test('aggregate assessment fail or unknown cannot be excepted', () => {
  const bundle = bundleWithAllowedSecurityException()
  const obligations = generateAuditObligations(bundle)
  const exceptionObligation = obligations.find(
    (item) => item.kind === 'compatibility' && item.upper.key.name === 'SECURITY_BASELINE',
  )
  const grant = exceptionGrant(exceptionObligation)
  const receipts = obligations.map((obligation) =>
    obligation.obligation_digest.value === exceptionObligation.obligation_digest.value
      ? receipt(obligation, 'excepted', grant.grant_digest)
      : receipt(obligation, 'pass'),
  )

  const rejected = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, [grant], [
      exceptionAssessment([{ obligation: exceptionObligation, grant }], 'fail'),
    ]),
  )
  assert.equal(rejected.status, 'nonconformant')
  assert.equal(rejected.exception_assessments.fail, 1)

  const unresolved = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, [grant], [
      exceptionAssessment([{ obligation: exceptionObligation, grant }], 'unknown'),
    ]),
  )
  assert.equal(unresolved.status, 'unknown')
  assert.equal(unresolved.complete, false)
})

test('aggregates every exercised grant for the same upper across lower rules', () => {
  const bundle = bundleWithTwoLowerExceptions()
  const obligations = generateAuditObligations(bundle)
  const exceptionObligations = obligations.filter(
    (item) => item.kind === 'compatibility' && item.upper.key.name === 'SECURITY_BASELINE',
  )
  assert.equal(exceptionObligations.length, 2)
  const entries = exceptionObligations.map((obligation) => ({
    obligation,
    grant: exceptionGrant(obligation),
  }))
  const grantByObligation = new Map(
    entries.map((entry) => [entry.obligation.obligation_digest.value, entry.grant]),
  )
  const receipts = obligations.map((obligation) => {
    const grant = grantByObligation.get(obligation.obligation_digest.value)
    if (grant) return receipt(obligation, 'excepted', grant.grant_digest)
    if (obligation.kind === 'relation_coverage') return receipt(obligation, 'not_applicable')
    return receipt(obligation, 'pass')
  })
  const grants = entries.map((entry) => entry.grant)

  const orderedAssessment = exceptionAssessment(entries, 'pass')
  const reversedAssessment = exceptionAssessment(entries, 'pass', [
    ...grants.map((grant) => grant.grant_digest).reverse(),
  ])
  assert.deepEqual(reversedAssessment.assessment_digest, orderedAssessment.assessment_digest)
  assert.throws(
    () => exceptionAssessment(entries, 'pass', [grants[0].grant_digest, grants[0].grant_digest]),
    /duplicate digest/,
  )
  const duplicateState = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, grants, [orderedAssessment, reversedAssessment]),
  )
  assert.equal(duplicateState.status, 'invalid')
  assert(
    duplicateState.diagnostics.some(
      (item) => item.code === 'DUPLICATE_CURRENT_ASSESSMENT_RECORD',
    ),
  )

  const partial = exceptionAssessment(entries, 'pass', [entries[0].grant.grant_digest])
  const partialState = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, grants, [partial]),
  )
  assert.equal(partialState.status, 'unknown')
  assert.equal(partialState.exception_assessments.missing, 1)
  assert.equal(partialState.stale_records.exception_assessments, 1)

  const excessive = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, grants, [exceptionAssessment(entries, 'fail')]),
  )
  assert.equal(excessive.status, 'nonconformant')
  assert.equal(excessive.exception_assessments.fail, 1)

  const bounded = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, grants, [orderedAssessment]),
  )
  assert.equal(bounded.status, 'accepted_with_exceptions')
  assert.equal(bounded.exception_assessments.required, 1)
  assert.equal(bounded.exception_assessments.pass, 1)
})

test('an upper deny policy makes an attempted exception nonconformant', () => {
  const obligations = generateAuditObligations(multipleParents)
  const exceptionObligation = obligations.find((item) => item.kind === 'compatibility')
  const grant = exceptionGrant(exceptionObligation)
  const receipts = obligations.map((obligation) =>
    obligation.obligation_digest.value === exceptionObligation.obligation_digest.value
      ? receipt(obligation, 'excepted', grant.grant_digest)
      : receipt(obligation, 'pass'),
  )
  const state = evaluateGovernance(
    multipleParents,
    evidenceSet(multipleParents, receipts, [grant]),
  )
  assert.equal(state.status, 'nonconformant')
  assert.equal(state.counts.fail, 1)
  assert(state.diagnostics.some((item) => item.code === 'UNUSABLE_EXCEPTION'))
})

test('an expired exception does not remain accepted', () => {
  const bundle = bundleWithAllowedSecurityException()
  const obligations = generateAuditObligations(bundle)
  const exceptionObligation = obligations.find(
    (item) => item.kind === 'compatibility' && item.upper.key.name === 'SECURITY_BASELINE',
  )
  const grant = exceptionGrant(exceptionObligation)
  const receipts = obligations.map((obligation) =>
    obligation.obligation_digest.value === exceptionObligation.obligation_digest.value
      ? receipt(obligation, 'excepted', grant.grant_digest)
      : receipt(obligation, 'pass'),
  )
  const state = evaluateGovernance(
    bundle,
    evidenceSet(bundle, receipts, [grant], [], '2026-08-27T00:00:00+09:00'),
  )
  assert.equal(state.status, 'nonconformant')
  assert(state.diagnostics.some((item) => item.code === 'UNUSABLE_EXCEPTION'))
})

test('excepted is structurally forbidden for containment obligations', () => {
  const obligations = generateAuditObligations(multipleParents)
  const containment = obligations.find((item) => item.kind === 'scope_containment')
  const grant = exceptionGrant(containment)
  const receipts = obligations.map((obligation) =>
    obligation.obligation_digest.value === containment.obligation_digest.value
      ? receipt(obligation, 'excepted', grant.grant_digest)
      : receipt(obligation, 'pass'),
  )
  const state = evaluateGovernance(
    multipleParents,
    evidenceSet(multipleParents, receipts, [grant]),
  )
  assert.equal(state.status, 'invalid')
  assert(state.diagnostics.some((item) => item.code === 'OUTCOME_KIND_MISMATCH'))
})

function receipt(obligation, outcome, exceptionGrantDigest) {
  return buildAuditReceipt(receiptFields(obligation, outcome, exceptionGrantDigest))
}

function receiptFields(obligation, outcome, exceptionGrantDigest) {
  return {
    bundle_digest: obligation.bundle_digest,
    obligation_digest: obligation.obligation_digest,
    checker: {
      profile: 'llmgov.checker.fixture/v1',
      value: { implementation: 'test-checker', version: '1.0.0' },
    },
    outcome,
    evidence: {
      profile: 'llmgov.evidence.fixture/v1',
      value: { case: `${obligation.kind}:${outcome}` },
    },
    checked_at: CHECKED_AT,
    ...(exceptionGrantDigest ? { exception_grant_digest: exceptionGrantDigest } : {}),
  }
}

function exceptionGrant(obligation) {
  return buildExceptionGrant({
    bundle_digest: obligation.bundle_digest,
    obligation_digest: obligation.obligation_digest,
    scope: {
      profile: 'llmgov.scope.opaque/v1',
      value: { service: obligation.lower.key.name, operation: 'incident-change' },
    },
    grantor: {
      profile: 'llmgov.grantor.fixture/v1',
      value: { principal: 'incident-commander' },
    },
    justification: {
      profile: 'llmgov.justification.fixture/v1',
      value: { incident: 'INC-42' },
    },
    terms: {
      profile: 'llmgov.exception.opaque/v1',
      value: { requires: 'incident-approval', approval: 'INC-42' },
    },
    issued_at: '2026-08-26T09:00:00+09:00',
    not_before: '2026-08-26T10:00:00+09:00',
    not_after: '2026-08-26T20:00:00+09:00',
  })
}

function exceptionAssessment(
  entries,
  outcome,
  grantDigests,
  checkedAt = '2026-08-26T12:30:00+09:00',
) {
  return buildExceptionAssessment({
    bundle_digest: entries[0].obligation.bundle_digest,
    upper: entries[0].obligation.upper,
    grant_digests: grantDigests ?? entries.map((entry) => entry.grant.grant_digest),
    checker: {
      profile: 'llmgov.checker.exception-impact/v1',
      value: { implementation: 'test-impact-checker', version: '1.0.0' },
    },
    outcome,
    evidence: {
      profile: 'llmgov.evidence.exception-impact/v1',
      value: {
        active_scope_fraction: outcome === 'pass' ? 0.2 : 0.95,
        historical_window: 'P30D',
        upper_retains_material_effect: outcome === 'pass',
      },
    },
    checked_at: checkedAt,
  })
}

function evidenceSet(
  bundle,
  receipts = [],
  exceptionGrants = [],
  exceptionAssessments = [],
  evaluatedAt = EVALUATED_AT,
) {
  return {
    schema: 'llmgov.audit-evidence-set/v1',
    bundle_digest: structuredClone(bundle.bundle_digest),
    evaluated_at: evaluatedAt,
    receipts,
    exception_grants: exceptionGrants,
    exception_assessments: exceptionAssessments,
  }
}

function bundleWithAllowedSecurityException() {
  const bundle = structuredClone(multipleParents)
  const authority = bundle.rules.find((item) => item.rule.key.name === 'SECURITY_BASELINE')
  authority.rule.exception_policy = {
    mode: 'allow',
    constraints: {
      profile: 'llmgov.exception.opaque/v1',
      value: { requires: 'incident-approval' },
    },
  }
  authority.revision = computeRuleRevision(authority).digest

  const lower = bundle.rules.find((item) => item.rule.key.name === 'SERVICE_POLICY')
  const authorityParent = lower.rule.parents.find(
    (item) => item.key.name === 'SECURITY_BASELINE',
  )
  authorityParent.revision = structuredClone(authority.revision)
  lower.revision = computeRuleRevision(lower).digest
  bundle.entrypoints[0].revision = structuredClone(lower.revision)
  bundle.bundle_digest = computeBundleDigest(bundle).digest
  return bundle
}

function bundleWithTwoLowerExceptions() {
  const bundle = bundleWithAllowedSecurityException()
  const firstLower = bundle.rules.find((item) => item.rule.key.name === 'SERVICE_POLICY')
  const secondLower = structuredClone(firstLower)
  secondLower.rule.key.name = 'SECOND_SERVICE_POLICY'
  secondLower.rule.scope.value.service = 'billing'
  secondLower.rule.statement.value.text =
    'Billing service changes use its reviewed release workflow.'
  secondLower.revision = computeRuleRevision(secondLower).digest
  bundle.rules.push(secondLower)
  bundle.entrypoints.push({
    key: structuredClone(secondLower.rule.key),
    revision: structuredClone(secondLower.revision),
  })
  bundle.bundle_digest = computeBundleDigest(bundle).digest
  return bundle
}

async function fixture(relativePath) {
  return JSON.parse(await readFile(new URL(relativePath, import.meta.url), 'utf8'))
}

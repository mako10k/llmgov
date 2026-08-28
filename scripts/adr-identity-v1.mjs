import { createHash } from 'node:crypto'

import { canonicalizeJcs } from './canonical-v1.mjs'

export class RecordIdentityError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'RecordIdentityError'
    this.code = code
  }
}

export const ADR_RECORD_IDENTITY_PROFILES = Object.freeze({
  proposal: profile(
    'ProposalDigest',
    'llmgov.adr-proposal-snapshot/v5',
    'llmgov.adr-proposal-digest-input/v5',
    'snapshot',
  ),
  'review-report-v1': profile(
    'ReviewReportDigest',
    'llmgov.review-report/v1',
    'llmgov.review-report-input/v1',
    'report',
  ),
  'review-report-v2': profile(
    'ReviewReportDigest',
    'llmgov.review-report/v2',
    'llmgov.review-report-input/v2',
    'report',
  ),
  'review-persistence-attestation': profile(
    'ReviewPersistenceAttestationDigest',
    'llmgov.review-persistence-attestation/v2',
    'llmgov.review-persistence-attestation-input/v2',
    'attestation',
  ),
  'owner-decision-request': profile(
    'OwnerDecisionRequestDigest',
    'llmgov.owner-decision-request/v1',
    'llmgov.owner-decision-request-input/v1',
    'request',
  ),
  'owner-decision-assessment': profile(
    'OwnerDecisionAssessmentDigest',
    'llmgov.owner-decision-assessment/v2',
    'llmgov.owner-decision-assessment-input/v2',
    'assessment',
  ),
  'approval-receipt': profile(
    'ApprovalReceiptDigest',
    'llmgov.approval-receipt/v4',
    'llmgov.approval-receipt-input/v4',
    'receipt',
  ),
  'repository-universe': profile(
    'RepositoryUniverseJcsSha256',
    'llmgov.repository-candidate-universe/v5',
    null,
    null,
  ),
})

export function computeAdrRecordIdentity(profileId, record) {
  const selected = ADR_RECORD_IDENTITY_PROFILES[profileId]
  if (!selected) {
    throw new RecordIdentityError('IDENTITY_PROFILE_UNKNOWN', `unknown identity profile ${profileId}`)
  }
  assertRecordSchema(record, selected.record_schema, profileId)
  const input = selected.member
    ? { schema: selected.input_schema, [selected.member]: record }
    : record
  const canonical_bytes = canonicalizeJcs(input)
  return {
    profile: profileId,
    digest_name: selected.digest_name,
    algorithm: 'sha256',
    value: createHash('sha256').update(canonical_bytes).digest('hex'),
    canonical_bytes,
  }
}

export const computeProposalDigest = (record) => computeAdrRecordIdentity('proposal', record)

export function computeReviewReportDigest(record) {
  if (record?.schema === 'llmgov.review-report/v1') {
    return computeAdrRecordIdentity('review-report-v1', record)
  }
  if (record?.schema === 'llmgov.review-report/v2') {
    return computeAdrRecordIdentity('review-report-v2', record)
  }
  throw new RecordIdentityError(
    'IDENTITY_SCHEMA_UNSUPPORTED',
    `unsupported ReviewReport schema ${String(record?.schema)}`,
  )
}

export const computeReviewPersistenceAttestationDigest = (record) =>
  computeAdrRecordIdentity('review-persistence-attestation', record)

export const computeOwnerDecisionRequestDigest = (record) =>
  computeAdrRecordIdentity('owner-decision-request', record)

export const computeOwnerDecisionAssessmentDigest = (record) =>
  computeAdrRecordIdentity('owner-decision-assessment', record)

export const computeApprovalReceiptDigest = (record) =>
  computeAdrRecordIdentity('approval-receipt', record)

export const computeRepositoryUniverseJcsSha256 = (record) =>
  computeAdrRecordIdentity('repository-universe', record)

function profile(digestName, recordSchema, inputSchema, member) {
  return Object.freeze({
    digest_name: digestName,
    record_schema: recordSchema,
    input_schema: inputSchema,
    member,
  })
}

function assertRecordSchema(record, expected, profileId) {
  if (record === null || typeof record !== 'object' || Array.isArray(record)) {
    throw new RecordIdentityError('IDENTITY_RECORD_REQUIRED', `${profileId} record must be an object`)
  }
  if (record.schema !== expected) {
    throw new RecordIdentityError(
      'IDENTITY_SCHEMA_MISMATCH',
      `${profileId} requires schema ${expected}; received ${String(record.schema)}`,
    )
  }
}

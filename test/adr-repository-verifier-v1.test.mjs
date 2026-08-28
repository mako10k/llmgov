import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'

import {
  computeApprovalReceiptDigest,
  computeOwnerDecisionAssessmentDigest,
  computeOwnerDecisionRequestDigest,
  computeProposalDigest,
  computeReviewPersistenceAttestationDigest,
  computeReviewReportDigest,
} from '../scripts/adr-identity-v1.mjs'
import {
  deriveExpectedUniverseExclusions,
  renderOwnerDecisionPacket,
  verifyCommonPreDecision,
  verifyPhaseB,
  verifyProposalRepository,
} from '../scripts/adr-repository-verifier-v1.mjs'
import { canonicalizeJcs } from '../scripts/canonical-v1.mjs'
import { loadAdrSchemaRegistry } from './helpers/adr-v1.mjs'

const schemaRegistry = await loadAdrSchemaRegistry()

test('common validation reproduces exact universe, ADR roots, and attested review', async () => {
  const fixture = buildFixture({ decision: null })
  const verified = await verifyCommonPreDecision({
    reader: fixture.reader,
    schemaRegistry,
    snapshotPath: fixture.snapshotPath,
    requestKind: 'approval-or-rejection',
    expectedAttemptIndex: 0,
  })
  assert.deepEqual(verified.diagnostics, [])
  assert.equal(verified.status, 'pass')
  assert.equal(verified.review_state, 'REVIEW_ATTESTED')
  assert.equal(verified.prior_report_count, 1)
  assert.deepEqual(verified.attempt_states, ['UNUSED', 'UNUSED'])
  assert.equal(verified.eligible_attempt_index, 0)
})

test('Phase B derives DECIDED from raw records and direct source roots', async () => {
  const fixture = buildFixture({ decision: 'OK' })
  const verified = await verifyPhaseB({
    reader: fixture.reader,
    schemaRegistry,
    snapshotPath: fixture.snapshotPath,
    currentAttemptIndex: 0,
  })
  assert.deepEqual(verified.diagnostics, [])
  assert.equal(verified.status, 'pass')
  assert.equal(verified.conclusion, 'DECIDED')
  assert.equal(verified.approval_receipt_digest, fixture.receiptDigest)
})

test('post-transition Phase B accepts only the exact three-line after-image', async () => {
  const fixture = buildFixture({ decision: 'OK', transitioned: true })
  const verified = await verifyPhaseB({
    reader: fixture.reader,
    schemaRegistry,
    snapshotPath: fixture.snapshotPath,
    currentAttemptIndex: 0,
    adrState: 'accepted',
  })
  assert.equal(verified.status, 'pass', JSON.stringify(verified.diagnostics, null, 2))

  fixture.files.set(fixture.adrPath, file('tampered\n'))
  const tampered = await verifyPhaseB({
    reader: fixture.reader,
    schemaRegistry,
    snapshotPath: fixture.snapshotPath,
    currentAttemptIndex: 0,
    adrState: 'accepted',
  })
  assert.equal(tampered.status, 'fail')
  assert.ok(tampered.diagnostics.some((item) => item.code === 'VERIFY_TRANSITION_AFTER_IMAGE_INVALID'))
})

test('mechanical exclusion equality rejects an author-added omission', async () => {
  const fixture = buildFixture({ decision: null })
  const universe = JSON.parse(fixture.files.get(fixture.manifestPath).bytes.toString('utf8'))
  universe.excluded_file_paths.push({
    path: 'policy.txt',
    role: 'review-body',
    binding_id: 'snapshot',
    reason: 'hide selected policy',
    expected_mode: '100644',
  })
  universe.excluded_file_paths.sort((a, b) => compareUnicode(a.path, b.path))
  replaceUniverse(fixture, universe)
  const verified = await verifyProposalRepository({
    reader: fixture.reader,
    schemaRegistry,
    snapshotPath: fixture.snapshotPath,
  })
  assert.equal(verified.status, 'fail')
  assert.ok(verified.diagnostics.some((item) => item.code === 'VERIFY_EXCLUSION_SET_MISMATCH'))
})

test('packet regeneration detects a typed-field substitution', async () => {
  const fixture = buildFixture({ decision: 'OK' })
  const requestPath = fixture.snapshot.decision_attempts[0].request_path
  const request = JSON.parse(fixture.files.get(requestPath).bytes.toString('utf8'))
  request.packet_evidence.content = request.packet_evidence.content.replace(
    'DecisionAttempt: attempt-001',
    'DecisionAttempt: attempt-999',
  )
  request.packet_evidence.content_sha256 = sha256(Buffer.from(request.packet_evidence.content))
  fixture.files.set(requestPath, file(jsonBytes(request)))
  const verified = await verifyPhaseB({
    reader: fixture.reader,
    schemaRegistry,
    snapshotPath: fixture.snapshotPath,
    currentAttemptIndex: 0,
  })
  assert.equal(verified.status, 'fail')
  assert.ok(verified.diagnostics.some((item) => item.code === 'VERIFY_REQUEST_PACKET_MISMATCH'))
})

function buildFixture({ decision, transitioned = false }) {
  const timestamp = '2026-08-28T00:00:00Z'
  const snapshotPath = 'docs/reviews/adr-0005/snapshot.json'
  const manifestPath = 'docs/reviews/adr-0005/universe.json'
  const registryPath = 'docs/reviews/adr-0005/README.md'
  const adrPath = 'docs/adr/0005-fixture.md'
  const reviewBodyPath = 'docs/reviews/adr-0005/body.md'
  const reviewReportPath = 'docs/reviews/adr-0005/report.json'
  const attestationPath = 'docs/reviews/adr-0005/attestation.json'
  const historicalBodyPath = 'docs/reviews/adr-0005/historical-body.md'
  const historicalReportPath = 'docs/reviews/adr-0005/historical-report.json'
  const proposedAdr = Buffer.from(
    '# ADR-0005: Fixture\n' +
      '\n' +
      '- ADR ID: ADR-0005\n' +
      '- Status: Proposed\n' +
      '- Decision Owner ID: owner\n' +
      '- Reviewed Proposal: Pending\n' +
      '- Approval Receipt: Pending\n',
  )
  const policyBytes = Buffer.from('policy\n')
  const historicalBodyBytes = Buffer.from('historical review\n')
  const historicalReport = {
    schema: 'llmgov.review-report/v1',
    proposal_digest: '1'.repeat(64),
    reviewer_id: 'prior-reviewer',
    reviewer_freshness: 'fresh historical fixture reviewer',
    reviewed_at: timestamp,
    verdict: 'BLOCKED',
    body_path: historicalBodyPath,
    body_byte_sha256: sha256(historicalBodyBytes),
    prior_report_digests: [],
  }
  const historicalReportBytes = jsonBytes(historicalReport)
  const historicalReportDigest = computeReviewReportDigest(historicalReport).value
  const snapshot = {
    schema: 'llmgov.adr-proposal-snapshot/v5',
    created_at: timestamp,
    adr: {
      id: 'ADR-0005',
      path: adrPath,
      byte_sha256: sha256(proposedAdr),
      decision_owner_id: 'owner',
    },
    repository_basis: {
      kind: 'complete-path-manifest',
      root_id: 'repository-root',
      snapshot_path: snapshotPath,
      manifest_schema: 'llmgov.repository-candidate-universe/v5',
      manifest_path: manifestPath,
      manifest_byte_sha256: '0'.repeat(64),
      manifest_jcs_sha256: '0'.repeat(64),
      manifest_entry_count: 4,
      git_basis: `commit:${'f'.repeat(40)}`,
    },
    dependency_selection: {
      universe_rule: 'all-manifest-files-except-exact-authorized-exclusions',
      default_role: 'repository-context',
      role_overrides: [
        {
          role: 'prior-proposal-and-review-lineage',
          paths: [historicalBodyPath, historicalReportPath],
        },
      ],
    },
    discovery_methods: ['complete fixture enumeration'],
    mutable_registry: {
      path: registryPath,
      role: 'mutable-registry',
      reason: 'Append-only navigation registry; bytes are not gate input.',
      expected_mode: '100644',
    },
    review_outputs: [
      {
        path: attestationPath,
        role: 'review-persistence-attestation',
        reason: 'attestation',
        expected_mode: '100644',
      },
      {
        path: reviewBodyPath,
        role: 'review-body',
        reason: 'body',
        expected_mode: '100644',
      },
      {
        path: reviewReportPath,
        role: 'review-report-record',
        reason: 'report',
        expected_mode: '100644',
      },
    ],
    decision_attempts: [
      {
        attempt_id: 'attempt-001',
        request_path: 'docs/approvals/a1-request.json',
        assessment_path: 'docs/approvals/a1-assessment.json',
        receipt_path: 'docs/approvals/a1-receipt.json',
        expected_mode: '100644',
      },
      {
        attempt_id: 'attempt-002',
        request_path: 'docs/approvals/a2-request.json',
        assessment_path: 'docs/approvals/a2-assessment.json',
        receipt_path: 'docs/approvals/a2-receipt.json',
        expected_mode: '100644',
      },
    ],
    planned_implementation: { authorized: false, summary: 'fixture only' },
    review_lineage: { author_ids: ['author'], prior_reviewer_ids: ['prior-reviewer'] },
  }
  const universe = {
    schema: 'llmgov.repository-candidate-universe/v5',
    created_at: timestamp,
    root_id: 'repository-root',
    enumeration_profile: 'working-tree-project-files/v4',
    excluded_file_paths: deriveExpectedUniverseExclusions(snapshot),
    files: [
      { mode: '100644', path: adrPath, sha256: sha256(proposedAdr) },
      { mode: '100644', path: historicalBodyPath, sha256: sha256(historicalBodyBytes) },
      { mode: '100644', path: historicalReportPath, sha256: sha256(historicalReportBytes) },
      { mode: '100644', path: 'policy.txt', sha256: sha256(policyBytes) },
    ],
  }
  const universeBytes = jsonBytes(universe)
  snapshot.repository_basis.manifest_byte_sha256 = sha256(universeBytes)
  snapshot.repository_basis.manifest_jcs_sha256 = sha256(canonicalizeJcs(universe))
  const proposalDigest = computeProposalDigest(snapshot).value

  const bodyBytes = Buffer.from('review body\n')
  const report = {
    schema: 'llmgov.review-report/v2',
    proposal_digest: proposalDigest,
    reviewer_id: 'fresh-reviewer',
    reviewer_freshness: {
      profile: 'fresh-non-authoring/v1',
      did_not_author: true,
      did_not_review_prior_snapshot: true,
      legacy_reviews_not_performed: true,
      unidentified_prior_review_sentinels: [],
    },
    reviewed_at: timestamp,
    scope_complete: true,
    blocking_finding_count: 0,
    verdict: 'READY_FOR_OWNER_DECISION',
    body_path: reviewBodyPath,
    body_byte_sha256: sha256(bodyBytes),
    prior_report_digests: [historicalReportDigest],
  }
  const reportDigest = computeReviewReportDigest(report).value
  const attestation = {
    schema: 'llmgov.review-persistence-attestation/v2',
    proposal_digest: proposalDigest,
    review_report_digest: reportDigest,
    report_record_path: reviewReportPath,
    body_path: reviewBodyPath,
    body_byte_sha256: sha256(bodyBytes),
    reviewer_id: report.reviewer_id,
    reviewer_freshness: report.reviewer_freshness,
    scope_complete: true,
    blocking_finding_count: 0,
    verdict: 'READY_FOR_OWNER_DECISION',
    inspected_scope_preserved: true,
    evidence_gaps_preserved: true,
    findings_preserved: true,
    faithful: true,
    readback_at: timestamp,
  }
  const attestationDigest = computeReviewPersistenceAttestationDigest(attestation).value
  const files = new Map([
    [adrPath, file(proposedAdr)],
    [historicalBodyPath, file(historicalBodyBytes)],
    [historicalReportPath, file(historicalReportBytes)],
    ['policy.txt', file(policyBytes)],
    [manifestPath, file(universeBytes)],
    [snapshotPath, file(jsonBytes(snapshot))],
    [registryPath, file('# registry\n')],
    [reviewBodyPath, file(bodyBytes)],
    [reviewReportPath, file(jsonBytes(report))],
    [attestationPath, file(jsonBytes(attestation))],
  ])

  let receiptDigest = null
  if (decision) {
    const attempt = snapshot.decision_attempts[0]
    const request = {
      schema: 'llmgov.owner-decision-request/v1',
      attempt_id: attempt.attempt_id,
      proposal_digest: proposalDigest,
      decision_owner_id: 'owner',
      request_kind: 'approval-or-rejection',
      created_at: timestamp,
      review_report_path: reviewReportPath,
      review_report_digest: reportDigest,
      review_body_sha256: report.body_byte_sha256,
      review_persistence_attestation_path: attestationPath,
      review_persistence_attestation_digest: attestationDigest,
      reproduced_evidence: [],
      unreproduced_evidence: [],
      recommendations: [],
      risks: [],
      request_text: 'Approve or reject this exact proposal.',
      request_text_sha256: sha256(Buffer.from('Approve or reject this exact proposal.')),
      packet_evidence: {
        capture_profile: 'llmgov.inline-utf8-text/v1',
        media_type: 'text/plain;charset=utf-8',
        content: 'placeholder',
        content_sha256: '0'.repeat(64),
      },
    }
    const packet = renderOwnerDecisionPacket(request)
    request.packet_evidence.content = packet.toString('utf8')
    request.packet_evidence.content_sha256 = sha256(packet)
    const requestDigest = computeOwnerDecisionRequestDigest(request).value
    const response = '承認します。'
    const assessment = {
      schema: 'llmgov.owner-decision-assessment/v2',
      attempt_id: attempt.attempt_id,
      proposal_digest: proposalDigest,
      decision_owner_id: 'owner',
      request_kind: request.request_kind,
      assessed_at: timestamp,
      owner_decision_request_path: attempt.request_path,
      owner_decision_request_digest: requestDigest,
      response_evidence: {
        capture_profile: 'llmgov.inline-utf8-text/v1',
        media_type: 'text/plain;charset=utf-8',
        content: response,
        content_sha256: sha256(Buffer.from(response)),
      },
      interpreter: { id: 'caller', profile: 'fixture/v1' },
      result: decision,
      rationale: 'fixture decision',
    }
    const assessmentDigest = computeOwnerDecisionAssessmentDigest(assessment).value
    const receipt = {
      schema: 'llmgov.approval-receipt/v4',
      attempt_id: attempt.attempt_id,
      adr_id: snapshot.adr.id,
      decision_owner_id: 'owner',
      decision,
      decided_at: timestamp,
      proposal_digest: proposalDigest,
      owner_decision_request_path: attempt.request_path,
      owner_decision_request_digest: requestDigest,
      review_report_path: reviewReportPath,
      review_report_digest: reportDigest,
      review_persistence_attestation_path: attestationPath,
      review_persistence_attestation_digest: attestationDigest,
      review_verdict: report.verdict,
      decision_assessment_path: attempt.assessment_path,
      decision_assessment_digest: assessmentDigest,
    }
    receiptDigest = computeApprovalReceiptDigest(receipt).value
    files.set(attempt.request_path, file(jsonBytes(request)))
    files.set(attempt.assessment_path, file(jsonBytes(assessment)))
    files.set(attempt.receipt_path, file(jsonBytes(receipt)))
    if (transitioned) {
      const status = decision === 'OK' ? 'Accepted' : 'Rejected'
      const transitionedAdr = proposedAdr
        .toString('utf8')
        .replace('- Status: Proposed\n', `- Status: ${status}\n`)
        .replace('- Reviewed Proposal: Pending\n', `- Reviewed Proposal: sha256=${proposalDigest}\n`)
        .replace(
          '- Approval Receipt: Pending\n',
          `- Approval Receipt: ${attempt.receipt_path}#sha256=${receiptDigest}\n`,
        )
      files.set(adrPath, file(Buffer.from(transitionedAdr)))
    }
  }
  const reader = memoryReader(files, `commit:${'f'.repeat(40)}`)
  return {
    reader,
    files,
    snapshot,
    snapshotPath,
    manifestPath,
    adrPath,
    receiptDigest,
  }
}

function replaceUniverse(fixture, universe) {
  const bytes = jsonBytes(universe)
  fixture.files.set(fixture.manifestPath, file(bytes))
}

function memoryReader(files, basis) {
  return {
    kind: 'memory',
    root_id: 'repository-root',
    async basis() {
      return basis
    },
    async listEntries() {
      return [...files.entries()]
        .map(([path, value]) => ({ path, presence: 'present', kind: value.kind, mode: value.mode }))
        .sort((a, b) => compareUnicode(a.path, b.path))
    },
    async observe(path) {
      const value = files.get(path)
      return value ? { presence: 'present', ...value, bytes: Buffer.from(value.bytes) } : { presence: 'absent' }
    },
    async read(path) {
      const value = files.get(path)
      if (!value || value.kind !== 'regular-file') throw new Error(`${path} is not a regular file`)
      return Buffer.from(value.bytes)
    },
  }
}

function file(bytes, mode = '100644') {
  return {
    kind: 'regular-file',
    mode,
    bytes: Buffer.isBuffer(bytes) ? Buffer.from(bytes) : Buffer.from(bytes),
  }
}

function jsonBytes(value) {
  return Buffer.from(`${JSON.stringify(value, null, 2)}\n`)
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

function compareUnicode(left, right) {
  const a = [...left]
  const b = [...right]
  for (let index = 0; index < Math.min(a.length, b.length); index += 1) {
    const difference = a[index].codePointAt(0) - b[index].codePointAt(0)
    if (difference !== 0) return difference
  }
  return a.length - b.length
}

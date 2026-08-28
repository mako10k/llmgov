import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  computeApprovalReceiptDigest,
  computeOwnerDecisionAssessmentDigest,
  computeOwnerDecisionRequestDigest,
  computeReviewPersistenceAttestationDigest,
  computeReviewReportDigest,
} from '../scripts/adr-identity-v1.mjs'
import { verifyPhaseB } from '../scripts/adr-repository-verifier-v1.mjs'
import { parseJsonBytes } from '../scripts/json-input-v1.mjs'
import {
  ACCEPTED_V17,
  createAcceptedV17Reader,
  jsonMutation,
  loadAcceptedV17Tree,
} from './helpers/adr-accepted-v17.mjs'
import { loadAdrSchemaRegistry } from './helpers/adr-v1.mjs'

const schemaRegistry = await loadAdrSchemaRegistry()
const acceptedTree = await loadAcceptedV17Tree()

test('golden replay reproduces the exact Accepted Proposal v17 package', async () => {
  const verified = await replay()
  assert.deepEqual(verified.diagnostics, [])
  assert.deepEqual(
    {
      status: verified.status,
      proposal_digest: verified.proposal_digest,
      universe_jcs_sha256: verified.universe_jcs_sha256,
      manifest_entry_count: verified.manifest_entry_count,
      review_state: verified.review_state,
      prior_report_count: verified.prior_report_count,
      attempt_states: verified.attempt_states,
      conclusion: verified.conclusion,
      approval_receipt_digest: verified.approval_receipt_digest,
    },
    {
      status: 'pass',
      proposal_digest: ACCEPTED_V17.proposal_digest,
      universe_jcs_sha256: ACCEPTED_V17.universe_jcs_sha256,
      manifest_entry_count: 122,
      review_state: 'REVIEW_ATTESTED',
      prior_report_count: 11,
      attempt_states: ['RECEIPT_RECORDED', 'UNUSED', 'UNUSED'],
      conclusion: 'DECIDED',
      approval_receipt_digest: ACCEPTED_V17.receipt_digest,
    },
  )
})

test('all accepted domain-separated identities reproduce from exact stored records', () => {
  const records = [
    [ACCEPTED_V17.report_path, computeReviewReportDigest, ACCEPTED_V17.report_digest],
    [ACCEPTED_V17.attestation_path, computeReviewPersistenceAttestationDigest, ACCEPTED_V17.attestation_digest],
    [ACCEPTED_V17.request_path, computeOwnerDecisionRequestDigest, ACCEPTED_V17.request_digest],
    [ACCEPTED_V17.assessment_path, computeOwnerDecisionAssessmentDigest, ACCEPTED_V17.assessment_digest],
    [ACCEPTED_V17.receipt_path, computeApprovalReceiptDigest, ACCEPTED_V17.receipt_digest],
  ]
  for (const [path, compute, expected] of records) {
    const record = parseJsonBytes(acceptedTree.get(path).bytes, { source: path })
    assert.equal(compute(record).value, expected, path)
  }
})

test('inverse transition reconstructs the exact Proposed ADR and changes only three lines', () => {
  const accepted = acceptedTree.get(ACCEPTED_V17.adr_path).bytes
  assert.equal(sha256(accepted), ACCEPTED_V17.accepted_adr_sha256)
  const proposed = accepted
    .toString('utf8')
    .replace('- Status: Accepted\n', '- Status: Proposed\n')
    .replace(
      `- Reviewed Proposal: sha256=${ACCEPTED_V17.proposal_digest}\n`,
      '- Reviewed Proposal: Pending\n',
    )
    .replace(
      `- Approval Receipt: ${ACCEPTED_V17.receipt_path}#sha256=${ACCEPTED_V17.receipt_digest}\n`,
      '- Approval Receipt: Pending\n',
    )
  assert.equal(sha256(Buffer.from(proposed)), ACCEPTED_V17.proposed_adr_sha256)
  const acceptedLines = accepted.toString('utf8').split('\n')
  const proposedLines = proposed.split('\n')
  assert.equal(
    acceptedLines.filter((line, index) => line !== proposedLines[index]).length,
    3,
  )
})

test('pass-10 exact bytes remain opaque failed history and never enter the prior set', async () => {
  const body = acceptedTree.get(ACCEPTED_V17.pass10_body_path).bytes
  const reportBytes = acceptedTree.get(ACCEPTED_V17.pass10_report_path).bytes
  const report = parseJsonBytes(reportBytes, { source: ACCEPTED_V17.pass10_report_path })
  assert.equal(sha256(body), ACCEPTED_V17.pass10_body_sha256)
  assert.equal(sha256(reportBytes), ACCEPTED_V17.pass10_report_byte_sha256)
  assert.deepEqual(
    schemaRegistry.validate(report, 'urn:llmgov:schema:review-report:v2'),
    [],
    'local shape is valid; lineage exact-set validation is the failing condition',
  )
  assert.equal(computeReviewReportDigest(report).value, ACCEPTED_V17.pass10_wrapper_digest)
  const currentReport = parseJsonBytes(acceptedTree.get(ACCEPTED_V17.report_path).bytes, {
    source: ACCEPTED_V17.report_path,
  })
  assert.equal(currentReport.prior_report_digests.includes(ACCEPTED_V17.pass10_wrapper_digest), false)
  const verified = await replay()
  assert.equal(verified.status, 'pass')
  assert.equal(verified.prior_report_count, 11)
})

test('conformance record preserves the evidence chain and authority limits', async () => {
  const record = await readFile(
    new URL('../docs/process/adr-0005-read-only-conformance-v1.md', import.meta.url),
    'utf8',
  )
  for (const id of [
    'E-CONF-001',
    'E-CONF-007',
    'C-CONF-001',
    'C-CONF-004',
    'A-CONF-001',
    'A-CONF-004',
  ]) {
    assert.match(record, new RegExp(id))
  }
  assert.match(record, /Test success is\s+not review evidence or decision-owner acceptance/)
  assert.match(record, /do not mathematically\s+prove protocol completeness/)
})

const adversarialCases = [
  {
    name: 'stale Git basis',
    code: 'VERIFY_GIT_BASIS_MISMATCH',
    options: () => ({ basis: `commit:${'0'.repeat(40)}` }),
  },
  {
    name: 'selected dependency byte drift',
    code: 'VERIFY_FILE_DIGEST_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        ['scripts/canonical-v1.mjs', Buffer.concat([acceptedTree.get('scripts/canonical-v1.mjs').bytes, Buffer.from('\n')])],
      ]),
    }),
  },
  {
    name: 'selected dependency mode drift',
    code: 'VERIFY_FILE_MODE_MISMATCH',
    options: () => ({ modeOverrides: new Map([['scripts/canonical-v1.mjs', '100644']]) }),
  },
  {
    name: 'undeclared file addition',
    code: 'VERIFY_LIVE_PATH_SET_MISMATCH',
    options: () => ({
      additions: new Map([
        ['undeclared.txt', { kind: 'regular-file', mode: '100644', bytes: Buffer.from('extra\n') }],
      ]),
    }),
  },
  {
    name: 'selected dependency deletion',
    code: 'VERIFY_LIVE_PATH_SET_MISMATCH',
    options: () => ({ omitted: new Set(['scripts/canonical-v1.mjs']) }),
  },
  {
    name: 'case-colliding file addition',
    code: 'VERIFY_CASE_COLLISION',
    options: () => ({
      additions: new Map([
        [
          'Scripts/canonical-v1.mjs',
          { kind: 'regular-file', mode: '100755', bytes: Buffer.from('collision\n') },
        ],
      ]),
    }),
  },
  {
    name: 'symlink substitution',
    code: 'VERIFY_ENTRY_KIND_INVALID',
    options: () => ({ kindOverrides: new Map([['scripts/canonical-v1.mjs', 'symlink']]) }),
  },
  {
    name: 'duplicate JSON member in snapshot bytes',
    code: 'JSON_DUPLICATE_MEMBER',
    options: () => {
      const original = acceptedTree.get(ACCEPTED_V17.snapshot_path).bytes.toString('utf8')
      return {
        byteOverrides: new Map([
          [
            ACCEPTED_V17.snapshot_path,
            Buffer.from(original.replace(
              '"schema": "llmgov.adr-proposal-snapshot/v5",',
              '"schema": "llmgov.adr-proposal-snapshot/v5",\n  "schema": "llmgov.adr-proposal-snapshot/v5",',
            )),
          ],
        ]),
      }
    },
  },
  {
    name: 'ADR heading root substitution',
    code: 'VERIFY_ADR_HEADING_ROOT_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [
          ACCEPTED_V17.adr_path,
          Buffer.from(
            acceptedTree
              .get(ACCEPTED_V17.adr_path)
              .bytes.toString('utf8')
              .replace('# ADR-0005:', '# ADR-9999:'),
          ),
        ],
      ]),
    }),
  },
  {
    name: 'mutable registry mode drift',
    code: 'VERIFY_ARTIFACT_MODE_MISMATCH',
    options: () => ({
      modeOverrides: new Map([['docs/reviews/adr-0005/README.md', '100755']]),
    }),
  },
  {
    name: 'review body drift',
    code: 'VERIFY_REVIEW_BODY_DIGEST_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [
          'docs/reviews/adr-0005/pass-15-final-review.md',
          Buffer.concat([
            acceptedTree.get('docs/reviews/adr-0005/pass-15-final-review.md').bytes,
            Buffer.from('\n'),
          ]),
        ],
      ]),
    }),
  },
  {
    name: 'stale report proposal root',
    code: 'VERIFY_REVIEW_PROPOSAL_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.report_path, jsonMutation(acceptedTree, ACCEPTED_V17.report_path, (record) => {
          record.proposal_digest = '0'.repeat(64)
        })],
      ]),
    }),
  },
  {
    name: 'unfaithful attestation',
    code: 'VERIFY_ATTESTATION_FIDELITY_FALSE',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.attestation_path, jsonMutation(acceptedTree, ACCEPTED_V17.attestation_path, (record) => {
          record.faithful = false
        })],
      ]),
    }),
  },
  {
    name: 'incomplete current prior-report set',
    code: 'VERIFY_PRIOR_REPORT_SET_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.report_path, jsonMutation(acceptedTree, ACCEPTED_V17.report_path, (record) => {
          record.prior_report_digests.pop()
        })],
      ]),
    }),
  },
  {
    name: 'historical report body-binding substitution',
    code: 'VERIFY_PRIOR_REPORT_BODY_BINDING_INVALID',
    options: () => ({
      byteOverrides: new Map([
        [
          'docs/reviews/adr-0005/review-report-pass-02.json',
          jsonMutation(
            acceptedTree,
            'docs/reviews/adr-0005/review-report-pass-02.json',
            (record) => {
              record.body_byte_sha256 = '0'.repeat(64)
            },
          ),
        ],
      ]),
    }),
  },
  {
    name: 'reviewer substituted with an author ID',
    code: 'VERIFY_REVIEWER_NOT_FRESH',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.report_path, jsonMutation(acceptedTree, ACCEPTED_V17.report_path, (record) => {
          record.reviewer_id = 'root'
        })],
      ]),
    }),
  },
  {
    name: 'request proposal direct-root substitution',
    code: 'VERIFY_REQUEST_BINDING_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.request_path, jsonMutation(acceptedTree, ACCEPTED_V17.request_path, (record) => {
          record.proposal_digest = '0'.repeat(64)
        })],
      ]),
    }),
  },
  {
    name: 'request packet content substitution',
    code: 'VERIFY_REQUEST_PACKET_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [
          ACCEPTED_V17.request_path,
          jsonMutation(acceptedTree, ACCEPTED_V17.request_path, (record) => {
            record.packet_evidence.content = `substituted\n${record.packet_evidence.content}`
          }),
        ],
      ]),
    }),
  },
  {
    name: 'assessment response evidence hash substitution',
    code: 'VERIFY_RESPONSE_EVIDENCE_DIGEST_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.assessment_path, jsonMutation(acceptedTree, ACCEPTED_V17.assessment_path, (record) => {
          record.response_evidence.content_sha256 = '0'.repeat(64)
        })],
      ]),
    }),
  },
  {
    name: 'assessment request identity substitution',
    code: 'VERIFY_ASSESSMENT_BINDING_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [
          ACCEPTED_V17.assessment_path,
          jsonMutation(acceptedTree, ACCEPTED_V17.assessment_path, (record) => {
            record.owner_decision_request_digest = '0'.repeat(64)
          }),
        ],
      ]),
    }),
  },
  {
    name: 'receipt assessment identity substitution',
    code: 'VERIFY_RECEIPT_BINDING_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [ACCEPTED_V17.receipt_path, jsonMutation(acceptedTree, ACCEPTED_V17.receipt_path, (record) => {
          record.decision_assessment_digest = '0'.repeat(64)
        })],
      ]),
    }),
  },
  {
    name: 'receipt review identity substitution',
    code: 'VERIFY_RECEIPT_BINDING_MISMATCH',
    options: () => ({
      byteOverrides: new Map([
        [
          ACCEPTED_V17.receipt_path,
          jsonMutation(acceptedTree, ACCEPTED_V17.receipt_path, (record) => {
            record.review_report_digest = '0'.repeat(64)
          }),
        ],
      ]),
    }),
  },
  {
    name: 'later attempt unexpected presence',
    code: 'LIFE_ATTEMPT_ID_MISMATCH',
    options: () => ({
      additions: new Map([
        [
          'docs/approvals/adr-0005-attempt-002-request.json',
          {
            kind: 'regular-file',
            mode: '100644',
            bytes: acceptedTree.get(ACCEPTED_V17.request_path).bytes,
          },
        ],
      ]),
    }),
  },
  {
    name: 'transition after-image substitution',
    code: 'VERIFY_TRANSITION_AFTER_IMAGE_INVALID',
    options: () => ({
      byteOverrides: new Map([
        [
          ACCEPTED_V17.adr_path,
          Buffer.from(
            acceptedTree
              .get(ACCEPTED_V17.adr_path)
              .bytes.toString('utf8')
              .replace('- Status: Accepted\n', '- Status: Rejected\n'),
          ),
        ],
      ]),
    }),
  },
]

for (const scenario of adversarialCases) {
  test(`fails closed on ${scenario.name}`, async () => {
    const verified = await replay(scenario.options())
    assert.equal(verified.status, 'fail')
    assert.equal(verified.conclusion ?? null, null)
    assert.ok(
      verified.diagnostics.some((diagnostic) => diagnostic.code === scenario.code),
      `${scenario.code} not found in ${JSON.stringify(verified.diagnostics, null, 2)}`,
    )
  })
}

test('a fresh replay detects record drift after an earlier successful readback', async () => {
  assert.equal((await replay()).status, 'pass')
  const changedRequest = jsonMutation(acceptedTree, ACCEPTED_V17.request_path, (record) => {
    record.request_text = `${record.request_text} changed`
  })
  const replayed = await replay({
    byteOverrides: new Map([[ACCEPTED_V17.request_path, changedRequest]]),
  })
  assert.equal(replayed.status, 'fail')
  assert.equal(replayed.conclusion, null)
  assert.ok(
    replayed.diagnostics.some((diagnostic) => diagnostic.code === 'VERIFY_REQUEST_TEXT_DIGEST_MISMATCH'),
  )
})

async function replay(readerOptions = {}) {
  return verifyPhaseB({
    reader: createAcceptedV17Reader(acceptedTree, readerOptions),
    schemaRegistry,
    snapshotPath: ACCEPTED_V17.snapshot_path,
    currentAttemptIndex: 0,
    adrState: 'accepted',
  })
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

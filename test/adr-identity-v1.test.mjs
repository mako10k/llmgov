import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  computeAdrRecordIdentity,
  computeApprovalReceiptDigest,
  computeOwnerDecisionAssessmentDigest,
  computeOwnerDecisionRequestDigest,
  computeProposalDigest,
  computeRepositoryUniverseJcsSha256,
  computeReviewPersistenceAttestationDigest,
  computeReviewReportDigest,
} from '../scripts/adr-identity-v1.mjs'
import { parseJsonBytes, readJsonRecord } from '../scripts/json-input-v1.mjs'

const accepted = {
  proposal: '0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3',
  universe: '444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee',
  report: 'baa78ecc78061889bbdaa7f1a52e95047707d9095c236d51864a463ceaabe2d6',
  attestation: '03d12a5df3bdad2fd131a2e6250415066733698323292722b0c90797bcf6b0df',
  request: '0b7e968db6b37b7e4c81af7a43d3f2f7c83e8f58f3540d8346adab5c1f9c0a0e',
  assessment: '6650b0021dc44d90a0a97aa2111ad95d5baa6049aed2fa87f74bea35f12eaad4',
  receipt: '1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735',
}

test('reproduces every accepted ADR-0005 current-profile identity', async () => {
  assert.equal(computeProposalDigest(await fixture('reviews/adr-0005/proposal-snapshot-v17.json')).value, accepted.proposal)
  assert.equal(
    computeRepositoryUniverseJcsSha256(
      await fixture('reviews/adr-0005/repository-universe-v17.json'),
    ).value,
    accepted.universe,
  )
  assert.equal(computeReviewReportDigest(await fixture('reviews/adr-0005/review-report-pass-15.json')).value, accepted.report)
  assert.equal(
    computeReviewPersistenceAttestationDigest(
      await fixture('reviews/adr-0005/attestation-pass-15.json'),
    ).value,
    accepted.attestation,
  )
  assert.equal(computeOwnerDecisionRequestDigest(await fixture('approvals/adr-0005-attempt-001-request.json')).value, accepted.request)
  assert.equal(
    computeOwnerDecisionAssessmentDigest(
      await fixture('approvals/adr-0005-attempt-001-assessment.json'),
    ).value,
    accepted.assessment,
  )
  assert.equal(computeApprovalReceiptDigest(await fixture('approvals/adr-0005-attempt-001-receipt.json')).value, accepted.receipt)
})

test('preserves historical ReviewReport v1 identity reproduction', async () => {
  const report = await fixture('reviews/adr-0005/review-report-pass-02.json')
  assert.equal(
    computeReviewReportDigest(report).value,
    '2a09f4df5651d438fdb57c891550c4327bf7a5cbebdde11035aaa2411a08074f',
  )
})

test('object member order does not affect an identity', async () => {
  const proposal = await fixture('reviews/adr-0005/proposal-snapshot-v17.json')
  const reversed = Object.fromEntries(Object.entries(proposal).reverse())
  assert.equal(computeProposalDigest(reversed).value, accepted.proposal)
})

test('identity-bearing array order remains significant', async () => {
  const request = await fixture('approvals/adr-0005-attempt-001-request.json')
  const changed = structuredClone(request)
  changed.risks.reverse()
  assert.notEqual(computeOwnerDecisionRequestDigest(changed).value, accepted.request)
})

test('rejects unknown profiles and mismatched record schemas', async () => {
  const proposal = await fixture('reviews/adr-0005/proposal-snapshot-v17.json')
  assert.throws(
    () => computeAdrRecordIdentity('unknown', proposal),
    (error) => error.code === 'IDENTITY_PROFILE_UNKNOWN',
  )
  proposal.schema = 'llmgov.adr-proposal-snapshot/v4'
  assert.throws(
    () => computeProposalDigest(proposal),
    (error) => error.code === 'IDENTITY_SCHEMA_MISMATCH',
  )
})

test('opaque address notation and reader backend do not enter identity', async () => {
  const bytes = await readFile(new URL('../docs/approvals/adr-0005-attempt-001-receipt.json', import.meta.url))
  const left = await readJsonRecord(async () => bytes, { notation: 'left' })
  const right = await readJsonRecord(async () => bytes, ['different', 'address'])
  assert.equal(computeApprovalReceiptDigest(left.value).value, accepted.receipt)
  assert.equal(computeApprovalReceiptDigest(right.value).value, accepted.receipt)
})

test('canonical identity bytes contain no BOM or trailing LF', async () => {
  const result = computeApprovalReceiptDigest(
    await fixture('approvals/adr-0005-attempt-001-receipt.json'),
  )
  assert.equal(result.canonical_bytes.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf])), false)
  assert.notEqual(result.canonical_bytes.at(-1), 0x0a)
})

async function fixture(relativePath) {
  return parseJsonBytes(await readFile(new URL(`../docs/${relativePath}`, import.meta.url)), {
    source: relativePath,
  })
}

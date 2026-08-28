import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'
import test from 'node:test'

import { canonicalizeJcs } from '../scripts/canonical-v1.mjs'
import { parseJsonBytes } from '../scripts/json-input-v1.mjs'

const definitions = [
  'Llmgov.AdrCommon.v1.schema.json',
  'Llmgov.AdrProposalSnapshot.v5.schema.json',
  'Llmgov.RepositoryCandidateUniverse.v5.schema.json',
  'Llmgov.ReviewReport.v2.schema.json',
  'Llmgov.HistoricalReviewReport.v1.schema.json',
  'Llmgov.ReviewPersistenceAttestation.v2.schema.json',
  'Llmgov.OwnerDecisionRequest.v1.schema.json',
  'Llmgov.OwnerDecisionAssessment.v2.schema.json',
  'Llmgov.ApprovalReceipt.v4.schema.json',
]

const schemas = new Map()
for (const filename of definitions) {
  const schema = await json(`../schemas/${filename}`)
  assert.equal(typeof schema.$id, 'string', `${filename} must have an $id`)
  assert.equal(schemas.has(schema.$id), false, `duplicate schema ID ${schema.$id}`)
  schemas.set(schema.$id, schema)
}

const fixtures = [
  [
    'urn:llmgov:schema:adr-proposal-snapshot:v5',
    '../docs/reviews/adr-0005/proposal-snapshot-v17.json',
  ],
  [
    'urn:llmgov:schema:repository-candidate-universe:v5',
    '../docs/reviews/adr-0005/repository-universe-v17.json',
  ],
  [
    'urn:llmgov:schema:review-report:v2',
    '../docs/reviews/adr-0005/review-report-pass-15.json',
  ],
  [
    'urn:llmgov:schema:historical-review-report:v1',
    '../docs/reviews/adr-0005/review-report-pass-02.json',
  ],
  [
    'urn:llmgov:schema:review-persistence-attestation:v2',
    '../docs/reviews/adr-0005/attestation-pass-15.json',
  ],
  [
    'urn:llmgov:schema:owner-decision-request:v1',
    '../docs/approvals/adr-0005-attempt-001-request.json',
  ],
  [
    'urn:llmgov:schema:owner-decision-assessment:v2',
    '../docs/approvals/adr-0005-attempt-001-assessment.json',
  ],
  [
    'urn:llmgov:schema:approval-receipt:v4',
    '../docs/approvals/adr-0005-attempt-001-receipt.json',
  ],
]

test('every declared object shape is closed and requires every property', () => {
  for (const schema of schemas.values()) assertClosedObjects(schema, schema.$id)
})

test('validates all accepted and historical identity fixtures', async () => {
  for (const [schemaId, fixturePath] of fixtures) {
    assertValid(await json(fixturePath), schemas.get(schemaId))
  }
})

test('rejects every missing or additional top-level member', async () => {
  for (const [schemaId, fixturePath] of fixtures) {
    const schema = schemas.get(schemaId)
    const instance = await json(fixturePath)
    for (const member of schema.required) {
      const missing = structuredClone(instance)
      delete missing[member]
      assertInvalid(missing, schema, `missing ${member}`)
    }
    const additional = structuredClone(instance)
    additional.unexpected = true
    assertInvalid(additional, schema, 'additional top-level member')
  }
})

test('rejects additional members in nested closed records', async () => {
  const proposal = await json('../docs/reviews/adr-0005/proposal-snapshot-v17.json')
  proposal.adr.unexpected = true
  assertInvalid(proposal, schemas.get('urn:llmgov:schema:adr-proposal-snapshot:v5'))

  const report = await json('../docs/reviews/adr-0005/review-report-pass-15.json')
  report.reviewer_freshness.unexpected = true
  assertInvalid(report, schemas.get('urn:llmgov:schema:review-report:v2'))

  const request = await json('../docs/approvals/adr-0005-attempt-001-request.json')
  request.packet_evidence.unexpected = true
  assertInvalid(request, schemas.get('urn:llmgov:schema:owner-decision-request:v1'))

  const assessment = await json('../docs/approvals/adr-0005-attempt-001-assessment.json')
  assessment.interpreter.unexpected = true
  assertInvalid(assessment, schemas.get('urn:llmgov:schema:owner-decision-assessment:v2'))
})

test('enforces verdict precedence and local decision constraints', async () => {
  const reportSchema = schemas.get('urn:llmgov:schema:review-report:v2')
  const report = await json('../docs/reviews/adr-0005/review-report-pass-15.json')
  report.scope_complete = false
  assertInvalid(report, reportSchema, 'incomplete scope cannot be READY')
  report.scope_complete = true
  report.blocking_finding_count = 1
  assertInvalid(report, reportSchema, 'positive count cannot be READY')

  const assessmentSchema = schemas.get('urn:llmgov:schema:owner-decision-assessment:v2')
  const assessment = await json('../docs/approvals/adr-0005-attempt-001-assessment.json')
  assessment.request_kind = 'rejection-only'
  assertInvalid(assessment, assessmentSchema, 'rejection-only cannot produce OK')

  const receiptSchema = schemas.get('urn:llmgov:schema:approval-receipt:v4')
  const receipt = await json('../docs/approvals/adr-0005-attempt-001-receipt.json')
  receipt.review_verdict = 'BLOCKED'
  assertInvalid(receipt, receiptSchema, 'OK requires READY review')
})

test('rejects invalid time, digest, path, mode, and duplicate set values', async () => {
  const schema = schemas.get('urn:llmgov:schema:adr-proposal-snapshot:v5')
  const source = await json('../docs/reviews/adr-0005/proposal-snapshot-v17.json')

  const invalidTime = structuredClone(source)
  invalidTime.created_at = '2026-08-28'
  assertInvalid(invalidTime, schema, 'time must be RFC 3339')

  const invalidDigest = structuredClone(source)
  invalidDigest.adr.byte_sha256 = 'A'.repeat(64)
  assertInvalid(invalidDigest, schema, 'digest must be lowercase hexadecimal')

  const traversal = structuredClone(source)
  traversal.repository_basis.snapshot_path = 'docs/../outside.json'
  assertInvalid(traversal, schema, 'path traversal is forbidden')

  const backslash = structuredClone(source)
  backslash.repository_basis.snapshot_path = 'docs\\snapshot.json'
  assertInvalid(backslash, schema, 'backslash path is forbidden')

  const invalidMode = structuredClone(source)
  invalidMode.decision_attempts[0].expected_mode = '100600'
  assertInvalid(invalidMode, schema, 'mode vocabulary is closed')

  const duplicate = structuredClone(source)
  duplicate.discovery_methods.push(duplicate.discovery_methods[0])
  assertInvalid(duplicate, schema, 'declared set values are duplicate-free')
})

test('keeps historical ReviewReport v1 identity-only', async () => {
  const historical = await json('../docs/reviews/adr-0005/review-report-pass-02.json')
  assertInvalid(historical, schemas.get('urn:llmgov:schema:review-report:v2'))
  assertValid(historical, schemas.get('urn:llmgov:schema:historical-review-report:v1'))
})

test('schema index distinguishes candidates from rejected ADR-0004 history', async () => {
  const index = await readFile(new URL('../schemas/README.md', import.meta.url), 'utf8')
  for (const filename of definitions) assert.match(index, new RegExp(escapeRegExp(filename)))
  assert.match(index, /Rejected ADR-0004/)
  assert.match(index, /not current llmgov\s+contracts/)
})

function assertClosedObjects(schema, path) {
  if (schema === null || typeof schema !== 'object') return
  if (schema.type === 'object') {
    assert.equal(schema.additionalProperties, false, `${path} must reject additional properties`)
    assert.deepEqual(
      [...(schema.required ?? [])].sort(),
      Object.keys(schema.properties ?? {}).sort(),
      `${path} required members must equal properties`,
    )
  }
  for (const [key, value] of Object.entries(schema)) {
    if (key === 'properties' || key === '$defs') {
      for (const [name, child] of Object.entries(value)) {
        assertClosedObjects(child, `${path}/${key}/${name}`)
      }
    } else if (key === 'items' || key === 'if' || key === 'then' || key === 'else' || key === 'not') {
      assertClosedObjects(value, `${path}/${key}`)
    } else if (key === 'allOf' || key === 'oneOf' || key === 'anyOf') {
      value.forEach((child, index) => assertClosedObjects(child, `${path}/${key}/${index}`))
    }
  }
}

function assertValid(instance, schema) {
  const errors = validate(instance, schema, schema, '$')
  assert.deepEqual(errors, [])
}

function assertInvalid(instance, schema, context = 'instance') {
  assert.notEqual(validate(instance, schema, schema, '$').length, 0, context)
}

function validate(instance, schema, rootSchema, path) {
  if (schema === true) return []
  if (schema === false) return [`${path}: false schema`]
  if (schema.$ref) {
    const { target, root } = resolveRef(schema.$ref, rootSchema)
    return validate(instance, target, root, path)
  }

  const errors = []
  if (schema.oneOf) {
    const matches = schema.oneOf.filter((candidate) => validate(instance, candidate, rootSchema, path).length === 0)
    if (matches.length !== 1) errors.push(`${path}: oneOf matched ${matches.length}`)
  }
  if (schema.allOf) {
    for (const candidate of schema.allOf) errors.push(...validate(instance, candidate, rootSchema, path))
  }
  if (schema.if) {
    const branch = validate(instance, schema.if, rootSchema, path).length === 0 ? schema.then : schema.else
    if (branch) errors.push(...validate(instance, branch, rootSchema, path))
  }
  if ('const' in schema && !isDeepStrictEqual(instance, schema.const)) {
    errors.push(`${path}: const mismatch`)
  }
  if (schema.enum && !schema.enum.some((value) => isDeepStrictEqual(instance, value))) {
    errors.push(`${path}: enum mismatch`)
  }
  if (schema.type && !matchesType(instance, schema.type)) {
    errors.push(`${path}: expected ${schema.type}`)
    return errors
  }
  if (typeof instance === 'string') {
    if (schema.minLength !== undefined && [...instance].length < schema.minLength) {
      errors.push(`${path}: shorter than minLength`)
    }
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(instance)) {
      errors.push(`${path}: pattern mismatch`)
    }
    if (schema.format === 'date-time' && !isRfc3339(instance)) {
      errors.push(`${path}: invalid date-time`)
    }
  }
  if (typeof instance === 'number' && schema.minimum !== undefined && instance < schema.minimum) {
    errors.push(`${path}: below minimum`)
  }
  if (Array.isArray(instance)) {
    if (schema.minItems !== undefined && instance.length < schema.minItems) {
      errors.push(`${path}: fewer than minItems`)
    }
    if (schema.maxItems !== undefined && instance.length > schema.maxItems) {
      errors.push(`${path}: more than maxItems`)
    }
    if (schema.uniqueItems) {
      const tokens = instance.map((value) => canonicalizeJcs(value).toString('hex'))
      if (new Set(tokens).size !== tokens.length) errors.push(`${path}: duplicate array item`)
    }
    if (schema.items) {
      instance.forEach((value, index) => {
        errors.push(...validate(value, schema.items, rootSchema, `${path}[${index}]`))
      })
    }
  }
  if (instance !== null && typeof instance === 'object' && !Array.isArray(instance)) {
    for (const member of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(instance, member)) {
        errors.push(`${path}: missing ${member}`)
      }
    }
    for (const [member, value] of Object.entries(instance)) {
      if (schema.properties?.[member]) {
        errors.push(...validate(value, schema.properties[member], rootSchema, `${path}.${member}`))
      } else if (schema.additionalProperties === false) {
        errors.push(`${path}: additional ${member}`)
      }
    }
  }
  if (schema.not && validate(instance, schema.not, rootSchema, path).length === 0) {
    errors.push(`${path}: matched forbidden schema`)
  }
  return errors
}

function resolveRef(reference, rootSchema) {
  const [identifier, fragment = ''] = reference.split('#', 2)
  const root = identifier ? schemas.get(identifier) : rootSchema
  if (!root) throw new Error(`unresolved schema ${identifier}`)
  let target = root
  if (fragment) {
    for (const encoded of fragment.replace(/^\//, '').split('/')) {
      const member = decodeURIComponent(encoded).replace(/~1/g, '/').replace(/~0/g, '~')
      target = target[member]
      if (target === undefined) throw new Error(`unresolved JSON pointer ${reference}`)
    }
  }
  return { target, root }
}

function matchesType(value, type) {
  if (type === 'object') return value !== null && typeof value === 'object' && !Array.isArray(value)
  if (type === 'array') return Array.isArray(value)
  if (type === 'integer') return Number.isInteger(value)
  return typeof value === type
}

function isRfc3339(value) {
  return (
    /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\.[0-9]+)?(?:Z|[+-][0-9]{2}:[0-9]{2})$/.test(value) &&
    !Number.isNaN(Date.parse(value))
  )
}

async function json(relativePath) {
  return parseJsonBytes(await readFile(new URL(relativePath, import.meta.url)), {
    source: relativePath,
  })
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

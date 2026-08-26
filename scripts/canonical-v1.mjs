#!/usr/bin/env node

import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

export const CANONICAL_PROFILE = 'llmgov-jcs-sha256/v1'

const RULE_INPUT_SCHEMA = 'llmgov.rule-revision-input/v1'
const BUNDLE_INPUT_SCHEMA = 'llmgov.rule-bundle-input/v1'
const RULE_SCHEMA = 'llmgov.rule/v1'
const BUNDLE_SCHEMA = 'llmgov.rule-bundle/v1'

export function canonicalizeJcs(value) {
  assertIJson(value, '$')
  return Buffer.from(serializeJcs(value), 'utf8')
}

export function computeRuleRevision(envelope) {
  const normalized = normalizeRuleEnvelope(envelope)
  const input = {
    schema: RULE_INPUT_SCHEMA,
    rule: normalized.rule,
  }
  const canonical = canonicalizeJcs(input)
  return {
    canonical,
    digest: digest(canonical),
  }
}

export function computeBundleDigest(bundle) {
  const normalized = normalizeBundle(bundle)
  assertBundleStructure(normalized)
  for (const envelope of normalized.rules) {
    assertDigestEqual(
      envelope.revision,
      computeRuleRevision(envelope).digest,
      `rule revision ${formatRuleKey(envelope.rule.key)}`,
    )
  }
  const input = {
    schema: BUNDLE_INPUT_SCHEMA,
    entrypoints: normalized.entrypoints,
    rules: normalized.rules,
    exclusive_groups: normalized.exclusive_groups,
  }
  const canonical = canonicalizeJcs(input)
  return {
    canonical,
    digest: digest(canonical),
  }
}

export function verifyBundle(bundle) {
  const computed = computeBundleDigest(bundle)
  assertDigestEqual(bundle.bundle_digest, computed.digest, 'bundle digest')
  return {
    profile: CANONICAL_PROFILE,
    rule_count: bundle.rules.length,
    bundle_digest: computed.digest,
    canonical_byte_length: computed.canonical.length,
  }
}

function normalizeBundle(bundle) {
  assertObjectKeys(bundle, ['schema', 'bundle_digest', 'entrypoints', 'rules', 'exclusive_groups'], '$')
  if (bundle.schema !== BUNDLE_SCHEMA) {
    throw new Error(`$.schema must be ${BUNDLE_SCHEMA}`)
  }
  if (!Array.isArray(bundle.entrypoints) || bundle.entrypoints.length === 0) {
    throw new Error('$.entrypoints must be a non-empty array')
  }
  if (!Array.isArray(bundle.rules) || bundle.rules.length === 0) {
    throw new Error('$.rules must be a non-empty array')
  }
  if (!Array.isArray(bundle.exclusive_groups)) {
    throw new Error('$.exclusive_groups must be an array')
  }
  const rules = bundle.rules.map((rule) => normalizeRuleEnvelope(rule))
  assertUnique(
    rules.map((rule) => rule.rule.key),
    '$.rules RuleKey',
  )
  assertUnique(
    rules.map((rule) => rule.revision),
    '$.rules revision',
  )
  const groups = bundle.exclusive_groups.map((group, index) => normalizeExclusiveGroup(group, index))
  assertUnique(
    groups.map((group) => group.key),
    '$.exclusive_groups key',
  )
  return {
    schema: BUNDLE_SCHEMA,
    bundle_digest: normalizeDigestRef(bundle.bundle_digest, '$.bundle_digest'),
    entrypoints: sortSet(
      bundle.entrypoints.map((reference, index) =>
        normalizeRuleRevisionRef(reference, `$.entrypoints[${index}]`),
      ),
      '$.entrypoints',
    ),
    rules: [...rules].sort((left, right) => compareJcs(left.rule.key, right.rule.key)),
    exclusive_groups: [...groups].sort((left, right) => compareJcs(left.key, right.key)),
  }
}

function normalizeRuleEnvelope(envelope) {
  assertObjectKeys(envelope, ['schema', 'revision', 'rule'], '$rule')
  if (envelope.schema !== RULE_SCHEMA) {
    throw new Error(`$rule.schema must be ${RULE_SCHEMA}`)
  }
  assertObjectKeys(
    envelope.rule,
    ['key', 'parents', 'scope', 'statement', 'exception_policy'],
    '$rule.rule',
  )
  if (!Array.isArray(envelope.rule.parents)) {
    throw new Error('$rule.rule.parents must be an array')
  }
  return {
    schema: RULE_SCHEMA,
    revision: normalizeDigestRef(envelope.revision, '$rule.revision'),
    rule: {
      key: normalizeRuleKey(envelope.rule.key, '$rule.rule.key'),
      parents: sortSet(
        envelope.rule.parents.map((parent, index) =>
          normalizeRuleRevisionRef(parent, `$rule.rule.parents[${index}]`),
        ),
        '$rule.rule.parents',
      ),
      scope: normalizeProfiledValue(envelope.rule.scope, '$rule.rule.scope'),
      statement: normalizeProfiledValue(envelope.rule.statement, '$rule.rule.statement'),
      exception_policy: normalizeExceptionPolicy(envelope.rule.exception_policy),
    },
  }
}

function normalizeExclusiveGroup(group, index) {
  const path = `$.exclusive_groups[${index}]`
  assertObjectKeys(group, ['key', 'members'], path)
  if (!Array.isArray(group.members) || group.members.length < 2) {
    throw new Error(`${path}.members must contain at least two references`)
  }
  return {
    key: normalizeRuleKey(group.key, `${path}.key`),
    members: sortSet(
      group.members.map((member, memberIndex) =>
        normalizeRuleRevisionRef(member, `${path}.members[${memberIndex}]`),
      ),
      `${path}.members`,
    ),
  }
}

function normalizeRuleRevisionRef(reference, path) {
  assertObjectKeys(reference, ['key', 'revision'], path)
  return {
    key: normalizeRuleKey(reference.key, `${path}.key`),
    revision: normalizeDigestRef(reference.revision, `${path}.revision`),
  }
}

function normalizeRuleKey(key, path) {
  assertObjectKeys(key, ['domain', 'namespace', 'name'], path)
  if (!Array.isArray(key.namespace)) {
    throw new Error(`${path}.namespace must be an array`)
  }
  return {
    domain: key.domain,
    namespace: [...key.namespace],
    name: key.name,
  }
}

function normalizeDigestRef(reference, path) {
  assertObjectKeys(reference, ['algorithm', 'value'], path)
  if (reference.algorithm !== 'sha256') {
    throw new Error(`${path}.algorithm must be sha256 for ${CANONICAL_PROFILE}`)
  }
  if (typeof reference.value !== 'string' || !/^[0-9a-f]{64}$/.test(reference.value)) {
    throw new Error(`${path}.value must be 64 lower-case hexadecimal characters`)
  }
  return {
    algorithm: 'sha256',
    value: reference.value,
  }
}

function normalizeProfiledValue(profiled, path) {
  assertObjectKeys(profiled, ['profile', 'value'], path)
  if (!isPlainObject(profiled.value)) {
    throw new Error(`${path}.value must be an object`)
  }
  assertIJson(profiled, path)
  return {
    profile: profiled.profile,
    value: profiled.value,
  }
}

function normalizeExceptionPolicy(policy) {
  if (!isPlainObject(policy)) {
    throw new Error('$rule.rule.exception_policy must be an object')
  }
  if (policy.mode === 'deny') {
    assertObjectKeys(policy, ['mode'], '$rule.rule.exception_policy')
    return { mode: 'deny' }
  }
  if (policy.mode === 'allow') {
    assertObjectKeys(policy, ['mode', 'constraints'], '$rule.rule.exception_policy')
    return {
      mode: 'allow',
      constraints: normalizeProfiledValue(
        policy.constraints,
        '$rule.rule.exception_policy.constraints',
      ),
    }
  }
  throw new Error('$rule.rule.exception_policy.mode must be deny or allow')
}

function assertBundleStructure(bundle) {
  const rulesByKey = new Map()
  const rulesByRef = new Map()
  for (const envelope of bundle.rules) {
    const keyToken = canonicalToken(envelope.rule.key)
    const refToken = canonicalToken({ key: envelope.rule.key, revision: envelope.revision })
    rulesByKey.set(keyToken, envelope)
    rulesByRef.set(refToken, envelope)
  }
  for (const entrypoint of bundle.entrypoints) {
    assertResolved(rulesByRef, entrypoint, '$.entrypoints')
  }
  for (const envelope of bundle.rules) {
    const childKey = canonicalToken(envelope.rule.key)
    for (const parent of envelope.rule.parents) {
      assertResolved(rulesByRef, parent, `parents of ${formatRuleKey(envelope.rule.key)}`)
      if (canonicalToken(parent.key) === childKey) {
        throw new Error(`self-parent is forbidden for ${formatRuleKey(envelope.rule.key)}`)
      }
    }
  }
  const visiting = new Set()
  const visited = new Set()
  const visit = (refToken) => {
    if (visiting.has(refToken)) {
      throw new Error(`parent cycle includes ${refToken}`)
    }
    if (visited.has(refToken)) return
    visiting.add(refToken)
    for (const parent of rulesByRef.get(refToken).rule.parents) {
      visit(canonicalToken(parent))
    }
    visiting.delete(refToken)
    visited.add(refToken)
  }
  for (const refToken of rulesByRef.keys()) visit(refToken)

  const groups = bundle.exclusive_groups.map((group) => {
    const members = new Set()
    for (const member of group.members) {
      assertResolved(rulesByRef, member, `exclusive group ${formatRuleKey(group.key)}`)
      members.add(canonicalToken(member))
    }
    return { key: group.key, members }
  })
  const ancestors = (envelope) => {
    const found = new Set()
    const pending = envelope.rule.parents.map((parent) => canonicalToken(parent))
    while (pending.length > 0) {
      const parent = pending.pop()
      if (found.has(parent)) continue
      found.add(parent)
      pending.push(...rulesByRef.get(parent).rule.parents.map((item) => canonicalToken(item)))
    }
    return found
  }
  for (const envelope of bundle.rules) {
    const inherited = ancestors(envelope)
    for (const group of groups) {
      let count = 0
      for (const member of group.members) {
        if (inherited.has(member)) count += 1
      }
      if (count > 1) {
        throw new Error(
          `${formatRuleKey(envelope.rule.key)} inherits more than one member of exclusive group ${formatRuleKey(group.key)}`,
        )
      }
    }
  }
}

function assertResolved(rulesByRef, reference, context) {
  const token = canonicalToken(reference)
  if (!rulesByRef.has(token)) {
    throw new Error(`unresolved exact rule revision in ${context}: ${token}`)
  }
}

function assertObjectKeys(value, expected, path) {
  if (!isPlainObject(value)) {
    throw new Error(`${path} must be an object`)
  }
  const actual = Object.keys(value).sort()
  const wanted = [...expected].sort()
  if (actual.length !== wanted.length || actual.some((key, index) => key !== wanted[index])) {
    throw new Error(`${path} must contain exactly [${wanted.join(', ')}]`)
  }
}

function sortSet(values, path) {
  const sorted = [...values].sort(compareJcs)
  for (let index = 1; index < sorted.length; index += 1) {
    if (compareJcs(sorted[index - 1], sorted[index]) === 0) {
      throw new Error(`${path} contains a duplicate canonical value`)
    }
  }
  return sorted
}

function assertUnique(values, path) {
  const tokens = new Set()
  for (const value of values) {
    const token = canonicalToken(value)
    if (tokens.has(token)) {
      throw new Error(`${path} contains a duplicate value`)
    }
    tokens.add(token)
  }
}

function compareJcs(left, right) {
  return Buffer.compare(canonicalizeJcs(left), canonicalizeJcs(right))
}

function canonicalToken(value) {
  return canonicalizeJcs(value).toString('hex')
}

function assertIJson(value, path) {
  if (value === null || typeof value === 'boolean') return
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new Error(`${path} contains a non-finite number`)
    }
    return
  }
  if (typeof value === 'string') {
    assertUnicodeScalarSequence(value, path)
    return
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertIJson(item, `${path}[${index}]`))
    return
  }
  if (isPlainObject(value)) {
    for (const [key, item] of Object.entries(value)) {
      assertUnicodeScalarSequence(key, `${path} property name`)
      assertIJson(item, `${path}.${key}`)
    }
    return
  }
  throw new Error(`${path} contains a non-JSON value`)
}

function assertUnicodeScalarSequence(value, path) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = value.charCodeAt(index + 1)
      if (!(next >= 0xdc00 && next <= 0xdfff)) {
        throw new Error(`${path} contains an unpaired high surrogate`)
      }
      index += 1
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      throw new Error(`${path} contains an unpaired low surrogate`)
    }
  }
}

function serializeJcs(value) {
  if (value === null || typeof value === 'boolean' || typeof value === 'number' || typeof value === 'string') {
    return JSON.stringify(value)
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => serializeJcs(item)).join(',')}]`
  }
  const members = Object.keys(value)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${serializeJcs(value[key])}`)
  return `{${members.join(',')}}`
}

function digest(bytes) {
  return {
    algorithm: 'sha256',
    value: createHash('sha256').update(bytes).digest('hex'),
  }
}

function assertDigestEqual(claimed, computed, context) {
  const normalizedClaim = normalizeDigestRef(claimed, context)
  if (normalizedClaim.value !== computed.value) {
    throw new Error(`${context} mismatch: claimed ${normalizedClaim.value}, computed ${computed.value}`)
  }
}

function formatRuleKey(key) {
  return [key.domain, ...key.namespace, key.name].join('::')
}

function isPlainObject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

async function main(argv) {
  const [command, filename] = argv
  if (!command || !filename) {
    throw new Error(
      'usage: canonical-v1.mjs compute-rules|compute-bundle|verify-bundle|verify-vectors FILE',
    )
  }
  const instance = JSON.parse(await readFile(filename, 'utf8'))
  if (command === 'compute-rules') {
    if (!Array.isArray(instance.rules)) throw new Error('bundle rules array is required')
    const results = instance.rules.map((envelope) => {
      const computed = computeRuleRevision(envelope)
      return {
        key: envelope.rule.key,
        revision: computed.digest,
        canonical_byte_length: computed.canonical.length,
        canonical_input: computed.canonical.toString('utf8'),
      }
    })
    process.stdout.write(`${JSON.stringify({ profile: CANONICAL_PROFILE, rules: results }, null, 2)}\n`)
    return
  }
  if (command === 'compute-bundle') {
    const computed = computeBundleDigest(instance)
    process.stdout.write(
      `${JSON.stringify(
        {
          profile: CANONICAL_PROFILE,
          bundle_digest: computed.digest,
          canonical_byte_length: computed.canonical.length,
          canonical_input: computed.canonical.toString('utf8'),
        },
        null,
        2,
      )}\n`,
    )
    return
  }
  if (command === 'verify-bundle') {
    process.stdout.write(`${JSON.stringify(verifyBundle(instance), null, 2)}\n`)
    return
  }
  if (command === 'verify-vectors') {
    const result = await verifyVectors(instance, dirname(resolve(filename)))
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)
    return
  }
  throw new Error(`unknown command: ${command}`)
}

async function verifyVectors(vectors, vectorDirectory) {
  assertObjectKeys(vectors, ['schema', 'profile', 'jcs_cases', 'cases'], '$vectors')
  if (vectors.schema !== 'llmgov.canonical-vectors/v1') {
    throw new Error('$vectors.schema must be llmgov.canonical-vectors/v1')
  }
  if (vectors.profile !== CANONICAL_PROFILE) {
    throw new Error(`$vectors.profile must be ${CANONICAL_PROFILE}`)
  }
  if (!Array.isArray(vectors.cases) || vectors.cases.length === 0) {
    throw new Error('$vectors.cases must be a non-empty array')
  }
  if (!Array.isArray(vectors.jcs_cases) || vectors.jcs_cases.length === 0) {
    throw new Error('$vectors.jcs_cases must be a non-empty array')
  }
  const jcsCaseIds = new Set()
  for (const [caseIndex, vectorCase] of vectors.jcs_cases.entries()) {
    const casePath = `$vectors.jcs_cases[${caseIndex}]`
    assertObjectKeys(vectorCase, ['id', 'input', 'canonical', 'sha256'], casePath)
    if (jcsCaseIds.has(vectorCase.id)) throw new Error(`${casePath}.id is duplicated`)
    jcsCaseIds.add(vectorCase.id)
    const canonical = canonicalizeJcs(vectorCase.input)
    if (canonical.toString('utf8') !== vectorCase.canonical) {
      throw new Error(`${casePath}.canonical does not match RFC 8785 output`)
    }
    if (digest(canonical).value !== vectorCase.sha256) {
      throw new Error(`${casePath}.sha256 does not match canonical bytes`)
    }
  }
  const caseIds = new Set()
  for (const [caseIndex, vectorCase] of vectors.cases.entries()) {
    const casePath = `$vectors.cases[${caseIndex}]`
    assertObjectKeys(vectorCase, ['id', 'fixture', 'rules', 'bundle'], casePath)
    if (caseIds.has(vectorCase.id)) throw new Error(`${casePath}.id is duplicated`)
    caseIds.add(vectorCase.id)
    if (typeof vectorCase.fixture !== 'string' || vectorCase.fixture.length === 0) {
      throw new Error(`${casePath}.fixture must be a non-empty string`)
    }
    if (!Array.isArray(vectorCase.rules) || vectorCase.rules.length === 0) {
      throw new Error(`${casePath}.rules must be a non-empty array`)
    }
    assertObjectKeys(vectorCase.bundle, ['digest', 'canonical_byte_length'], `${casePath}.bundle`)
    const bundle = JSON.parse(
      await readFile(resolve(vectorDirectory, vectorCase.fixture), 'utf8'),
    )
    const expectedRules = new Map()
    for (const [ruleIndex, expected] of vectorCase.rules.entries()) {
      const rulePath = `${casePath}.rules[${ruleIndex}]`
      assertObjectKeys(expected, ['key', 'revision', 'canonical_byte_length'], rulePath)
      const key = normalizeRuleKey(expected.key, `${rulePath}.key`)
      const token = canonicalToken(key)
      if (expectedRules.has(token)) throw new Error(`${rulePath}.key is duplicated`)
      expectedRules.set(token, {
        key,
        revision: normalizeDigestRef(expected.revision, `${rulePath}.revision`),
        canonicalByteLength: expected.canonical_byte_length,
      })
    }
    if (expectedRules.size !== bundle.rules.length) {
      throw new Error(`${casePath}.rules count does not match the fixture`)
    }
    for (const envelope of bundle.rules) {
      const token = canonicalToken(normalizeRuleKey(envelope.rule.key, '$fixture.rule.key'))
      const expected = expectedRules.get(token)
      if (!expected) {
        throw new Error(`${casePath} has no vector for ${formatRuleKey(envelope.rule.key)}`)
      }
      const computed = computeRuleRevision(envelope)
      assertDigestEqual(expected.revision, computed.digest, `${casePath} rule vector`)
      if (expected.canonicalByteLength !== computed.canonical.length) {
        throw new Error(`${casePath} rule canonical byte length mismatch`)
      }
    }
    const computedBundle = computeBundleDigest(bundle)
    assertDigestEqual(
      normalizeDigestRef(vectorCase.bundle.digest, `${casePath}.bundle.digest`),
      computedBundle.digest,
      `${casePath} bundle vector`,
    )
    if (vectorCase.bundle.canonical_byte_length !== computedBundle.canonical.length) {
      throw new Error(`${casePath} bundle canonical byte length mismatch`)
    }
  }
  return {
    profile: CANONICAL_PROFILE,
    jcs_vector_case_count: vectors.jcs_cases.length,
    vector_case_count: vectors.cases.length,
    verified: true,
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    process.stderr.write(`${error.message}\n`)
    process.exitCode = 1
  })
}

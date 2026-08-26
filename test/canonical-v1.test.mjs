import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  canonicalizeJcs,
  computeBundleDigest,
  computeRuleRevision,
  verifyBundle,
} from '../scripts/canonical-v1.mjs'

const multipleParents = await fixture('fixtures/schema/v1/valid-multiple-parents.json')
const unlinkedCandidate = await fixture('fixtures/schema/v1/valid-unlinked-candidate.json')

test('verifies both fixed bundle vectors', () => {
  assert.equal(
    verifyBundle(multipleParents).bundle_digest.value,
    '7e18581286709e9d7e8a66a13e1cf5e5a8d626e8b3e1b6fd3651bb0e68a29c12',
  )
  assert.equal(
    verifyBundle(unlinkedCandidate).bundle_digest.value,
    '571444f981783d3b66a0a638b08a9cdfa7d8b93ac5872e7a2fe969dff3517190',
  )
})

test('semantic set input order does not change identity', () => {
  const original = structuredClone(multipleParents)
  const permuted = structuredClone(multipleParents)
  permuted.rules.reverse()
  permuted.rules.find((item) => item.rule.key.name === 'SERVICE_POLICY').rule.parents.reverse()
  assert.deepEqual(computeBundleDigest(permuted).digest, computeBundleDigest(original).digest)

  const entrypointLeft = structuredClone(multipleParents)
  entrypointLeft.entrypoints.push(reference(entrypointLeft.rules[0]))
  const entrypointRight = structuredClone(entrypointLeft)
  entrypointRight.entrypoints.reverse()
  assert.deepEqual(
    computeBundleDigest(entrypointRight).digest,
    computeBundleDigest(entrypointLeft).digest,
  )

  const groupsLeft = structuredClone(unlinkedCandidate)
  const members = groupsLeft.rules.map((item) => reference(item))
  groupsLeft.exclusive_groups = [
    {
      key: { domain: 'delivery', namespace: ['groups'], name: 'BETA' },
      members: [...members].reverse(),
    },
    {
      key: { domain: 'delivery', namespace: ['groups'], name: 'ALPHA' },
      members: [...members],
    },
  ]
  const groupsRight = structuredClone(groupsLeft)
  groupsRight.exclusive_groups.reverse()
  for (const group of groupsRight.exclusive_groups) group.members.reverse()
  assert.deepEqual(computeBundleDigest(groupsRight).digest, computeBundleDigest(groupsLeft).digest)
})

test('array order inside a profiled value remains identity-bearing', () => {
  const left = structuredClone(unlinkedCandidate.rules[0])
  left.rule.statement.value.sequence = [1, 2]
  const right = structuredClone(left)
  right.rule.statement.value.sequence.reverse()
  assert.notDeepEqual(computeRuleRevision(right).digest, computeRuleRevision(left).digest)
})

test('fails closed on claimed digest mismatch', () => {
  const bundle = structuredClone(unlinkedCandidate)
  bundle.bundle_digest.value = '0'.repeat(64)
  assert.throws(() => verifyBundle(bundle), /bundle digest mismatch/)
})

test('fails closed on unresolved exact parent revision', () => {
  const bundle = structuredClone(multipleParents)
  bundle.rules.find((item) => item.rule.key.name === 'SERVICE_POLICY').rule.parents[0].revision.value =
    '0'.repeat(64)
  assert.throws(() => computeBundleDigest(bundle), /unresolved exact rule revision/)
})

test('fails closed on parent cycles', () => {
  const bundle = structuredClone(unlinkedCandidate)
  bundle.rules[0].rule.parents = [reference(bundle.rules[1])]
  bundle.rules[1].rule.parents = [reference(bundle.rules[0])]
  assert.throws(() => computeBundleDigest(bundle), /parent cycle/)
})

test('fails closed on duplicate set values', () => {
  const bundle = structuredClone(multipleParents)
  const child = bundle.rules.find((item) => item.rule.key.name === 'SERVICE_POLICY')
  child.rule.parents.push(structuredClone(child.rule.parents[0]))
  assert.throws(() => computeBundleDigest(bundle), /duplicate canonical value/)
})

test('fails closed on exclusive parent conflicts', () => {
  const bundle = structuredClone(multipleParents)
  bundle.exclusive_groups = [
    {
      key: { domain: 'delivery', namespace: ['groups'], name: 'BASELINES' },
      members: bundle.rules.slice(0, 2).map((item) => reference(item)),
    },
  ]
  assert.throws(() => computeBundleDigest(bundle), /inherits more than one member/)
})

test('matches RFC 8785 primitive and UTF-16 property ordering', () => {
  const primitives = {
    numbers: [333333333.33333329, 1e30, 4.5, 0.002, 1e-27],
    string: "€$\u000f\nA'B\"\\\\\"/",
    literals: [null, true, false],
  }
  assert.equal(
    canonicalizeJcs(primitives).toString('utf8'),
    "{\"literals\":[null,true,false],\"numbers\":[333333333.3333333,1e+30,4.5,0.002,1e-27],\"string\":\"€$\\u000f\\nA'B\\\"\\\\\\\\\\\"/\"}",
  )
  const properties = {
    '€': 'Euro Sign',
    '\r': 'Carriage Return',
    'דּ': 'Hebrew Letter Dalet With Dagesh',
    '1': 'One',
    '😀': 'Emoji: Grinning Face',
    '': 'Control',
    'ö': 'Latin Small Letter O With Diaeresis',
  }
  assert.equal(
    canonicalizeJcs(properties).toString('utf8'),
    "{\"\\r\":\"Carriage Return\",\"1\":\"One\",\"\":\"Control\",\"ö\":\"Latin Small Letter O With Diaeresis\",\"€\":\"Euro Sign\",\"😀\":\"Emoji: Grinning Face\",\"דּ\":\"Hebrew Letter Dalet With Dagesh\"}",
  )
})

test('rejects non-I-JSON runtime values', () => {
  assert.throws(() => canonicalizeJcs('\ud800'), /unpaired high surrogate/)
  assert.throws(() => canonicalizeJcs(Number.POSITIVE_INFINITY), /non-finite number/)
  assert.throws(() => canonicalizeJcs(new Date('2026-08-26T00:00:00Z')), /non-JSON value/)
})

function reference(envelope) {
  return {
    key: structuredClone(envelope.rule.key),
    revision: structuredClone(envelope.revision),
  }
}

async function fixture(relativePath) {
  return JSON.parse(await readFile(new URL(relativePath, import.meta.url), 'utf8'))
}

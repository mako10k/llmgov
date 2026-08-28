import { fileURLToPath } from 'node:url'

import { createGitTreeRepositoryReader } from '../../scripts/repository-reader-v1.mjs'

export const ACCEPTED_V17 = Object.freeze({
  package_commit: '69cdf2546d1319168dfd3d6f645017c0b97d1e4e',
  git_basis: 'commit:9599c071fffdf964f25aad1ffd538a418840e694',
  snapshot_path: 'docs/reviews/adr-0005/proposal-snapshot-v17.json',
  universe_path: 'docs/reviews/adr-0005/repository-universe-v17.json',
  adr_path: 'docs/adr/0005-independent-pre-approval-review-gate.md',
  report_path: 'docs/reviews/adr-0005/review-report-pass-15.json',
  attestation_path: 'docs/reviews/adr-0005/attestation-pass-15.json',
  request_path: 'docs/approvals/adr-0005-attempt-001-request.json',
  assessment_path: 'docs/approvals/adr-0005-attempt-001-assessment.json',
  receipt_path: 'docs/approvals/adr-0005-attempt-001-receipt.json',
  pass10_body_path: 'docs/reviews/adr-0005/pass-10-final-review.md',
  pass10_report_path: 'docs/reviews/adr-0005/review-report-pass-10.json',
  proposal_digest: '0abb56721cd1bdbb290ef74bc42a8f1b906624a894207839d6bb387d74defab3',
  universe_jcs_sha256: '444ba1b47ccf1da3988f583b218fef5bd5797f64885760f3be2638c5ebbd96ee',
  proposed_adr_sha256: '81c6798fe3d2537a8ba28eda2eecaaed8fc4882f6d0afaa32e227770b56aad92',
  accepted_adr_sha256: 'c512d0a17caa24207d03eccd1edfd02864e57fd211b68869b722613f5e20deeb',
  report_digest: 'baa78ecc78061889bbdaa7f1a52e95047707d9095c236d51864a463ceaabe2d6',
  attestation_digest: '03d12a5df3bdad2fd131a2e6250415066733698323292722b0c90797bcf6b0df',
  request_digest: '0b7e968db6b37b7e4c81af7a43d3f2f7c83e8f58f3540d8346adab5c1f9c0a0e',
  assessment_digest: '6650b0021dc44d90a0a97aa2111ad95d5baa6049aed2fa87f74bea35f12eaad4',
  receipt_digest: '1ca02ec27da5ae7e878bbc90dca0450cf5b394d3fe1776b2c7a93ba4896f5735',
  pass10_body_sha256: 'd0cf33414eee0a2a599fd292a9588bffa85503677a0d22687deb5017a956f07e',
  pass10_report_byte_sha256: '361c6f22bf2e3280c3ffbe708470600fa2e98cf91edd5993779f38dc1a5b3bff',
  pass10_wrapper_digest: '8e71be56bc6f5a9a38abeaed3a692fa8eac2dc521e80528486ec51b21dcb22d6',
})

export async function loadAcceptedV17Tree() {
  const root = fileURLToPath(new URL('../..', import.meta.url))
  const source = await createGitTreeRepositoryReader(root, ACCEPTED_V17.package_commit)
  const files = new Map()
  for (const entry of await source.listEntries()) {
    files.set(entry.path, {
      kind: entry.kind,
      ...(entry.mode ? { mode: entry.mode } : {}),
      ...(entry.kind === 'regular-file' ? { bytes: await source.read(entry.path) } : {}),
    })
  }
  return files
}

export function createAcceptedV17Reader(tree, options = {}) {
  const byteOverrides = options.byteOverrides ?? new Map()
  const modeOverrides = options.modeOverrides ?? new Map()
  const kindOverrides = options.kindOverrides ?? new Map()
  const omitted = options.omitted ?? new Set()
  const additions = options.additions ?? new Map()
  const paths = new Set([...tree.keys(), ...additions.keys(), ...byteOverrides.keys()])

  function selected(path) {
    if (omitted.has(path)) return null
    const base = additions.get(path) ?? tree.get(path)
    if (!base) return null
    const kind = kindOverrides.get(path) ?? base.kind
    const mode = modeOverrides.get(path) ?? base.mode
    const bytes = byteOverrides.has(path) ? byteOverrides.get(path) : base.bytes
    return {
      kind,
      ...(kind === 'regular-file' ? { mode: mode ?? '100644', bytes: Buffer.from(bytes) } : {}),
    }
  }

  return {
    kind: 'accepted-v17-fixture',
    root_id: 'repository-root',
    async basis() {
      return options.basis ?? ACCEPTED_V17.git_basis
    },
    async listEntries() {
      return [...paths]
        .map((path) => [path, selected(path)])
        .filter(([, entry]) => entry !== null)
        .map(([path, entry]) => ({
          path,
          presence: 'present',
          kind: entry.kind,
          ...(entry.mode ? { mode: entry.mode } : {}),
        }))
        .sort((left, right) => compareUnicode(left.path, right.path))
    },
    async observe(path) {
      const entry = selected(path)
      return entry
        ? { presence: 'present', ...entry, ...(entry.bytes ? { bytes: Buffer.from(entry.bytes) } : {}) }
        : { presence: 'absent' }
    },
    async read(path) {
      const entry = selected(path)
      if (!entry || entry.kind !== 'regular-file') throw new Error(`${path} is not a regular file`)
      return Buffer.from(entry.bytes)
    },
  }
}

export function jsonMutation(tree, path, mutate) {
  const value = JSON.parse(tree.get(path).bytes.toString('utf8'))
  mutate(value)
  return Buffer.from(`${JSON.stringify(value, null, 2)}\n`)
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

import assert from 'node:assert/strict'
import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'

import {
  assertRepositoryPath,
  createFilesystemRepositoryReader,
  createGitTreeRepositoryReader,
} from '../scripts/repository-reader-v1.mjs'

test('repository path grammar rejects aliases, traversal, globbing, and backslashes', () => {
  assert.equal(assertRepositoryPath('docs/adr/0005-example.md'), 'docs/adr/0005-example.md')
  for (const value of ['/absolute', 'a//b', 'a/./b', 'a/../b', 'a\\b', 'a/*']) {
    assert.throws(() => assertRepositoryPath(value), { code: 'REPOSITORY_PATH_INVALID' })
  }
})

test('filesystem reader does not follow symlinks and normalizes executable mode', async () => {
  const temporaryRoot = process.platform === 'linux' ? '/tmp' : tmpdir()
  const root = await mkdtemp(path.join(temporaryRoot, 'llmgov-reader-'))
  try {
    await mkdir(path.join(root, 'docs'))
    await writeFile(path.join(root, 'plain.txt'), 'plain', { mode: 0o644 })
    await writeFile(path.join(root, 'docs', 'nested.txt'), 'nested', { mode: 0o755 })
    await symlink('plain.txt', path.join(root, 'link.txt'))
    const reader = await createFilesystemRepositoryReader(root, { gitBasis: 'commit:fixture' })
    const entries = await reader.listEntries()
    assert.deepEqual(
      entries.filter((entry) => entry.kind !== 'directory'),
      [
        { path: 'docs/nested.txt', presence: 'present', kind: 'regular-file', mode: '100755' },
        { path: 'link.txt', presence: 'present', kind: 'symlink' },
        { path: 'plain.txt', presence: 'present', kind: 'regular-file', mode: '100644' },
      ],
    )
    assert.deepEqual(await reader.observe('link.txt'), { presence: 'present', kind: 'symlink' })
    assert.equal((await reader.read('plain.txt')).toString(), 'plain')
    assert.equal(await reader.basis(), 'commit:fixture')
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('Git tree reader exposes exact commit bytes without working-tree writes', async () => {
  const root = new URL('..', import.meta.url).pathname
  const reader = await createGitTreeRepositoryReader(root, 'HEAD')
  assert.match(await reader.basis(), /^commit:[0-9a-f]{40}$/)
  const observed = await reader.observe('docs/adr/0001-pluggable-record-backends-and-address-notation.md')
  assert.equal(observed.presence, 'present')
  assert.equal(observed.kind, 'regular-file')
  assert.match(observed.bytes.toString('utf8'), /^# ADR-0001:/)
})

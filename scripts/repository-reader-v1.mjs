import { execFile } from 'node:child_process'
import { constants } from 'node:fs'
import { lstat, open, readdir, realpath } from 'node:fs/promises'
import path from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export class RepositoryReaderError extends Error {
  constructor(code, message, details = {}) {
    super(message)
    this.name = 'RepositoryReaderError'
    this.code = code
    Object.assign(this, details)
  }
}

export function assertRepositoryPath(value) {
  if (typeof value !== 'string' || value.length === 0) {
    throw new RepositoryReaderError('REPOSITORY_PATH_INVALID', 'path must be non-empty')
  }
  if (
    value.startsWith('/') ||
    value.includes('\\') ||
    value.includes('\0') ||
    /[*?\[\]{}]/u.test(value)
  ) {
    throw new RepositoryReaderError('REPOSITORY_PATH_INVALID', `invalid repository path ${value}`)
  }
  const segments = value.split('/')
  if (segments.some((segment) => segment.length === 0 || segment === '.' || segment === '..')) {
    throw new RepositoryReaderError('REPOSITORY_PATH_INVALID', `invalid repository path ${value}`)
  }
  return value
}

/**
 * Read a live working tree without following symlinks. The adapter has no
 * mutation methods; all governance decisions remain in the pure verifier.
 */
export async function createFilesystemRepositoryReader(root, options = {}) {
  const canonicalRoot = await realpath(root)
  const gitExecutable = options.gitExecutable ?? 'git'
  return Object.freeze({
    kind: 'filesystem',
    root_id: options.rootId ?? 'repository-root',
    async basis() {
      if (options.gitBasis) return options.gitBasis
      const { stdout } = await execFileAsync(gitExecutable, ['rev-parse', '--verify', 'HEAD'], {
        cwd: canonicalRoot,
        encoding: 'utf8',
      })
      return `commit:${stdout.trim()}`
    },
    async listEntries() {
      const entries = []
      await walkFilesystem(canonicalRoot, '', entries)
      return entries.sort(comparePath)
    },
    async observe(repositoryPath) {
      return observeFilesystem(canonicalRoot, assertRepositoryPath(repositoryPath))
    },
    async read(repositoryPath) {
      const observed = await observeFilesystem(canonicalRoot, assertRepositoryPath(repositoryPath))
      if (observed.presence !== 'present' || observed.kind !== 'regular-file') {
        throw new RepositoryReaderError(
          'REPOSITORY_PATH_NOT_REGULAR_FILE',
          `${repositoryPath} is not a regular file`,
          { observation: observed },
        )
      }
      return observed.bytes
    },
  })
}

/**
 * Read one immutable Git tree by object ID. This adapter uses only read-only
 * plumbing commands and treats symlinks and gitlinks as non-regular entries.
 */
export async function createGitTreeRepositoryReader(root, revision, options = {}) {
  const canonicalRoot = await realpath(root)
  const gitExecutable = options.gitExecutable ?? 'git'
  const commit = await gitText(gitExecutable, canonicalRoot, [
    'rev-parse',
    '--verify',
    `${revision}^{commit}`,
  ])
  let entryMap = null
  async function entries() {
    if (entryMap) return entryMap
    const { stdout } = await execFileAsync(
      gitExecutable,
      ['ls-tree', '-rz', '--full-tree', commit],
      { cwd: canonicalRoot, encoding: 'buffer', maxBuffer: 128 * 1024 * 1024 },
    )
    entryMap = parseGitTree(stdout)
    return entryMap
  }
  return Object.freeze({
    kind: 'git-tree',
    root_id: options.rootId ?? 'repository-root',
    async basis() {
      return `commit:${commit}`
    },
    async listEntries() {
      return [...(await entries()).values()].map(publicGitEntry).sort(comparePath)
    },
    async observe(repositoryPath) {
      const selected = (await entries()).get(assertRepositoryPath(repositoryPath))
      if (!selected) return { presence: 'absent' }
      if (selected.kind !== 'regular-file') return publicGitEntry(selected)
      return { ...publicGitEntry(selected), bytes: await readGitBlob(selected.oid) }
    },
    async read(repositoryPath) {
      const selected = (await entries()).get(assertRepositoryPath(repositoryPath))
      if (!selected || selected.kind !== 'regular-file') {
        throw new RepositoryReaderError(
          'REPOSITORY_PATH_NOT_REGULAR_FILE',
          `${repositoryPath} is not a regular file`,
        )
      }
      return readGitBlob(selected.oid)
    },
  })

  async function readGitBlob(oid) {
    const { stdout } = await execFileAsync(gitExecutable, ['cat-file', 'blob', oid], {
      cwd: canonicalRoot,
      encoding: 'buffer',
      maxBuffer: 128 * 1024 * 1024,
    })
    return Buffer.from(stdout)
  }
}

async function walkFilesystem(root, relativeDirectory, entries) {
  const absoluteDirectory = relativeDirectory
    ? path.join(root, ...relativeDirectory.split('/'))
    : root
  const directoryEntries = await readdir(absoluteDirectory, { withFileTypes: true })
  directoryEntries.sort((left, right) => compareUnicode(left.name, right.name))
  for (const entry of directoryEntries) {
    if (relativeDirectory === '' && entry.name === '.git') continue
    const repositoryPath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name
    const absolutePath = path.join(root, ...repositoryPath.split('/'))
    const stats = await lstat(absolutePath)
    if (stats.isDirectory()) {
      entries.push({ path: repositoryPath, presence: 'present', kind: 'directory' })
      await walkFilesystem(root, repositoryPath, entries)
    } else if (stats.isFile()) {
      entries.push({
        path: repositoryPath,
        presence: 'present',
        kind: 'regular-file',
        mode: stats.mode & 0o111 ? '100755' : '100644',
      })
    } else if (stats.isSymbolicLink()) {
      entries.push({ path: repositoryPath, presence: 'present', kind: 'symlink' })
    } else {
      entries.push({ path: repositoryPath, presence: 'present', kind: 'special' })
    }
  }
}

async function observeFilesystem(root, repositoryPath) {
  const absolutePath = path.join(root, ...repositoryPath.split('/'))
  let stats
  try {
    stats = await lstat(absolutePath)
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') return { presence: 'absent' }
    throw error
  }
  if (stats.isSymbolicLink()) return { presence: 'present', kind: 'symlink' }
  if (stats.isDirectory()) return { presence: 'present', kind: 'directory' }
  if (!stats.isFile()) return { presence: 'present', kind: 'special' }
  if (typeof constants.O_NOFOLLOW !== 'number') {
    throw new RepositoryReaderError(
      'REPOSITORY_NOFOLLOW_UNAVAILABLE',
      'platform does not expose O_NOFOLLOW for race-safe regular-file reads',
    )
  }
  let handle
  try {
    handle = await open(absolutePath, constants.O_RDONLY | constants.O_NOFOLLOW)
    const opened = await handle.stat()
    if (!opened.isFile() || opened.dev !== stats.dev || opened.ino !== stats.ino) {
      throw new RepositoryReaderError(
        'REPOSITORY_ENTRY_CHANGED',
        `${repositoryPath} changed while it was being observed`,
      )
    }
    return {
      presence: 'present',
      kind: 'regular-file',
      mode: opened.mode & 0o111 ? '100755' : '100644',
      bytes: await handle.readFile(),
    }
  } catch (error) {
    if (error?.code === 'ELOOP') return { presence: 'present', kind: 'symlink' }
    throw error
  } finally {
    await handle?.close()
  }
}

function parseGitTree(bytes) {
  const entries = new Map()
  for (const record of bytes.toString('utf8').split('\0')) {
    if (record.length === 0) continue
    const tab = record.indexOf('\t')
    const header = record.slice(0, tab).split(' ')
    const repositoryPath = record.slice(tab + 1)
    const [mode, type, oid] = header
    assertRepositoryPath(repositoryPath)
    const kind =
      mode === '100644' || mode === '100755'
        ? 'regular-file'
        : mode === '120000'
          ? 'symlink'
          : mode === '160000'
            ? 'gitlink'
            : type === 'tree'
              ? 'directory'
              : 'special'
    entries.set(repositoryPath, {
      path: repositoryPath,
      presence: 'present',
      kind,
      mode: kind === 'regular-file' ? mode : undefined,
      oid,
    })
  }
  return entries
}

function publicGitEntry(entry) {
  return {
    path: entry.path,
    presence: 'present',
    kind: entry.kind,
    ...(entry.mode ? { mode: entry.mode } : {}),
  }
}

async function gitText(executable, root, args) {
  const { stdout } = await execFileAsync(executable, args, { cwd: root, encoding: 'utf8' })
  return stdout.trim()
}

function comparePath(left, right) {
  return compareUnicode(left.path, right.path)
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

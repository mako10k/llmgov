import { createHash } from 'node:crypto'
import { TextDecoder } from 'node:util'

import { canonicalizeJcs } from './canonical-v1.mjs'

const UTF8_BOM = Buffer.from([0xef, 0xbb, 0xbf])

export class JsonInputError extends Error {
  constructor(code, message, { source = '<json>', offset = null, path = '$', cause = null } = {}) {
    super(`${source}: ${message}`, cause ? { cause } : undefined)
    this.name = 'JsonInputError'
    this.code = code
    this.source = source
    this.offset = offset
    this.path = path
  }
}

/**
 * Parse exact UTF-8 JSON bytes before an ordinary object model can erase
 * duplicate member names. The returned value has also passed the RFC 8785
 * I-JSON checks implemented by canonicalizeJcs.
 */
export function parseJsonBytes(bytes, { source = '<json>' } = {}) {
  const exactBytes = copyBytes(bytes, source)
  if (exactBytes.subarray(0, UTF8_BOM.length).equals(UTF8_BOM)) {
    throw new JsonInputError('JSON_BOM_FORBIDDEN', 'UTF-8 BOM is forbidden', {
      source,
      offset: 0,
    })
  }

  let text
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(exactBytes)
  } catch (error) {
    throw new JsonInputError('JSON_UTF8_INVALID', 'input is not valid UTF-8', {
      source,
      cause: error,
    })
  }

  const value = new DuplicateAwareJsonParser(text, source).parse()
  try {
    canonicalizeJcs(value)
  } catch (error) {
    throw new JsonInputError('JSON_IJSON_INVALID', error.message, {
      source,
      cause: error,
    })
  }
  return value
}

/**
 * Load one record through a caller-supplied byte reader. The address is opaque:
 * this function never parses, normalizes, resolves, or renders it.
 */
export async function readJsonRecord(readBytes, address, { source = '<record>' } = {}) {
  if (typeof readBytes !== 'function') {
    throw new TypeError('readBytes must be a function')
  }
  const exactBytes = copyBytes(await readBytes(address), source)
  return {
    address,
    bytes: exactBytes,
    byte_length: exactBytes.length,
    byte_sha256: sha256Hex(exactBytes),
    value: parseJsonBytes(exactBytes, { source }),
  }
}

export function sha256Hex(bytes) {
  return createHash('sha256').update(copyBytes(bytes, '<sha256-input>')).digest('hex')
}

function copyBytes(bytes, source) {
  if (!(bytes instanceof Uint8Array)) {
    throw new JsonInputError('JSON_BYTES_REQUIRED', 'input must be a Uint8Array', { source })
  }
  return Buffer.from(bytes)
}

class DuplicateAwareJsonParser {
  constructor(text, source) {
    this.text = text
    this.source = source
    this.offset = 0
  }

  parse() {
    this.skipWhitespace()
    const value = this.parseValue('$')
    this.skipWhitespace()
    if (this.offset !== this.text.length) {
      this.fail('JSON_SYNTAX_INVALID', 'unexpected trailing content')
    }
    return value
  }

  parseValue(path) {
    const token = this.text[this.offset]
    if (token === '{') return this.parseObject(path)
    if (token === '[') return this.parseArray(path)
    if (token === '"') return this.parseString(path)
    if (token === 't') return this.parseLiteral('true', true)
    if (token === 'f') return this.parseLiteral('false', false)
    if (token === 'n') return this.parseLiteral('null', null)
    if (token === '-' || isAsciiDigit(token)) return this.parseNumber(path)
    this.fail('JSON_SYNTAX_INVALID', 'expected a JSON value', path)
  }

  parseObject(path) {
    const result = {}
    const names = new Set()
    this.offset += 1
    this.skipWhitespace()
    if (this.consume('}')) return result

    while (true) {
      if (this.text[this.offset] !== '"') {
        this.fail('JSON_SYNTAX_INVALID', 'object member name must be a string', path)
      }
      const nameOffset = this.offset
      const name = this.parseString(path)
      const memberPath = appendPath(path, name)
      if (names.has(name)) {
        this.fail(
          'JSON_DUPLICATE_MEMBER',
          `duplicate object member ${JSON.stringify(name)}`,
          memberPath,
          nameOffset,
        )
      }
      names.add(name)
      this.skipWhitespace()
      this.expect(':', path)
      this.skipWhitespace()
      const value = this.parseValue(memberPath)
      Object.defineProperty(result, name, {
        value,
        enumerable: true,
        configurable: true,
        writable: true,
      })
      this.skipWhitespace()
      if (this.consume('}')) return result
      this.expect(',', path)
      this.skipWhitespace()
    }
  }

  parseArray(path) {
    const result = []
    this.offset += 1
    this.skipWhitespace()
    if (this.consume(']')) return result

    while (true) {
      result.push(this.parseValue(`${path}[${result.length}]`))
      this.skipWhitespace()
      if (this.consume(']')) return result
      this.expect(',', path)
      this.skipWhitespace()
    }
  }

  parseString(path) {
    const start = this.offset
    this.offset += 1
    while (this.offset < this.text.length) {
      const character = this.text[this.offset]
      const code = this.text.charCodeAt(this.offset)
      if (character === '"') {
        this.offset += 1
        const token = this.text.slice(start, this.offset)
        try {
          return JSON.parse(token)
        } catch (error) {
          this.fail('JSON_SYNTAX_INVALID', 'invalid JSON string', path, start, error)
        }
      }
      if (code <= 0x1f) {
        this.fail('JSON_SYNTAX_INVALID', 'unescaped control character in string', path)
      }
      if (character === '\\') {
        this.offset += 1
        const escape = this.text[this.offset]
        if (escape === 'u') {
          const hex = this.text.slice(this.offset + 1, this.offset + 5)
          if (!/^[0-9a-fA-F]{4}$/.test(hex)) {
            this.fail('JSON_SYNTAX_INVALID', 'invalid Unicode escape', path)
          }
          this.offset += 5
          continue
        }
        if (!'"\\/bfnrt'.includes(escape ?? '')) {
          this.fail('JSON_SYNTAX_INVALID', 'invalid string escape', path)
        }
      }
      this.offset += 1
    }
    this.fail('JSON_SYNTAX_INVALID', 'unterminated JSON string', path, start)
  }

  parseNumber(path) {
    const start = this.offset
    const match = /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/.exec(
      this.text.slice(this.offset),
    )
    if (!match) this.fail('JSON_SYNTAX_INVALID', 'invalid JSON number', path)
    this.offset += match[0].length
    const value = Number(match[0])
    if (!Number.isFinite(value)) {
      this.fail('JSON_IJSON_INVALID', 'number is not a finite IEEE 754 value', path, start)
    }
    return value
  }

  parseLiteral(token, value) {
    if (this.text.slice(this.offset, this.offset + token.length) !== token) {
      this.fail('JSON_SYNTAX_INVALID', `invalid literal; expected ${token}`)
    }
    this.offset += token.length
    return value
  }

  skipWhitespace() {
    while (' \t\r\n'.includes(this.text[this.offset] ?? '\u0000')) this.offset += 1
  }

  consume(character) {
    if (this.text[this.offset] !== character) return false
    this.offset += 1
    return true
  }

  expect(character, path) {
    if (!this.consume(character)) {
      this.fail('JSON_SYNTAX_INVALID', `expected ${JSON.stringify(character)}`, path)
    }
  }

  fail(code, message, path = '$', offset = this.offset, cause = null) {
    throw new JsonInputError(code, message, {
      source: this.source,
      offset,
      path,
      cause,
    })
  }
}

function appendPath(path, name) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name)
    ? `${path}.${name}`
    : `${path}[${JSON.stringify(name)}]`
}

function isAsciiDigit(value) {
  return value !== undefined && value >= '0' && value <= '9'
}

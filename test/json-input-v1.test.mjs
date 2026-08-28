import assert from 'node:assert/strict'
import test from 'node:test'

import { JsonInputError, parseJsonBytes, readJsonRecord } from '../scripts/json-input-v1.mjs'

const utf8 = (value) => Buffer.from(value, 'utf8')

test('parses exact UTF-8 JSON bytes and safely preserves __proto__', () => {
  const value = parseJsonBytes(utf8('{"value":1,"__proto__":{"safe":true}}'))
  assert.equal(value.value, 1)
  assert.equal(Object.prototype.hasOwnProperty.call(value, '__proto__'), true)
  assert.deepEqual(value.__proto__, { safe: true })
  assert.equal(Object.getPrototypeOf(value), Object.prototype)
})

test('rejects duplicate members before ordinary object conversion', () => {
  assert.throws(
    () => parseJsonBytes(utf8('{"outer":{"name":1,"name":2}}'), { source: 'duplicate.json' }),
    (error) =>
      error instanceof JsonInputError &&
      error.code === 'JSON_DUPLICATE_MEMBER' &&
      error.path === '$.outer.name' &&
      error.source === 'duplicate.json',
  )
})

test('treats escaped and literal equivalent member names as duplicates', () => {
  assert.throws(
    () => parseJsonBytes(utf8('{"a":1,"\\u0061":2}')),
    (error) => error.code === 'JSON_DUPLICATE_MEMBER' && error.path === '$.a',
  )
})

test('rejects BOM, malformed UTF-8, invalid syntax, invalid Unicode, and non-finite numbers', () => {
  assert.throws(
    () => parseJsonBytes(Buffer.from([0xef, 0xbb, 0xbf, 0x7b, 0x7d])),
    (error) => error.code === 'JSON_BOM_FORBIDDEN',
  )
  assert.throws(
    () => parseJsonBytes(Buffer.from([0x7b, 0x22, 0x78, 0x22, 0x3a, 0xc3, 0x28, 0x7d])),
    (error) => error.code === 'JSON_UTF8_INVALID',
  )
  assert.throws(
    () => parseJsonBytes(utf8('{"value":1,}')),
    (error) => error.code === 'JSON_SYNTAX_INVALID',
  )
  assert.throws(
    () => parseJsonBytes(utf8('{"value":"\\ud800"}')),
    (error) => error.code === 'JSON_IJSON_INVALID',
  )
  assert.throws(
    () => parseJsonBytes(utf8('{"value":1e400}')),
    (error) => error.code === 'JSON_IJSON_INVALID',
  )
})

test('loads through one opaque-address byte-reader call', async () => {
  const address = Object.freeze({ backend: 'example', opaque: ['do', 'not', 'parse'] })
  let calls = 0
  const record = await readJsonRecord(
    async (received) => {
      calls += 1
      assert.strictEqual(received, address)
      return utf8('{"schema":"example/v1"}')
    },
    address,
  )
  assert.equal(calls, 1)
  assert.strictEqual(record.address, address)
  assert.equal(record.value.schema, 'example/v1')
  assert.equal(record.byte_length, 23)
  assert.match(record.byte_sha256, /^[0-9a-f]{64}$/)
})

test('rejects a reader result that is not bytes', async () => {
  await assert.rejects(
    readJsonRecord(async () => '{"not":"bytes"}', 'opaque'),
    (error) => error.code === 'JSON_BYTES_REQUIRED',
  )
})

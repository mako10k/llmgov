import { isDeepStrictEqual } from 'node:util'

import { canonicalizeJcs } from './canonical-v1.mjs'

export class AdrSchemaValidationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'AdrSchemaValidationError'
    this.code = 'ADR_SCHEMA_REGISTRY_INVALID'
  }
}

/**
 * Build the closed schema registry used by the ADR verifier. The caller owns
 * schema retrieval, so local files, embedded resources, or another backend can
 * supply the same records without changing validation semantics.
 */
export function createAdrSchemaRegistry(schemaRecords) {
  const schemas = new Map()
  for (const schema of schemaRecords) {
    if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) {
      throw new AdrSchemaValidationError('schema record must be an object')
    }
    if (typeof schema.$id !== 'string' || schema.$id.length === 0) {
      throw new AdrSchemaValidationError('schema record must have a non-empty $id')
    }
    if (schemas.has(schema.$id)) {
      throw new AdrSchemaValidationError(`duplicate schema ID ${schema.$id}`)
    }
    assertSupportedSchema(schema, schema.$id)
    schemas.set(schema.$id, schema)
  }
  return Object.freeze({
    schemaIds: Object.freeze([...schemas.keys()].sort()),
    validate(instance, schemaId) {
      const schema = schemas.get(schemaId)
      if (!schema) throw new AdrSchemaValidationError(`unknown schema ID ${schemaId}`)
      return validate(instance, schema, schema, '$', schemas)
    },
  })
}

const SUPPORTED_SCHEMA_KEYWORDS = new Set([
  '$schema',
  '$id',
  '$ref',
  '$defs',
  'title',
  'description',
  'type',
  'properties',
  'required',
  'additionalProperties',
  'items',
  'minItems',
  'maxItems',
  'uniqueItems',
  'minLength',
  'minimum',
  'pattern',
  'format',
  'const',
  'enum',
  'oneOf',
  'allOf',
  'if',
  'then',
  'else',
  'not',
])

function assertSupportedSchema(schema, path) {
  if (typeof schema === 'boolean') return
  if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) {
    throw new AdrSchemaValidationError(`${path} must be a schema object or boolean`)
  }
  for (const keyword of Object.keys(schema)) {
    if (!SUPPORTED_SCHEMA_KEYWORDS.has(keyword)) {
      throw new AdrSchemaValidationError(`${path} uses unsupported keyword ${keyword}`)
    }
  }
  for (const [name, child] of Object.entries(schema.properties ?? {})) {
    assertSupportedSchema(child, `${path}/properties/${name}`)
  }
  for (const [name, child] of Object.entries(schema.$defs ?? {})) {
    assertSupportedSchema(child, `${path}/$defs/${name}`)
  }
  if (schema.items !== undefined) assertSupportedSchema(schema.items, `${path}/items`)
  for (const keyword of ['if', 'then', 'else', 'not']) {
    if (schema[keyword] !== undefined) assertSupportedSchema(schema[keyword], `${path}/${keyword}`)
  }
  for (const keyword of ['oneOf', 'allOf']) {
    schema[keyword]?.forEach((child, index) => assertSupportedSchema(child, `${path}/${keyword}/${index}`))
  }
}

export function assertAdrSchemaValid(registry, instance, schemaId) {
  const diagnostics = registry.validate(instance, schemaId)
  if (diagnostics.length > 0) {
    const error = new AdrSchemaValidationError(`record does not conform to ${schemaId}`)
    error.code = 'ADR_SCHEMA_INVALID'
    error.diagnostics = diagnostics
    throw error
  }
  return instance
}

function validate(instance, schema, rootSchema, path, schemas) {
  if (schema === true) return []
  if (schema === false) return [diagnostic(path, 'false schema')]
  if (schema.$ref) {
    const { target, root } = resolveRef(schema.$ref, rootSchema, schemas)
    return validate(instance, target, root, path, schemas)
  }

  const errors = []
  if (schema.oneOf) {
    const matches = schema.oneOf.filter(
      (candidate) => validate(instance, candidate, rootSchema, path, schemas).length === 0,
    )
    if (matches.length !== 1) errors.push(diagnostic(path, `oneOf matched ${matches.length}`))
  }
  if (schema.allOf) {
    for (const candidate of schema.allOf) {
      errors.push(...validate(instance, candidate, rootSchema, path, schemas))
    }
  }
  if (schema.if) {
    const branch =
      validate(instance, schema.if, rootSchema, path, schemas).length === 0
        ? schema.then
        : schema.else
    if (branch) errors.push(...validate(instance, branch, rootSchema, path, schemas))
  }
  if ('const' in schema && !isDeepStrictEqual(instance, schema.const)) {
    errors.push(diagnostic(path, 'const mismatch'))
  }
  if (schema.enum && !schema.enum.some((value) => isDeepStrictEqual(instance, value))) {
    errors.push(diagnostic(path, 'enum mismatch'))
  }
  if (schema.type && !matchesType(instance, schema.type)) {
    errors.push(diagnostic(path, `expected ${schema.type}`))
    return errors
  }
  if (typeof instance === 'string') {
    if (schema.minLength !== undefined && [...instance].length < schema.minLength) {
      errors.push(diagnostic(path, 'shorter than minLength'))
    }
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(instance)) {
      errors.push(diagnostic(path, 'pattern mismatch'))
    }
    if (schema.format === 'date-time' && !isRfc3339(instance)) {
      errors.push(diagnostic(path, 'invalid date-time'))
    }
  }
  if (typeof instance === 'number' && schema.minimum !== undefined && instance < schema.minimum) {
    errors.push(diagnostic(path, 'below minimum'))
  }
  if (Array.isArray(instance)) {
    if (schema.minItems !== undefined && instance.length < schema.minItems) {
      errors.push(diagnostic(path, 'fewer than minItems'))
    }
    if (schema.maxItems !== undefined && instance.length > schema.maxItems) {
      errors.push(diagnostic(path, 'more than maxItems'))
    }
    if (schema.uniqueItems) {
      const tokens = instance.map((value) => canonicalizeJcs(value).toString('hex'))
      if (new Set(tokens).size !== tokens.length) {
        errors.push(diagnostic(path, 'duplicate array item'))
      }
    }
    if (schema.items) {
      instance.forEach((value, index) => {
        errors.push(...validate(value, schema.items, rootSchema, `${path}[${index}]`, schemas))
      })
    }
  }
  if (instance !== null && typeof instance === 'object' && !Array.isArray(instance)) {
    for (const member of schema.required ?? []) {
      if (!Object.prototype.hasOwnProperty.call(instance, member)) {
        errors.push(diagnostic(path, `missing ${member}`))
      }
    }
    for (const [member, value] of Object.entries(instance)) {
      if (schema.properties?.[member]) {
        errors.push(
          ...validate(value, schema.properties[member], rootSchema, `${path}.${member}`, schemas),
        )
      } else if (schema.additionalProperties === false) {
        errors.push(diagnostic(path, `additional ${member}`))
      }
    }
  }
  if (schema.not && validate(instance, schema.not, rootSchema, path, schemas).length === 0) {
    errors.push(diagnostic(path, 'matched forbidden schema'))
  }
  return errors
}

function resolveRef(reference, rootSchema, schemas) {
  const hash = reference.indexOf('#')
  const identifier = hash === -1 ? reference : reference.slice(0, hash)
  const fragment = hash === -1 ? '' : reference.slice(hash + 1)
  const root = identifier ? schemas.get(identifier) : rootSchema
  if (!root) throw new AdrSchemaValidationError(`unresolved schema ${identifier}`)
  let target = root
  if (fragment) {
    if (!fragment.startsWith('/')) {
      throw new AdrSchemaValidationError(`unsupported JSON pointer ${reference}`)
    }
    for (const encoded of fragment.slice(1).split('/')) {
      const member = decodeURIComponent(encoded).replace(/~1/g, '/').replace(/~0/g, '~')
      target = target[member]
      if (target === undefined) {
        throw new AdrSchemaValidationError(`unresolved JSON pointer ${reference}`)
      }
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
    /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\.[0-9]+)?(?:Z|[+-][0-9]{2}:[0-9]{2})$/.test(
      value,
    ) && !Number.isNaN(Date.parse(value))
  )
}

function diagnostic(path, message) {
  return { code: 'ADR_SCHEMA_CONSTRAINT', path, message }
}

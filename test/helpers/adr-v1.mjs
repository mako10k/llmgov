import { readFile } from 'node:fs/promises'

import { createAdrSchemaRegistry } from '../../scripts/adr-schema-runtime-v1.mjs'
import { parseJsonBytes } from '../../scripts/json-input-v1.mjs'

const schemaFiles = [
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

export async function loadAdrSchemaRegistry() {
  const schemas = []
  for (const filename of schemaFiles) {
    const bytes = await readFile(new URL(`../../schemas/${filename}`, import.meta.url))
    schemas.push(parseJsonBytes(bytes, { source: filename }))
  }
  return createAdrSchemaRegistry(schemas)
}

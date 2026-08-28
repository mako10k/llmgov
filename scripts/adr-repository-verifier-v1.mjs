import { createHash } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'

import {
  computeApprovalReceiptDigest,
  computeOwnerDecisionAssessmentDigest,
  computeOwnerDecisionRequestDigest,
  computeProposalDigest,
  computeRepositoryUniverseJcsSha256,
  computeReviewPersistenceAttestationDigest,
  computeReviewReportDigest,
} from './adr-identity-v1.mjs'
import {
  classifyDecisionAttempt,
  deriveAmbiguousComplete,
  deriveDecided,
  findEligibleRequestAttempt,
} from './adr-lifecycle-v1.mjs'
import { canonicalizeJcs } from './canonical-v1.mjs'
import { parseJsonBytes } from './json-input-v1.mjs'
import { assertRepositoryPath } from './repository-reader-v1.mjs'

const SCHEMA_IDS = Object.freeze({
  proposal: 'urn:llmgov:schema:adr-proposal-snapshot:v5',
  universe: 'urn:llmgov:schema:repository-candidate-universe:v5',
  reportV1: 'urn:llmgov:schema:historical-review-report:v1',
  reportV2: 'urn:llmgov:schema:review-report:v2',
  attestation: 'urn:llmgov:schema:review-persistence-attestation:v2',
  request: 'urn:llmgov:schema:owner-decision-request:v1',
  assessment: 'urn:llmgov:schema:owner-decision-assessment:v2',
  receipt: 'urn:llmgov:schema:approval-receipt:v4',
})

export function deriveExpectedUniverseExclusions(snapshot) {
  const exclusions = [
    exclusion(
      snapshot.repository_basis.manifest_path,
      'universe-self',
      'snapshot',
      'Manifest self-exclusion.',
      '100644',
    ),
    exclusion(
      snapshot.repository_basis.snapshot_path,
      'proposal-snapshot',
      'snapshot',
      'Snapshot derived from manifest.',
      '100644',
    ),
    exclusion(
      snapshot.mutable_registry.path,
      snapshot.mutable_registry.role,
      'snapshot',
      snapshot.mutable_registry.reason,
      snapshot.mutable_registry.expected_mode,
    ),
    ...snapshot.review_outputs.map((item) =>
      exclusion(item.path, item.role, 'snapshot', item.reason, item.expected_mode),
    ),
  ]
  for (const attempt of snapshot.decision_attempts) {
    exclusions.push(
      exclusion(
        attempt.request_path,
        'owner-decision-request',
        attempt.attempt_id,
        'Predeclared OwnerDecisionRequest output.',
        attempt.expected_mode,
      ),
      exclusion(
        attempt.assessment_path,
        'decision-assessment',
        attempt.attempt_id,
        'Predeclared OwnerDecisionAssessment output.',
        attempt.expected_mode,
      ),
      exclusion(
        attempt.receipt_path,
        'approval-receipt',
        attempt.attempt_id,
        'Predeclared ApprovalReceipt output.',
        attempt.expected_mode,
      ),
    )
  }
  return exclusions.sort(comparePath)
}

export function renderOwnerDecisionPacket(request) {
  const lines = [
    `DecisionAttempt: ${request.attempt_id}`,
    `ProposalDigest: ${request.proposal_digest}`,
    `ReviewReport: ${request.review_report_path}#sha256=${request.review_report_digest}`,
    `ReviewBodySHA256: ${request.review_body_sha256}`,
    `ReviewPersistenceAttestation: ${request.review_persistence_attestation_path}#sha256=${request.review_persistence_attestation_digest}`,
    `ReproducedEvidenceJCS: ${canonicalizeJcs(request.reproduced_evidence).toString('utf8')}`,
    `UnreproducedEvidenceJCS: ${canonicalizeJcs(request.unreproduced_evidence).toString('utf8')}`,
    `RecommendationsJCS: ${canonicalizeJcs(request.recommendations).toString('utf8')}`,
    `RisksJCS: ${canonicalizeJcs(request.risks).toString('utf8')}`,
    `RequestKind: ${request.request_kind}`,
    `DecisionOwnerID: ${request.decision_owner_id}`,
    `RequestTextJCS: ${canonicalizeJcs(request.request_text).toString('utf8')}`,
  ]
  return Buffer.from(`${lines.join('\n')}\n`, 'utf8')
}

export async function verifyCommonPreDecision(options) {
  return verifyPackage({ ...options, phase: 'common-pre-decision', adrState: 'proposed' })
}

export async function verifyPhaseB(options) {
  return verifyPackage({ ...options, phase: 'phase-b', adrState: options.adrState ?? 'proposed' })
}

export async function verifyProposalRepository(options) {
  const diagnostics = []
  const context = await loadRootRecords(options, diagnostics)
  if (!context) return result(diagnostics)
  await verifyRepository(context, options, diagnostics)
  return result(diagnostics, publicContext(context))
}

async function verifyPackage(options) {
  const diagnostics = []
  const context = await loadRootRecords(options, diagnostics)
  if (!context) return result(diagnostics)
  const review = await loadAndVerifyReview(context, options, diagnostics)
  const attempts = await loadAttempts(context, options, diagnostics)
  const currentIndex =
    options.currentAttemptIndex ??
    (options.phase === 'phase-b'
      ? attempts.findIndex((attempt) => attempt.classification.state === 'RECEIPT_RECORDED')
      : null)

  const transition =
    options.phase === 'phase-b' && currentIndex >= 0 && attempts[currentIndex]?.receipt?.value
      ? {
          decision: attempts[currentIndex].receipt.value.decision,
          receipt_path: context.snapshot.decision_attempts[currentIndex].receipt_path,
          receipt_digest: computeApprovalReceiptDigest(attempts[currentIndex].receipt.value).value,
        }
      : null
  await verifyRepository(context, { ...options, transition }, diagnostics)

  const commonDiagnostics = []
  if (!review) {
    push(commonDiagnostics, 'VERIFY_REVIEW_REQUIRED', 'review', 'qualifying review chain is unavailable')
  }
  if (options.phase === 'common-pre-decision') {
    const entries = await validateAttemptEntries(
      context,
      review,
      attempts,
      options,
      commonDiagnostics,
    )
    const eligible = findEligibleRequestAttempt(entries, validation(commonDiagnostics))
    diagnostics.push(...eligible.diagnostics)
    if (
      eligible.eligible_index !== null &&
      options.expectedAttemptIndex !== undefined &&
      eligible.eligible_index !== options.expectedAttemptIndex
    ) {
      push(
        diagnostics,
        'VERIFY_ELIGIBLE_ATTEMPT_MISMATCH',
        'attempts',
        'eligible attempt does not match caller expectation',
        { expected: options.expectedAttemptIndex, actual: eligible.eligible_index },
      )
    }
    verifyRequestKind(review, options.requestKind ?? 'approval-or-rejection', commonDiagnostics)
    diagnostics.push(...commonDiagnostics)
    return result(diagnostics, {
      ...publicContext(context),
      review_state: review?.state ?? 'INVALID',
      prior_report_count: review?.priorReportDigests?.length ?? 0,
      attempt_states: attempts.map((attempt) => attempt.classification.state),
      eligible_attempt_index: diagnostics.length === 0 ? eligible.eligible_index : null,
    })
  }

  if (!Number.isInteger(currentIndex) || currentIndex < 0 || currentIndex >= attempts.length) {
    push(diagnostics, 'VERIFY_CURRENT_ATTEMPT_INVALID', 'attempts', 'Phase B current attempt is invalid', {
      actual: currentIndex,
    })
    return result(diagnostics, {
      ...publicContext(context),
      review_state: review?.state ?? 'INVALID',
      prior_report_count: review?.priorReportDigests?.length ?? 0,
      attempt_states: attempts.map((attempt) => attempt.classification.state),
    })
  }

  const entries = await validateAttemptEntries(
    context,
    review,
    attempts,
    options,
    commonDiagnostics,
  )
  const current = attempts[currentIndex]
  verifyRequestKind(review, current.request?.value?.request_kind, commonDiagnostics)
  verifyPhaseBBindings(context, review, current, currentIndex, commonDiagnostics)
  const decided = deriveDecided(entries, currentIndex, validation(commonDiagnostics))
  diagnostics.push(...decided.diagnostics, ...commonDiagnostics)
  return result(diagnostics, {
    ...publicContext(context),
    review_state: review?.state ?? 'INVALID',
    prior_report_count: review?.priorReportDigests?.length ?? 0,
    attempt_states: attempts.map((attempt) => attempt.classification.state),
    current_attempt_index: currentIndex,
    conclusion: diagnostics.length === 0 ? decided.conclusion : null,
    approval_receipt_digest:
      diagnostics.length === 0 && current.receipt?.value
        ? computeApprovalReceiptDigest(current.receipt.value).value
        : null,
  })
}

async function loadRootRecords(options, diagnostics) {
  if (!options.reader || !options.schemaRegistry) {
    push(diagnostics, 'VERIFY_INPUT_REQUIRED', 'input', 'reader and schemaRegistry are required')
    return null
  }
  let snapshotPath
  try {
    snapshotPath = assertRepositoryPath(options.snapshotPath)
  } catch (error) {
    push(diagnostics, error.code ?? 'VERIFY_PATH_INVALID', 'snapshot', error.message)
    return null
  }
  const snapshotArtifact = await readJsonArtifact(
    options.reader,
    snapshotPath,
    '100644',
    SCHEMA_IDS.proposal,
    options.schemaRegistry,
    'snapshot',
    diagnostics,
  )
  if (!snapshotArtifact.value) return null
  const snapshot = snapshotArtifact.value
  if (snapshot.repository_basis.snapshot_path !== snapshotPath) {
    push(
      diagnostics,
      'VERIFY_SNAPSHOT_PATH_MISMATCH',
      'snapshot.repository_basis.snapshot_path',
      'snapshot path does not bind the loaded record',
      { expected: snapshotPath, actual: snapshot.repository_basis.snapshot_path },
    )
  }
  const universeArtifact = await readJsonArtifact(
    options.reader,
    snapshot.repository_basis.manifest_path,
    '100644',
    SCHEMA_IDS.universe,
    options.schemaRegistry,
    'universe',
    diagnostics,
  )
  if (!universeArtifact.value) return null
  const proposalIdentity = safelyCompute(
    () => computeProposalDigest(snapshot),
    'VERIFY_PROPOSAL_IDENTITY',
    'snapshot',
    diagnostics,
  )
  const universeIdentity = safelyCompute(
    () => computeRepositoryUniverseJcsSha256(universeArtifact.value),
    'VERIFY_UNIVERSE_IDENTITY',
    'universe',
    diagnostics,
  )
  return {
    reader: options.reader,
    schemaRegistry: options.schemaRegistry,
    snapshot,
    snapshotBytes: snapshotArtifact.bytes,
    universe: universeArtifact.value,
    universeBytes: universeArtifact.bytes,
    proposalDigest: proposalIdentity?.value ?? null,
    universeJcsSha256: universeIdentity?.value ?? null,
  }
}

async function verifyRepository(context, options, diagnostics) {
  const { reader, snapshot, universe, universeBytes, proposalDigest } = context
  checkRecordOrdering(snapshot, universe, diagnostics)
  checkDeclaredPaths(snapshot, universe, diagnostics)
  const expectedExclusions = deriveExpectedUniverseExclusions(snapshot)
  if (!isDeepStrictEqual(universe.excluded_file_paths, expectedExclusions)) {
    push(
      diagnostics,
      'VERIFY_EXCLUSION_SET_MISMATCH',
      'universe.excluded_file_paths',
      'universe exclusions do not equal the mechanically derived set',
      { expected: expectedExclusions, actual: universe.excluded_file_paths },
    )
  }
  equal(
    universe.schema,
    snapshot.repository_basis.manifest_schema,
    'VERIFY_MANIFEST_SCHEMA_MISMATCH',
    'snapshot.repository_basis.manifest_schema',
    diagnostics,
  )
  equal(
    universe.root_id,
    snapshot.repository_basis.root_id,
    'VERIFY_ROOT_ID_MISMATCH',
    'universe.root_id',
    diagnostics,
  )
  equal(
    reader.root_id,
    universe.root_id,
    'VERIFY_READER_ROOT_ID_MISMATCH',
    'reader.root_id',
    diagnostics,
  )
  equal(
    universe.files.length,
    snapshot.repository_basis.manifest_entry_count,
    'VERIFY_MANIFEST_COUNT_MISMATCH',
    'snapshot.repository_basis.manifest_entry_count',
    diagnostics,
  )
  equal(
    sha256(universeBytes),
    snapshot.repository_basis.manifest_byte_sha256,
    'VERIFY_MANIFEST_BYTE_DIGEST_MISMATCH',
    'snapshot.repository_basis.manifest_byte_sha256',
    diagnostics,
  )
  equal(
    context.universeJcsSha256,
    snapshot.repository_basis.manifest_jcs_sha256,
    'VERIFY_MANIFEST_JCS_DIGEST_MISMATCH',
    'snapshot.repository_basis.manifest_jcs_sha256',
    diagnostics,
  )
  try {
    equal(
      await reader.basis(),
      snapshot.repository_basis.git_basis,
      'VERIFY_GIT_BASIS_MISMATCH',
      'snapshot.repository_basis.git_basis',
      diagnostics,
    )
  } catch (error) {
    push(diagnostics, 'VERIFY_GIT_BASIS_UNAVAILABLE', 'reader.basis', error.message)
  }

  let liveEntries = []
  try {
    liveEntries = await reader.listEntries()
  } catch (error) {
    push(diagnostics, 'VERIFY_ENUMERATION_FAILED', 'repository', error.message)
    return
  }
  const lowerCasePaths = new Map()
  for (const entry of liveEntries) {
    const folded = entry.path.toLowerCase()
    if (lowerCasePaths.has(folded) && lowerCasePaths.get(folded) !== entry.path) {
      push(diagnostics, 'VERIFY_CASE_COLLISION', entry.path, 'case-colliding paths are invalid', {
        other: lowerCasePaths.get(folded),
      })
    } else {
      lowerCasePaths.set(folded, entry.path)
    }
    if (!['directory', 'regular-file'].includes(entry.kind)) {
      push(
        diagnostics,
        'VERIFY_ENTRY_KIND_INVALID',
        entry.path,
        'repository contains a symlink, gitlink, or special entry',
        { actual: entry.kind },
      )
    }
  }
  const excludedPaths = new Set(expectedExclusions.map((item) => item.path))
  const actualFiles = liveEntries.filter(
    (entry) => entry.kind === 'regular-file' && !excludedPaths.has(entry.path),
  )
  const expectedFiles = new Map(universe.files.map((item) => [item.path, item]))
  const actualPaths = actualFiles.map((item) => item.path).sort(compareUnicode)
  const expectedPaths = universe.files.map((item) => item.path)
  if (!isDeepStrictEqual(actualPaths, expectedPaths)) {
    push(
      diagnostics,
      'VERIFY_LIVE_PATH_SET_MISMATCH',
      'repository',
      'live selected regular-file path set differs from the manifest',
      { expected: expectedPaths, actual: actualPaths },
    )
  }
  for (const entry of actualFiles) {
    const expected = expectedFiles.get(entry.path)
    if (!expected) continue
    equal(entry.mode, expected.mode, 'VERIFY_FILE_MODE_MISMATCH', entry.path, diagnostics)
    try {
      if (
        entry.path !== snapshot.adr.path ||
        !['accepted', 'rejected'].includes(options.adrState ?? 'proposed')
      ) {
        equal(
          sha256(await reader.read(entry.path)),
          expected.sha256,
          'VERIFY_FILE_DIGEST_MISMATCH',
          entry.path,
          diagnostics,
        )
      }
    } catch (error) {
      push(diagnostics, 'VERIFY_FILE_UNREADABLE', entry.path, error.message)
    }
  }

  await verifyRequiredExcludedArtifact(
    reader,
    snapshot.repository_basis.snapshot_path,
    '100644',
    context.snapshotBytes,
    'snapshot',
    diagnostics,
  )
  await verifyRequiredExcludedArtifact(
    reader,
    snapshot.repository_basis.manifest_path,
    '100644',
    universeBytes,
    'universe',
    diagnostics,
  )
  await verifyRequiredExcludedArtifact(
    reader,
    snapshot.mutable_registry.path,
    snapshot.mutable_registry.expected_mode,
    null,
    'mutable-registry',
    diagnostics,
  )

  const manifestByPath = new Map(universe.files.map((item) => [item.path, item]))
  const adrManifest = manifestByPath.get(snapshot.adr.path)
  if (!adrManifest) {
    push(diagnostics, 'VERIFY_ADR_NOT_SELECTED', snapshot.adr.path, 'ADR path is absent from manifest')
  } else {
    equal(
      adrManifest.sha256,
      snapshot.adr.byte_sha256,
      'VERIFY_ADR_MANIFEST_DIGEST_MISMATCH',
      snapshot.adr.path,
      diagnostics,
    )
    try {
      const liveAdrBytes = await reader.read(snapshot.adr.path)
      verifyAdrRoots(
        snapshot,
        liveAdrBytes,
        options.adrState ?? 'proposed',
        proposalDigest,
        options.transition,
        diagnostics,
      )
    } catch (error) {
      push(diagnostics, 'VERIFY_ADR_UNREADABLE', snapshot.adr.path, error.message)
    }
  }
  for (const override of snapshot.dependency_selection.role_overrides) {
    for (const selectedPath of override.paths) {
      if (!manifestByPath.has(selectedPath)) {
        push(
          diagnostics,
          'VERIFY_ROLE_OVERRIDE_NOT_SELECTED',
          selectedPath,
          'role override path is absent from manifest',
        )
      }
    }
  }
}

async function loadAndVerifyReview(context, options, diagnostics) {
  const outputs = Object.fromEntries(context.snapshot.review_outputs.map((item) => [item.role, item]))
  const body = await readTextArtifact(
    context.reader,
    outputs['review-body'],
    'review-body',
    diagnostics,
  )
  const report = await readJsonArtifact(
    context.reader,
    outputs['review-report-record']?.path,
    outputs['review-report-record']?.expected_mode,
    SCHEMA_IDS.reportV2,
    context.schemaRegistry,
    'review-report',
    diagnostics,
  )
  const attestation = await readJsonArtifact(
    context.reader,
    outputs['review-persistence-attestation']?.path,
    outputs['review-persistence-attestation']?.expected_mode,
    SCHEMA_IDS.attestation,
    context.schemaRegistry,
    'review-attestation',
    diagnostics,
  )
  const presence = [body.presence, report.presence, attestation.presence]
  if (isDeepStrictEqual(presence, ['absent', 'absent', 'absent'])) return { state: 'REVIEW_UNUSED' }
  if (isDeepStrictEqual(presence, ['present', 'absent', 'absent']) && body.valid) {
    return { state: 'REVIEW_BODY', body }
  }
  if (!body.valid || !report.value) {
    push(diagnostics, 'VERIFY_REVIEW_STATE_INVALID', 'review', 'review outputs do not form a closed state', {
      actual: presence,
    })
    return null
  }

  const reportDigest = safelyCompute(
    () => computeReviewReportDigest(report.value),
    'VERIFY_REVIEW_REPORT_IDENTITY',
    'review-report',
    diagnostics,
  )?.value
  equal(
    report.value.proposal_digest,
    context.proposalDigest,
    'VERIFY_REVIEW_PROPOSAL_MISMATCH',
    'review-report.proposal_digest',
    diagnostics,
  )
  equal(
    report.value.body_path,
    outputs['review-body'].path,
    'VERIFY_REVIEW_BODY_PATH_MISMATCH',
    'review-report.body_path',
    diagnostics,
  )
  equal(
    report.value.body_byte_sha256,
    sha256(body.bytes),
    'VERIFY_REVIEW_BODY_DIGEST_MISMATCH',
    'review-report.body_byte_sha256',
    diagnostics,
  )
  const expectedVerdict = !report.value.scope_complete
    ? 'NOT_REVIEWABLE'
    : report.value.blocking_finding_count > 0
      ? 'BLOCKED'
      : 'READY_FOR_OWNER_DECISION'
  equal(
    report.value.verdict,
    expectedVerdict,
    'VERIFY_REVIEW_VERDICT_PRECEDENCE',
    'review-report.verdict',
    diagnostics,
  )
  const lineageIds = new Set([
    ...context.snapshot.review_lineage.author_ids,
    ...context.snapshot.review_lineage.prior_reviewer_ids,
  ])
  if (lineageIds.has(report.value.reviewer_id)) {
    push(
      diagnostics,
      'VERIFY_REVIEWER_NOT_FRESH',
      'review-report.reviewer_id',
      'current reviewer occurs in author or prior-reviewer lineage',
    )
  }
  const expectedSentinels = context.snapshot.review_lineage.prior_reviewer_ids.filter((value) =>
    value.startsWith('unidentified:'),
  )
  if (
    !isDeepStrictEqual(
      report.value.reviewer_freshness.unidentified_prior_review_sentinels,
      expectedSentinels,
    )
  ) {
    push(
      diagnostics,
      'VERIFY_REVIEW_SENTINEL_SET_MISMATCH',
      'review-report.reviewer_freshness',
      'unidentified reviewer sentinel set is incomplete or excessive',
      { expected: expectedSentinels },
    )
  }
  for (const member of [
    'did_not_author',
    'did_not_review_prior_snapshot',
    'legacy_reviews_not_performed',
  ]) {
    equal(
      report.value.reviewer_freshness[member],
      true,
      'VERIFY_REVIEW_FRESHNESS_FALSE',
      `review-report.reviewer_freshness.${member}`,
      diagnostics,
    )
  }
  const priorDigests = await discoverPriorReportDigests(context, diagnostics)
  if (!isDeepStrictEqual(report.value.prior_report_digests, priorDigests)) {
    push(
      diagnostics,
      'VERIFY_PRIOR_REPORT_SET_MISMATCH',
      'review-report.prior_report_digests',
      'prior report digest set is incomplete or excessive',
      { expected: priorDigests, actual: report.value.prior_report_digests },
    )
  }
  if (attestation.presence === 'absent') {
    return { state: 'REVIEW_REPORTED', body, report, reportDigest, priorReportDigests: priorDigests }
  }
  if (!attestation.value) {
    push(diagnostics, 'VERIFY_REVIEW_STATE_INVALID', 'review', 'attestation is present but invalid')
    return null
  }
  const attestationDigest = safelyCompute(
    () => computeReviewPersistenceAttestationDigest(attestation.value),
    'VERIFY_ATTESTATION_IDENTITY',
    'review-attestation',
    diagnostics,
  )?.value
  const copied = [
    ['proposal_digest', context.proposalDigest],
    ['review_report_digest', reportDigest],
    ['report_record_path', outputs['review-report-record'].path],
    ['body_path', report.value.body_path],
    ['body_byte_sha256', report.value.body_byte_sha256],
    ['reviewer_id', report.value.reviewer_id],
    ['reviewer_freshness', report.value.reviewer_freshness],
    ['scope_complete', report.value.scope_complete],
    ['blocking_finding_count', report.value.blocking_finding_count],
    ['verdict', report.value.verdict],
  ]
  for (const [member, expected] of copied) {
    if (!isDeepStrictEqual(attestation.value[member], expected)) {
      push(
        diagnostics,
        'VERIFY_ATTESTATION_BINDING_MISMATCH',
        `review-attestation.${member}`,
        'attestation does not faithfully copy the live report chain',
        { expected, actual: attestation.value[member] },
      )
    }
  }
  for (const member of [
    'inspected_scope_preserved',
    'evidence_gaps_preserved',
    'findings_preserved',
    'faithful',
  ]) {
    equal(
      attestation.value[member],
      true,
      'VERIFY_ATTESTATION_FIDELITY_FALSE',
      `review-attestation.${member}`,
      diagnostics,
    )
  }
  return {
    state: 'REVIEW_ATTESTED',
    body,
    report,
    reportDigest,
    attestation,
    attestationDigest,
    priorReportDigests: priorDigests,
  }
}

async function discoverPriorReportDigests(context, diagnostics) {
  const selectedRoles = new Set(['prior-proposal-and-review-lineage', 'failed-review-output-history'])
  const paths = context.snapshot.dependency_selection.role_overrides
    .filter((entry) => selectedRoles.has(entry.role))
    .flatMap((entry) => entry.paths)
  const records = []
  for (const repositoryPath of paths) {
    let bytes
    try {
      bytes = await context.reader.read(repositoryPath)
    } catch (error) {
      push(diagnostics, 'VERIFY_PRIOR_REPORT_SOURCE_UNAVAILABLE', repositoryPath, error.message)
      continue
    }
    let value
    try {
      value = parseJsonBytes(bytes, { source: repositoryPath })
    } catch {
      continue
    }
    const schemaId =
      value?.schema === 'llmgov.review-report/v1'
        ? SCHEMA_IDS.reportV1
        : value?.schema === 'llmgov.review-report/v2'
          ? SCHEMA_IDS.reportV2
          : null
    if (!schemaId) continue
    const schemaDiagnostics = context.schemaRegistry.validate(value, schemaId)
    const role = selectedRoleForPath(context.snapshot, repositoryPath)
    if (schemaDiagnostics.length > 0) {
      if (role === 'prior-proposal-and-review-lineage') {
        push(
          diagnostics,
          'VERIFY_PRIOR_REPORT_INVALID',
          repositoryPath,
          'same-lineage ReviewReport does not satisfy its declared schema',
          { causes: schemaDiagnostics },
        )
      }
      continue
    }
    const digest = safelyCompute(
      () => computeReviewReportDigest(value),
      'VERIFY_PRIOR_REPORT_IDENTITY',
      repositoryPath,
      diagnostics,
    )?.value
    if (!digest) continue
    let bodyValid = true
    try {
      const bodyBytes = await context.reader.read(value.body_path)
      if (sha256(bodyBytes) !== value.body_byte_sha256) bodyValid = false
    } catch {
      bodyValid = false
    }
    if (!bodyValid) {
      if (role === 'prior-proposal-and-review-lineage') {
        push(
          diagnostics,
          'VERIFY_PRIOR_REPORT_BODY_BINDING_INVALID',
          repositoryPath,
          'same-lineage ReviewReport body path or digest does not resolve',
          { body_path: value.body_path },
        )
      }
      continue
    }
    records.push({ digest, repositoryPath, role, value })
  }
  const byDigest = new Map(records.map((record) => [record.digest, record]))
  if (byDigest.size !== records.length) {
    push(diagnostics, 'VERIFY_PRIOR_REPORT_IDENTITY_COLLISION', 'review-lineage', 'multiple prior records have the same digest')
  }
  const invalid = new Set()
  for (const record of records) {
    for (const priorDigest of record.value.prior_report_digests) {
      if (!byDigest.has(priorDigest)) {
        invalid.add(record.digest)
        if (record.role === 'prior-proposal-and-review-lineage') {
          push(
            diagnostics,
            'VERIFY_PRIOR_REPORT_REFERENCE_UNRESOLVED',
            record.repositoryPath,
            'historical ReviewReport prior digest does not resolve in the selected lineage',
            { prior_report_digest: priorDigest },
          )
        }
      }
    }
  }
  detectPriorCycles(byDigest, invalid, diagnostics)
  return records
    .filter((record) => !invalid.has(record.digest))
    .map((record) => record.digest)
    .sort(compareUnicode)
}

function detectPriorCycles(byDigest, invalid, diagnostics) {
  const visiting = new Set()
  const visited = new Set()
  function visit(digest) {
    if (visiting.has(digest)) {
      invalid.add(digest)
      push(diagnostics, 'VERIFY_PRIOR_REPORT_CYCLE', 'review-lineage', 'prior ReviewReport chain contains a cycle', { digest })
      return
    }
    if (visited.has(digest)) return
    visiting.add(digest)
    const record = byDigest.get(digest)
    for (const prior of record?.value.prior_report_digests ?? []) {
      if (byDigest.has(prior)) visit(prior)
    }
    visiting.delete(digest)
    visited.add(digest)
  }
  for (const digest of byDigest.keys()) visit(digest)
}

async function loadAttempts(context, options, diagnostics) {
  const attempts = []
  for (const declaration of context.snapshot.decision_attempts) {
    const request = await readJsonArtifact(
      context.reader,
      declaration.request_path,
      declaration.expected_mode,
      SCHEMA_IDS.request,
      context.schemaRegistry,
      `${declaration.attempt_id}.request`,
      diagnostics,
    )
    const assessment = await readJsonArtifact(
      context.reader,
      declaration.assessment_path,
      declaration.expected_mode,
      SCHEMA_IDS.assessment,
      context.schemaRegistry,
      `${declaration.attempt_id}.assessment`,
      diagnostics,
    )
    const receipt = await readJsonArtifact(
      context.reader,
      declaration.receipt_path,
      declaration.expected_mode,
      SCHEMA_IDS.receipt,
      context.schemaRegistry,
      `${declaration.attempt_id}.receipt`,
      diagnostics,
    )
    const observations = {
      request: lifecycleObservation(request),
      assessment: lifecycleObservation(assessment),
      receipt: lifecycleObservation(receipt),
    }
    attempts.push({
      declaration,
      request,
      assessment,
      receipt,
      classification: classifyDecisionAttempt(declaration, observations),
    })
  }
  return attempts
}

async function validateAttemptEntries(context, review, attempts, options, diagnostics) {
  const entries = []
  for (let index = 0; index < attempts.length; index += 1) {
    const attempt = attempts[index]
    const bindingDiagnostics = []
    if (['AMBIGUOUS', 'ASSESSED', 'RECEIPT_RECORDED'].includes(attempt.classification.state)) {
      verifyRequestAndAssessmentBindings(context, review, attempt, index, bindingDiagnostics)
    }
    const candidateEntries = attempts.map((item, candidateIndex) =>
      candidateIndex < entries.length
        ? entries[candidateIndex]
        : { raw_state: item.classification.state },
    )
    const ambiguous = deriveAmbiguousComplete(candidateEntries, index, validation(bindingDiagnostics))
    entries.push({
      raw_state: attempt.classification.state,
      ambiguous_validation:
        attempt.classification.state === 'AMBIGUOUS' && ambiguous.derived
          ? { status: 'pass' }
          : { status: 'fail', diagnostics: [...bindingDiagnostics, ...ambiguous.diagnostics] },
    })
    if (attempt.classification.state === 'INVALID') diagnostics.push(...attempt.classification.diagnostics)
    if (index < (options.currentAttemptIndex ?? attempts.length) && bindingDiagnostics.length > 0) {
      diagnostics.push(...bindingDiagnostics)
    }
  }
  return entries
}

function verifyRequestAndAssessmentBindings(context, review, attempt, index, diagnostics) {
  if (!review || review.state !== 'REVIEW_ATTESTED') {
    push(diagnostics, 'VERIFY_REVIEW_NOT_ATTESTED', 'review', 'decision validation requires REVIEW_ATTESTED')
    return
  }
  const declaration = context.snapshot.decision_attempts[index]
  const request = attempt.request.value
  const assessment = attempt.assessment.value
  if (!request || !assessment) {
    push(diagnostics, 'VERIFY_ATTEMPT_RECORD_REQUIRED', declaration.attempt_id, 'request and assessment are required')
    return
  }
  const requestDigest = safelyCompute(
    () => computeOwnerDecisionRequestDigest(request),
    'VERIFY_REQUEST_IDENTITY',
    declaration.request_path,
    diagnostics,
  )?.value
  const requestBindings = [
    ['attempt_id', declaration.attempt_id],
    ['proposal_digest', context.proposalDigest],
    ['decision_owner_id', context.snapshot.adr.decision_owner_id],
    ['review_report_path', review.attestation.value.report_record_path],
    ['review_report_digest', review.reportDigest],
    ['review_body_sha256', review.report.value.body_byte_sha256],
    ['review_persistence_attestation_path', reviewOutput(context.snapshot, 'review-persistence-attestation').path],
    ['review_persistence_attestation_digest', review.attestationDigest],
  ]
  for (const [member, expected] of requestBindings) {
    equal(
      request[member],
      expected,
      'VERIFY_REQUEST_BINDING_MISMATCH',
      `${declaration.request_path}.${member}`,
      diagnostics,
    )
  }
  equal(
    sha256(Buffer.from(request.request_text, 'utf8')),
    request.request_text_sha256,
    'VERIFY_REQUEST_TEXT_DIGEST_MISMATCH',
    `${declaration.request_path}.request_text_sha256`,
    diagnostics,
  )
  const renderedPacket = renderOwnerDecisionPacket(request)
  equal(
    request.packet_evidence.content,
    renderedPacket.toString('utf8'),
    'VERIFY_REQUEST_PACKET_MISMATCH',
    `${declaration.request_path}.packet_evidence.content`,
    diagnostics,
  )
  equal(
    sha256(renderedPacket),
    request.packet_evidence.content_sha256,
    'VERIFY_REQUEST_PACKET_DIGEST_MISMATCH',
    `${declaration.request_path}.packet_evidence.content_sha256`,
    diagnostics,
  )
  const assessmentBindings = [
    ['attempt_id', request.attempt_id],
    ['proposal_digest', context.proposalDigest],
    ['decision_owner_id', context.snapshot.adr.decision_owner_id],
    ['request_kind', request.request_kind],
    ['owner_decision_request_path', declaration.request_path],
    ['owner_decision_request_digest', requestDigest],
  ]
  for (const [member, expected] of assessmentBindings) {
    equal(
      assessment[member],
      expected,
      'VERIFY_ASSESSMENT_BINDING_MISMATCH',
      `${declaration.assessment_path}.${member}`,
      diagnostics,
    )
  }
  equal(
    sha256(Buffer.from(assessment.response_evidence.content, 'utf8')),
    assessment.response_evidence.content_sha256,
    'VERIFY_RESPONSE_EVIDENCE_DIGEST_MISMATCH',
    `${declaration.assessment_path}.response_evidence.content_sha256`,
    diagnostics,
  )
}

function verifyPhaseBBindings(context, review, attempt, index, diagnostics) {
  verifyRequestAndAssessmentBindings(context, review, attempt, index, diagnostics)
  const declaration = context.snapshot.decision_attempts[index]
  const request = attempt.request.value
  const assessment = attempt.assessment.value
  const receipt = attempt.receipt.value
  if (!request || !assessment || !receipt || !review?.attestation?.value) {
    push(diagnostics, 'VERIFY_PHASE_B_RECORD_REQUIRED', declaration.attempt_id, 'Phase B record chain is incomplete')
    return
  }
  const requestDigest = computeOwnerDecisionRequestDigest(request).value
  const assessmentDigest = computeOwnerDecisionAssessmentDigest(assessment).value
  const bindings = [
    ['attempt_id', declaration.attempt_id],
    ['adr_id', context.snapshot.adr.id],
    ['decision_owner_id', context.snapshot.adr.decision_owner_id],
    ['decision', assessment.result],
    ['proposal_digest', context.proposalDigest],
    ['owner_decision_request_path', declaration.request_path],
    ['owner_decision_request_digest', requestDigest],
    ['review_report_path', request.review_report_path],
    ['review_report_digest', review.reportDigest],
    ['review_persistence_attestation_path', request.review_persistence_attestation_path],
    ['review_persistence_attestation_digest', review.attestationDigest],
    ['review_verdict', review.report.value.verdict],
    ['decision_assessment_path', declaration.assessment_path],
    ['decision_assessment_digest', assessmentDigest],
  ]
  for (const [member, expected] of bindings) {
    equal(
      receipt[member],
      expected,
      'VERIFY_RECEIPT_BINDING_MISMATCH',
      `${declaration.receipt_path}.${member}`,
      diagnostics,
    )
  }
  if (!['OK', 'DENY'].includes(assessment.result)) {
    push(diagnostics, 'VERIFY_PHASE_B_RESULT_INVALID', declaration.assessment_path, 'Phase B result must be OK or DENY')
  }
  if (
    assessment.result === 'OK' &&
    (request.request_kind !== 'approval-or-rejection' ||
      review.report.value.verdict !== 'READY_FOR_OWNER_DECISION')
  ) {
    push(
      diagnostics,
      'VERIFY_OK_NOT_AUTHORIZED',
      declaration.receipt_path,
      'OK requires approval-or-rejection and a READY report',
    )
  }
  safelyCompute(
    () => computeApprovalReceiptDigest(receipt),
    'VERIFY_RECEIPT_IDENTITY',
    declaration.receipt_path,
    diagnostics,
  )
}

function verifyRequestKind(review, requestKind, diagnostics) {
  if (!review || review.state !== 'REVIEW_ATTESTED') {
    push(diagnostics, 'VERIFY_REVIEW_NOT_ATTESTED', 'review', 'common validation requires REVIEW_ATTESTED')
    return
  }
  if (!['approval-or-rejection', 'rejection-only'].includes(requestKind)) {
    push(diagnostics, 'VERIFY_REQUEST_KIND_INVALID', 'request_kind', 'request kind is invalid', {
      actual: requestKind,
    })
    return
  }
  if (requestKind === 'approval-or-rejection') {
    equal(review.report.value.scope_complete, true, 'VERIFY_REVIEW_SCOPE_INCOMPLETE', 'review-report.scope_complete', diagnostics)
    equal(review.report.value.blocking_finding_count, 0, 'VERIFY_REVIEW_BLOCKING', 'review-report.blocking_finding_count', diagnostics)
    equal(review.report.value.verdict, 'READY_FOR_OWNER_DECISION', 'VERIFY_REVIEW_NOT_READY', 'review-report.verdict', diagnostics)
  }
}

function verifyAdrRoots(snapshot, liveBytes, state, proposalDigest, transition, diagnostics) {
  let proposedBytes = Buffer.from(liveBytes)
  if (state === 'accepted' || state === 'rejected') {
    if (!transition) {
      push(diagnostics, 'VERIFY_TRANSITION_BINDING_REQUIRED', snapshot.adr.path, 'transition binding is required for a decided ADR')
      return
    }
    const expectedStatus = transition.decision === 'OK' ? 'Accepted' : 'Rejected'
    equal(state, expectedStatus.toLowerCase(), 'VERIFY_ADR_STATE_DECISION_MISMATCH', snapshot.adr.path, diagnostics)
    proposedBytes = reverseDecisionTransition(
      liveBytes,
      expectedStatus,
      proposalDigest,
      transition.receipt_path,
      transition.receipt_digest,
      diagnostics,
    )
  }
  equal(
    sha256(proposedBytes),
    snapshot.adr.byte_sha256,
    'VERIFY_ADR_BYTE_DIGEST_MISMATCH',
    snapshot.adr.path,
    diagnostics,
  )
  let text
  try {
    text = decodeUtf8(proposedBytes)
  } catch (error) {
    push(diagnostics, 'VERIFY_ADR_UTF8_INVALID', snapshot.adr.path, error.message)
    return
  }
  if (text.includes('\r')) {
    push(diagnostics, 'VERIFY_ADR_LINE_ENDING_INVALID', snapshot.adr.path, 'ADR contains CR bytes')
  }
  const idMatch = /^ADR-([0-9]{4})$/.exec(snapshot.adr.id)
  if (!idMatch) {
    push(diagnostics, 'VERIFY_ADR_ID_INVALID', 'snapshot.adr.id', 'ADR ID must be ADR-NNNN')
    return
  }
  const digits = idMatch[1]
  const lines = text.split('\n')
  requireExactLine(lines, '- Status: Proposed', 'VERIFY_ADR_PROPOSED_STATUS_INVALID', snapshot.adr.path, diagnostics)
  requireExactLine(lines, '- Reviewed Proposal: Pending', 'VERIFY_ADR_PROPOSED_REVIEW_INVALID', snapshot.adr.path, diagnostics)
  requireExactLine(lines, '- Approval Receipt: Pending', 'VERIFY_ADR_PROPOSED_RECEIPT_INVALID', snapshot.adr.path, diagnostics)
  if (!new RegExp(`^docs/adr/${digits}-[a-z0-9]+(?:-[a-z0-9]+)*\\.md$`).test(snapshot.adr.path)) {
    push(diagnostics, 'VERIFY_ADR_PATH_ROOT_MISMATCH', snapshot.adr.path, 'ADR filename namespace does not match ADR ID')
  }
  if (!lines[0]?.startsWith(`# ${snapshot.adr.id}: `) || lines[0] === `# ${snapshot.adr.id}: `) {
    push(diagnostics, 'VERIFY_ADR_HEADING_ROOT_MISMATCH', snapshot.adr.path, 'first heading does not bind ADR ID and title')
  }
  requireExactLine(lines, `- ADR ID: ${snapshot.adr.id}`, 'VERIFY_ADR_METADATA_ROOT_MISMATCH', snapshot.adr.path, diagnostics)
  requireExactLine(lines, `- Decision Owner ID: ${snapshot.adr.decision_owner_id}`, 'VERIFY_OWNER_ID_ROOT_MISMATCH', snapshot.adr.path, diagnostics)
  equal(
    snapshot.mutable_registry.path,
    `docs/reviews/adr-${digits}/README.md`,
    'VERIFY_REGISTRY_ROOT_MISMATCH',
    'snapshot.mutable_registry.path',
    diagnostics,
  )
}

function reverseDecisionTransition(bytes, status, proposalDigest, receiptPath, receiptDigest, diagnostics) {
  let text
  try {
    text = decodeUtf8(bytes)
  } catch (error) {
    push(diagnostics, 'VERIFY_ADR_UTF8_INVALID', 'adr', error.message)
    return bytes
  }
  const replacements = [
    [`- Status: ${status}\n`, '- Status: Proposed\n'],
    [`- Reviewed Proposal: sha256=${proposalDigest}\n`, '- Reviewed Proposal: Pending\n'],
    [`- Approval Receipt: ${receiptPath}#sha256=${receiptDigest}\n`, '- Approval Receipt: Pending\n'],
  ]
  for (const [after, before] of replacements) {
    if (text.split(after).length !== 2) {
      push(diagnostics, 'VERIFY_TRANSITION_AFTER_IMAGE_INVALID', 'adr', 'transition after-line is not present exactly once', { expected: after })
    } else {
      text = text.replace(after, before)
    }
  }
  return Buffer.from(text, 'utf8')
}

function checkRecordOrdering(snapshot, universe, diagnostics) {
  requireSortedUnique(snapshot.dependency_selection.role_overrides, (item) => item.role, 'snapshot.dependency_selection.role_overrides', diagnostics)
  for (const item of snapshot.dependency_selection.role_overrides) {
    requireSortedUnique(item.paths, (value) => value, `role_overrides.${item.role}.paths`, diagnostics)
  }
  requireSortedUnique(snapshot.review_outputs, (item) => item.path, 'snapshot.review_outputs', diagnostics)
  requireSortedUnique(snapshot.decision_attempts, (item) => item.attempt_id, 'snapshot.decision_attempts', diagnostics)
  requireSortedUnique(snapshot.review_lineage.author_ids, (value) => value, 'snapshot.review_lineage.author_ids', diagnostics)
  requireSortedUnique(snapshot.review_lineage.prior_reviewer_ids, (value) => value, 'snapshot.review_lineage.prior_reviewer_ids', diagnostics)
  requireSortedUnique(universe.excluded_file_paths, (item) => item.path, 'universe.excluded_file_paths', diagnostics)
  requireSortedUnique(universe.files, (item) => item.path, 'universe.files', diagnostics)
  const overridePaths = snapshot.dependency_selection.role_overrides.flatMap((item) => item.paths)
  if (new Set(overridePaths).size !== overridePaths.length) {
    push(
      diagnostics,
      'VERIFY_ROLE_OVERRIDE_PATH_COLLISION',
      'snapshot.dependency_selection.role_overrides',
      'a path occurs in more than one role override',
    )
  }
  const reviewRoles = snapshot.review_outputs.map((item) => item.role).sort(compareUnicode)
  const expectedReviewRoles = [
    'review-body',
    'review-persistence-attestation',
    'review-report-record',
  ].sort(compareUnicode)
  if (!isDeepStrictEqual(reviewRoles, expectedReviewRoles)) {
    push(
      diagnostics,
      'VERIFY_REVIEW_OUTPUT_ROLE_SET_MISMATCH',
      'snapshot.review_outputs',
      'review outputs must declare each closed role exactly once',
      { expected: expectedReviewRoles, actual: reviewRoles },
    )
  }
}

function checkDeclaredPaths(snapshot, universe, diagnostics) {
  const paths = [
    snapshot.adr.path,
    snapshot.repository_basis.snapshot_path,
    snapshot.repository_basis.manifest_path,
    snapshot.mutable_registry.path,
    ...snapshot.review_outputs.map((item) => item.path),
    ...snapshot.decision_attempts.flatMap((item) => [item.request_path, item.assessment_path, item.receipt_path]),
    ...snapshot.dependency_selection.role_overrides.flatMap((item) => item.paths),
    ...universe.excluded_file_paths.map((item) => item.path),
    ...universe.files.map((item) => item.path),
  ]
  for (const repositoryPath of paths) {
    try {
      assertRepositoryPath(repositoryPath)
    } catch (error) {
      push(diagnostics, error.code ?? 'VERIFY_PATH_INVALID', repositoryPath, error.message)
    }
  }
  const outputPaths = [
    ...snapshot.review_outputs.map((item) => item.path),
    ...snapshot.decision_attempts.flatMap((item) => [item.request_path, item.assessment_path, item.receipt_path]),
  ]
  if (new Set(outputPaths).size !== outputPaths.length) {
    push(diagnostics, 'VERIFY_OUTPUT_PATH_COLLISION', 'snapshot', 'predeclared output paths are not globally unique')
  }
  const manifestPaths = new Set(universe.files.map((item) => item.path))
  for (const outputPath of outputPaths) {
    if (manifestPaths.has(outputPath)) {
      push(diagnostics, 'VERIFY_OUTPUT_SELECTED_COLLISION', outputPath, 'output path also occurs in manifest files')
    }
  }
}

async function readJsonArtifact(reader, repositoryPath, expectedMode, schemaId, registry, subject, diagnostics) {
  const artifact = await observeArtifact(reader, repositoryPath, expectedMode, subject, diagnostics)
  if (artifact.presence !== 'present' || !artifact.bytes) return artifact
  try {
    artifact.value = parseJsonBytes(artifact.bytes, { source: repositoryPath })
  } catch (error) {
    artifact.valid = false
    push(diagnostics, error.code ?? 'VERIFY_JSON_INVALID', subject, error.message)
    return artifact
  }
  const schemaDiagnostics = registry.validate(artifact.value, schemaId)
  if (schemaDiagnostics.length > 0) {
    artifact.valid = false
    push(diagnostics, 'VERIFY_SCHEMA_INVALID', subject, 'record does not satisfy its closed schema', {
      causes: schemaDiagnostics,
    })
    return artifact
  }
  artifact.valid = true
  return artifact
}

async function readTextArtifact(reader, declaration, subject, diagnostics) {
  if (!declaration) {
    push(diagnostics, 'VERIFY_DECLARATION_MISSING', subject, 'artifact declaration is missing')
    return { presence: 'unknown', valid: false }
  }
  const artifact = await observeArtifact(
    reader,
    declaration.path,
    declaration.expected_mode,
    subject,
    diagnostics,
  )
  if (artifact.presence !== 'present' || !artifact.bytes) return artifact
  try {
    artifact.text = decodeUtf8(artifact.bytes)
    artifact.valid = true
  } catch (error) {
    artifact.valid = false
    push(diagnostics, 'VERIFY_TEXT_UTF8_INVALID', subject, error.message)
  }
  return artifact
}

async function observeArtifact(reader, repositoryPath, expectedMode, subject, diagnostics) {
  if (typeof repositoryPath !== 'string') {
    push(diagnostics, 'VERIFY_PATH_REQUIRED', subject, 'artifact path is missing')
    return { presence: 'unknown', valid: false }
  }
  let observation
  try {
    observation = await reader.observe(repositoryPath)
  } catch (error) {
    push(diagnostics, 'VERIFY_ARTIFACT_UNAVAILABLE', subject, error.message)
    return { presence: 'unknown', valid: false }
  }
  if (observation.presence === 'absent') return { presence: 'absent', valid: true }
  const artifact = { ...observation, valid: true }
  if (observation.kind !== 'regular-file') {
    artifact.valid = false
    push(diagnostics, 'VERIFY_ARTIFACT_KIND_INVALID', subject, 'artifact is not a regular file', {
      actual: observation.kind,
    })
  }
  if (observation.mode !== expectedMode) {
    artifact.valid = false
    push(diagnostics, 'VERIFY_ARTIFACT_MODE_MISMATCH', subject, 'artifact mode differs from declaration', {
      expected: expectedMode,
      actual: observation.mode,
    })
  }
  return artifact
}

async function verifyRequiredExcludedArtifact(reader, repositoryPath, expectedMode, expectedBytes, subject, diagnostics) {
  const artifact = await observeArtifact(reader, repositoryPath, expectedMode, subject, diagnostics)
  if (artifact.presence !== 'present') {
    push(diagnostics, 'VERIFY_REQUIRED_ARTIFACT_MISSING', subject, 'required excluded artifact is absent')
    return
  }
  if (expectedBytes && artifact.bytes && !artifact.bytes.equals(expectedBytes)) {
    push(diagnostics, 'VERIFY_REQUIRED_ARTIFACT_BYTES_MISMATCH', subject, 'reader bytes differ from parsed artifact bytes')
  }
}

function lifecycleObservation(artifact) {
  if (artifact.presence === 'absent') return { presence: 'absent' }
  if (artifact.presence !== 'present') return { presence: 'unknown' }
  return {
    presence: 'present',
    kind: artifact.kind,
    mode: artifact.mode,
    value: artifact.value,
    validation: artifact.valid ? { status: 'pass' } : { status: 'fail' },
  }
}

function publicContext(context) {
  return {
    proposal_digest: context.proposalDigest,
    universe_jcs_sha256: context.universeJcsSha256,
    manifest_entry_count: context.universe.files.length,
  }
}

function selectedRoleForPath(snapshot, repositoryPath) {
  return snapshot.dependency_selection.role_overrides.find((entry) => entry.paths.includes(repositoryPath))?.role ?? null
}

function reviewOutput(snapshot, role) {
  return snapshot.review_outputs.find((item) => item.role === role)
}

function safelyCompute(operation, code, subject, diagnostics) {
  try {
    return operation()
  } catch (error) {
    push(diagnostics, code, subject, error.message, { cause_code: error.code })
    return null
  }
}

function requireExactLine(lines, expected, code, subject, diagnostics) {
  const count = lines.filter((line) => line === expected).length
  if (count !== 1) push(diagnostics, code, subject, 'required line is not present exactly once', { expected, actual_count: count })
}

function requireSortedUnique(values, select, subject, diagnostics) {
  const selected = values.map(select)
  const sorted = [...selected].sort(compareUnicode)
  if (!isDeepStrictEqual(selected, sorted) || new Set(selected).size !== selected.length) {
    push(diagnostics, 'VERIFY_ORDER_OR_UNIQUENESS_INVALID', subject, 'declared set is not sorted and duplicate-free')
  }
}

function exclusion(path, role, binding_id, reason, expected_mode) {
  return { path, role, binding_id, reason, expected_mode }
}

function equal(actual, expected, code, subject, diagnostics) {
  if (!isDeepStrictEqual(actual, expected)) {
    push(diagnostics, code, subject, 'exact equality failed', { expected, actual })
  }
}

function validation(diagnostics) {
  return diagnostics.length === 0 ? { status: 'pass' } : { status: 'fail', diagnostics }
}

function result(diagnostics, values = {}) {
  return { status: diagnostics.length === 0 ? 'pass' : 'fail', diagnostics, ...values }
}

function push(diagnostics, code, subject, message, data = {}) {
  diagnostics.push({ code, subject, message, ...data })
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

function decodeUtf8(bytes) {
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    throw new Error('UTF-8 BOM is forbidden')
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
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

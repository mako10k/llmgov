## Review result

Verdict: BLOCKED

前回の指摘は、かなり徹底的に反映されています。

- proposal／dependency／report／attestation／assessment／receiptのdigest結合
- immediate reviewer readback
- material correction後のdifferent fresh reviewer
- Proposedの非承認・非実装境界
- live repository recheck
- OK／DENY／AMBIGUOUSの分離
- mechanical status transition
- 旧review readinessの失効

ここまでは明確に改善されています。

ただし、修正版本文に新たなblocking findingが残っています。
fresh, non-authoring Subagentによる全文レビューでもBLOCKED判定でした。

Reviewed attachment:

- 45,440 bytes
- 856 lines
- Byte SHA-256:
  ba0f4629061b25b1c96c3db5dd1aeaf3807d4f9e11dd2b5f0c90c7f6000a441c

これは添付Markdownのbyte hashであり、ProposalDigestではありません。

## Blocking findings

### BF-01: ADR-0005自身をAcceptedへ移行できない

Decisionでは、ADR-0005がAcceptedになるまでrecord contractはProposedにすぎないと
しています。

一方、Phase Bでは、Status transition前にApprovalReceiptを作成する必要があります。

しかしImplementation Notesには次があります。

No implementation, schema, command, status transition, or approval receipt is
authorized while this ADR is Proposed.

したがって、

1. Proposed中はApprovalReceiptを作れない
2. ApprovalReceiptがなければStatus transitionできない
3. Status transitionできなければAcceptedになれない

という循環になっています。

E-0401／E-0409についても、現在のContextではADR-0005のreview workのみを
bootstrapすると限定しており、assessment、receipt、transitionまでは
許可していません。

修正が必要です。

ADR-0005自身に限り、E-0401に基づくowner decision processとして、
次の生成・検証・transitionを許可する明示的bootstrap clauseが必要です。

- ProposalSnapshot
- ReviewReport
- ReviewPersistenceAttestation
- OwnerDecisionAssessment
- ApprovalReceipt
- ProposedからAccepted／Rejectedへの3項目限定transition

これは一般的な実装、schema公開、release、deploymentを許可するものではない、
という境界は維持してください。

### BF-02: Ownerが実際に見たReviewReportとReceiptが選ぶReviewReportが結ばれていない

Owner decision packetには次を表示するとしています。

- ReviewReportDigest
- review body hash
- attestation digest
- evidence gaps
- recommendations
- risks

しかしOwnerDecisionAssessmentのtyped fieldは、主に次しか結びません。

- proposal_digest
- decision_owner_id
- request_kind
- raw request text
- raw response text
- interpreter
- result

ApprovalReceiptはReviewReportとattestationを別途選択しますが、
そのReviewReportがOwnerへ提示されたものと同一であることを
Phase Bで構造的に確認していません。

同じProposalDigestに対する別のREADY reportを、owner response取得後に
Receiptへ結び付けることが可能です。

raw request textにdigestが書かれていても、その意味解釈はsemantic caller任せで、
structural verifierによるexact equalityではありません。

対応として、closedなOwnerDecisionRequest recordを追加するのが妥当です。

最低限、次を含めます。

- proposal_digest
- request_kind
- review_report_path / digest
- review_body_sha256
- attestation_path / digest
- reproduced / unreproduced evidence
- recommendations / risksまたは、それらを含むpacket body hash
- exact request text

OwnerDecisionAssessmentとApprovalReceiptの両方が
OwnerDecisionRequestDigestを参照し、Phase Bで全digestの一致を検証してください。

### BF-03: AMBIGUOUS後に再試行できない

現在のlifecycleでは、owner response後にOwnerDecisionAssessmentが存在し、
AMBIGUOUSならReceiptは存在せず、transitionも行いません。

しかし次のPhase Aでは、decision assessmentとreceiptが存在しないことを要求します。

そのためAMBIGUOUS assessmentを保存すると再試行できません。

一方で、削除・上書きするとexact request／response evidenceの保存要件に違反します。

次のいずれかを明確に選ぶ必要があります。

- AMBIGUOUSごとに新しいProposalSnapshotを作り、旧assessmentをhistorical
  dependencyとして保存する。
- decision attempt IDとattemptごとのexact output pathを事前定義し、
  複数attemptをappend-onlyで保存できるようにする。
- AMBIGUOUSは再試行不可とし、必ず新しいproposal lineageへ移行する。

少なくとも、assessmentの削除・上書きで再試行する設計にはしないでください。

### BF-04: reviewer_freshnessが構造的に未定義

ReviewReportとattestationには`reviewer_freshness`がありますが、

- 型
- 許可値
- freshであることを示すexact value
- legacy unidentified reviewerへの非該当宣言

が定義されていません。

現状では両方に同じ`"unknown"`や`"not-fresh"`を入れても、
byte-for-byte equalityを通過できます。

例えば、次のようなclosed semanticsが必要です。

- `reviewer_freshness`: `fresh-non-authoring/v1`
- `legacy_reviews_not_performed`: true
- `unidentified_prior_review_sentinels`: exact sorted array

identity自体を暗号学的に証明できないという残余リスクとは別に、
record上のassertion内容は固定する必要があります。

### BF-05: Candidate universeから任意のファイルを除外できる

現在は次の一方向制約だけです。

Every snapshot output_exclusions item must have an exactly equal ... universe
exclusion.

つまり、snapshot output_exclusionsがuniverse exclusionsに含まれることは
確認しますが、universe exclusionsに余分な除外がないことを確認しません。

authorは必要なrepository fileをuniverse `excluded_file_paths`へ追加し、
complete-path manifestから隠せます。

universe exclusionsは、次のexact setと一致させる必要があります。

- manifest自身
- ProposalSnapshot自身
- snapshot.output_exclusionsの全要素
- 明示的に規定されたmutable registry

加えて、output roleの固定語彙とroleごとのschema／body／phase lifecycleを
定義してください。

mutable registryについても、proposal freeze、pre-decision、Phase B、
post-transitionの各時点で存在するのかを明示する必要があります。

### BF-06: prior ReviewReport chainの完全性を検証していない

ReviewReportの`prior_report_digests`はsorted、duplicate-freeとされていますが、
後続reportが次を含む義務がありません。

- 直前report digest
- 全prior report digest
- complete transitive chain

Common validationでも`prior_report_digests`をresolve／rehashしていません。

そのため、過去のBLOCKED reportを省略したfinal reportでも、
列挙されたvalidationを通過できます。

次のどちらかを選んでください。

- immediate predecessor digestを必須にし、rootまで再帰検証する。
- 同一lineageの全prior report digestとのexact set equalityを要求する。

reviewer IDのlineageだけでなく、report digest chain自体を検証する必要があります。

### BF-07: 3項目限定transitionのexact serializationがない

次の変更規則があります。

Approval Receipt: Pending becomes the exact receipt path and digest.

しかし、pathとdigestの間の

- delimiter
- prefix
- field grammar
- quoting
- line-ending
- canonical replacement bytes

が定義されていません。

そのため複数のconforming implementationが異なるafter-imageを生成できます。

例えば次のように固定する必要があります。

Approval Receipt: <repository-relative-path>#sha256=<64-lowercase-hex>

また、Status、Reviewed Proposal、Approval Receiptの3行について、
exact pre-transition bytesとreplacement grammarを定義してください。
それ以外のbyteは完全一致とします。

### BF-08: BLOCKEDとNOT_REVIEWABLEが同時成立した場合の優先順位がない

今回のレビューでは、

- 本文中にblocking findingが存在する
- 必要なrepository／evidence scopeへアクセスできない

の両方が成立しています。

Verdict定義だけでは、BLOCKEDとNOT_REVIEWABLEのどちらを返すべきか
一意に決まりません。

今回は既知のnormative defectがあるためBLOCKEDと判定しましたが、
別reviewerがNOT_REVIEWABLEを返しても本文上は否定できません。

primary verdictのprecedence、または複合状態の報告規則を定義してください。

例:

- 必要scopeが欠落していればprimary verdictはNOT_REVIEWABLE
- 発見済みblocking findingsは別フィールドへすべて記録する

あるいは、

- 既知のblocking findingがあればBLOCKED
- `scope_complete=false`を別フィールドで記録する

のどちらかです。

## Evidence / repository verification

今回のワークスペースには、次がありませんでした。

- current ProposalSnapshot
- v4 candidate-universe manifest
- current ProposalDigest
- E-0401～E-0411の実ファイル
- pass-01～pass-06のreview body／ReviewReport／attestation
- docs/reviews/adr-0005/README.md
- ADR-0001～ADR-0003
- ADR index、reverse references、planned implementation surfaces
- 有効なGit repository basis

したがって、以下は再現できていません。

- E-0404～E-0410の過去verdict
- fidelity attestation
- dependency closure
- manifest digests／count
- reviewer lineage completeness
- git_basis
- live path／byte recheck

これは「実リポジトリに存在しない」という断定ではありません。
今回添付された入力だけではformal reviewに必要なscopeが不足している、
という意味です。

上記textual blockersを修正した後でも、完全なrepository basisを検査する
fresh reviewerが必要です。それまではREADY_FOR_OWNER_DECISIONにはできません。

## 結論

前回の指摘はほぼすべて反映されています。
設計は単なる「Subagentにレビューさせる手順」から、
exact identityとfail-closed lifecycleを持つaudit protocolへ進化しています。

ただし現在は、自己承認bootstrapの循環、owner requestとreceiptの結合不足、
AMBIGUOUS再試行不能、freshness assertion未定義、universe exclusionの抜け道、
review chain不完全、transition serialization未定義が残っています。

したがってStatusはProposedのままです。
これらを修正し、current ProposalSnapshotとrepository basisを用いた
different fresh full-snapshot reviewを通すまで、owner approval requestへ
進めるべきではありません。

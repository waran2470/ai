# Cloudflare Workers AI（`cloudflare-workers-ai`）調査メモ

**確認日：2026-11-30**

## 提供形態とアクセス

Cloudflare Workers AI は、Cloudflare のサーバーレスGPU環境で推論するモデルホスティング/APIサービスで、Free と Paid の Workers プランから利用できる。アカウントの Workers AI 画面で API Token と Account ID を取得し、REST API では Bearer token 認証を使う。独自トークンの場合は Workers AI Read と Workers AI Edit の権限が必要と案内される。Workers AI バインディング、REST API、ダッシュボードの利用方法がある。[1] [2] [3]

## カード要件と無料枠

**支払いカードが必須か：公式情報に記載なし。** Free で日あたり 10,000 Neurons まで無料。これを超えるには Workers Paid が必要で、Paid では無料割当を超えた分が 1,000 Neurons あたり $0.011。日次上限は UTC 00:00 にリセットされ、到達後の処理は失敗する。公式料金ページは「anyone」と記すが、国・地域の適格性、アカウント年齢、無料枠の有効期限や期間限定性について条件を示していないため、これらは未確認事項である。なお一部のフロンティアモデルは通常の Workers Free 請求では使えず、Workers Paid または前払い AI Gateway クレジットが必要。[4]

## レート・利用制限

公式 Limits ページは通常枠をタスク種別ごとに設定し、ページ上で 720、3,000、720、3,000、1,500、2,000、3,000 リクエスト/分などを掲載している。ローカル Wrangler 実行分も対象で、Beta モデルはより低い場合がある。ページの取得テキストでは各数値とタスク名の対応が判別できないため、ここでは個々のタスクへ割り当てない。Workers Paid が必要なモデルはアカウント・モデル単位で通常枠とは別に 20 req/min、前払い AI Gateway Unified billing は 50 req/min。これらモデルは各モデルページで要確認。[5]

## モデルと機能

調査時点のカタログは **76モデル** と表示し、テキスト生成、埋め込み、分類、画像・音声入出力など複数のタスクを含む。モデルは随時追加・削除され、全件の固定リストより公式カタログを最新の一覧として参照するのが適切。機能はモデルごとの差が大きく、カタログや個別カードの表示で確認する。例として Kimi K2.6 のカードはコンテキスト 262,144 tokens、function calling、vision、reasoning、batch を明示し、別のモデルカードでは量子化表記を含む名称や説明がある。つまり量子化は全モデル共通仕様ではなく、明記がないモデルについて形式を推定できない。優劣について横並びの公式ベンチマークを確認していないため、「最強」とは評価しない。[6] [7]

## 第一者サービスとの差

Workers AI は Cloudflare が提供するホスティング/APIであり、複数の第三者モデル提供者のモデルをCloudflare上で実行する。Cloudflare はモデルを作成・学習していないと説明する。したがってモデル提供元の自社APIと同一サービス・同一条件ではない。Workers AI にはCloudflare固有のアカウント認証、Neurons課金、日次無料枠・レート制限が適用され、モデルのライセンスも個別に確認する必要がある。API面では Chat Completions と Embeddings のOpenAI互換エンドポイントがあるが、「互換」は完全同一を意味しない。Responses API は GPT-OSS 20B/120B のみで、非ストリーミングに限られる。[3] [4] [6] [8]

## データの取扱い

Cloudflare は通常のステートレス推論では入力・出力を処理に必要な期間だけ扱い、その後保持しない（Zero Data Retention）とし、Workers AIで処理した Customer Content をモデル学習に使わないと明記する。アカウント・モデル識別子、時刻、サイズ、token/Neuron数、遅延、リクエスト元、状態/エラーコードなどの運用メタデータは保持されうる。R2/KV/Durable Objects/Vectorize、AI Gatewayのログ・キャッシュ、非同期・バッチ等の状態を持つ機能を選ぶ場合は保存が発生しうる。法的義務等の例外も記載されている。第三者AIプロバイダーへAI Gateway経由で送信する場合は、その第三者の規約・方針が適用される場合がある。[9]

## SparkDeskでの適合性

SparkDesk 側がOpenAI互換のChat Completions接続先（base URL）、Bearer APIキー、モデルIDを任意設定できるなら、Workers AIの `/ai/v1` エンドポイントを接続候補にできる。Cloudflare はOpenAI SDKのbase URL差替え例を示し、モデルIDは `@cf/...` 形式である。接続設定でこのモデルIDやCloudflare Account ID付きURLを扱えない場合は、SparkDeskのアダプター/APIプロキシ等が必要になる。Cloudflareの公式資料はSparkDesk固有の対応・動作保証・対応機能を述べていない。OpenAI互換機能は多くのテキスト生成モデル向けであり、モデルごとのツール呼出・画像等の機能対応も個別確認が必要。[8] [10]

## 公式資料と支持範囲

[1]: https://developers.cloudflare.com/workers-ai/ "Cloudflare Workers AI" — サービスの提供形態、Free/Paid対応、Workers/APIからの利用、モデルカタログ案内。
[2]: https://developers.cloudflare.com/workers-ai/get-started/rest-api/ "REST API" — Cloudflareアカウント、Account ID、API Token、権限、REST呼出例。
[3]: https://developers.cloudflare.com/api/resources/ai/methods/run/ "Run a Workers AI model" — REST実行API、Bearer Tokenと権限の仕様。
[4]: https://developers.cloudflare.com/workers-ai/platform/pricing/ "Pricing" — Neurons、日次無料割当、超過料金、Paid要件、支払い方法が必要なモデル。
[5]: https://developers.cloudflare.com/workers-ai/platform/limits/ "Limits" — タスク種別レート制限、Paid専用モデル・AI Gatewayクレジット時の制限、Beta例外。
[6]: https://developers.cloudflare.com/workers-ai/models/ "Workers AI Models" — 現行カタログ、モデル件数、タスク/機能カテゴリとモデル概要。
[7]: https://developers.cloudflare.com/workers-ai/models/kimi-k2.6/ "kimi-k2.6" — 個別モデルのコンテキスト長、ツール呼出、Vision、reasoning、batch、Paid要件の例。
[8]: https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/ "OpenAI compatible API endpoints" — Chat Completions/Embeddings互換、GPT-OSS限定Responses APIと制約。
[9]: https://developers.cloudflare.com/workers-ai/platform/data-usage/ "Data usage" — ゼロ保持、学習不使用、運用メタデータ、状態機能と例外。
[10]: https://developers.cloudflare.com/workers-ai/function-calling/ "Function calling" — Workers AIでのfunction callingの仕組みと実装例。モデルカタログで対応モデルを確認する旨。

## 公式資料で未確認の点

- 支払いカードが新規登録・Free枠利用・Paid化に必須か。
- 無料枠の地域別適格性、利用開始からの期限、アカウント単位の細則。
- SparkDeskの現行版でのCloudflare固有接続対応と実動作。
- Limitsページの通常リクエスト/分の各数値とタスク種別の対応（ページ抽出テキストではラベル対応が失われている）。
- 個別ページに明示のないモデルの量子化、Cloudflare上のモデルと各提供元APIとの同一性・性能差。
- 全掲載モデルの網羅的なコンテキスト長や機能を一律にまとめた共通仕様。

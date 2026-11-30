# Mistral AI API / La Plateforme（id=mistral）

**確認日：2026-11-30**

## 要点

La Plateforme（Mistral Studio/API）はアカウント、APIキー、請求有効化を要するホスト型のモデルAPIであり、Free modeの月次枠はAPI利用には使えない。公式資料にAPI向けの固定無料クレジット付与額は記載されていない。したがってSparkDeskで継続してAPI接続する用途は従量課金が前提となり、無料の試用APIとしては適さない。[1] [2] [3]

## アクセス、キー、料金・無料枠

Mistralアカウントを作り、StudioでAPIキーを発行して `Authorization: Bearer` としてAPIリクエストに渡す。公式クイックスタートでは「APIアクセスのあるプラン」と請求設定を前提としており、現行のUsage and limitsページはFree modeにAPIアクセスがなく、APIキー作成とAPI利用にはbilling activationおよびpay-as-you-goが必要と明記する。キーはWorkspaceに紐付き、そのWorkspaceの枠・レート制限・リソースを使う。キー全文は発行時のみ表示される。[1] [2] [4]

**カード要件：公式資料では、API有効化やキー発行に支払カードが必須かは明記されていない。** 公式Billingページは支払方法を登録・更新する画面、クレジット購入に支払方法が使えることを説明するが、カードを唯一の手段または常に必須とはしていない。またギフトコードの引き換えも可能。[5]

Free modeは新規アカウントの既定状態で、プラン別の月次利用枠があるものの、公式現行資料上そのFree枠はVibe/Studio向けで、API利用枠とは別扱い。API枠の無料金額や初回付与クレジットは資料から確認できない。従量課金は前払いクレジット購入またはギフトコードで利用し、クレジットには残高・有効期限が表示されるとされるが、一般向けの無条件な付与額、適格条件、地域限定、共通の有効期限は特定できない。クレジットの期限は個々の履歴で確認する仕様。[2] [3] [5]

## レート・使用量制限

Completion APIはモデルごとにTPM（tokens per minute）とRPS（requests per second）の両方を適用し、各上限は組織単位。数値はプランとモデルで異なるため、Admin PanelのAPI Limitsで当該組織の実値を確認する必要がある。超過はHTTP 429。応答の `X-RateLimit-Remaining` で残量を追跡できる。Batch処理はリアルタイムAPIレート制限には算入されない。組織・Workspaceの月次支出上限を設定でき、上限到達時は利用停止となり得る。[2] [6]

## モデルと能力

2026-11-30時点の公式モデル一覧にはMistral製品と、Mistralがホストする第三者モデルの両方がある。現行モデル例としてMistral Large 4、Mistral Small 4、Ministral 3（3B/8B/14B）、Codestral、Devstral 2、Magistral、Voxtral、OCR 4.1、埋め込み・モデレーションモデルのほか、DeepSeekやZ.aiのモデルが載る。全モデルが同じタスク/エンドポイントに対応するわけではなく、モデルカードの機能・利用可能性を個別確認すること。[7]

例としてMistral Small 4の公式モデルカードは、256Kコンテキスト、画像を含むマルチモーダル入力、Chat Completions、Function Calling、Agents & Conversations、組み込みツール、Structured Outputs、Batching等を掲示し、重み公開欄では119B総パラメータ/6.5B active、Apache 2.0、BF16–FP4のGPU RAM目安を記載する。これは重み形式/メモリ目安の記載であり、配信APIの量子化方式を断定するものではない。APIサービングで使う量子化方式は、当該資料には明示されていない。Mistral Small 4以外のモデル能力・コンテキスト長はモデル一覧/各カードで異なる。機能対応のあるモデルは公式Function Callingページに例示され、ツール呼び出し自体はツール定義と引数を返し、実際の関数実行は呼び出し側アプリの責任（Agents/Conversationsでは一部サーバー実行ツールあり）。[7] [8] [9]

「最強」等の順位付けはしない。公式資料に全候補を同一条件で比較する包括的ベンチマーク根拠を今回確認できなかったため、タスク別の性能優位は不明。[7]

## 第一者API/製品との違い

La Plateforme自体がMistralの第一者API提供物であり、別の「Mistral公式API」との相違ではない。API利用量はモデル・入力/出力トークン等に応じた従量課金で、Free/Pro等の消費者向けチャット/Vibeプランと同一の無料API枠ではない。Mistralがホストする第三者モデル（例：DeepSeek、Z.ai）はモデル提供元の直接サービスではなく、公式カタログは一部を「第三者モデル、Mistral改変なし」と説明する。第三者側APIと価格、利用規約、機能、データ経路が同一とはみなせない。公式API価格ページには掲載モデルの単価がある（例：Small 4は入力$0.15/百万token、出力$0.60/百万token）。価格は変更され得るため利用前に確認する。[7] [10] [11]

## データ利用・保持

API/Studioの入力・出力データは、モデル学習に使われる可能性があり、利用者はAdmin Panelの「Data usage for improving our services」でオプトアウトできる。VibeのトグルはAPIと別で、片方のオプトアウトは他方に適用されない。商用DPAは、顧客がトレーニングをオプトアウトしていない場合のモデル学習、ならびにAPI濫用監視等の処理を記す。[12] [13]

Zero Data Retention（ZDR）は通常の既定保持を意味せず、pay-as-you-goの組織が申請し承認を受けた場合に限られる。対応するstateless APIの入出力は応答生成に必要な範囲を超えて保持しない。対象外にはAgents、Batchファイル、Conversations、Libraries、Files API等のstateful機能があり、Labs/Public PreviewモデルもZDR対象外。ZDRは学習オプトアウトとは別の制御である。通常時のAPIデータの一律保持日数は、参照した資料だけでは確定できない。[14]

## SparkDeskで使う場合

SparkDeskがカスタムOpenAI互換API設定を提供し、MistralのChat Completions形式に適合する場合、APIキー、`https://api.mistral.ai/v1` 系の接続先、モデルIDを設定して接続できる可能性がある。ただし、SparkDesk自身の提供元公式仕様をこの調査では確認していないため、互換性、設定画面、対応するエンドポイント/機能は**未確認**。互換レイヤーでの対応可否はSparkDeskの実装依存であり、Mistral APIで提供される全機能（画像入力、tool calling、構造化出力など）がアプリ側にも通るとは限らない。Free modeではAPIが使えないため、実用接続には請求有効化と従量課金が必要。組織/モデルごとの可変レート上限、使用量課金、クレジット枯渇時のHTTP 402も運用上の制約となる。[2] [5] [6] [9]

## 未確認事項

- APIキー発行またはAPI有効化で支払カードが必須か：公式資料に明記なし。
- 一般利用者向けのAPI無料クレジット金額、配布対象、地域条件、期限：公式資料に一律条件の記載なし。
- 個別組織/モデルの具体的なRPM/RPS/TPM数値：ログインが必要なAdmin Limitsで確認する必要があり、公開ページには数値なし。
- 通常のAPIデータ保持期間の一律日数：確認資料では明示なし。ZDR申請承認時の対象範囲のみ記載。
- SparkDeskの公式API互換仕様とMistral接続可否：確認できるSparkDesk公式仕様資料なし。
- Mistral配信APIのモデルごとの量子化方式：Small 4のモデルカードにも配信方式としての明記なし。
- 全モデル共通条件の比較ベンチマークに基づく最上位モデル：確認できず、優劣は断定しない。

## Sources

[1] Quickstart: create your first API key — APIアクセスのあるアカウント/プラン、キー発行、Bearer認証とテスト呼び出しを支持。 https://docs.mistral.ai/getting-started/quickstarts/studio/activate-and-generate-api-key

[2] Usage and limits — Free modeではAPI不可、APIキーとAPI利用に請求有効化/PAYGが必要、レートと支出上限を支持。 https://docs.mistral.ai/admin/billing-usage/usage-limits

[3] Subscription — Free mode既定、別々の月次利用枠、included usageとPAYGの関係を支持。 https://docs.mistral.ai/admin/billing-usage/subscriptions

[4] API keys — キーのWorkspaceスコープ、クォータ/レート制限、キー管理を支持。 https://docs.mistral.ai/admin/identity-access/api-keys

[5] Billing — 前払いクレジット、購入/ギフトコード、支払方法、残高枯渇時の挙動を支持。 https://docs.mistral.ai/admin/billing-usage/billing

[6] Known limitations — 429、TPM/RPS独立制限、組織単位、Batch除外、画像サイズ、コンテキスト一覧等を支持。 https://docs.mistral.ai/resources/known-limitations

[7] Models — 現在のモデルカタログ、モデル群、掲載モデルの機能リンクを支持。 https://docs.mistral.ai/models

[8] Mistral Small 4 — 同モデルのコンテキスト、機能、パラメータ、重みライセンス、VRAM目安を支持。 https://docs.mistral.ai/models/mistral-small-4-0-26-03

[9] Function Calling — ツール呼び出し対応モデル例、開発者側関数実行と呼び出し仕様を支持。 https://docs.mistral.ai/inference/conversations/function-calling

[10] API pricing — APIモデル別の入出力単価を支持。 https://docs.mistral.ai/inference/pricing

[11] Mistral Pricing — 消費者向けプラン、API課金説明、公式案内の違いを補足。 https://mistral.ai/pricing/

[12] Can I opt out of my input or output data being used for training? — Studio/APIの学習オプトアウト手順とVibe別設定を支持。 https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training

[13] Data Processing Addendum — 顧客データ処理者/管理者の役割、オプトアウトがない場合の訓練、濫用監視等を支持。 https://legal.mistral.ai/terms/data-processing-addendum/

[14] Can I activate Zero Data Retention (ZDR)? — ZDRのPAYG限定、申請承認、stateless対象API、対象外、学習制御との違いを支持。 https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr

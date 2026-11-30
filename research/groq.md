# GroqCloud API（id=groq）調査ノート

**確認日：2026-11-30**

## 概要とアクセス

GroqCloudはGroqが提供する推論APIサービスで、ホストされたモデルをAPI経由で呼び出す。Groqの案内では基盤をGroqの推論スタックとして説明している。[1] API利用にはGroq Consoleで作成したAPIキーを使い、Bearerキーをリクエストに付ける。公式Quickstartはキーを環境変数に設定する方法を案内している。[2] アカウント登録時に必要な本人確認、電話番号、国・地域の適格条件は参照した公式資料に明記されていない。

|項目|確認結果|
|---|---|
|支払いカード必須か|**公式資料に記載なし。**無料プランの新規登録または利用にカードが必要かは、公式資料からは判定できない。Developer有料プランへのアップグレードでは有効な支払方法（クレジットカード、米国銀行口座、SEPA口座振替）が必要。[3]|
|無料枠|Freeプランとモデル別の利用上限が公式に記載されている。[4] 一方、現金換算の無料クレジット額・定期補充額、対象者・地域条件、期限や失効条件は参照資料に明記されていない。従って「無料クレジット○ドル」とは扱えない。|
|無料枠のおおよその制約|公式レート制限表の例では、`openai/gpt-oss-120b` はFreeで30 RPM・8K TPM、Developerで1K RPM・200K TPM。`qwen/qwen3.8-27b` は同表で30 RPM・8K TPM（Free）および1K RPM・200K TPM（Developer）と掲載される。モデルごとに異なる。正確な現在値は組織ごとのConsole Limitsページを確認するよう公式が案内している。[4]|
|課金プランとの差|Developerへのアップグレードは従量課金で、アップグレード時の即時請求ではなく月末または累積利用額の請求閾値で請求。支払方法が必要で、より高いレート制限、Batch、Flex、支出上限設定などが有効になる。[3] モデル料金はモデル別に公開されている。[5]|

レート制限は組織単位で適用され、RPM、RPD、TPM、TPD等のうち先に到達した制限が効く。HTTP 429で制限超過を示す。公開表は高水準の要約で、正確な個別値は組織のLimitsページによる。[4] したがって上記数値を全モデル・全アカウントに一律適用しないこと。

## モデルと機能

GroqのModelsページは本番モデル・プレビュー・廃止モデルを区別し、APIのモデル一覧エンドポイントで稼働中IDを取得する方法を案内している。[5] ページ上で確認できるモデル群には、Llama 3.1 8B Enterprise、Llama 3.3 70B Enterprise、GPT-OSS 120B/20B、Qwen 3.8 27B、Whisper Large v3 / Turbo、Llama Prompt Guard 2 22M / 86M、Canopy Labs Orpheus Arabic Saudi / V1 English、Muse Spark Open Enterprise、MiniMax M2.7 Enterpriseなどが含まれる。契約・プレビュー等の区分があり、実際に使えるモデルはAPIの稼働中一覧とアカウント権限で確認する必要がある。[5]

代表例として公式のQwen 3.8 27Bモデルページは、テキスト・画像入力、テキスト出力、ツール使用、JSON Object/Schema、推論、Visionを掲げる。コンテキストは131,072トークン、最大出力は16,384トークン、画像入力は最大3枚、ファイル上限20 MBと記載。[6] Groq Visionページは画像URL入力上限20 MB、最大3画像、画像当たり2,048入力トークンと案内している。[7]

GPT-OSS 120BのGroqモデルページはテキスト入出力、ツール使用、Browser Search、Code Execution、JSONモード、推論を掲げ、コンテキスト131,072、最大出力65,536トークンと記載。[8] Groq APIの一般的なFunction/Tool Callingは、開発者がJSON Schemaで定義したツールについてモデルが呼び出し要求を返し、アプリ側が実行する方式。[9] モデル機能はモデルごとに異なるため、この機能一覧を全モデルに一般化しない。

量子化はモデル個別ページに明記がある場合だけ判定できる。Qwen 3.8 27BとGPT-OSS 120Bの個別ページはGroqの「TruePoint Numerics」を使用すると記載している。[6][8] 他の全モデルに同じ方式が使われるか、通常の量子化方式・ビット幅が何かはモデル一覧からは確認できず、全モデルの量子化仕様は不明。

「最強モデル」は特定しない。Groqのページに各種ベンチマーク値がある場合でも、異なる評価セット・条件の値を直接比較して順位づける根拠にはならない。

## Groqの有料APIとモデル提供元のサービスとの差

Groq Free対DeveloperはGroqCloud内のプラン差であり、Developerは支払方法を登録して従量課金・高い上限等を利用するもの。[3][4] これはモデル提供元が別途提供するAPIの料金・制限・データ処理条件と同一だという意味ではない。Groqのモデルページは「Powered by Groq」とモデル提供元・モデルカードを別々に示す例があり、たとえばGPT-OSSはOpenAI由来モデルとしてGroq上で提供され、QwenはAlibaba CloudのQwenシリーズとしてGroq上で提供される。[6][8] ただし、同一モデル重み・バージョン、プロンプト挙動、機能、価格、提供条件が提供元の第一者サービスと完全一致するかを網羅比較する公式資料は確認できない。

## データ保持・学習利用

Groqのデータ取扱い文書では、通常の推論リクエストについて顧客データ（入力・出力・関連状態）を既定では保持しないと説明する。利用状況メタデータは常に収集するが、顧客の入力・出力は含まないとする。信頼性調査または不正利用調査で入力・出力を一時記録する場合は最長30日（法令上より長い保持が必要な場合を除く）。Data Controlsでこの保存をオプトアウトし、Zero Data Retentionを有効化できる。[10]

Batchの入出力ファイルは削除されない限り30日、Fine-tuningの重みとデータセットは顧客が削除するまで保持される。ZDR有効時は保存を必要とする機能が無効になる。保持される顧客データの保管場所は米国のGoogle Cloud Platformバケットと記載。[10] 参照した資料には、通常の推論データをモデル学習に使うかどうかを独立して明示した説明は確認できず、「学習に使わない」とは断定しない。

## SparkDeskでの適合性

SparkDeskがOpenAI互換のChat Completions APIに接続でき、任意のBase URL・モデルID・Bearer APIキーを設定できるなら、GroqのOpenAI互換APIを使える可能性が高い。公式例ではエンドポイントは `https://api.groq.com/openai/v1/chat/completions`、APIキーはBearer形式。[7][9] ただし、SparkDeskの具体的な製品・バージョンを特定する情報がなく、接続互換性は確定できない。

適合上の注意は、(1) Freeプランのモデル別制限に到達すると429となり得る、(2) モデルIDと機能は個別に選ぶ必要がある、(3) Visionは対応モデル限定で画像数・容量制約がある、(4) Groq独自または提供モデル固有の機能をSparkDeskが実装している保証はない、(5) 企業・機密データを扱う際はZDR設定と保持が必要な機能の有無を確認する、の5点。[4][6][7][10] SparkDeskの製品固有の設定手順、対応モデル、ストリーミングやツール呼出し対応は公式のSparkDesk資料を確認できていないため不明。

## 公式資料で未確認の事項

- 無料枠の固定金額・クレジット残高、更新周期、期限、登録資格・地域制限。
- 無料プランで支払いカードが要求されるか。Developer有料プランには支払方法が必要だが、Freeについては公式資料に記載なし。
- アカウント開設に必要な国、電話番号、本人確認条件。
- 全モデルに共通する量子化方式・ビット幅。
- GroqCloudのモデル提供が、各モデル提供元の第一者APIとどの点で同一・相違するかの完全な比較。
- SparkDeskの製品・バージョン固有のGroq接続対応。
- 通常推論データのモデル学習利用の有無について、明示的な記述。

## Sources

[1]: https://groq.com/platform "GroqPlatform" — Groqの推論プラットフォーム、基盤サービスの説明。
[2]: https://console.groq.com/docs/quickstart "Quickstart - GroqDocs" — APIキー作成ページ、環境変数、初回API呼び出し。
[3]: https://console.groq.com/docs/billing-faqs "Billing FAQs - GroqDocs" — Developerへのアップグレード、支払い方法、従量請求とプラン機能。
[4]: https://console.groq.com/docs/rate-limits "Rate Limits - GroqDocs" — 制限単位、Free/Developerのモデル別制限、組織単位適用と正確な制限の参照先。
[5]: https://console.groq.com/docs/models "Supported Models - GroqDocs" — 公開モデル一覧、区分、価格・上限概要、モデル一覧API。
[6]: https://console.groq.com/docs/model/qwen/qwen3.8-27b "Qwen/Qwen3.8-27B - GroqDocs" — Qwenモデルの価格、入出力、能力、コンテキスト、量子化記載。
[7]: https://console.groq.com/docs/vision "Images and Vision - GroqDocs" — Vision対応モデル、画像制約、API呼び出し例。
[8]: https://console.groq.com/docs/model/openai/gpt-oss-120b "GPT OSS 120B - GroqDocs" — GPT-OSSモデルの能力、料金、コンテキスト、量子化記載と提供元。
[9]: https://console.groq.com/docs/tool-use/overview "Tool Use - GroqDocs" — Function/Tool Callingのリクエスト・実行方式。
[10]: https://console.groq.com/docs/your-data "Your Data in GroqCloud - GroqDocs" — 既定の保持、例外、保持期間、ZDR、保管場所。
[11]: https://console.groq.com/docs/spend-limits "Spend Limits - GroqDocs" — 有料プランの組織単位支出管理条件。

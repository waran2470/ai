# SparkDesk向けAPI比較：無料アクセス、キー、機能、プライバシー

**基準日：2026-11-30**  
**対象：** 提供された12件のプロバイダー別構造化結果のみ。外部再調査はしておらず、資料にない事実は補完していない。SparkDeskの実装・バージョン固有の互換性は、各候補とも公式保証を確認できていない。

## 要点

「無料Tier」「キー不要」「オフライン」「無制限」は別の性質である。無料Tierは料金・試用枠を指すにすぎず、通常はアカウントやAPIキー、利用回数・トークン上限がある。キー不要は、少なくとも通常のプロバイダーAPIを直接呼ぶ場合には今回の候補で確認できない。オフラインはネット接続不要のローカル実行を意味するが、候補のホスト型APIやManus組み込み経路はオフライン利用の証拠がない。無制限についても、無料回数・RPM/TPM・日次枠・支出制御など何らかの制約があり、制約なしと確認できる候補はない。

外部キーをユーザーに求めず試す経路としては、提供結果上は**Manus組み込みAI**が該当する。ただしプロジェクトクレジットを消費し、ネット接続が必要で、Manus側のモデル・料金・上限・データ取扱いは未確認である。自分のキーを使うなら、条件に応じて**Cloudflare Workers AI、Groq、Cerebras、Google Gemini API、OpenRouter**などが候補になるが、無料条件、データ方針、モデル機能の差を確認して選ぶ。**GitHub Modelsは2026-07-30に終了**しているため候補から除外する。オフライン／オンデバイス利用は、この結果群では裏付けられず推奨できない。

## 比較表

| 候補 | キー／カードの摩擦 | 無料アクセス・制限 | 主な能力・注意点 | SparkDesk適合の見立て |
|---|---|---|---|---|
| Manus組み込みAI（SparkDesk server-side baseline） | 別プロバイダーキー不要（タスクコンテキスト上）。カード要否不明 | プロジェクトクレジット消費。料金・付与量・上限不明 | 正確な星火モデル・版、機能、レート不明。ネット接続必要 | ユーザーキー不要の試用経路として最有力。ただし利用条件・データの確認が必要 [1] |
| Cloudflare Workers AI | Cloudflareアカウント、Account ID、API Token。カード要否不明 | Freeは10,000 Neurons/日、UTC 00:00更新。一部モデルは有料要件 | OpenAI互換Chat Completions/Embeddings。モデル依存の画像・ツール機能。通常のステートレス推論はZDR説明あり | 任意Base URL等に対応すれば候補。Cloudflare固有URL・`@cf/...` IDを扱えるか要検証 [2] |
| GroqCloud | Groq Consoleアカウント/APIキー。無料カード要否不明 | Freeはモデル別レート制限。例：一部で30 RPM/8K TPM。日次上限等もモデル別 | テキスト・Vision・音声等のモデル群。量子化情報はモデル別 | OpenAI互換設定が可能なら候補。通常推論入出力は既定非保持の説明だが、ログ例外あり [3] |
| Cerebras Inference | アカウント/APIキー。確認済み支払方法を追加すると$5一回クレジット。カード限定か不明 | 常時無料ではなく、$5クレジットは30日で失効。例：GPT OSS無料5 RPM、Qwen枠は別 | GPT OSS、Qwen。Qwen画像入力はPublic Preview。重みの選択的16/8/4-bit量子化の説明 | OpenAI互換設定なら試せる可能性。カード限定要件、入力データ学習利用は不明 [4] |
| Google AI Studio / Gemini API | APIキー必須。無料カード要否不明。有料はCloud Billing・支払方法 | モデル別無料レート枠。上限はモデル/Tier別。無料入力は改善に利用されうる | Gemini各世代、画像・音声・動画等。機能・上限はモデル別。有料APIはより高い上限等 | Google形式・機能をSparkDeskが実装する場合のみ候補。キーをブラウザーへ露出させない [5] |
| OpenRouter | アカウント/APIキー。カード要否不明 | `:free`モデルあり。累積購入$10未満は50回/日、以上は1,000回/日（UTC） | 600超のモデルを集約。機能・価格・データ条件は提供元/モデル別 | モデル切替に便利。モデルの提供元、保持区分、ZDR対応を個別確認 [6] |
| NVIDIA NIM（build.nvidia.com） | アカウント確認/APIキー。カード要否不明 | 試作向け無料endpoint。FAQではほとんどのモデル最大40 RPM、個別値はダッシュボード | OpenAI互換API例、tool calling/streaming/画像はモデル依存。データ保持・学習はAPI固有に不明 | カスタムendpoint対応なら小規模試験候補。機密データにはデータ条件の確認なしで使わない [7] |
| Mistral API / La Plateforme | アカウント/APIキー。Free modeではAPI不可。カード要否不明 | API無料枠は確認できず。APIには請求有効化とPAYGが必要 | 多数のモデル。モデル別TPM/RPS。APIデータの学習利用はオプトアウト可能、ZDRは申請・対象制限あり | 無料API目的には不適。カスタム互換設定が可能なら従量課金候補 [8] |
| Z.ai / GLM API | アカウント/APIキー。カード要否不明 | 料金表にFree表記モデル。ただし一般無料クレジットとは異なる。標準API制限値不明 | GLMテキスト・視覚・画像/動画等のモデル群。モデルにより最大1M context等 | 標準APIキー経路を使うなら候補。Coding Planキーとは別商品。APIデータ方針不明 [9] |
| Together AI | アカウント/APIキー。カード1枚以上の登録要件あり | 無料トライアルなし。最低初回購入額に公式資料間不一致（$15対$5）。一覧にFree価格モデルもある | 多事業者モデル、画像・音声等。ZDR既定とする説明あり。Passthroughは上流規約 | キー連携候補だがカード・前払い摩擦あり。無料モデル表示だけでアカウント無料と判断しない [10] |
| Fireworks AI | アカウント/APIキー。カード要否不明 | 通常APIの恒常無料枠は未確認。Fire Passは新規受付停止・限定用途 | 100超のモデル。機能・量子化・制限はモデル別。Responses APIは設定次第で最大30日保持 | カスタムBase URL対応なら候補。Fire Passを一般無料APIとみなさない [11] |
| GitHub Models | 現在キー発行不可 | **終了済み**。2026-07-30以降利用不可 | 現行カタログ/APIなし | 新規統合には不適 [12] |

## 実用的な選択肢

### 1. 外部プロバイダーキーを使いたくない

提供結果で別プロバイダーキー不要と明示されているのは、**Manus組み込みAI**である。プロジェクト側の資格情報を使い、利用分はプロジェクトクレジットを消費する。インターネット接続が必要で、正確なモデルID・版、レート上限、クレジット単価、保持・学習・保存地域は不明。したがって、機密データや高負荷本番に投入する前にManus側の条件を別途確認すること。これは「キー不要」であって、「無料」「オフライン」「無制限」を意味しない [1]。

Cloudflare Workers AI等の無料枠も、ユーザーキー不要の意味ではない。今回の記録ではCloudflareアカウントとAPI Token、Groq・Google等のアカウントとAPIキーが必要である [2][3][5]。

### 2. 自分のAPIキーを持ち込める

まずSparkDeskが任意のBase URL、Bearer/APIキー、モデルIDを設定できるかを確認する。対応するなら、要件別に次のように絞り込める。

- **ゼロコスト枠を優先：** Cloudflare Workers AI（1日10,000 Neurons）やGroqのFree枠、Googleのモデル別無料枠を比較。ただしアカウント/APIキーが必要であり、枠・モデル・地域・データ利用条件は同一でない [2][3][5]。
- **短期トライアル：** Cerebrasは支払方法確認後の$5一回クレジットが記載されるが、30日で失効。カード限定かは不明 [4]。
- **複数モデルの試行・切替：** OpenRouterは単一APIで多数モデルを扱えるが、無料モデルは日次要求数制限があり、モデル提供元ごとのデータ条件も異なる [6]。
- **データ非保持を重視：** Cloudflare Workers AIは通常のステートレス推論で入力・出力を保持しないとの説明がある。Groqは通常入出力を既定で保持しないが、一時ログ等の例外がある。Togetherは新組織でZDR既定との説明だが、Prompt storageやPassthrough等の例外がある。いずれもログ、ファイル、キャッシュ、機能別の条件を確認する [2][3][10]。
- **従量課金を許容：** Mistral、NVIDIA NIM、Fireworks、Together等はキーと固有条件を伴う。Togetherはカード要件と初回購入額の資料不一致があり、MistralはFree modeにAPI利用枠がない [7][8][10][11]。

**ブラウザーへ直書きしない候補：** Google Gemini API、NVIDIA NIM、Groq、Cerebras、OpenRouter、Mistral、Z.ai、Cloudflare Workers AI、Together AI、Fireworks AIはいずれもキー/Bearer認証を使う経路として記載されている。APIキーをクライアント側JavaScript、HTML、共有設定、ログ等に埋め込むと秘匿性を失う。SparkDeskがブラウザー実行型なら、キーを安全に保管・中継できるサーバー側構成を使うか、アプリが提供する安全な資格情報保管機構があることを確認する。今回の資料から、各社がSparkDesk内のキー保存方法を監査・保証するとは言えない。GitHub Modelsの旧BYOKは終了済みで利用不可 [5][7][3][4][6][8][9][2][10][11][12]。

### 3. オフライン／オンデバイスだけで使う

**根拠に基づく候補なし。** 提供された記録はホスト型API、クラウド推論、またはネット接続を要するManus経路を扱っており、SparkDeskでローカルモデルをダウンロード・実行できるという裏付けがない。NVIDIAのセルフホストNIMは別の顧客環境・クラウド運用形態として説明されているが、それはSparkDeskのオンデバイス対応や完全オフライン動作を証明しない [7]。したがって、オフライン専用を必須とする場合は、この比較の候補を採用せず、SparkDeskのローカル実行仕様と対応モデルを別途確認する。

## 読み分けるべき用語

- **無料Tier／無料モデル：** 料金が無料または一定範囲でゼロという意味。キー、アカウント、本人確認、支払方法、期限、データ利用、日次・RPM/TPM上限は別条件。
- **キー不要：** 今回の記録ではManus組み込み経路のみ、利用者が個別プロバイダーキーを持ち込まない。プロジェクト側認証とクレジット消費はある。
- **オフライン：** ネットワークなしでモデル推論が可能という意味。ホストAPIの無料枠ではない。
- **無制限：** 無料枠や高いレート制限を指す言葉ではない。今回の候補に無制限と確認されたAPIはない。

## データ取扱い・秘密情報に関する注意

「入力・出力を保存しない」「学習に使わない」「ZDR」は同義ではない。ログメタデータ、濫用対策ログ、一時キャッシュ、Batchファイル、会話状態、明示アップロード、法的保持、上流Passthroughなど別の保管経路がある。Googleの無料枠は入力等が製品改善に使われうる一方、有料APIは製品改善に使わないとの説明がある。NVIDIAとZ.aiは今回の資料ではホスト推論APIの保持・学習条件を十分確定できない。Manus経由の保持・学習・地域も不明で、讯飛の直接サービス方針をManus経由へそのまま当てはめられない [5][7][9][1]。

APIキーはパスワード同様の秘密情報として扱う。共有プロンプト、公開リポジトリ、クライアント側コード、スクリーンショット、分析ログへ置かない。キー単位の支出制限や失効手段を使い、必要に応じて専用キーを発行する。OpenRouterのBYOKや通常の各社APIキーも、ユーザーがキーを提供したからといってデータがプロバイダーを通らないわけではない [6]。

## 提供結果から特定した全unknown項目

以下は構造化結果でunknown／未確認と明記された項目、または今回の比較で条件判定できない項目。空欄を推測で埋めていない。

- **Google AI Studio / Gemini API：** 無料利用だけでカード必須か、無料Tierの全モデル共通固定クレジット・月間総トークン・期限、量子化方式、SparkDesk固有実装・個別機能対応、消費者向けGeminiアプリとの網羅比較。
- **NVIDIA NIM：** カード要否、無料利用の地域・適格条件・総量・期限、プロンプト/画像/応答の保持期間・学習利用、完全な最新モデル一覧、全モデル共通context・量子化、SparkDesk互換性、各上流第一者APIとの完全な料金・データ比較。
- **GroqCloud：** 無料枠の金額・クレジット更新・期限・地域/資格、無料カード要否、登録時の本人確認・電話・地域条件、全モデル量子化、モデル提供元の第一者APIとの差、SparkDesk互換性、通常推論入力の学習利用明示。
- **Cerebras：** 支払方法がカード限定か、無料クレジットの地域条件、ログ具体保持日数、入力/出力の学習不使用を明示するAPI固有文言、SparkDesk公式統合・互換性、第一者APIとの等価性、比較可能な公式ベンチマーク。
- **OpenRouter：** カード必須性、無料枠の地域・資格・クレジット期限、モデルごとの機能・量子化（個別確認が必要）、各第一者APIとの完全比較、SparkDesk固有要件と実測性能。
- **Mistral：** APIキー/有効化のカード必須性、API無料クレジット額・資格・地域・期限、組織/モデル別の具体レート値、通常APIの一律保持日数、SparkDeskの公式互換性、API量子化方式、同条件ベンチマーク。
- **GitHub Models（終了済み）：** カード必須性、旧無料枠の数量・資格・地域・期限、旧モデル一覧と機能・context・量子化、旧レート/価格、保持詳細、第一者比較、SparkDesk互換性。
- **Z.ai / GLM API：** カード必須性、一般無料残高・地域・期限、標準API RPM/TPM/同時実行数、APIデータの保存・学習・地域、量子化と第一者サービス等価性、SparkDesk固有互換性。
- **Cloudflare Workers AI：** Free/Paidにカードが必要か、地域/期限/追加資格、SparkDesk固有互換性、通常レート制限の数値とタスクの対応、モデル別に明記のない量子化と第一者API性能差、全モデル共通機能仕様。
- **Together AI：** 無料モデルの地域・資格・期限、共通RPM/TPM、SparkDeskの任意URL/モデルID・機能互換性、第一者APIとの完全等価性、量子化未指定モデルの形式。加えて初回最低購入額は現行Credits文書$15、サポート記事$5で不一致。
- **Fireworks AI：** 通常無料枠の数量・条件・地域・期限、カード必須性、Fire Passの共通額・地域・期間、SparkDeskの接続制約、全モデル共通のcontext/量子化/ツール・画像上限。
- **Manus組み込みAI：** 正確な星火モデルID/版、プロジェクトクレジット単価・無料付与・呼出し消費、最大入出力/QPS/同時実行/日次上限、Function Calling・画像・構造化出力・ストリーミング対応、カード要否と讯飛無料枠条件、Manus経由データの保持・学習・地域・削除、量子化。

## 参照資料（提供された公式URLを保持）

### [1] Manus組み込みAI／讯飛（SparkDesk server-side baseline）
- [星火认知大模型 WebSocket API](https://www.xfyun.cn/doc/spark/Web.html)
- [星火认知大模型 HTTP API](https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html)
- [WebSocket認証URL生成](https://www.xfyun.cn/doc/spark/general_url_authentication.html)
- [SparkDesk使用指南](https://www.xfyun.cn/doc/spark/Guide.html)
- [讯飞星火 API 製品ページ](https://xinghuo.xfyun.cn/sparkapi)
- [星火サービス説明](https://www.xfyun.cn/doc/spark/%E6%8E%A5%E5%8F%A3%E8%AF%B4%E6%98%8E.html)
- [星火能力](https://www.xfyun.cn/solutions/xinghuoAPI)
- [SparkDeskプライバシーポリシー](https://www.xfyun.cn/doc/spark/PrivacyPolicy.html)
- [SparkDeskユーザー規約](https://www.xfyun.cn/doc/spark/ExperienceRules.html)

### [2] Cloudflare Workers AI
- [Workers AI](https://developers.cloudflare.com/workers-ai/)
- [REST API](https://developers.cloudflare.com/workers-ai/get-started/rest-api/)
- [Run a Workers AI model](https://developers.cloudflare.com/api/resources/ai/methods/run/)
- [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)
- [Limits](https://developers.cloudflare.com/workers-ai/platform/limits/)
- [Models](https://developers.cloudflare.com/workers-ai/models/)
- [Kimi K2.6](https://developers.cloudflare.com/workers-ai/models/kimi-k2.6/)
- [OpenAI compatible API endpoints](https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/)
- [Data usage](https://developers.cloudflare.com/workers-ai/platform/data-usage/)
- [Function calling](https://developers.cloudflare.com/workers-ai/function-calling/)

### [3] GroqCloud API
- [Groq Platform](https://groq.com/platform)
- [Quickstart](https://console.groq.com/docs/quickstart)
- [Billing FAQs](https://console.groq.com/docs/billing-faqs)
- [Rate Limits](https://console.groq.com/docs/rate-limits)
- [Supported Models](https://console.groq.com/docs/models)
- [Qwen/Qwen3.8-27B](https://console.groq.com/docs/model/qwen/qwen3.8-27b)
- [Images and Vision](https://console.groq.com/docs/vision)
- [GPT OSS 120B](https://console.groq.com/docs/model/openai/gpt-oss-120b)
- [Tool Use](https://console.groq.com/docs/tool-use/overview)
- [Your Data in GroqCloud](https://console.groq.com/docs/your-data)
- [Spend Limits](https://console.groq.com/docs/spend-limits)

### [4] Cerebras Inference API
- [Cerebras Inference Pricing](https://www.cerebras.ai/pricing)
- [Rate Limits](https://inference-docs.cerebras.ai/support/rate-limits)
- [Quickstart](https://inference-docs.cerebras.ai/quickstart)
- [API Keys](https://inference-docs.cerebras.ai/console/api-keys)
- [Model Catalog](https://inference-docs.cerebras.ai/models/overview)
- [OpenAI GPT OSS](https://inference-docs.cerebras.ai/models/openai-oss)
- [Qwen 3.8 27B](https://inference-docs.cerebras.ai/models/qwen-3.8-27b)
- [Public models](https://inference-docs.cerebras.ai/api-reference/models/public-models)
- [Image Inputs](https://inference-docs.cerebras.ai/capabilities/image-inputs)
- [Privacy policy](https://www.cerebras.ai/privacy-policy)

### [5] Google AI Studio / Gemini API
- [Gemini Developer API pricing](https://aistudio.google.com/docs/pricing)
- [Billing](https://aistudio.google.com/docs/billing)
- [Using Gemini API keys](https://aistudio.google.com/docs/api-key)
- [Rate limits](https://aistudio.google.com/docs/rate-limits)
- [Available regions](https://aistudio.google.com/docs/available-regions)
- [Google AI plans](https://aistudio.google.com/docs/google-ai-plans)
- [Gemini API Additional Terms of Service](https://aistudio.google.com/docs/terms)
- [Models](https://aistudio.google.com/docs/models)
- [Gemini 4 Argon](https://aistudio.google.com/docs/models/gemini-4-argon)
- [Function calling](https://aistudio.google.com/docs/function-calling)
- [Data logging and sharing](https://aistudio.google.com/docs/logs-policy)

### [6] OpenRouter
- [Quickstart](https://openrouter.ai/docs/quickstart)
- [FAQ](https://openrouter.ai/docs/faq)
- [Limits](https://openrouter.ai/docs/api_reference/limits)
- [Bring your own API Keys](https://openrouter.ai/docs/guides/overview/auth/byok)
- [Model catalog](https://openrouter.ai/models)
- [Data Collection](https://openrouter.ai/docs/guides/privacy/data-collection)
- [Zero Data Retention](https://openrouter.ai/docs/guides/features/zdr)

### [7] NVIDIA NIM
- [NIM Featured Models](https://build.nvidia.com/explore/discover)
- [API Keys FAQ](https://build.nvidia.com/settings/api-keys)
- [NIM overview](https://docs.nvidia.com/nim/large-language-models/about-nim-llm/overview)
- [API Reference](https://docs.nvidia.com/nim/large-language-models/reference/api-reference)
- [Nemotron 3.5 Super VL API example](https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b)
- [Developer Program Terms of Use](https://developer.nvidia.com/legal/terms)
- [Nemotron 3.5 Super VL model card](https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b/modelcard)（本文から仕様十分確認できず）
- [NVIDIA Privacy Policy](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)

### [8] Mistral AI API / La Plateforme
- [API key quickstart](https://docs.mistral.ai/getting-started/quickstarts/studio/activate-and-generate-api-key)
- [Usage and limits](https://docs.mistral.ai/admin/billing-usage/usage-limits)
- [Subscription](https://docs.mistral.ai/admin/billing-usage/subscriptions)
- [API keys](https://docs.mistral.ai/admin/identity-access/api-keys)
- [Billing](https://docs.mistral.ai/admin/billing-usage/billing)
- [Known limitations](https://docs.mistral.ai/resources/known-limitations)
- [Models](https://docs.mistral.ai/models)
- [Mistral Small 4](https://docs.mistral.ai/models/mistral-small-4-0-26-03)
- [Function Calling](https://docs.mistral.ai/inference/conversations/function-calling)
- [API pricing](https://docs.mistral.ai/inference/pricing)
- [Mistral Pricing](https://mistral.ai/pricing/)
- [Training opt-out](https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training)
- [Data Processing Addendum](https://legal.mistral.ai/terms/data-processing-addendum/)
- [Zero Data Retention](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr)

### [9] Z.ai / GLM API
- [Quick Start](https://docs.z.ai/guides/overview/quick-start)
- [API introduction](https://docs.z.ai/api-reference/introduction)
- [API Key Management](https://docs.z.ai/devpack/notice/api-key-management)
- [FAQ](https://docs.z.ai/devpack/faq)
- [Pricing](https://docs.z.ai/guides/overview/pricing)
- [Rate Limits](https://docs.z.ai/api-reference/rate-limit)（調査時に本文未取得）
- [Coding Plan overview](https://docs.z.ai/devpack/overview)
- [Usage Policy](https://docs.z.ai/devpack/usage-policy)
- [Developer Docs index](https://docs.z.ai/llms.txt)
- [GLM-5.4](https://docs.z.ai/guides/llm/glm-5.4)
- [GLM-5.3](https://docs.z.ai/guides/llm/glm-5.3)
- [GLM-4.6V](https://docs.z.ai/guides/vlm/glm-4.6v)
- [Chat Completion](https://docs.z.ai/api-reference/llm/chat-completion)
- [Privacy Policy](https://docs.z.ai/legal-agreement/privacy-policy)

### [10] Together AI
- [Quickstart](https://docs.together.ai/docs/quickstart)
- [OpenAI compatibility](https://docs.together.ai/docs/inference/openai-compatibility)
- [Payment methods & invoices](https://docs.together.ai/docs/billing-payment-methods)
- [Credits](https://docs.together.ai/docs/billing-credits)
- [Free tier and billing support article](https://support.together.ai/articles/1862638756-changes-to-free-tier-and-billing-july-2025)
- [Available models](https://docs.together.ai/docs/serverless/models)
- [Rate limits](https://docs.together.ai/docs/serverless/rate-limits)
- [Recommended models](https://docs.together.ai/docs/inference/recommended-models)
- [Privacy and security](https://docs.together.ai/docs/privacy-and-security)
- [Zero data retention](https://docs.together.ai/docs/zero-data-retention)

### [11] Fireworks AI
- [Pricing](https://fireworks.ai/pricing)
- [Glossary](https://docs.fireworks.ai/getting-started/glossary)
- [Quickstart](https://docs.fireworks.ai/getting-started/quickstart)
- [Fire Pass](https://docs.fireworks.ai/firepass)
- [Account quotas](https://docs.fireworks.ai/guides/quotas_usage/account-quotas)
- [Serverless rate limits](https://docs.fireworks.ai/serverless/rate-limits)
- [Serverless pricing](https://docs.fireworks.ai/serverless/pricing)
- [Models](https://fireworks.ai/models)
- [Tool calling](https://docs.fireworks.ai/guides/function-calling)
- [Zero Data Retention](https://docs.fireworks.ai/guides/security_compliance/data_handling)
- [Privacy Policy](https://fireworks.ai/privacy-policy)

### [12] GitHub Models（終了済み）
- [GitHub Models docs](https://docs.github.com/en/github-models)
- [GitHub Changelog: moving beyond free limits](https://github.blog/changelog/2025-06-24-github-models-now-supports-moving-beyond-free-limits/)

## 調査範囲と失敗・制約

本レポートは依頼どおり、与えられた構造化結果を統合したもので、プロバイダーを再調査していない。入力のsource map failuresは空配列 `[]`。ただし個別結果には、**Z.ai Rate Limitsページが本文未取得**、**NVIDIA model card本文から仕様を十分確認できず**、**Cloudflareの抽出結果で通常レート数値とタスク名の対応が判別不能**という制約が明記されている。さらにNVIDIA・Z.ai・Manus経由などにデータ保持や学習利用の未確定項目がある。したがって、全候補・全機能が網羅的に検証済みとは主張しない。SparkDesk実機での接続試験も行っていない。

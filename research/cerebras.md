# Cerebras Inference API（id=cerebras）

**確認日：2026-11-30**

- **サービス種別：** Cerebras自身が提供する共有推論API（Shared Inference）。無料トライアルと従量課金（Pay as You Go／Developer）で利用でき、予約容量・追加モデル・SLA等を求める場合はDedicated Inferenceが別枠で提供される。[1] [2]
- **アクセス・APIキー：** Cloud Consoleで登録／ログインし、API Keysからキーを生成する。APIリクエストごとにBearer認証で渡すか、`CEREBRAS_API_KEY`環境変数を使う。キーは期限なし。支払い済みアカウントではプロジェクトを選択し、キーはプロジェクトの上限・使用量追跡を継承する。無料トライアルではプロジェクトを使わない。[3] [4]
- **支払いカード：** **カードが必須かは公式情報に明記されていない。** 公式記載は「有効な支払方法（valid payment method）」を追加すると一回限りの5ドル特典クレジットを受け取れる、というもの。したがってカード固有の要件とは断定しない。[1] [2]
- **無料枠・資格・期限：** 常時無料枠ではない。新規アカウントには、確認済み支払方法を追加した後に5ドルの無料クレジットが付与され、付与から30日で失効する。すべてのShared Inference公開モデルに利用できる。支払方法を追加しない場合、PlaygroundとAPIは有効化されない。クレジットの利用・失効後はアクセスが停止し、継続利用には別途クレジット購入が必要。特典は非譲渡・換金不可で、詐欺・不正利用・重複アカウント等では留保・取消の可能性がある。公式ページは国・地域ごとの提供資格や制限を列挙していない。[1] [2]
- **レート・使用制限：** リクエスト数（分／時／日）とトークン数（分／時／日）を別々に計測し、組織単位で未キャッシュ／合計トークン上限も独立適用。上限超過は429。モデルごとに異なり、組織・プロジェクト設定も反映されるため、実際の値はCloud ConsoleのLimitsで確認する。[5] 現行カタログ掲載モデルの例：`gpt-oss-120b`は無料枠で5 RPM、未キャッシュ30K TPM、合計90K TPM、1M TPD。Developerは1K RPM、未キャッシュ500K TPM、合計1.5M TPM、日次上限なし。`qwen-3.8-27b`は両ティアで300 RPM、未キャッシュ150K TPM、合計750K TPM（日次・時間上限なし。合計値は一時的引上げと明記）。Qwenの共有推論画像入力は無料枠2枚／リクエスト、Pay as You Go 10枚、リクエストpayload上限10MiB。[5] [6] [7]
- **モデル・機能：** 確認した共有推論モデルカタログの掲載は`gpt-oss-120b`と`qwen-3.8-27b`。カタログのfree/paid contextはそれぞれGPT OSS 65K/131K、Qwen 64K/128K。モデル詳細ページでは無料／有料最大出力は両者32K/40K。GPT OSSはツール呼び出し、構造化出力、推論、ストリーミング等に対応し、ビジョン非対応。Qwenはテキスト・画像入力、テキスト出力、推論、構造化出力、ツール呼び出し、並列ツール呼び出し、ストリーミング等に対応。[6] [7] APIの公開モデル一覧仕様はfunction calling、tools、tool choice、parallel tool calls、reasoning等を能力フラグとして定義し、context・completion上限・quantizationも公開フィールドに含める。[8] カタログは「共有推論で剪定モデルを提供していない」とし、保存時に重みのみ選択的に16/8/4-bitで量子化し、活性値・attention・KV cacheは全精度・非量子化と説明する。従って量子化方式は公式に一部説明されているが、量子化表現は一律の単一精度ではない。[6]
- **ビジョン制約：** 画像入力はPublic Preview。Shared InferenceではQwen 3.8 27Bが対応し、画像はbase64 data URIとして渡す。画像理解はテキスト出力のみで画像生成は不可。細かい文字、回転画像、精密な空間位置特定、カウント等には制約があり、高リスク用途では検証が必要。[9]
- **Cerebras APIとモデル提供元の違い：** これはCerebrasのAPI・ホスティング・課金・上限を通じてモデルを推論するサービスであり、モデルの原提供元APIそのものではない。掲載名／所有元表示はGPT OSSがOpenAI、QwenがAlibaba。公式資料は両社のファーストパーティAPIとの機能・価格・可用性の同等性を保証していない。したがってファーストパーティAPIとの具体的差異や同一モデル実装の完全一致は、公式情報からは確定できない。[6] [7] [8]
- **データ保持・学習利用：** Cerebras Privacy Policyは、トレーニング・推論・チャットボットサービスに関連する入力と出力を保持しないと記載し、関連ログはサービス提供に不要となった時点で削除するとする。ただしログの具体的保存期間は記載なし。同社が顧客・パートナーのデータ処理者として扱う個人データには同ポリシーが適用されず、別途契約が優先する場合もある。入力・出力をモデル学習に使わないという個別の明示文言は、今回確認した公式ページ上では見つからず、保持しないという記載から学習利用の有無を推断しない。[10] 画像入力の原画像payloadは永続保存せず、画像トークン／embeddingは組織内のprompt cachingのため一時キャッシュされ得る。[9]
- **SparkDesk適合性：** SparkDesk側がOpenAI互換のChat Completions接続先（base URL、モデルID、APIキー）を任意設定できるなら、`https://api.cerebras.ai/v1`、Cerebras APIキー、カタログ記載モデルIDで接続を試せる。CerebrasはChat Completions用SDK／cURLとツール呼び出し・ストリーミング等を案内している。[4] [11] ただしSparkDeskの正式対応・設定手順・Cerebrasでの動作保証は確認した公式資料に記載なし。GPT OSSは無料枠5 RPM等が開発用途に制約となり得る。Qwenは画像対応だがプレビューで制限がある。継続運用は無料枠前提にせず、対象機能と組織別上限を実機検証する必要がある。

## 公式ソース

[1]: https://www.cerebras.ai/pricing "Cerebras Inference Pricing" — Tierの用途、5ドル特典、支払方法、30日失効、課金開始条件・利用停止条件を支持。
[2]: https://inference-docs.cerebras.ai/support/rate-limits "Rate Limits" — 5ドル／30日トライアル、確認済み支払方法、常時無料枠なし、利用停止・ティア移行、上限ルールを支持。
[3]: https://inference-docs.cerebras.ai/quickstart "Quickstart" — Cloud Console登録、APIキー設定とリクエスト開始、429等を支持。
[4]: https://inference-docs.cerebras.ai/console/api-keys "API Keys" — キー生成、Bearer認証、期限なし、paid/freeのプロジェクト差を支持。
[5]: https://inference-docs.cerebras.ai/support/rate-limits "Rate Limits" — RPM/TPM等の計測、階層別上限、429、Console確認、キャッシュ計数を支持。
[6]: https://inference-docs.cerebras.ai/models/overview "Model Catalog" — 共有推論掲載モデル、context、剪定・量子化説明、共有推論／専用推論の区別を支持。
[7]: https://inference-docs.cerebras.ai/models/openai-oss "OpenAI GPT OSS" — GPT OSSのID、価格、無料／有料context・出力、能力、階層別レート制限を支持。
[8]: https://inference-docs.cerebras.ai/api-reference/models/public-models "Public models" — APIキー不要の公開モデルメタデータ仕様と機能・上限・量子化フィールド、GPT OSSの具体例を支持。
[9]: https://inference-docs.cerebras.ai/capabilities/image-inputs "Image Inputs" — 対応モデル、画像入力方式、上限、制約、保存・一時キャッシュ説明を支持。
[10]: https://www.cerebras.ai/privacy-policy "Privacy policy" — 推論等の入力／出力を保持しないこと、ログ削除、適用範囲、国外移転に関する一般方針を支持。
[11]: https://inference-docs.cerebras.ai/models/qwen-3.8-27b "Qwen 3.8 27B" — QwenのID、機能、価格、context、上限、画像・推論対応を支持。

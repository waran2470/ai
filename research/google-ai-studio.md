# Google AI Studio / Gemini API 調査ノート

**ID:** `google-ai-studio`  
**確認日:** 2026-11-30

## サービス種別

Google AI StudioはGeminiを試作・利用するための開発者向け環境、Gemini Developer APIはGoogleのホスト型モデルを呼び出すAPI。無料枠と有料枠があり、課金有効なAPIアクセスはPaid Serviceとして扱われる。[1] [2]

## アクセス、アカウント、APIキー

API利用には認証キーが必要。新規利用者にはAI StudioがGoogle CloudプロジェクトとAPIキーを作成する。既存Cloudプロジェクトはインポートが必要で、無料利用前にプロジェクト検証が必要な場合がある。新規キーは2026年5月28日以降、認証キー（サービスアカウントに結びつく方式）として作成される。年齢は18歳以上で、利用可能地域内に限られる。[3] [4] [5]

## クレジットカード要件

**無料枠を使うだけの場合、支払カード必須とは公式ページに明記されていない。**有料Tierへの移行にはCloud Billingの設定と支払方法が必要。新規Prepayアカウントでは最低5米ドル（または現地通貨相当）の前払いが必要と記載される。Google AI Pro/Ultra特典クレジットの引き換え時も、新規Prepay設定には最低5米ドルのPrepay残高が必要。[6] [7]

## 無料枠、クレジット、条件

Gemini API無料枠は対象モデルへのアクセスと、モデルごとの無料枠レート上限までの入力・出力トークン無料利用。無料Tierは有効なプロジェクトまたは無料トライアルが条件で、一部プロジェクトは検証が必要。全モデル共通の固定月間クレジット額や無料トークン総量、期限は公式の料金・Billing説明に記載がなく、モデルごとの上限に従う。無料Tierのプロンプトと応答はGoogle製品・サービスの改善や機械学習技術開発に使われる場合がある。[1] [2] [4] [8]

別枠としてGoogle AI Pro/Ultra会員は、対象アカウント条件を満たしAI Studioで引き換えることで、月間Google Cloud APIクレジット（Pro月10ドル、Ultra月40ドルまたは100ドル）を得られる。各付与分の有効期限は12か月。これは一般のGemini API無料枠ではなく、課金キーに適用する会員特典である。[7]

## レート・使用上限

制限はモデルと利用Tierにより異なり、RPM（分あたりリクエスト）、TPM（分あたり入力トークン）、RPD（日あたりリクエスト）等で設定される。プロジェクト単位で適用され、RPDは米国太平洋時間の午前0時にリセット。プレビュー／実験モデルはより厳しい場合がある。Tier 1は有効なBilling口座のリンク、Tier 2は累計100ドル支払い後3日、Tier 3は累計1,000ドル支払い後30日が公式の資格条件。Tierごとの固定上限値は一律には公表されず、AI StudioのRate limits画面でプロジェクトごとに確認する。記載値も保証容量ではない。[4] [6]

## モデル、機能、コンテキスト、量子化

公式モデル一覧にはGemini 4/3/2.5系に加え、画像生成、音声、動画、音楽、Embedding、エージェント等のモデルが列挙されている。利用可否・機能・無料枠はモデル単位で異なるため、一覧の名称だけで全てAPI利用可能・無料とはみなせない。[9]

例として安定版`gemini-4-argon`はテキスト・画像・動画・音声・PDF入力、テキスト出力に対応。統合コンテキスト上限は1,048,576トークン、通常同期時の最大出力は65,536トークン、Long Decode利用時は最大1,048,576トークン。Function Calling、構造化出力、Thinking、Code Execution、Computer Use、File Search、Google Search/Maps grounding、URL context等をサポートする一方、画像生成、音声生成、Live APIは非対応。Function callingはモデルが関数名と引数を返し、実際の外部処理はアプリ側で実行する仕組み。[10] [11]

モデルカードや公式機能表に量子化方式・ビット幅の仕様は見当たらない。したがって量子化の有無・方式は**公式情報では確認できない**。また、公式の比較可能なベンチマーク条件が確認できないため、特定モデルを「最強」とは断定しない。[9] [10]

## Googleの有料API／ファーストパーティ提供との違い

Gemini APIの有料Tierは、APIの従量課金、より高い上限、対象の高度なモデル、Context cachingやBatch API等を提供し、課金有効時のプロンプト・応答をGoogle製品改善に使わない。無料Tierは対象モデル・利用量が限定され、データが改善に利用されうる。エンタープライズ向けGemini Enterprise Agent Platformは専用サポート、高度なセキュリティ／コンプライアンス、Provisioned Throughput等の別提供形態。[1] [2] [8]

API有料枠とGoogle AI個人サブスクリプション（Pro/Ultra）の利用権・クレジットは別物。Google AIプランはAI Studio上の日次利用枠・モデルアクセスとAPI向け月次クレジットを付与するが、API使用量Tierそのものを置き換えない。[7] 一般消費者向けGeminiアプリの提供条件・機能との完全な対応表は今回参照した公式API文書にはなく、同一体験として扱えない。[12]

## データ保持・学習利用

無料サービス（AI Studio直接利用やAPI無料枠）では、入力と生成応答がGoogle製品・サービス、機械学習技術の提供・改善・開発に利用されうる。人間のレビュアーが内容を確認する場合があり、個人・機微・機密情報を無料サービスへ送らないようGoogleは注意喚起している。[8]

有料APIサービスでは、プロンプト・応答を製品改善に利用しない。安全性・不正利用検知や法的要件のため、一定期間ログを処理・保持する場合があり、Googleのデータ処理追加条項等に従う。課金プロジェクトの開発者向けログ機能は標準で最大55日保持（設定で7/14/28/55日）、ログ保存とGoogleへのデータ提供は別。Googleへのデータ共有は開発者が選択した場合で、共有データは製品改善・モデル訓練に利用されうる。EEA、スイス、英国の利用者に関しては追加条件がある。[8] [13]

## SparkDeskでの実用性と制約

APIキー、モデルID、およびGoogle Gemini APIへのリクエストを送れる実装があれば、テキスト生成や利用可能モデルのマルチモーダルAPIをSparkDeskから利用できる候補になる。API経由なのでモデル選択、利用量監視、無料枠から有料課金への移行を管理できる。一方、今回の公式Google資料はSparkDesk自体の対応状況を保証していない。SparkDesk側がGoogleのGemini API形式、キー方式、必要なマルチモーダル入力・ツール呼出しに対応するかは未確認であり、UIにAPI互換設定があるというだけではGemini固有機能（function calling、grounding、長文・画像等）の完全対応を意味しない。無料利用では低いモデル別上限と学習利用に留意し、商用運用では有料Tierの費用、キー保護、機能別上限、プレビュー終了リスクを考慮する。[1] [3] [4] [10] [12]

## 公式資料に明記がなく未確定の事項

- 無料利用だけで支払カードが必須かどうかは、公式資料に明記されていない。
- 無料枠の全モデル共通固定クレジット額、固定月間トークン上限、無料枠の期限は記載されていない。Google AI有料プランの月次特典は別制度。
- 量子化の有無、方式、ビット幅は確認できない。
- SparkDeskの現在のGemini API互換実装・各機能の対応状況はGoogle公式資料では確認できない。
- 個人向けGeminiアプリとDeveloper APIの全機能・モデル・データ処理差を網羅した公式比較表は確認できない。

## Sources

[1]: https://aistudio.google.com/docs/pricing "Gemini Developer API pricing" — 無料／有料Tierの機能差、無料枠の性質、価格区分。
[2]: https://aistudio.google.com/docs/billing "Billing" — Free Tier開始条件、有料Tier移行、Billing設定と前払い条件。
[3]: https://aistudio.google.com/docs/api-key "Using Gemini API keys" — APIキー認証、キー方式、プロジェクト関連付けと新規キー仕様。
[4]: https://aistudio.google.com/docs/rate-limits "Rate limits" — RPM/TPM/RPD、適用単位、Tierの資格と上限の変動。
[5]: https://aistudio.google.com/docs/available-regions "Available regions for Google AI Studio and Gemini API" — 対応国・地域。
[6]: https://aistudio.google.com/docs/billing "Billing" — Tier資格、支払方法、Prepay最低額。
[7]: https://aistudio.google.com/docs/google-ai-plans "Google AI plans" — AI Pro/UltraのAPI特典額、対象条件、12か月有効期限。
[8]: https://aistudio.google.com/docs/terms "Gemini API Additional Terms of Service" — 年齢・利用条件、無料／有料利用時のデータ利用、レビュアー、地域差。
[9]: https://aistudio.google.com/docs/models "Models" — 現行モデル一覧、モデル系列、安定版・Preview等の区分。
[10]: https://aistudio.google.com/docs/models/gemini-4-argon "Gemini 4 Argon" — 対応モダリティ、コンテキスト／出力上限、機能対応、価格上の無料対象外。
[11]: https://aistudio.google.com/docs/function-calling "Function calling with the Gemini API" — 関数宣言とアプリ側の外部処理の役割。
[12]: https://aistudio.google.com/docs/google-ai-plans "Google AI plans" — Google AI会員特典とAPI利用枠・クレジットの関係。
[13]: https://aistudio.google.com/docs/logs-policy "Data logging and sharing" — 課金プロジェクトログ、保持期間、任意データ共有と改善利用。

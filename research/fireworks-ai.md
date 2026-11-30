# Fireworks AI（fireworks-ai）調査メモ

確認日：2026-11-30

## 提供形態と接続要件

Fireworks AIは、オープンウェイトモデルのホスト型推論/APIプラットフォーム。通常のServerless推論はトークン従量課金で、専用GPUのOn-demandデプロイも選べる。[1] [2] APIを使うにはFireworksアカウントを作成し、ダッシュボードでAPIキーを作ってBearerキーとして送る。FireworksはOpenAI互換の`https://api.fireworks.ai/inference/v1`およびAnthropic互換の`https://api.fireworks.ai/inference`を案内している。[3]

## カード、無料枠、利用条件

通常APIに対する恒常的な無料トークン量・無料クレジットは、確認した公式ページには記載がない。通常のServerless利用はプリペイドクレジットを消費する仕組み。[1] 「Fire Pass」は有効なパスに含まれる一部オープンモデルルーターの利用をカバーするが、実験的で新規購読を受け付けておらず、既存利用者とプロモコード受領者に限られる。個人の非本番コーディング用途で、モデル・上限・期間は個々のパスの状態と条件に従う。現行ドキュメントは固定のクレジット額、対象地域、共通の有効期限を公表していない。パス期間中はカバー対象のリクエスト料金が0と記載されるが、通常の全API無料枠ではない。[4]

API一般について「支払いカードが必須」とは公式情報から確認できないため、カード要件は**公式情報に記載なし**。ただし支払い方法もクレジットもないアカウントはアカウント全体で10 RPM、支払い方法と有効クレジットがある場合は最大6,000 RPMとされる。これはカード固有要件を意味しない。[5] トレーニングのGPUクォータには支払い方法の有無による条件があるが、それは通常推論のカード要件ではない。[5]

## レート・利用制限と価格

通常ServerlessはモデルごとにTotal Prompt TPM、Uncached Prompt TPM、Generated TPMを適応的に制限する。上限はモデル規模と利用ティアで異なり、利用状況に応じて増減する。支出ティアが低いほど上限も低い。混雑時は制限内でも503になる場合があり、Priorityは混雑時の優先度を上げるが成功を保証しない。アカウント全体の要求数上限は別途あり、無支払い方法またはクレジットなしは10 RPM、支払い方法と有効クレジットありは最大6,000 RPM。[5] [6]

Serverlessは入力・キャッシュ入力・出力トークンごとに課金され、価格はモデル・モードで異なる。価格ページの例ではDeepSeek V4.1 Flashが標準で入力$0.30/百万、出力$1.20/百万トークン。Batchは対象ジョブを割引価格で処理する。実価格は選択時にモデル料金表で再確認が必要。[1] [7]

## モデルと機能

公式モデル一覧は100超を掲げ、一覧は随時変わる。確認時の例としてKimi K3.1 Pro、DeepSeek V4.1 Flash、Ember-1、GLM 5.3 Flash、Muse Spark Openなどがあり、画像入力可能と表示されたモデルも複数ある。最大コンテキスト例は一覧上1,048,576トークンだが、モデルごとに異なる。[8] ツール/関数呼び出しはAPI機能として提供される一方、並列呼び出しを含む対応の有無はモデルごとに確認が必要。公式ガイドは`supportsTools`等のモデル能力値の確認を案内している。[9] 画像入力もビジョン対応モデルに限定され、全モデル共通ではない。[8] [10]

量子化は全モデルに一律で付与・保証されるものではない。モデル名にFP8/NVFP4等を含む個別モデルが存在する一方、モデル一覧は各モデルごとの精度・量子化を常に明示するものではない。Fireworksの用語説明はFP8/FP4を主に専用デプロイ形状の選択肢として説明しており、モデル別実装の詳細は当該モデル仕様を要確認。[8] [11] 公式ページに比較可能なベンチマーク根拠を確認できないため、どのモデルも「最強」とは評価しない。

## Fireworks提供とモデル開発元のAPIの違い

Fireworksが提供するのはFireworksのアカウント、APIキー、エンドポイント、料金・利用制限、データ処理条件によるホスト推論であり、モデル開発元のファーストパーティAPIそのものではない。Fireworksはオープンウェイトモデルをホストし、Closed modelは当該提供元APIに残ると説明している。[1] [12] 同じモデル名や系列でも、提供バージョン、機能、入力制限、価格、レート制限、データ条件が開発元のサービスと同一とは限らない。Fireworks経由で利用する場合、FireworksのモデルID・API仕様・規約を確認する必要がある。Fire Passも通常のFireworks APIキーとは別の専用キーで、対象ルートのみ利用可能。[4]

## データ保持・学習利用

Fireworksは、明示的なオプトインがない限りオープンモデルのプロンプト・生成内容をログ保存しない（通常はリクエスト中の揮発メモリのみ）と説明し、サービス提供に必要なメタデータは記録するとしている。プロンプトキャッシュは内容/KVキャッシュが数分間揮発メモリに残る場合がある。Batch APIはデータセット保存が必要なためZDRの対象外。Responses APIは既定の`store=True`で会話内容（ツール呼び出しを含む）を最大30日保持し、`store=False`で保存を止められる。[13] プライバシーポリシーも、明示的オプトインなしにプロンプト・訓練データ・API入力をAIモデルの訓練または改善に使わないと述べる。[14]

## SparkDeskでの実用適合性

SparkDeskに「OpenAI互換のカスタムプロバイダー/API Base URL、APIキー、モデルID」を設定できる場合、Fireworksは接続候補となる。必要値は通常、Base URL `https://api.fireworks.ai/inference/v1`、Fireworks APIキー、`accounts/fireworks/models/<model-id>`形式のモデルID。[3] ただしSparkDesk公式情報でカスタムOpenAI互換エンドポイント対応を確認できていないため、SparkDesk側でこの設定欄があることを前提条件とする。画像利用時はビジョン対応モデルを選ぶ。ツール呼び出しはモデルごとの対応確認が必要で、利用額は従量課金・プリペイド残高・ティア別TPM・全体RPMに制約される。Fire Passを本番利用や一般無料枠とみなすことはできない。[4] [5] [8] [9]

## 公式情報で確定できない点

- Fireworks通常APIの新規アカウントに付く恒常無料クレジット額、対象資格、対象地域、期限は公式ページに明記なし。
- 通常API登録にクレジットカードそのものが必須かは公式ページに明記なし（支払い方法の必要性・RPM差は説明あり）。
- Fire Passの共通クレジット額・地域制限・全利用者共通の有効期間は明記なし。個別パスの画面・条件に依存。
- SparkDeskの現行版が任意のOpenAI互換API URLを受け付けるか、その具体的UI・制限はFireworks公式資料には記載なし。
- モデル一覧の全モデルについて、個別のコンテキスト長、量子化、並列ツール呼び出し、画像入力上限を一括して確定できる公式説明は確認できず、モデル別仕様の確認が必要。

## 参考資料（公式ページのみ）

[1]: https://fireworks.ai/pricing "Pricing | Fireworks" — Serverless従量課金、価格例、プリペイドクレジット、支払いモードを裏付ける。
[2]: https://docs.fireworks.ai/getting-started/glossary "Glossary" — ServerlessとOn-demand、オープンウェイトモデルの意味を裏付ける。
[3]: https://docs.fireworks.ai/getting-started/quickstart "Serverless inference quickstart" — アカウントダッシュボードでのAPIキー作成、OpenAI/Anthropic互換URL・認証を裏付ける。
[4]: https://docs.fireworks.ai/firepass "Fire Pass" — 対象、閉鎖中の新規登録、個人非本番用途、専用キー、条件と制約を裏付ける。
[5]: https://docs.fireworks.ai/guides/quotas_usage/account-quotas "Account quotas" — 支出ティア、支払い方法・クレジットとRPM、全体要求上限、利用停止を裏付ける。
[6]: https://docs.fireworks.ai/serverless/rate-limits "Serverless rate limits" — モデル別適応TPM制限、規模ティア、429/503と変動を裏付ける。
[7]: https://docs.fireworks.ai/serverless/pricing "Serverless pricing" — 入力/キャッシュ/出力課金、料金表の単位、モデル・モード別料金を裏付ける。
[8]: https://fireworks.ai/models "Models" — 公開モデル一覧、画像対応表示、モデル別コンテキスト・価格例を裏付ける。
[9]: https://docs.fireworks.ai/guides/function-calling "Tool calling" — 関数呼び出し、tool_choice、モデル別対応確認、並列呼び出し制約を裏付ける。
[10]: https://docs.fireworks.ai/getting-started/glossary "Glossary" — ビジョンモデルは画像とテキストを受け付け、動画・音声はモデル依存であることを裏付ける。
[11]: https://docs.fireworks.ai/getting-started/glossary "Glossary" — 量子化の説明とFP8/FP4、デプロイ形状の能力・制約を裏付ける。
[12]: https://docs.fireworks.ai/getting-started/glossary "Glossary" — オープンウェイトモデルをFireworksでホストし、Closed modelは提供元API上にあるという違いを裏付ける。
[13]: https://docs.fireworks.ai/guides/security_compliance/data_handling "Zero Data Retention" — 通常の保存なし、例外、Responses APIの最大30日保持と保存オフを裏付ける。
[14]: https://fireworks.ai/privacy-policy "Privacy Policy" — 明示オプトインなしではユーザーデータをAI訓練・改善に使わない方針を裏付ける。

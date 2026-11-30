# SparkDesk拡張v0：製品・プラグイン・Skills調査

**確認日：2026-11-30**

## 添付にある追加要求

添付「テキスト5.txt」は、Claude / GPT / Gemini / DeepSeekなどのモデル候補と、ディープリサーチ、AIスライド、AIウェブサイトなどの役割テンプレートを含む20件の初期カタログ、ならびに実行先を「利用者自身のAPIキー」または「Puter.js接続」から選ぶ案を提示している。

SparkDeskの`src/app.js`にはすでに20件のカタログが定義されている（モデル8件＋役割エージェント12件）。ただし、モデルは接続後の実モデルカタログと照合されるまで利用可能と断言できず、専門エージェントも別サービスではなく、チャット依頼へ役割指示を加える設定である。v0では件数を増やすのでなく、実モデル・役割テンプレート・外部未接続を区分し、接続状態と費用／送信先を見えるようにする。

## 公式製品参考で判明した不足の優先順位

- Genspark Super Agent公式案内では、依頼の段取り、クラウド計算環境、調査・成果物ファイル、長時間作業の引き継ぎが中心機能として説明されている。SparkDeskはこれらのうち、実際のWeb/SNS取得、クラウド上の長時間ジョブ、永続ファイル保管、共有成果物が未接続。
- Genspark Skills公式案内は再利用可能な手順、コミュニティ／チーム／個人スキル、接続サービス要件を区別している。SparkDeskは現状、役割プロンプトとスキルパッケージの区別、検索・分類された再利用ライブラリ、インストール元表示がない。
- Genspark Workflows案内はトリガー、アクション、承認、実行履歴と費用を含む。SparkDeskはワークフローのローカルJSON保存とデモ実行のみで、外部サービスの実行・スケジュール・結果ログはない。
- AI Sheets案内は複数ソースからのデータ収集、Excel互換の編集・分析、チャート、XLSX出力を説明している。SparkDeskはCSVひな型のダウンロードにとどまる。
- Genspark Connectors資料ではOAuth、API Key、MCPによる連携を区別し、権限や読み書き範囲を表示している。SparkDeskではGoogle Workspace OAuthとMCP接続は未実装。

## プラグイン／統合候補

| 候補 | 採用価値 | 要件・留意点 | v0表示 |
|---|---|---|---|
| Manus組み込みAI | 利用者が個別のAIプロバイダーAPIキーを用意せず利用する基準経路 | インターネット必須、プロジェクトクレジットを消費。モデル実カタログのみ提供 | 接続済みなら利用可能／そうでなければ未設定と明示 |
| Puter.js | オプトインで複数モデルを試す経路 | 利用者のPuterアカウント、Puterおよび選択モデルへのデータ送信、料金・上限条件 | 任意接続 |
| Vercel AI SDK | Node/TypeScript側で複数モデルプロバイダーのAPIを共通化する実装候補 | プロジェクトは素のNode.js。導入には依存追加、プロバイダー別資格情報、サーバー中継と安全なユーザー認証が必要。SDK採用自体は無料枠やAPIキー不要を意味しない | 将来候補／今は未接続 |
| n8n | トリガーと外部アクションを持つ自動化基盤 | 自ホストまたはクラウド運用、認証情報管理、Webhook、可用性。AI Agentツールに人の承認を設定可能 | 構成候補／未接続 |
| LiveKit | ブラウザー会議UI・映像／音声ルームの実装基盤 | React部品やSDK、ルーム管理、トークン発行サーバー、ネットワーク／権限が必要。現行フロントは素のHTML/JSであり、そのままの導入には再構成が必要 | 技術候補／未接続 |
| ffmpeg.wasm | ブラウザー内のトリム／変換などを実装する候補 | WebAssemblyコアの読込み、Web Worker、端末メモリー／CPUの制約、iPad実機検証が必要。ブラウザー内処理という説明は大規模入力への適性を保証しない | 試作候補／端末未検証 |
| Google Workspace OAuth / MCP | Docs/Sheetsへの直接読み書きとDriveアクセス | OAuth同意、権限スコープ、トークンの安全な管理、操作前承認が必要 | 未接続／接続設計候補 |

## Skills候補と互換性

この実行環境で利用可能な既存スキル候補：`deep-research`、`youtube-video-research`、`code-reviewer`、`data-analysis`、`office-documents`、`webdev`、`accessibility`、`video-generation`、`automation-and-scheduling`、`find-skills`。それぞれ「調査」「コード品質」「データ」「Office」「Web構築」「アクセシビリティ」「動画」「自動化」「Skill探索」に使える。

Agent Skillsの公式仕様は、`SKILL.md`のYAML frontmatterとMarkdown本文を必須にし、任意の`scripts/`、`references/`、`assets/`を許す。仕様準拠はコンテンツ形式の移植性であり、個別ランタイムのツール・権限・依存パッケージが使えることを保証しない。したがって、SparkDeskのv0は外部Skillを自動インストール・実行するのではなく、手順・出典・必要条件を示すカタログとして扱う。

インターネットSkill finderのGitHubリアルタイム取得は成功したが、今回のクエリで関連Skillの一致は返らなかった（リポジトリ一覧とスター数のみ取得）。検索結果だけをもとに、未確認のInstall数や個別Skillを推薦しない。

## 推奨ページ構成

現状はSPAの1ルートに複数の`data-nav`モジュールを載せている。v0では既存機能を保ち、専用ページとして「AIチーム（20件）」「Skillsライブラリ」「AI・プラグイン接続」を追加する。既存の検索、開発、動画、会議、自動化、Workspace、APIラボはそれぞれのモジュールページを維持し、実装済み・試作・未接続の状態を明示する。公開前に`manus-routes.json`をルート実装に同期する。

## 出典

[1]: https://www.genspark.ai/helpcenter/super-agent "Genspark Super Agent Help Center"
[2]: https://www.genspark.ai/helpcenter/skills "Genspark Skills Help Center"
[3]: https://www.genspark.ai/helpcenter/workflows "Genspark Workflows Help Center"
[4]: https://www.genspark.ai/helpcenter/ai-sheets "Genspark AI Sheets Help Center"
[5]: https://www.genspark.ai/helpcenter/connectors-and-integrations "Genspark Connectors and Integrations"
[6]: https://ai-sdk.dev/docs/introduction "Vercel AI SDK Documentation"
[7]: https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools/ "n8n Human-in-the-loop for tools"
[8]: https://docs.livekit.io/reference/components/react/ "LiveKit React Components"
[9]: https://ffmpegwasm.netlify.app/docs/overview/ "ffmpeg.wasm Overview"
[10]: https://agentskills.io/specification "Agent Skills Specification"
[11]: https://github.com/anthropics/skills "Anthropic Public Agent Skills Repository"

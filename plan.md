# SparkDesk AI 拡張計画

## 目的と実装範囲

既存のSparkDeskを、リサーチ・開発・自動化に加えて、AIチームチャット、エージェント選択、通常ブラウザー検索、会議リンク、ローカル動画プレビュー、CodePen風コードプレビューをまとめた日本語AIワークスペースに広げる。今回の作業では、現在の静的Webアプリとポート3000のPreviewを維持し、ブラウザー内で安全に可能な操作と、外部サービス接続が必要な操作を区別する。

## 現状とアーキテクチャ

現行プロジェクトはHTML/CSS/JavaScriptとNode.js静的配信で、`server`、`database` は無効。ポート3000の既存Previewを使う。今回この二つの機能は有効化しない。静的UIで認証、秘密鍵保管、永続的な共有、会議トークン発行、Google OAuth、自動化エンジンの実行を実装済みとは表示しない。

会話履歴、カスタムエージェント、ローカル設定はユーザーのブラウザー内に保存し、削除できるようにする。ユーザーAPIキーはlocalStorage等へ保存しない。BYOKを実装するにはユーザーごとの認証・サーバー側プロキシ・KMS等が必要なので、このデモではキー入力を受け付けず、要件だけを表示する。

APIキー不要のAI候補としてPuter.jsを任意接続にする。SDKスクリプトは設定画面で説明・明示選択されたときだけ読み込む。接続には利用者自身のPuterアカウント認証が必要であり、選んだモデルへの会話はPuter経由で外部処理される。Puterの無料枠・レート制限・利用料条件に従うため「無制限」は保証しない。接続後に `puter.ai.listModels()` から実在モデルを取得し、チャットは選択したモデルだけに送る。複数AIへの `@all` は費用・枠を意識した上限を設け、送信前にその旨を示す。

## 画面とモジュール

- 左ナビゲーションにホーム、スーパーチーム、リサーチ、開発、APIラボ、自動化、Workspace、ブラウザー、会議、動画編集、コードプレイグラウンド、ライブラリを追加する。
- 中央に会話・作業画面を置く。AIモデルと専門エージェントの選択、`@名前`／`@all`、テキスト・画像・CSV等の添付、日本語音声入力、提案カードを備える。履歴と成果物は同じブラウザー内で復元・削除できる。
- 右ワークスペースはTODO、プレビュー、ファイルのタブを持つ。既存のドキュメントプレビューを保持し、未生成・未接続のデータを偽装しない。
- ブラウザーは通常の外部HTTPS検索・閲覧リンクを開き、学校ネットワークで拒否されたときは管理者への確認を案内する。MDM、コンテンツフィルター、学校ネットワークの回避機能は実装しない。
- 会議はZoom／Meet／Teams／Jitsi等の既存HTTPS招待URLを入力して開くロビーにする。会議室のホスト、認証、参加者制御、録画は各サービス側の設定が必要だと明示する。
- 動画編集はユーザーが選択したローカル動画のプレビュー、トリム区間指定、字幕テキスト／VTT出力までを行う。動画の再エンコードや実ファイル書き出しは、端末別対応確認とエンコード基盤が整うまで未接続と表示する。素材は明示的操作なしに送信しない。
- コードプレイグラウンドはHTML／CSS／JavaScriptを編集し、専用の `iframe sandbox="allow-scripts"` 内でネットワークを無効化したプレビューを行う。ソースのコピー・ダウンロード・ブラウザー内保存を可能にする。高リスクの実行に必要なOSレベルの隔離を提供するものではない。
- 自動化／Workspaceは既存の保存・テンプレート機能を残し、外部送信等の副作用前に承認する設計を目立たせる。

## デザインと操作

既存のSparkDeskデザインを引き継ぐ。白・オフホワイトの作業面と柔らかなグリーンを基調に、スーパーチームではモデル・専門エージェントの役割を色だけに頼らず名前・状態ラベルでも示す。PCでは左ナビ、中央チャット、右作業パネルの3ペイン。狭い画面ではメニュー／チャット／ワークスペースを切り替え、タッチ領域を広くする。ネイティブのbutton、label、inputを使い、明確なキーボードフォーカス、読める見出し、ライブ通知、動きを抑える設定への対応を保つ。

## 主なファイル

- `index.html`: アプリシェル、チームチャット、モーダル、右ワークスペース、追加ナビゲーション。
- `src/app.js`: チャット、任意Puter接続、履歴、エージェント、ファイル／音声入力、ワークスペースタブ。
- `src/advanced.js`: ブラウザー、会議ロビー、動画プレビュー、サンドボックス付きコードプレイグラウンド。
- `src/modules.js`: 既存のリサーチ、開発、API、オートメーション、Workspace画面とイベント。
- `src/styles.css`, `src/modules.css`, `src/advanced.css`: ブランド、レスポンシブ、各追加画面。
- `TODO.md`: 要件別の実装済み／一部実装／未接続の状態。

## 依存と制約

外部AI接続は利用者が設定画面で同意したときにのみPuter.jsを読み込む。モデルカタログはPuter公式 `listModels()` APIの実応答だけを表示する。利用者側の認証・無料枠・料金・利用制限はPuterアカウントの現行条件に従う。BYOK、Zoom風の独自会議ホスト、OAuth、Google Docs/Sheets書込み、外部自動化実行、動画再エンコードはユーザー側アカウントと安全なサーバー機能が必要であり、今回は接続しない。

## 参照した公式資料

- [Puter.js AI chat](https://docs.puter.com/AI/chat/) — ブラウザーSDK、モデル選択、ストリーミング。
- [Puter.js model catalog](https://docs.puter.com/AI/listModels) — モデルID、provider、価格／能力情報の取得。
- [Puter User-Pays model](https://docs.puter.com/user-pays-model/) — 利用者アカウントと利用枠・支払責任。
- [Puter rate limits and quotas](https://docs.puter.com/rate-limits-and-quotas/) — 月次枠、429/402等の制限。
- [Puter security](https://docs.puter.com/security/) — Webアプリのユーザー認証とアプリ単位の権限。
- [Apple content filtering](https://support.apple.com/guide/deployment/filter-content-dep1129ff8d2/web) — MDMによるWebアクセス制御。
- [LiveKit JavaScript SDK](https://docs.livekit.io/reference/client-sdk-js/) / [Jitsi iframe API](https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-iframe/) — 外部会議基盤の要件。
- [FFmpeg.wasm FAQ](https://ffmpegwasm.netlify.app/docs/faq/) / [MDN WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API) — ブラウザー動画処理の互換・性能制約。
- [CodeMirror](https://codemirror.net/) / [WHATWG iframe](https://html.spec.whatwg.org/multipage/iframe-embed-object.html) — モバイル編集とプレビュー分離。
- [OWASP Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — BYOK・秘密情報管理。
- [Google Drive OAuth scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) — Workspaceの最小権限。
- [n8n webhook](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/) / [human-in-the-loop](https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools) — 自動化トリガーと承認。

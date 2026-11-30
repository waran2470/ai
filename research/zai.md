# Z.ai / GLM API（id=zai）調査メモ

**確認日：2026-11-30**

## 提供形態・アクセスとキー

Z.aiはGLMモデルをホスト/API提供する事業者で、APIはBearer認証付きREST API。利用にはZ.ai Open Platformへの登録・ログイン、APIキーの発行が必要。標準APIキーはAPI Keys管理画面で作成し、通常API呼び出しでは残高または利用バンドルに課金する。[1] [2]

2026-10-16以降、標準モデルAPI（従量課金・バンドル）とGLM Coding Planは別々のキー種別・管理経路。標準APIキーはCoding Plan枠を消費しない。個人・チームのCoding Planキーはプラン枠を使い、対象ツール・エンドポイント・モデルが限定される。したがってCoding Planを通常の汎用API枠と同一視できない。[3] 公式のQuick Startは登録/ログインとキー発行を案内するが、API利用の地域制限・全地域での開放状況は明記していない。[1]

## 支払カード要件

**公式資料に記載なし。** 標準APIのキー発行にカードが必須とは確認できない。Coding Planの支払方法としてカード等のリンクに触れるFAQはあるが、これはカードが登録・購入に必須と断定する根拠ではない。[4]

## 無料枠・クレジット

標準API料金表には、GLM-4.7-Flash、GLM-4.5-Flash、GLM-4.6V-Flashが「Free」と掲載される。一方、これは当該モデルの料金表示であり、アカウントに付与される一律の無料クレジット残高や試用トークン数を意味するとは書かれていない。ほかのモデルには「Limited-time Free」とあるキャッシュ保存料金の表示もあるが、期限・対象条件はページ上で確定できない。[5]

紹介キャンペーンでは、紹介された新規ユーザーが紹介リンク経由で登録し、72時間内に初回Coding Planを購入し、その注文が24時間内に返金されない等の条件を満たすと紹介クレジット対象となる。これは条件付きキャンペーンで、誰でも受け取れるAPI無料枠ではない。付与率・期限等はキャンペーン規則や個別表示を要確認。[4] 地域別適格性、通常の新規登録ボーナス、クレジットの一般的な有効期限は公式に確認できなかった。

## 料金・レート・利用上限

標準APIの従量料金はモデルごとに異なる。例として公式料金表はGLM-5.3を入力$1.40/100万トークン、キャッシュ入力$0.26、出力$4.40、GLM-5.3-Flashを入力$0.15、キャッシュ入力$0.03、出力$0.50として掲載する。別途、無料表記モデルもある。[5] 料金表は随時改定され得るため、利用時に現行表を確認すること。

標準APIの公式「Rate Limits」URLは確認時点で本文が取得できず、RPM/TPM・同時実行数などの具体的な標準API上限は確認できない。[6] Coding Planでは5時間枠と週枠の両方が適用され、Liteは2,000/10,000 credits、Proは12,000/60,000、Maxは28,000/140,000。5時間枠は消費から5時間後に更新、週枠は加入時から7日サイクル。ピーク時間外はモデル消費が通常の50%で、ピークは平日14:00–18:00シンガポール時間と説明される。[7] 同プランの同時実行レートはLite/Pro/Maxの順に増えるが、数値は非公開で動的調整される。[8]

## モデル・公式に示す機能

Z.aiの開発者ドキュメント索引・料金ページには、現行/掲載モデルとしてGLM-5.4、5.3、5.3-Flash/FlashX、5.3-FlashX-Legal、5.2、5.1、5、4.7/4.7-Flash/FlashX、4.6、4.5系（Air/AirX/X/Flash）、4-32B-0414-128K、視覚系4.6V/4.6V-Flash/FlashX、4.5V、GLM-OCR、画像生成GLM-Image/CogView-4、動画生成CogVideoX-3、音声認識GLM-ASR-2512などが記載される。モデルの提供状態やキー別利用可否は個別確認が必要。[5] [9]

GLM-5.4はテキスト・画像・動画・ファイル入力、テキスト出力、1Mコンテキスト、最大出力128Kと記載。Function Calling、ストリーミング、構造化出力、コンテキストキャッシュ、Thinking対応。[10] GLM-5.3はテキスト専用入力、1Mコンテキスト、最大出力128K、Function Calling、ストリーミング、JSON等の構造化出力、キャッシュ対応。推論は常時有効で、effortはlow/high/max。[11] GLM-4.6Vシリーズは画像・動画・テキスト・ファイル入力、テキスト出力、128Kコンテキスト、およびネイティブなマルチモーダルFunction Callingを掲載。[12] API Chat Completion仕様には画像・動画・ファイル入力例、function tool呼び出し、ストリーム/非ストリームの記載があるが、各機能が全モデルで共通とは限らない。[13]

**量子化（quantization）について、APIで選択できる量子化形式や精度の公式仕様は見つからない。** ここに記載したAPIモデル利用情報から量子化状態を推定しない。公式資料に比較可能な統一ベンチマーク結果が揃っていないため、特定モデルを「最強」とは評価しない。

## Z.ai APIと第一者サービスの違い

Z.ai APIはホスト型の開発者向け従量課金/利用バンドルAPIで、APIキーとREST/Bearer認証、モデル別料金を用いる。[2] [5] GLM Coding Planは別商品で、月額サブスクリプション、5時間・週次クレジット、対応エージェント/モデル限定。通常APIの従量課金と同じ契約・上限ではない。[3] [7] 「基盤モデルの第一者サービス」について、公開資料だけでは各モデルの開発・提供主体や他社サービスとの同一バージョン/同一動作を比較できない。API経由のホスト版と、モデルウェイトを自前運用する場合の差（量子化、重み提供等）も確認できない。

## データ保持・学習利用

Z.aiの一般プライバシーポリシーは、個人向けサービスのポリシーであり、APIの企業/開発者利用にはAPI向けData Processing Addendum（DPA）を参照するよう明示する。一般ポリシーでは入力プロンプト等をサービス提供のため処理し、サービス改善・研究・モデルの訓練に利用し得る旨が示されるが、これはAPI顧客データの扱いを確定する根拠ではない。[14] API向けDPA本文は公式文書へのリンク先を特定できず、APIリクエスト/レスポンスの保持期間、学習への利用/除外、地域保管、削除・バックアップ期間は本調査で確認できない。一般ポリシーの「必要な期間保持」という記述をAPI固有の期限として扱わない。[14]

## SparkDeskでの実用性

Z.aiの標準APIはREST/Bearer形式で、OpenAI Chat Completion互換エンドポイントとOpenAI SDK互換利用を案内するため、SparkDesk側がカスタムOpenAI互換APIのBase URL・APIキー・model ID入力に対応する構成なら接続可能性はある。ただしSparkDeskの公式資料から、Z.aiを明示的にサポートするか、任意Base URLに対応するかを確認できず、互換性は保証できない。接続時は標準APIキーと標準APIのエンドポイント/課金を使い、プラン用のCoding Planキー・制限付きエンドポイントを一般的なSparkDesk接続に流用しない。マルチモーダル、ツール呼び出し、長文コンテキスト等は選択したモデルとSparkDesk実装双方の対応が必要で、SparkDeskが各APIフィールドを転送するかは未確認。[1] [3] [13]

## 公式資料で確認できなかった点

- APIキー発行または標準API利用にカード登録が必須か。
- 一般利用者に自動付与される無料残高/無料トークン数、地域別対象条件、通常クレジット期限。
- 標準APIの現行RPM/TPM/同時実行数の具体値。
- API入力/出力の保持日数、APIデータの学習利用・オプトアウト条件、保管地域。
- 量子化仕様、基盤モデル第一者サービスとの等価性、SparkDeskの公式なZ.ai互換性。

## 参照資料

[1]: https://docs.z.ai/guides/overview/quick-start "Quick Start - Z.AI DEVELOPER DOCUMENT" — 登録/ログイン、標準APIキー作成、呼び出し方法、SDK互換の案内。
[2]: https://docs.z.ai/api-reference/introduction "Introduction - Z.AI API Reference" — Bearer認証、Standard API Key、利用バンドル後の従量課金動作。
[3]: https://docs.z.ai/devpack/notice/api-key-management "API Key Management Guide - Z.AI DEVELOPER DOCUMENT" — 2026-10-16のキー分離、標準/APIプランキーの課金、対象エンドポイント。
[4]: https://docs.z.ai/devpack/faq "FAQ - Z.AI DEVELOPER DOCUMENT" — プラン枠、支払い順序、クレジット利用・紹介条件。
[5]: https://docs.z.ai/guides/overview/pricing "Pricing - Z.AI DEVELOPER DOCUMENT" — 標準APIのモデル別USD料金、無料表記モデル、ツール/生成料金。
[6]: https://docs.z.ai/api-reference/rate-limit "Rate Limits - Z.AI API Reference" — 公式Rate LimitsページURL。調査時に本文を取得できず、数値上限は確認不能。
[7]: https://docs.z.ai/devpack/overview "Overview - Z.AI DEVELOPER DOCUMENT" — Coding Planの枠数、リセット、計算、時間帯別消費、対象モデル。
[8]: https://docs.z.ai/devpack/usage-policy "Usage Policy - Z.AI DEVELOPER DOCUMENT" — Coding Plan同時実行数の定性的な階層・動的調整、利用条件。
[9]: https://docs.z.ai/llms.txt "Overview - Z.AI DEVELOPER DOCUMENT" — 公式ドキュメント索引とモデル/API機能のリンク一覧。
[10]: https://docs.z.ai/guides/llm/glm-5.4 "GLM-5.4 - Z.AI DEVELOPER DOCUMENT" — 入出力モダリティ、コンテキスト/出力上限、機能対応。
[11]: https://docs.z.ai/guides/llm/glm-5.3 "GLM-5.3 - Z.AI DEVELOPER DOCUMENT" — 入力種別、コンテキスト/出力上限、推論設定、API機能。
[12]: https://docs.z.ai/guides/vlm/glm-4.6v "GLM-4.6V - Z.AI DEVELOPER DOCUMENT" — 視覚系モデルの入力、128Kコンテキスト、マルチモーダルFunction Calling。
[13]: https://docs.z.ai/api-reference/llm/chat-completion "Chat Completion - Z.AI API Reference" — APIのマルチモーダル入力例、function calling、ストリーミング仕様。
[14]: https://docs.z.ai/legal-agreement/privacy-policy "Privacy Policy - Z.AI DEVELOPER DOCUMENT" — 一般個人向けプライバシー、API顧客にはDPA参照との明示、一般の利用目的・保持説明。

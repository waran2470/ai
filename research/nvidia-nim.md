# NVIDIA NIM（id=nvidia-nim）調査ノート

**確認日：2026-11-30**

## 要点

NVIDIA NIMは単一のモデルAPIではなく、NVIDIAの推論マイクロサービス群を指す。build.nvidia.comのホスト型APIカタログは、確認時点で「無料でプロトタイプ可能」とされ、ほとんどのモデルで上限は最大40リクエスト/分（RPM）、トークン単位の課金なし。モデルごとの個人上限はダッシュボードに表示される。[1] [2]

### プロバイダー種別

NVIDIA提供のホスト型推論APIと、顧客が自社環境・クラウド等で稼働させるNIMコンテナの両方がある。ここでいう「無料エンドポイント」は前者であり、コンテナを自前運用するNIM全般が無料という意味ではない。コンテナはvLLMまたはSGLang等の推論エンジンを含む製品で、利用可能な機能はモデルとエンジンに依存する。[1] [3] [4]

### アクセス・APIキー

ホストAPIはNVIDIAアカウントを作成・確認し、APIキーを発行して使う流れ。公式の個別モデル例ではOpenAI Pythonクライアントに`base_url=https://integrate.api.nvidia.com/v1`と`NVIDIA_API_KEY`を指定する。したがってSparkDesk側でカスタムOpenAI互換エンドポイントとキーを設定できることが前提となる。[2] [5]

### 支払いカード

**公式資料では記載を確認できず、「not stated in official sources」。** アカウント確認とAPIキーの案内はあるが、カード登録が必要かどうかを明記した公式ページは確認できなかった。[2] [5]

### 無料枠・適格性

build.nvidia.com上の全モデルはプロトタイプ利用無料とFAQに記載される。FAQは無料枠をRPM制限方式と説明し、トークン単位の請求はないとしている。これは固定額の無料クレジット付与ではない。一般のFAQ説明は「ほとんどのモデルで最大40 RPM」で、アカウント固有の上限はダッシュボード表示。[1] [2]

無料利用の地域別適格性、対象国一覧、無料枠の有効期限、一定期間後の失効、アカウントごとの総リクエスト数・トークン数、無料枠終了後の特定料金は、確認した公式ページに明記されていない。API Trial Termsは無料・割引の試用プログラムが停止・終了され得ることや、終了後・条件超過時には標準料金が適用され得る一般条項を含むが、これをbuild.nvidia.comの無料エンドポイントに特有の期限・料金としては読めない。[2] [6]

### レート・利用制限

公式FAQはほとんどのモデルについて最大40 RPM、個別上限はダッシュボードで確認するよう案内する。モデルごとに制限が異なる可能性があるため、40 RPMを全モデル一律の保証値として扱わないこと。時間当たり・日当たり上限、同時実行数、入力/出力トークン上限の共通値、地域別スロットリング動作は、該当FAQに一律値の記載がない。個別モデルのAPI例には`max_tokens=16384`があるが、サンプル設定値であって、全モデル共通の最大出力保証ではない。[2] [5]

### 現在掲載モデルと機能

カタログは動的で、ExploreページのFeatured Modelsには確認時点でNemotron 3.5 Super VL 120B A12B、Nemotron 3.5 Lightning 30B A3B、DeepSeek V4.1 Flash、Nemotron 3 Ultra 550B A55Bなどが掲載され、Free Endpoint等のラベルがある。これは「全モデル一覧」ではなく、特集表示の例である。[1]

API仕様はOpenAI互換のチャット補完等を示し、セルフホストNIMの`/v1/chat/completions`にはストリーミングとtool callingの記載がある。画像入力の例もある。ただし機能は稼働エンジンとモデルに依存し、API共通機能の説明を全ホスト型モデルに一律適用できない。[4]

個別のNemotron 3.5 Super VLモデルAPI例は画像を含むメッセージ、`parallel_tool_calls`、ストリーミング、および最大生成数の指定を示す。カタログの説明文は同モデルをagentic・coding・tool-calling・multimodal向けとする。別のモデルカード検索結果には最大1Mトークン文脈との記載が見られたが、モデルカード本文の抽出では検証できなかったため、ここでは確定仕様として採用しない。量子化方式がホストAPIで固定・公開されるかについても、確認した個別APIページからは確認できない。セルフホストのモデル配布物では別途モデル/コンテナの記載を確認する必要がある。[1] [5] [7]

最も強いモデルの断定はしない。公式カタログのモデル説明は用途別の説明で、同一条件・同一ベンチマークによる全掲載モデル横断の比較結果を確認していない。[1]

### NVIDIA自身の有料/API提供および元モデル提供元との差

build.nvidia.comは無料プロトタイプ用のホスト型エンドポイントとして説明され、制限に達した場合の選択肢としてパートナー提供エンドポイントまたはローカルNIMデプロイを案内する。別途、API Trial Termsは一般的な試用料金条項を含むが、build.nvidia.comモデルごとの恒久的な有料プランや単価表は確認できなかった。[2] [6]

NIMコンテナはモデルの推論をNVIDIA最適化ランタイム/APIで提供し、顧客環境で稼働できる。これは元モデル開発元が直接運営するAPIと同一の提供主体・契約・料金・制限を意味しない。今回確認したNVIDIA公式ページだけでは、各上流モデル提供元のAPI価格・データ処理条件との具体的な比較はできない。ホストNIMの無料枠と、元モデル提供元の商用APIを混同しないこと。[3] [4] [6]

### データ取扱い・保持

NVIDIAの一般Privacy Policyは個人データをエンゲージメント継続中保持する等の一般的説明を記載するが、これはbuild.nvidia.com推論リクエスト本文・プロンプト・画像の保持期間や、モデル学習への利用有無を直接定める記述として確認できない。開発者Terms of Useはユーザーコンテンツについて秘密情報・機微データ等を送信しないよう求め、NVIDIAが通信/コンテンツを監視・スキャン・レビューすることがあるとする。また試用ホスト環境のアクセス終了時に関連コンテンツを保持する義務がない旨を記す。従って、API入力が保存されない、または学習に使われないとは断定できない。API推論データに特化した明示的な保持期間・学習利用方針は、確認した公式ページでは回答されていない。[6] [8]

### SparkDesk適合性

API設定で任意のOpenAI互換URLとAPIキーを指定できるなら、`https://integrate.api.nvidia.com/v1`、NVIDIA APIキー、個別モデルの正式なモデルIDを用いて試す価値がある。公式例はOpenAI SDK形式での接続を示し、API互換仕様にはチャット補完・ストリーミング・ツール呼び出し等がある。[4] [5]

ただしSparkDeskが任意base URL、カスタムAuthorizationキー、NVIDIA固有モデル名、画像入力形式、tool-call形式やストリーミング差分を実装・許容するかは、確認したNVIDIA資料では分からない。SparkDeskの対象バージョン・接続仕様を別途確認し、まずテキストの小規模テストを行う必要がある。40 RPM程度の試作向け枠は本番の安定性・SLA・高頻度トラフィックを保証しない。NVIDIA公式のFAQは制限到達後にパートナーendpointまたはセルフホストへ移行する選択肢を示す。[2] [5]

## 公式資料で未確認の点

- 支払いカードの登録要否。
- 無料利用の地域制限、国別適格性、個別ユーザーの利用資格。
- 無料枠の失効期限、アカウント総量上限、モデル別のRPM以外の全制限。
- ホストAPIに送った推論プロンプト・画像・応答の保持期間および学習利用の有無。
- カタログ全モデルの完全な現行一覧、および全モデル共通のcontext上限・量子化仕様。
- SparkDeskのカスタムプロバイダー対応、当該NVIDIA endpointとの実機互換性。
- 各モデル上流提供元の直接APIとNVIDIA NIMの料金・プライバシー条件の完全な比較。

## 参照資料

[1]: https://build.nvidia.com/explore/discover "NVIDIA NIM Discover - Featured Models"
[2]: https://build.nvidia.com/settings/api-keys "NVIDIA NIM API Keys - FAQ"
[3]: https://docs.nvidia.com/nim/large-language-models/about-nim-llm/overview "NVIDIA NIM for LLM and VLM Documentation - Overview"
[4]: https://docs.nvidia.com/nim/large-language-models/reference/api-reference "NVIDIA NIM for LLM and VLM - API Reference"
[5]: https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b "NVIDIA Nemotron 3.5 Super VL 120B A12B - API Example"
[6]: https://developer.nvidia.com/legal/terms "NVIDIA Developer Program - Terms of Use"
[7]: https://build.nvidia.com/nvidia/nemotron-3.5-super-vl-120b-a12b/modelcard "NVIDIA Nemotron 3.5 Super VL 120B A12B - Model Card"
[8]: https://www.nvidia.com/en-us/about-nvidia/privacy-policy/ "NVIDIA Privacy Policy"

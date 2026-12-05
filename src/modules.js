const providers = [
  { name: 'Manus組み込みAI', category: 'プロジェクト内AI', known: '個別プロバイダーキー不要。プロジェクトクレジットを消費し、ネット接続が必要。', unknown: '金額・付与量・呼出し上限・データ保持条件・カード要否は未確認。', url: null },
  { name: 'Cloudflare Workers AI', category: 'エッジ推論', known: 'Freeは10,000 Neurons/日（UTC 00:00更新）。Account IDとAPI Tokenが必要。', unknown: 'カード要否・SparkDesk互換性・モデル別条件は未確認。', url: 'https://developers.cloudflare.com/workers-ai/platform/pricing/' },
  { name: 'Groq', category: '高速推論', known: 'APIキーが必要。Free制限はモデル別（例：一部で30 RPM/8K TPM）。', unknown: 'カード要否・日次上限など全モデル共通条件は未確認。', url: 'https://console.groq.com/docs/rate-limits' },
  { name: 'Cerebras', category: '高速推論', known: '確認済み支払方法の追加後に$5の一回クレジット、30日で失効。', unknown: '支払方法がカード限定か、その他の条件は未確認。', url: 'https://www.cerebras.ai/pricing' },
  { name: 'Google Gemini API', category: 'マルチモーダル', known: 'APIキーが必要。無料レート枠はモデル別。無料枠データは製品改善に利用されうる。', unknown: '無料利用時のカード要否・モデル共通上限は未確認。', url: 'https://aistudio.google.com/docs/pricing' },
  { name: 'OpenRouter', category: '複数モデルAPI', known: ':freeモデルあり。累積購入$10未満は50回/日、以上は1,000回/日（UTC）。', unknown: 'カード要否・個別モデル条件は未確認。', url: 'https://openrouter.ai/docs/api_reference/limits' },
  { name: 'NVIDIA NIM', category: '推論・モデルカタログ', known: '試作向け無料endpoint。多くのモデルは最大40 RPMだが個別値はモデル別。', unknown: 'カード要否・適格条件・データ保持は未確認。', url: 'https://build.nvidia.com/settings/api-keys' },
  { name: 'Mistral API', category: '開発者API', known: 'API Free tierは確認できず、API利用には請求有効化とPAYGが必要。', unknown: 'カード要否・組織/モデル別の具体的上限は未確認。', url: 'https://docs.mistral.ai/inference/pricing' },
  { name: 'Z.ai / GLM API', category: '開発者API', known: '料金表にFree表記モデルがあるが、一般無料クレジットとは限らない。', unknown: '標準APIの通常上限・カード要否・データ方針は未確認。', url: 'https://docs.z.ai/guides/overview/pricing' },
  { name: 'Together AI', category: '複数モデルAPI', known: '無料トライアルなし、カード必須。初回入金額は公式資料間で$5対$15と不一致。', unknown: '無料モデル条件・共通上限は未確認。', url: 'https://docs.together.ai/docs/billing-credits' },
  { name: 'Fireworks AI', category: '推論API', known: '恒常的な通常API Free tierは未確認。Fire Passは新規受付停止。', unknown: 'カード要否・無料枠の条件は未確認。', url: 'https://fireworks.ai/pricing' },
  { name: 'GitHub Models', category: '終了済み', known: 'レポート記載では2026-07-30以降利用不可。新規統合に不適。', unknown: '終了済みのため現行API条件は該当なし。', url: 'https://docs.github.com/en/github-models' },
];

const codeSamples = {
  python: `from pathlib import Path\nimport json\n\n# APIキーは環境変数から読み込み、コードに直書きしない\ndef load_settings(path: str = "settings.json") -> dict:\n    file = Path(path)\n    if not file.exists():\n        return {"providers": [], "updated_at": None}\n    return json.loads(file.read_text(encoding="utf-8"))\n\nif __name__ == "__main__":\n    settings = load_settings()\n    print(f"登録済みプロバイダー: {len(settings['providers'])}")`,
  javascript: `// APIキーはサーバー側の環境変数から渡す\nasync function callModel(endpoint, prompt) {\n  const response = await fetch(endpoint, {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ prompt }),\n  });\n\n  if (!response.ok) {\n    throw new Error(\`Request failed: \${response.status}\`);\n  }\n  return response.json();\n}\n`,
  typescript: `type ResearchSource = "youtube" | "twitch" | "x" | "web";\ntype ResearchRequest = {\n  query: string;\n  sources: ResearchSource[];\n  period: "24h" | "7d" | "30d";\n};\n\nexport async function research(request: ResearchRequest) {\n  if (!request.query.trim()) throw new Error("検索語を入力してください");\n  // 接続済みプロバイダーをここで呼び出す\n  return { request, status: "awaiting-provider-connection" as const };\n}\n`,
  html: `<!doctype html>\n<html lang="ja">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>リサーチメモ</title>\n  <style>body{font:16px system-ui,sans-serif;max-width:680px;margin:4rem auto;padding:0 1rem;color:#25352a}button{background:#278a58;color:white;border:0;border-radius:8px;padding:.7rem 1rem}</style>\n</head>\n<body>\n  <main><p>SPARKDESK · NOTE</p><h1>調査メモ</h1><p>確認できた事実と出典をここに記録します。</p><button type="button">メモを保存</button></main>\n</body>\n</html>`,
  react: `import { useState } from "react";\n\nexport function ResearchForm() {\n  const [query, setQuery] = useState("");\n  return (\n    <form onSubmit={(event) => event.preventDefault()}>\n      <label htmlFor="query">調査テーマ</label>\n      <input id="query" value={query} onChange={(event) => setQuery(event.target.value)} />\n      <button type="submit">調査を準備</button>\n    </form>\n  );\n}\n`,
  next: `type Props = { title?: string };\n\nexport default function Page({ title = "リサーチワークスペース" }: Props) {\n  return (\n    <main>\n      <p>SPARKDESK · NEXT.JS</p>\n      <h1>{title}</h1>\n      <p>一次情報と未確認事項を分けて整理します。</p>\n    </main>\n  );\n}\n`,
};

const stepLabels = {
  collect: ['情報を収集', '公式情報・指定ソースから素材を集める'],
  compare: ['AIで整理・比較', '複数モデルの回答を照合して要点化'],
  review: ['人が確認', '出典と内容を確認してから次へ進む'],
  export: ['成果物を出力', 'Markdown・CSV・JSONとしてまとめる'],
  notify: ['通知を準備', '外部送信は確認後に実行'],
};

const defaultSteps = ['collect', 'compare', 'review', 'export'];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function pageHeader(eyebrow, title, description, tag = 'デモ環境') {
  return `<div class="module-page-header"><div><span class="module-overline">${eyebrow}</span><h1>${title}</h1><p>${description}</p></div><span class="module-status"><i></i>${tag}</span></div>`;
}


const agentDirectory = [
  ['Claude','AIモデル','長文の整理・コード・Web制作','anthropic','モデル実体'],['GPT','AIモデル','文章・企画・汎用タスク','openai','モデル実体'],['Gemini','AIモデル','調査・比較・マルチモーダル','google','モデル実体'],['DeepSeek','AIモデル','論理推論・数学・コード','deepseek','モデル実体'],['Grok','AIモデル','率直な分析・アイデア','xai','モデル実体'],['Kimi','AIモデル','長文読解・文書整理','moonshot','モデル実体'],['GLM','AIモデル','文章・コード・多言語','zai','モデル実体'],['MiniMax','AIモデル','文章・音声・マルチタスク','minimax','モデル実体'],
  ['ディープリサーチ','調査','一次情報・出典・未確認事項を整理','search','役割テンプレート'],['AIスライド','作成','構成・スライド案・話者メモ','slides','役割テンプレート'],['AIウェブサイト','開発','サイト要件・画面構成・UI案','web','役割テンプレート'],['ドキュメント','作成','レポート・議事録・文章編集','docs','役割テンプレート'],['スプレッドシート','作成','表設計・CSV・データ整理','sheets','役割テンプレート'],['ダッシュボード','開発','指標・可視化・画面構成','dashboard','役割テンプレート'],['ソフトウェア設計','開発','アーキテクチャ・実装計画・レビュー','architecture','役割テンプレート'],['ECデザイナー','マーケティング','商品ページ・導線・販促案','commerce','役割テンプレート'],['SEOスペシャリスト','マーケティング','検索意図・ページ構成・メタデータ','seo','役割テンプレート'],['議事録アシスタント','ビジネス','決定・担当・期限を分けて記録','meeting','役割テンプレート'],['ゲームデザイナー','開発','ゲームルール・レベル・プロトタイプ','game','役割テンプレート'],['データアナリスト','分析','データ整理・比較・示唆をまとめる','data','役割テンプレート'],
];
const skillDirectory = [
  ['deep-research','Deep Research','公式情報を軸に複数ソースを調べ、根拠付きで整理','調査'],['youtube-video-research','YouTube調査','動画を一次情報として分析・要約','調査'],['code-reviewer','コードレビュー','不具合・性能・設計上の懸念を優先度付きで確認','開発'],['data-analysis','データ分析','構造化データの分析と可視化','データ'],['office-documents','Office文書','DOCX・XLSX・CSV・PDFの作成・編集','作成'],['webdev','Webアプリ構築','Webサイト・アプリの実装とデリバリー','開発'],['accessibility','アクセシビリティ','WCAG観点のUI・キーボード操作改善','品質'],['video-generation','動画制作','動画生成・編集・エクスポートの案内','メディア'],['automation-and-scheduling','自動化・スケジュール','定期処理や自動化方式の設計','自動化'],['find-skills','スキル探索','目的に合うSkill候補を探す','探索'],
];
const pluginDirectory = [
  ['Manus AI','AI実行','アプリのサーバー経由で利用。プロジェクトクレジットを消費','サーバー設定が必要','候補'],['Puter.js','AI実行','利用者Puterアカウント経由。送信先・利用条件を要確認','利用者の同意とログイン','任意接続'],['Vercel AI SDK','モデル連携','複数プロバイダーAPIを統一する開発SDK','Node依存関係・サーバー資格情報','未接続'],['n8n','自動化','外部サービスを含むイベント駆動フロー','運用環境・認証情報・承認設計','未接続'],['LiveKit','会議','音声・映像会議のSDKとUI部品','ルーム管理・トークン発行サーバー','未接続'],['ffmpeg.wasm','動画','ブラウザー内変換・編集を実装する候補','WASM読込・端末メモリー検証','未接続'],['Google Workspace OAuth / MCP','Workspace','Docs・Sheets・Drive連携の設計候補','OAuth同意・権限スコープ','未接続'],['MCPコネクター','外部ツール','対応サービスのツールを標準化して接続','サーバーURL・認証・権限審査','未接続'],
];
function directoryCard([name, group, detail, id, state], index, kind) {
  const status = kind === 'agent' ? (state === 'モデル実体' ? 'モデル接続を確認' : state) : state;
  return `<article class="directory-card panel-card" data-search="${escapeHtml(`${name} ${group} ${detail} ${status}`.toLowerCase())}" data-group="${escapeHtml(group)}"><div class="directory-card-top"><span class="directory-mark mark-${index % 6}" aria-hidden="true">${escapeHtml(name.slice(0,2))}</span><span class="directory-state">${escapeHtml(status)}</span></div><span class="directory-kicker">${escapeHtml(group)}</span><h3>${escapeHtml(name)}</h3><p>${escapeHtml(detail)}</p>${kind === 'agent' && state === '役割テンプレート' ? `<button type="button" class="module-secondary directory-action" data-agent-prompt="${escapeHtml(`【${name}の役割テンプレート】${detail}。事実と未確認を区別し、必要なら確認質問をしてください。`) }">依頼文に追加 →</button>` : ''}</article>`;
}
function directoryFilters(id, groups) { return `<div class="directory-toolbar panel-card"><label><span class="visually-hidden">検索</span><input type="search" data-directory-search="${id}" placeholder="名前・役割で検索" autocomplete="off"></label><label class="directory-filter-label"><span class="visually-hidden">カテゴリ</span><select data-directory-filter="${id}"><option value="all">すべてのカテゴリ</option>${groups.map((g)=>`<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('')}</select></label><span class="directory-count" data-directory-count="${id}"></span></div>`; }
function renderAgentDirectory() {
 const groups=[...new Set(agentDirectory.map((x)=>x[1]))];
 return `${pageHeader('SPARKDESK · AI TEAM','20の役割から、チームを組む。','モデル接続と役割テンプレートを分けて掲載。テンプレートは実サービスではなく、チャットへ依頼の型を追加します。','カタログ')}<div class="directory-note"><strong>状態の見方</strong><span><i class="status-dot connected"></i>モデル実体：接続設定・利用可否の確認が必要</span><span><i class="status-dot template"></i>役割テンプレート：依頼文のひな型</span></div>${directoryFilters('agents',groups)}<div class="directory-grid" id="agentDirectoryGrid">${agentDirectory.map((x,i)=>directoryCard(x,i,'agent')).join('')}</div>`;
}
function renderSkillsDirectory() {
 const groups=[...new Set(skillDirectory.map((x)=>x[3]))];
 return `${pageHeader('SPARKDESK · SKILLS','再利用できる仕事の進め方。','Manus環境で利用できるスキル候補を目的別に整理。ここから追加してもSparkDesk内へインストール・実行はされません。','候補一覧')}<div class="module-callout warning-callout"><span>!</span><p><strong>互換性に注意。</strong> Skill形式が同じでも、実行環境に必要なツール・権限・依存関係がなければ動作しません。外部Skillの自動インストールは行いません。</p></div>${directoryFilters('skills',groups)}<div class="directory-grid skill-grid" id="skillDirectoryGrid">${skillDirectory.map(([id,name,detail,group],i)=>directoryCard([name,group,detail,id,'Manus環境の候補'],i,'skill')).join('')}</div><p class="directory-footnote">候補はタスク別の案内です。SparkDesk内のランタイム統合や実行権限を意味しません。</p>`;
}
function renderPluginDirectory() {
 const groups=[...new Set(pluginDirectory.map((x)=>x[1]))];
 return `${pageHeader('SPARKDESK · EXTENSIONS','つなぐ前に、要件を見える化。','AIモデル、会議、動画、自動化、Workspaceの連携候補と必要条件をまとめました。接続・認証はこのページから開始しません。','接続候補')}<div class="directory-note"><strong>安全な初期状態</strong><span>APIキーはlocalStorageに保存しない</span><span>OAuth・外部操作は明示承認後</span><span>未接続を稼働中と表示しない</span></div>${directoryFilters('plugins',groups)}<div class="directory-grid plugin-grid" id="pluginDirectoryGrid">${pluginDirectory.map((x,i)=>directoryCard(x,i,'plugin')).join('')}</div>`;
}
function bindDirectory(section, { usePrompt }) {
 const id = section === 'agents' ? 'agents' : section === 'skills' ? 'skills' : 'plugins';
 const root = document.querySelector(`#${id === 'agents' ? 'agentDirectoryGrid' : id === 'skills' ? 'skillDirectoryGrid' : 'pluginDirectoryGrid'}`);
 const search = document.querySelector(`[data-directory-search="${id}"]`); const filter = document.querySelector(`[data-directory-filter="${id}"]`); const count = document.querySelector(`[data-directory-count="${id}"]`);
 const update=()=>{let visible=0; root?.querySelectorAll('.directory-card').forEach((card)=>{const okText=card.dataset.search.includes(search.value.trim().toLowerCase());const okGroup=filter.value==='all'||card.dataset.group===filter.value;card.hidden=!(okText&&okGroup);if(!card.hidden)visible++;});count.textContent=`${visible}件`;};
 search?.addEventListener('input',update);filter?.addEventListener('change',update);update();
 root?.querySelectorAll('[data-agent-prompt]').forEach((button)=>button.addEventListener('click',()=>usePrompt.fill(button.dataset.agentPrompt)));
}

function renderResearch() {
  const sources = [
    ['youtube', '▶', 'YouTube', '急上昇・チャンネル・動画構成'],
    ['twitch', '◉', 'Twitch', 'カテゴリ・配信者・クリップ'],
    ['x', '𝕏', 'X', '話題・投稿フック・コミュニティ'],
    ['web', '◎', 'Web・一次情報', '公式Docs・GitHub・論文・公的データ'],
  ];
  return `${pageHeader('SIGNAL DESK · RESEARCH', 'トレンドを、根拠ある企画へ。', 'YouTube・Twitch・X・Webの調査観点を組み合わせ、一次情報を軸にリサーチタスクを設計します。')}
    <div class="module-callout"><span>i</span><p><strong>情報取得は未接続です。</strong> この画面で調査条件を組み立てられます。ライブ検索・SNS指標・文字起こし結果を取得したふりはしません。</p></div>
    <form class="research-form panel-card" id="researchForm">
      <div class="panel-heading"><div><span class="panel-kicker">調査ブリーフ</span><h2>何を見つけますか？</h2></div><span class="tiny-status">調査設計</span></div>
      <label class="field-label" for="researchQuery">テーマ・キーワード</label><div class="field-row"><input id="researchQuery" name="query" required placeholder="例：生成AIの個人開発、今週のAIエージェント話題"/><select id="researchPeriod" aria-label="調査期間"><option value="直近24時間">直近24時間</option><option value="直近7日" selected>直近7日</option><option value="直近30日">直近30日</option><option value="指定期間">指定期間</option></select></div>
      <div class="field-label source-label">調査する場所</div><div class="source-select-grid">${sources.map(([id, icon, name, desc]) => `<label class="source-select"><input type="checkbox" name="source" value="${id}" ${id === 'web' ? 'checked' : ''}><span class="source-select-icon source-${id}">${icon}</span><span><strong>${name}</strong><small>${desc}</small></span><span class="fake-check">✓</span></label>`).join('')}</div>
      <div class="research-bottom"><label class="select-label">分析の視点<select id="researchAngle"><option>トレンドと伸びる要因</option><option>動画・投稿の構成とフック</option><option>競合・穴場チャンネル</option><option>一次情報でファクトチェック</option><option>コメント・コミュニティの反応</option></select></label><button class="module-primary" type="submit">調査ブリーフを作る <span>→</span></button></div>
    </form>
    <div class="section-title-row"><div><span class="panel-kicker">RESEARCH LENSES</span><h2>プラットフォーム別の調査観点</h2></div><span class="section-caption">クリックで調査文に追加</span></div>
    <div class="research-lens-grid">${sources.map(([id, icon, name, desc]) => `<button class="research-lens" data-research-prompt="${escapeHtml(`${name}で「（テーマ）」について、${desc}を調べ、一次情報と分けて整理して`)}"><span class="lens-top"><span class="source-select-icon source-${id}">${icon}</span><span class="lens-state">設計テンプレート</span></span><strong>${name}</strong><p>${desc}</p><span class="lens-arrow">調査を組み立てる ↗</span></button>`).join('')}</div>
    <div class="quality-strip"><span class="quality-mark">✓</span><div><strong>一次情報を優先し、未確認を未確認のまま扱う</strong><p>公式ドキュメント・GitHub・論文・プレスリリース・公的データを先に当たり、出典URLと確認日を残す前提です。</p></div></div>`;
}

function renderApiLab() {
  return `${pageHeader('MODEL SCOUT · API DIRECTORY', '無料枠も、性能も。まず公式から。', '2026-11-30基準の提供比較結果を表示。ライブ検証・外部再調査・SparkDesk実機接続は行っていません。')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>調査基準日：2026-11-30。</strong> 提供された構造化結果だけに基づく比較で、最新のライブ検証ではありません。無料・キー不要・オフライン・無制限は別の条件です。</p></div>
    <div class="api-toolbar panel-card"><div><span class="panel-kicker">COMPARE SETUP</span><strong>比較の観点を選ぶ</strong></div><div class="api-filter-row"><select id="apiFocus" aria-label="比較の優先軸"><option>無料枠・カード要否</option><option>レート制限・クォータ</option><option>価格と初回クレジット</option><option>モデル性能・コンテキスト</option><option>画像・動画・音声対応</option></select><button class="module-secondary" id="apiResearch">選択した項目を調査依頼へ →</button></div></div>
    <div class="api-summary-row"><div><span class="panel-kicker">PROVIDER SHORTLIST</span><h2>調査候補 <span class="muted-count">${providers.length}</span></h2></div><span class="unverified-pill">未接続 · 2026-11-30基準</span></div>
    <div class="provider-grid">${providers.map(({name,category,known,unknown,url},index)=>`<article class="provider-card"><div class="provider-top"><span class="provider-monogram p-${index%9}">${escapeHtml(name.slice(0,1))}</span><button class="watch-provider" data-provider="${escapeHtml(name)}" aria-pressed="false">＋ 比較に追加</button></div><strong class="provider-name">${escapeHtml(name)}</strong><span class="provider-category">${escapeHtml(category)} · 調査基準日 2026-11-30</span><p class="provider-fact"><strong>既知条件</strong>${escapeHtml(known)}</p><p class="provider-unknown"><strong>未確認</strong>${escapeHtml(unknown)}</p>${url ? `<a class="provider-source" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">公式資料 ↗</a>` : '<span class="provider-source provider-source-unavailable">公開公式資料リンク未確認 · 環境仕様に基づく</span>'}<div class="provider-foot"><span class="unverified-dot"></span>SparkDesk未接続</div></article>`).join('')}</div>
    <div class="api-research-note"><span>↗</span><div><strong>比較レポートには確認日と公式URLを必ず残す</strong><p>この表示は提供済み比較結果の要約です。公式ページをこの画面で再照合したものではありません。</p></div></div>`;
}

function renderDevStudio() {
  return `${pageHeader('BUILD LAB · ENGINEERING', 'アイデアから、動くものへ。', 'Webアプリ・自動化スクリプト・データ収集ツール・AI連携Botの実装ブリーフを整え、コードを手元のファイルにできます。')}
    <div class="module-callout"><span>i</span><p><strong>このサイト内の実行環境は未接続です。</strong> コード例は編集・コピー・ダウンロードできます。新規プロジェクト生成やターミナル実行を行ったとは表示しません。</p></div>
    <div class="dev-workbench">
      <div class="dev-main panel-card"><div class="dev-toolbar"><div class="editor-tabs"><span class="editor-live-dot"></span><span id="devFilename">main.py</span></div><select id="devLanguage" aria-label="コードサンプルの言語"><option value="python">Python</option><option value="javascript">JavaScript</option><option value="typescript">TypeScript</option><option value="html">HTML / CSS</option><option value="react">React</option><option value="next">Next.js</option></select></div><textarea class="code-editor" id="codeEditor" spellcheck="false" aria-label="コードサンプル">${escapeHtml(codeSamples.python)}</textarea><div class="dev-actions"><button class="module-secondary" id="copyCode">コードをコピー</button><button class="module-secondary" id="downloadCode">ファイルに保存</button><button class="module-primary" id="sendDevTask">実装タスクを作る <span>→</span></button></div></div>
      <aside class="dev-side panel-card"><span class="panel-kicker">BUILD CONFIG</span><h3>作りたいもの</h3><label class="field-label" for="projectType">プロジェクト種別</label><select id="projectType"><option>Webアプリ</option><option>自動化スクリプト</option><option>データ収集ツール</option><option>AI連携Bot</option><option>モバイルアプリ</option></select><label class="field-label" for="framework">スタック候補</label><select id="framework"><option>React / TypeScript</option><option>Next.js</option><option>Python</option><option>HTML / CSS / JavaScript</option><option>ユーザー指定</option></select><div class="dev-feature-list"><span>✓ 要件と実装方針</span><span>✓ エラー原因と修正案</span><span>✓ 実行・検証手順</span></div></aside>
    </div>
    <div class="dev-brief panel-card"><div><span class="panel-kicker">IMPLEMENTATION BRIEF</span><h2>作りたいものを具体化</h2><p>要件、技術、入力と出力、実行環境をそろえて実装依頼に渡します。</p></div><div class="dev-brief-form"><input id="devBrief" placeholder="例：URL一覧を読み込み、記事を要約してCSVに保存するPythonツール"/><button class="module-primary" id="createDevBrief">依頼を組み立てる <span>→</span></button></div></div>`;
}

function renderAutomation() {
  const actions = Object.entries(stepLabels).map(([key, [label]]) => `<option value="${key}">${label}</option>`).join('');
  return `${pageHeader('FLOW BUILDER · AUTOMATION', 'くり返す仕事を、フローに。', '複数AIモデル（MoA）やDify・n8n・Cline・Roo Codeの構成を考え、再利用できるワークフローとして保存します。')}
    <div class="module-callout"><span>i</span><p><strong>ワークフローはこのブラウザに保存されます。</strong> 外部サービスへの接続・実行・通知はまだ行いません。送信や公開の前に確認するステップを設計できます。</p></div>
    <div class="workflow-layout"><div class="workflow-builder panel-card"><div class="workflow-title-row"><div><span class="panel-kicker">VISUAL FLOW</span><h2>ワークフローを設計</h2></div><span class="local-save-pill"><i></i> ローカル保存</span></div><label class="field-label" for="workflowTitle">フロー名</label><input class="workflow-title-input" id="workflowTitle" value="Web調査から週次レポート"/><label class="field-label" for="workflowTrigger">開始条件</label><select id="workflowTrigger"><option>手動で実行</option><option>調査依頼を受け取ったとき</option><option>定期実行（設定案のみ）</option><option>ファイルを追加したとき</option></select><div class="workflow-canvas"><div class="flow-start"><span>▶</span><div><strong>トリガー</strong><small id="workflowTriggerLabel">手動で実行</small></div></div><div class="workflow-connector"></div><div id="workflowNodes"></div><div class="workflow-connector end-connector"></div><div class="flow-end"><span>✓</span><strong>完了</strong></div></div><div class="workflow-add-row"><select id="workflowAction" aria-label="追加するステップ">${actions}</select><button class="module-secondary" id="addWorkflowStep">＋ ステップを追加</button></div><div class="workflow-actions"><label class="retry-setting"><input type="checkbox" id="retrySetting" checked/> エラー時は別手段で最大3パターン試す</label><div><button class="module-secondary" id="testWorkflow">デモ実行</button><button class="module-secondary" id="exportWorkflow">JSONを書き出す</button><button class="module-primary" id="saveWorkflow">保存 <span>✓</span></button></div></div></div>
      <aside class="workflow-sidebar panel-card"><span class="panel-kicker">CONNECTORS</span><h3>連携先の構成案</h3><div class="connector-option"><span class="connector-logo dify">D</span><span><strong>Dify</strong><small>LLMアプリ／ナレッジフロー</small></span><button data-connector="Dify">構成</button></div><div class="connector-option"><span class="connector-logo n8n">n8n</span><span><strong>n8n</strong><small>イベント・APIワークフロー</small></span><button data-connector="n8n">構成</button></div><div class="connector-option"><span class="connector-logo cline">C</span><span><strong>Cline / Roo Code</strong><small>IDE内の開発エージェント</small></span><button data-connector="Cline / Roo Code">構成</button></div><div class="connector-option"><span class="connector-logo moa">M</span><span><strong>MoA</strong><small>複数モデルの回答を統合</small></span><button data-connector="MoA">構成</button></div><div class="workflow-safety"><span>◈</span><p><strong>人の確認をフローに。</strong><br/>外部投稿・メール送信・課金・アカウント変更は、実行前に承認ステップを置きます。</p></div></aside></div>`;
}

function renderGitHubTools() {
  return `<section class="github-workbench panel-card" aria-labelledby="githubWorkbenchTitle"><header class="tool-section-heading"><div><span class="panel-kicker">GITHUB · PUBLIC REPOSITORIES</span><h2 id="githubWorkbenchTitle">公開リポジトリを探す</h2></div><span class="integration-state">公開情報のみ · ログイン不要</span></header><p class="tool-description">GitHubの公開検索APIから候補を取得します。認証・Privateリポジトリ・Issue作成・pushは未接続です。検索回数制限があるため、必要なときに検索してください。</p><form id="githubSearchForm" class="github-search-form"><label>キーワード<input id="githubQuery" name="q" type="search" required maxlength="120" placeholder="例: javascript dashboard"></label><label>言語（任意）<input id="githubLanguage" type="text" maxlength="40" placeholder="JavaScript"></label><label>並び順<select id="githubSort"><option value="best-match">関連度</option><option value="stars">Stars</option><option value="updated">更新日</option></select></label><button class="module-primary" type="submit">GitHubを検索</button></form><p id="githubStatus" class="github-status" role="status" aria-live="polite">キーワードを入力して検索してください。</p><div id="githubResults" class="github-result-list"></div><details class="github-saved-details"><summary>このブラウザーの保存済みリポジトリ <span id="githubSavedCount">0</span></summary><div id="githubSavedList" class="github-result-list"></div></details></section>`;
}

function renderDevUtilityTools() {
  return `<section class="dev-utility-grid" aria-label="開発ユーティリティ"><article class="utility-card panel-card"><span class="panel-kicker">JSON TOOLBOX</span><h2>JSONを整形・検証</h2><p class="tool-description">入力内容はこの画面内で処理され、サーバーへ送信されません。</p><label class="utility-label" for="jsonInput">JSON入力</label><textarea id="jsonInput" spellcheck="false" placeholder='{"name":"SparkDesk","enabled":true}'></textarea><div class="utility-actions"><button class="module-secondary" id="formatJson" type="button">整形</button><button class="module-secondary" id="minifyJson" type="button">圧縮</button><button class="module-secondary" id="clearJson" type="button">クリア</button></div><p id="jsonStatus" class="github-status" role="status" aria-live="polite">JSONを貼り付けてください。</p></article><article class="utility-card panel-card"><span class="panel-kicker">LOCAL SNIPPETS</span><h2>コードスニペット棚</h2><p class="tool-description">コード片をこのブラウザーに保存。別端末へ同期されません。</p><label class="utility-label" for="snippetTitle">名前</label><input id="snippetTitle" maxlength="80" placeholder="例: fetchの基本形"><label class="utility-label" for="snippetCode">コード</label><textarea id="snippetCode" spellcheck="false" placeholder="保存したいコードを入力"></textarea><div class="utility-actions"><button class="module-primary" id="saveSnippet" type="button">ローカル保存</button></div><p id="snippetStatus" class="github-status" role="status" aria-live="polite"></p><div id="snippetList" class="snippet-list"></div></article></section>`;
}

function renderIntegrations() {
  return `${pageHeader('HANDOFF · CONNECTORS', '成果物を、使う場所へ。', 'Google Workspaceへ貼り付けやすいレポートや、CSV・Markdown・JSONのテンプレートを出力します。')}
    <div class="module-callout"><span>i</span><p><strong>Google Workspaceは未接続です。</strong> アカウント認証や書き込みは行いません。以下は接続状態と出力形式を整理する画面です。</p></div>
    <div class="integration-grid"><article class="integration-card panel-card"><div class="integration-head"><span class="google-g">G</span><span class="integration-state">未接続</span></div><span class="panel-kicker">GOOGLE WORKSPACE</span><h2>Google Docs / Sheets</h2><p>調査レポート、比較表、企画リスト、収集データを連携しやすい形式に整えます。</p><div class="integration-product"><span class="product-icon docs-icon">▤</span><span><strong>Google Docs</strong><small>要約・出典・次のアクション</small></span><span class="not-connected">未接続</span></div><div class="integration-product"><span class="product-icon sheets-icon">▦</span><span><strong>Google Sheets</strong><small>API比較・トレンド・収集データ</small></span><span class="not-connected">未接続</span></div><button class="module-secondary full-width" id="workspaceConnect">接続状態を確認</button></article>
      <article class="integration-card panel-card"><span class="panel-kicker">EXPORT FORMAT</span><h2>ファイルに書き出す</h2><p>資料作成や後続のワークフローに使えるテンプレートをダウンロードできます。</p><button class="export-format" data-export="markdown"><span class="file-badge md-badge">MD</span><span><strong>調査レポート</strong><small>結論・詳細・次の手・参照先</small></span><span>↓</span></button><button class="export-format" data-export="csv"><span class="file-badge csv-badge">CSV</span><span><strong>API比較シート</strong><small>料金・上限・モデル・確認日</small></span><span>↓</span></button><button class="export-format" data-export="json"><span class="file-badge json-badge">JSON</span><span><strong>エージェント依頼</strong><small>タスク・ソース・安全条件</small></span><span>↓</span></button></article></div>
    ${renderGitHubTools()}${renderDevUtilityTools()}
    <section class="canva-info-card panel-card" aria-labelledby="canvaSitesTitle"><div class="canva-info-main"><span class="panel-kicker">CANVA WEBSITES · 2026-12-01確認</span><h2 id="canvaSitesTitle">CanvaでWebサイトを作成・公開できます</h2><p>コード不要でサイトをデザインし、Canva上で公開・管理できます。SparkDeskとの接続や、ここからのCanva公開は行っていません。</p><div class="canva-facts"><p><strong>Free</strong><span>無料の my.canva.site ドメインで最大5サイト。公開ページにはCanvaフッターが付き、1ページ最大10セクション。</span></p><p><strong>独自ドメイン</strong><span>Pro・Teams・Business・Educationなど対象プランが必要。Educationでは教師の公開承認が必要な場合があります。</span></p><p><strong>用途の違い</strong><span>Canvaはサイトのデザイン・公開向け。SparkDeskのサーバーAPI、DB、認証、会議機能の代わりではありません。</span></p></div><nav class="canva-source-links" aria-label="Canva公式資料"><a href="https://www.canva.com/help/canva-websites/" target="_blank" rel="noopener noreferrer">Webサイト作成ガイド ↗</a><a href="https://www.canva.com/help/publishing-websites-for-free/" target="_blank" rel="noopener noreferrer">Free公開条件 ↗</a><a href="https://www.canva.com/help/publishing-websites-own-domains/" target="_blank" rel="noopener noreferrer">独自ドメイン ↗</a></nav></div><aside class="canva-limit-note"><strong>公開は別操作です</strong><p>この案内はCanvaの操作・アカウント接続・公開を実行するものではありません。公開前に利用中のアカウントで条件を再確認してください。</p></aside></section>
    <div class="output-standard panel-card"><div><span class="panel-kicker">DELIVERY STANDARD</span><h2>納品の品質基準</h2></div><div class="standard-grid"><span><i>01</i><strong>結論・要約</strong><small>核心を先に伝える</small></span><span><i>02</i><strong>データ・コード</strong><small>表や再利用できる形に</small></span><span><i>03</i><strong>考察・次の一手</strong><small>具体的な行動へつなぐ</small></span><span><i>04</i><strong>参照ソース</strong><small>正確なURLと確認日</small></span></div></div>
    <div class="external-approval"><span>◈</span><p><strong>外部操作の確認</strong> SNS投稿・メール送信・ログイン・登録・課金などの操作は、実際に実行する前に内容を確認します。</p></div>`;
}

function formatLibraryDate(value) {
  if (value === null || value === undefined || value === '') return '保存日時不明';
  let date;
  if (typeof value === 'number' && Number.isFinite(value)) date = new Date(value);
  else {
    const text = String(value).trim();
    if (/^\d{10,13}$/.test(text)) {
      const numeric = Number(text);
      date = new Date(text.length === 10 ? numeric * 1000 : numeric);
    } else date = new Date(text);
  }
  return Number.isNaN(date.getTime()) ? '保存日時不明' : date.toLocaleString('ja-JP');
}

function renderLibrary(libraryItems = []) {
  const items = Array.isArray(libraryItems) ? libraryItems : [];
  const body = items.length ? `<div class="library-grid">${items.map((item,index)=>{
    const name = String(item?.name || `成果物 ${index+1}`);
    const chatTitle = String(item?.chatTitle || '会話タイトルなし');
    const date = formatLibraryDate(item?.createdAt);
    return `<article class="library-item panel-card"><span class="library-item-type">${escapeHtml(item?.type || item?.mime || '成果物')}</span><h2>${escapeHtml(name)}</h2><p>会話：${escapeHtml(chatTitle)}</p><time>${escapeHtml(date)}</time><button type="button" class="module-secondary" data-library-download="${index}">↓ ダウンロード</button></article>`;
  }).join('')}</div>` : `<div class="empty-library panel-card"><span class="empty-library-icon">▤</span><h2>保存された成果物はありません</h2><p>チャットで保存された成果物がここに表示されます。</p></div>`;
  return `${pageHeader('MY LIBRARY · SAVED WORK', 'このブラウザーの成果物。', 'sparkdesk.chats.v2 に保存された成果物だけを表示します。')}
    <div class="module-callout"><span>i</span><p>成果物はこのブラウザー内の既存チャット保存データです。サーバー保存・別端末同期・共有は行いません。</p></div>${body}`;
}

export function renderModule(section, context = {}) {
  if (section === 'agents') return renderAgentDirectory();
  if (section === 'skills') return renderSkillsDirectory();
  if (section === 'plugins') return renderPluginDirectory();
  if (section === 'research') return renderResearch();
  if (section === 'api') return renderApiLab();
  if (section === 'dev') return renderDevStudio();
  if (section === 'automation') return renderAutomation();
  if (section === 'integrations') return renderIntegrations();
  return renderLibrary(context.libraryItems || []);
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyText(text, toast) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  toast('クリップボードにコピーしました');
}

export function bindModuleEvents(section, context = {}) {
  const { usePrompt, showToast } = context;
  if (['agents','skills','plugins'].includes(section)) bindDirectory(section, { usePrompt });
  if (section === 'library') {
    document.querySelectorAll('[data-library-download]').forEach((button) => button.addEventListener('click', () => {
      const item = (Array.isArray(context.libraryItems) ? context.libraryItems : [])[Number(button.dataset.libraryDownload)];
      if (!item) { showToast('成果物が見つかりません'); return; }
      const safeName = String(item.name || 'sparkdesk-output').replace(/[\\/:*?\"<>|\u0000-\u001f]/g, '_').slice(0, 120) || 'sparkdesk-output';
      downloadFile(safeName, String(item.content ?? ''), String(item.mime || 'text/plain;charset=utf-8'));
      showToast(`${safeName}をダウンロードしました`);
    }));
  }
  document.querySelectorAll('[data-open-module]').forEach((button) => button.addEventListener('click', () => usePrompt.openModule(button.dataset.openModule)));

  if (section === 'research') {
    document.querySelector('#researchForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const query = document.querySelector('#researchQuery').value.trim();
      const selected = [...document.querySelectorAll('input[name="source"]:checked')].map((input) => input.parentElement.querySelector('strong').textContent);
      if (!selected.length) { showToast('調査する場所を1つ以上選択してください'); return; }
      const period = document.querySelector('#researchPeriod').value;
      const angle = document.querySelector('#researchAngle').value;
      usePrompt.submit(`【${period}の横断リサーチ】${query}\n対象: ${selected.join('、')}\n分析視点: ${angle}\n公式の一次情報を優先し、出典URL・確認日・未確認事項を分けてまとめて。` , 'search');
    });
    document.querySelectorAll('[data-research-prompt]').forEach((button) => button.addEventListener('click', () => {
      const prompt = button.dataset.researchPrompt.replace('（テーマ）', '調べたいテーマ');
      usePrompt.fill(prompt, 'search');
    }));
  }

  if (section === 'api') {
    const watchKey = 'sparkdesk.api-watch';
    const readWatchList = () => {
      try {
        const value = JSON.parse(localStorage.getItem(watchKey) || '[]');
        return Array.isArray(value) ? value.filter((item) => typeof item === 'string' && providers.some((provider) => provider.name === item)) : [];
      } catch { return null; }
    };
    const buttons = [...document.querySelectorAll('.watch-provider')];
    buttons.forEach((button) => button.addEventListener('click', () => {
      const providersInList = readWatchList();
      if (providersInList === null) { showToast('比較リストを読み込めません。ブラウザーの保存設定を確認してください'); return; }
      const provider = button.dataset.provider;
      const next = providersInList.includes(provider) ? providersInList.filter((item) => item !== provider) : [...providersInList, provider];
      try { localStorage.setItem(watchKey, JSON.stringify(next)); }
      catch { showToast('比較リストを保存できません。ブラウザーの保存設定を確認してください'); return; }
      const added = next.includes(provider);
      button.setAttribute('aria-pressed', String(added));
      button.textContent = added ? '✓ 比較に追加' : '＋ 比較に追加';
      showToast(added ? `${provider}を比較リストに追加しました` : `${provider}を比較リストから外しました`);
    }));
    const saved = readWatchList();
    if (saved === null) showToast('比較リストを読み込めません。ブラウザーの保存設定を確認してください');
    document.querySelectorAll('.watch-provider').forEach((button) => {
      if (saved?.includes(button.dataset.provider)) { button.setAttribute('aria-pressed', 'true'); button.textContent = '✓ 比較に追加'; }
    });
    document.querySelector('#apiResearch').addEventListener('click', () => {
      const selected = readWatchList();
      if (selected === null) { showToast('比較リストを読み込めません。ブラウザーの保存設定を確認してください'); return; }
      if (!selected.length) { showToast('比較したいAPIを1つ以上追加してください'); return; }
      const focus = document.querySelector('#apiFocus').value;
      usePrompt.submit(`無料API候補の比較調査を作成してください。対象: ${selected.join('、')}。優先観点: ${focus}。公式ドキュメント・料金ページ・利用規約を確認し、確認日と正確なURLを記載してください。無料枠、カード要否、上限、料金、モデル性能は確認できたものだけ記載し、確認できない項目は「未確認」としてください。`, 'search');
    });
  }

  if (section === 'dev') {
    const language = document.querySelector('#devLanguage');
    const editor = document.querySelector('#codeEditor');
    const updateFilename = () => {
      const names = { python: 'main.py', javascript: 'main.js', typescript: 'main.ts', html: 'index.html', react: 'ResearchForm.jsx', next: 'page.tsx' };
      document.querySelector('#devFilename').textContent = names[language.value];
      editor.value = codeSamples[language.value];
    };
    language.addEventListener('change', updateFilename);
    document.querySelector('#copyCode').addEventListener('click', () => copyText(editor.value, showToast));
    document.querySelector('#downloadCode').addEventListener('click', () => {
      const ext = { python: 'py', javascript: 'js', typescript: 'ts', html: 'html', react: 'jsx', next: 'tsx' }[language.value];
      downloadFile(`sparkdesk-example.${ext}`, editor.value, 'text/plain;charset=utf-8');
      showToast('サンプルコードを保存しました');
    });
    const makeDevPrompt = () => {
      const brief = document.querySelector('#devBrief').value.trim();
      const type = document.querySelector('#projectType').value;
      const stack = document.querySelector('#framework').value;
      return `【${type}の開発依頼】${brief || 'このコード例を実用的なプロジェクトへ発展させて'}\n技術候補: ${stack}\n要件を確認して設計・実装・デバッグ方針を提示し、可能な場合はターミナルで実行確認してください。APIキーなどの秘密情報は環境変数で扱ってください。`;
    };
    document.querySelector('#sendDevTask').addEventListener('click', () => usePrompt.submit(makeDevPrompt(), 'multi'));
    document.querySelector('#createDevBrief').addEventListener('click', () => usePrompt.fill(makeDevPrompt(), 'multi'));
  }

  if (section === 'automation') {
    let steps = [...defaultSteps];
    try {
      const saved = JSON.parse(localStorage.getItem('sparkdesk.workflow') || 'null');
      if (saved && Array.isArray(saved.steps)) steps = saved.steps.filter((step) => step in stepLabels);
    } catch { /* use defaults when storage is unavailable */ }
    const titleInput = document.querySelector('#workflowTitle');
    const triggerSelect = document.querySelector('#workflowTrigger');
    const retryCheckbox = document.querySelector('#retrySetting');
    try {
      const saved = JSON.parse(localStorage.getItem('sparkdesk.workflow') || 'null');
      if (saved?.title) titleInput.value = saved.title;
      if (saved?.trigger) triggerSelect.value = saved.trigger;
      if (saved?.retry === false) retryCheckbox.checked = false;
    } catch { /* keep defaults */ }
    const drawSteps = () => {
      const container = document.querySelector('#workflowNodes');
      container.replaceChildren();
      steps.forEach((step, index) => {
        const node = document.createElement('div');
        node.className = 'workflow-node';
        const number = document.createElement('span');
        number.className = 'flow-number';
        number.textContent = String(index + 1).padStart(2, '0');
        const copy = document.createElement('div');
        copy.className = 'flow-node-copy';
        const heading = document.createElement('strong');
        heading.textContent = stepLabels[step][0];
        const detail = document.createElement('small');
        detail.textContent = stepLabels[step][1];
        copy.append(heading, detail);
        const controls = document.createElement('div');
        controls.className = 'flow-controls';
        [['up', '上へ'], ['down', '下へ'], ['remove', '削除']].forEach(([action, label]) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.dataset.stepAction = action;
          button.dataset.stepIndex = String(index);
          button.setAttribute('aria-label', `${label}: ${stepLabels[step][0]}`);
          button.textContent = action === 'up' ? '↑' : action === 'down' ? '↓' : '×';
          button.disabled = (action === 'up' && index === 0) || (action === 'down' && index === steps.length - 1);
          controls.append(button);
        });
        node.append(number, copy, controls);
        container.append(node);
        if (index < steps.length - 1) {
          const connector = document.createElement('div');
          connector.className = 'workflow-connector';
          container.append(connector);
        }
      });
      container.querySelectorAll('[data-step-action]').forEach((button) => button.addEventListener('click', () => {
        const index = Number(button.dataset.stepIndex);
        if (button.dataset.stepAction === 'remove') steps.splice(index, 1);
        if (button.dataset.stepAction === 'up' && index > 0) [steps[index - 1], steps[index]] = [steps[index], steps[index - 1]];
        if (button.dataset.stepAction === 'down' && index < steps.length - 1) [steps[index + 1], steps[index]] = [steps[index], steps[index + 1]];
        drawSteps();
      }));
    };
    const collectFlow = () => ({
      title: titleInput.value.trim() || 'SparkDesk workflow',
      trigger: triggerSelect.value,
      steps: [...steps],
      retry: retryCheckbox.checked,
      externalActionsRequireApproval: true,
      savedAt: new Date().toISOString(),
    });
    drawSteps();
    triggerSelect.addEventListener('change', () => { document.querySelector('#workflowTriggerLabel').textContent = triggerSelect.value; });
    document.querySelector('#addWorkflowStep').addEventListener('click', () => {
      steps.push(document.querySelector('#workflowAction').value);
      drawSteps();
      showToast('ステップを追加しました');
    });
    document.querySelector('#saveWorkflow').addEventListener('click', () => {
      localStorage.setItem('sparkdesk.workflow', JSON.stringify(collectFlow()));
      showToast('このブラウザにワークフローを保存しました');
    });
    document.querySelector('#exportWorkflow').addEventListener('click', () => {
      downloadFile('sparkdesk-workflow.json', JSON.stringify(collectFlow(), null, 2), 'application/json;charset=utf-8');
      showToast('ワークフローをJSONで書き出しました');
    });
    document.querySelector('#testWorkflow').addEventListener('click', () => showToast('デモ実行のみです。外部サービスは呼び出していません'));
    document.querySelectorAll('[data-connector]').forEach((button) => button.addEventListener('click', () => {
      usePrompt.fill(`「${button.dataset.connector}」で作るAIワークフローの構成を提案して。入力、各ノード、認証情報の安全な保管、人の承認、エラー時の代替手段を含めて。`, 'multi');
    }));
  }

  if (section === 'integrations') {
    document.querySelector('#workspaceConnect').addEventListener('click', () => showToast('Google OAuthは未接続です。認証や書き込みは行っていません'));
    const githubQuery = document.querySelector('#githubQuery');
    const githubLanguage = document.querySelector('#githubLanguage');
    const githubSort = document.querySelector('#githubSort');
    const githubStatus = document.querySelector('#githubStatus');
    const githubResults = document.querySelector('#githubResults');
    const githubSavedList = document.querySelector('#githubSavedList');
    const githubSavedCount = document.querySelector('#githubSavedCount');
    const githubKey = 'sparkdesk.github-saved.v1';
    const getSavedRepos = () => {
      try { const value = JSON.parse(localStorage.getItem(githubKey) || '[]'); return Array.isArray(value) ? value.filter((repo) => repo && typeof repo.full_name === 'string' && typeof repo.html_url === 'string') : []; }
      catch { return null; }
    };
    const renderRepos = (container, repos, saved = false) => {
      container.replaceChildren();
      repos.forEach((repo) => {
        const card = document.createElement('article'); card.className = 'github-result-card';
        const heading = document.createElement('div'); heading.className = 'github-result-heading';
        const link = document.createElement('a');
        try { const url = new URL(repo.html_url); if (url.protocol !== 'https:' || url.hostname !== 'github.com') return; link.href = url.href; }
        catch { return; }
        link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = repo.full_name;
        const stats = document.createElement('span'); stats.textContent = `★ ${Number(repo.stargazers_count || 0).toLocaleString()} · ${repo.language || '言語未設定'}`;
        heading.append(link, stats);
        const description = document.createElement('p'); description.textContent = repo.description || '説明はありません。';
        const foot = document.createElement('div'); foot.className = 'github-result-actions';
        const readme = document.createElement('button'); readme.type = 'button'; readme.className = 'module-secondary'; readme.dataset.githubReadme = repo.full_name; readme.textContent = 'READMEを表示';
        const save = document.createElement('button'); save.type = 'button'; save.className = 'module-secondary'; save.dataset.githubSave = repo.full_name; save.textContent = saved ? '保存済みを解除' : '☆ ローカル保存';
        foot.append(readme, save); card.append(heading, description, foot); container.append(card);
      });
    };
    const refreshSavedRepos = () => {
      const repos = getSavedRepos();
      githubSavedCount.textContent = repos ? String(repos.length) : '—';
      if (repos) renderRepos(githubSavedList, repos, true);
      else { githubSavedList.replaceChildren(); githubStatus.textContent = '保存リストを読み込めません。ブラウザーの保存領域を確認してください。'; }
    };
    document.querySelector('#githubSearchForm').addEventListener('submit', async (event) => {
      event.preventDefault();
      const query = githubQuery.value.trim();
      if (!query) { githubQuery.focus(); return; }
      const language = githubLanguage.value.trim().replace(/[^\p{L}\p{N}+#.-]/gu, '').slice(0, 40);
      const search = [query, language ? `language:${language}` : ''].filter(Boolean).join(' ');
      const sort = githubSort.value === 'stars' || githubSort.value === 'updated' ? githubSort.value : '';
      githubStatus.textContent = 'GitHubの公開リポジトリを検索しています…';
      githubResults.replaceChildren();
      try {
        const url = new URL('https://api.github.com/search/repositories');
        url.searchParams.set('q', search); url.searchParams.set('per_page', '10'); url.searchParams.set('order', 'desc');
        if (sort) url.searchParams.set('sort', sort);
        const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit' });
        if (!response.ok) throw new Error(response.status === 403 || response.status === 429 ? 'GitHub検索の利用上限に達したかもしれません。時間をおいて再試行してください。' : `GitHub検索に失敗しました（HTTP ${response.status}）。`);
        const payload = await response.json();
        const repos = Array.isArray(payload.items) ? payload.items : [];
        renderRepos(githubResults, repos);
        githubStatus.textContent = repos.length ? `${repos.length}件を表示中。検索結果はGitHubの公開情報です。` : '一致する公開リポジトリはありませんでした。';
      } catch (error) { githubStatus.textContent = `${error.message || '接続できませんでした。'} ネットワークやGitHubの利用制限を確認してください。`; }
    });
    document.querySelector('.github-workbench').addEventListener('click', async (event) => {
      const saveButton = event.target.closest('[data-github-save]');
      if (saveButton) {
        const repos = getSavedRepos();
        if (!repos) { githubStatus.textContent = '保存リストを読み込めません。'; return; }
        const fullName = saveButton.dataset.githubSave;
        const card = saveButton.closest('.github-result-card');
        const link = card?.querySelector('a');
        const stats = card?.querySelector('.github-result-heading span')?.textContent || '';
        const match = stats.match(/★ ([\d,]+)/);
        const repo = { full_name: fullName, html_url: link?.href, description: card?.querySelector('p')?.textContent || '', stargazers_count: Number((match?.[1] || '0').replaceAll(',', '')), language: stats.split('·').at(-1)?.trim() || '' };
        const next = repos.some((item) => item.full_name === fullName) ? repos.filter((item) => item.full_name !== fullName) : [repo, ...repos].slice(0, 50);
        try { localStorage.setItem(githubKey, JSON.stringify(next)); githubStatus.textContent = 'ローカル保存を更新しました。'; refreshSavedRepos(); }
        catch { githubStatus.textContent = '保存できません。ブラウザーの空き容量・保存設定を確認してください。'; }
        return;
      }
      const readmeButton = event.target.closest('[data-github-readme]');
      if (readmeButton) {
        const fullName = readmeButton.dataset.githubReadme;
        if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(fullName)) return;
        githubStatus.textContent = `${fullName} のREADMEを取得しています…`;
        try {
          const response = await fetch(`https://api.github.com/repos/${fullName}/readme`, { headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit' });
          if (!response.ok) throw new Error(response.status === 404 ? 'このリポジトリにREADMEが見つかりません。' : `README取得に失敗しました（HTTP ${response.status}）。`);
          const payload = await response.json();
          const binary = atob(String(payload.content || '').replace(/\s/g, ''));
          const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
          const text = new TextDecoder().decode(bytes).slice(0, 50000);
          const panel = document.createElement('details'); panel.className = 'github-readme-panel'; panel.open = true;
          const summary = document.createElement('summary'); summary.textContent = `${fullName} · README（Markdown原文）`;
          const pre = document.createElement('pre'); pre.textContent = text;
          panel.append(summary, pre); readmeButton.closest('.github-result-card').append(panel);
          githubStatus.textContent = 'READMEを安全なプレーンテキストとして表示しました。';
        } catch (error) { githubStatus.textContent = error.message || 'READMEを取得できませんでした。'; }
      }
    });
    refreshSavedRepos();
    const jsonInput = document.querySelector('#jsonInput');
    const jsonStatus = document.querySelector('#jsonStatus');
    const transformJson = (spaces) => {
      try { const value = JSON.parse(jsonInput.value); jsonInput.value = JSON.stringify(value, null, spaces); jsonStatus.textContent = spaces ? 'JSONとして正しい形式です。整形しました。' : 'JSONとして正しい形式です。圧縮しました。'; }
      catch (error) { jsonStatus.textContent = `JSONエラー: ${error.message}`; }
    };
    document.querySelector('#formatJson').addEventListener('click', () => transformJson(2));
    document.querySelector('#minifyJson').addEventListener('click', () => transformJson(0));
    document.querySelector('#clearJson').addEventListener('click', () => { jsonInput.value = ''; jsonStatus.textContent = '入力をクリアしました。'; jsonInput.focus(); });
    const snippetKey = 'sparkdesk.code-snippets.v1';
    const snippetTitle = document.querySelector('#snippetTitle');
    const snippetCode = document.querySelector('#snippetCode');
    const snippetList = document.querySelector('#snippetList');
    const snippetStatus = document.querySelector('#snippetStatus');
    const readSnippets = () => { try { const value = JSON.parse(localStorage.getItem(snippetKey) || '[]'); return Array.isArray(value) ? value.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.code === 'string') : []; } catch { return null; } };
    const drawSnippets = () => {
      const items = readSnippets(); snippetList.replaceChildren();
      if (!items) { snippetStatus.textContent = 'ローカルスニペットを読み込めません。'; return; }
      if (!items.length) { const empty = document.createElement('p'); empty.className = 'github-status'; empty.textContent = '保存したコードはここに表示されます。'; snippetList.append(empty); return; }
      items.forEach((item) => {
        const row = document.createElement('details'); row.className = 'snippet-entry';
        const summary = document.createElement('summary'); summary.textContent = item.title;
        const pre = document.createElement('pre'); pre.textContent = item.code;
        const actions = document.createElement('div'); actions.className = 'utility-actions';
        const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'module-secondary'; copy.textContent = 'コピー'; copy.addEventListener('click', () => copyText(item.code, showToast));
        const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'module-secondary'; remove.textContent = '削除'; remove.addEventListener('click', () => { const current = readSnippets(); try { localStorage.setItem(snippetKey, JSON.stringify(current.filter((entry) => entry.id !== item.id))); drawSnippets(); } catch { snippetStatus.textContent = '削除結果を保存できませんでした。'; } });
        actions.append(copy, remove); row.append(summary, pre, actions); snippetList.append(row);
      });
    };
    drawSnippets();
    document.querySelector('#saveSnippet').addEventListener('click', () => {
      const title = snippetTitle.value.trim(); const code = snippetCode.value;
      if (!title || !code.trim()) { snippetStatus.textContent = '名前とコードの両方を入力してください。'; return; }
      const items = readSnippets(); if (!items) { snippetStatus.textContent = '保存領域を読み込めません。'; return; }
      try { const id = globalThis.crypto?.randomUUID?.() || `snippet-${Date.now()}-${Math.random().toString(36).slice(2)}`; localStorage.setItem(snippetKey, JSON.stringify([{ id, title: title.slice(0, 80), code: code.slice(0, 20000), savedAt: Date.now() }, ...items].slice(0, 50))); snippetStatus.textContent = 'このブラウザーに保存しました。'; snippetTitle.value = ''; snippetCode.value = ''; drawSnippets(); }
      catch { snippetStatus.textContent = '保存できません。容量または保存設定を確認してください。'; }
    });
    const exports = {
      markdown: ['sparkdesk-research-template.md', '# 調査レポート\n\n## 結論・エグゼクティブサマリー\n\n## 詳細データ・比較表・コード\n\n## 考察・ネクストアクション\n\n## 参照ソース・確認日\n'],
      csv: ['sparkdesk-api-comparison-template.csv', 'provider,model,free_tier,credit_card_required,rate_limits,pricing,capabilities,official_url,checked_at,verification_status\n,,,,,,,,,未確認\n'],
      json: ['sparkdesk-agent-task-template.json', JSON.stringify({ task: '', sources: [], constraints: { citeOfficialSources: true, markUnknownAsUnverified: true, confirmBeforeExternalActions: true }, output: ['executive_summary', 'details_and_comparison', 'next_actions', 'sources'] }, null, 2)],
    };
    document.querySelectorAll('[data-export]').forEach((button) => button.addEventListener('click', () => {
      const [filename, content] = exports[button.dataset.export];
      const type = button.dataset.export === 'json' ? 'application/json;charset=utf-8' : 'text/plain;charset=utf-8';
      downloadFile(filename, content, type);
      showToast(`${filename}をダウンロードしました`);
    }));
  }
}

const providers = [
  ['Google AI Studio', 'LLM・マルチモーダル'],
  ['NVIDIA NIM', '推論・モデルカタログ'],
  ['Groq', '高速推論'],
  ['Cerebras', '高速推論'],
  ['OpenRouter', '複数モデルAPI'],
  ['Mistral', 'LLM・開発者API'],
  ['GitHub Models', 'モデル評価・API'],
  ['Z.ai', 'LLM・開発者API'],
  ['Cloudflare', 'Workers AI・エッジ'],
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
  return `${pageHeader('MODEL SCOUT · API DIRECTORY', '無料枠も、性能も。まず公式から。', 'API候補を一覧し、利用条件・上限・価格・モデル性能を一次情報で比較するためのリサーチボードです。')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>無料枠や料金の数値は未検証です。</strong> 条件は頻繁に変わります。以下は調査対象リストであり、無料利用・カード不要・特定のレート制限を保証しません。</p></div>
    <div class="api-toolbar panel-card"><div><span class="panel-kicker">COMPARE SETUP</span><strong>比較の観点を選ぶ</strong></div><div class="api-filter-row"><select id="apiFocus" aria-label="比較の優先軸"><option>無料枠・カード要否</option><option>レート制限・クォータ</option><option>価格と初回クレジット</option><option>モデル性能・コンテキスト</option><option>画像・動画・音声対応</option></select><button class="module-secondary" id="apiResearch">選択した項目を調査依頼へ →</button></div></div>
    <div class="api-summary-row"><div><span class="panel-kicker">PROVIDER SHORTLIST</span><h2>調査候補 <span class="muted-count">${providers.length}</span></h2></div><span class="unverified-pill">未確認 · 公式照合前</span></div>
    <div class="provider-grid">${providers.map(([name, category], index) => `<article class="provider-card"><div class="provider-top"><span class="provider-monogram p-${index}">${escapeHtml(name.slice(0, 1))}</span><button class="watch-provider" data-provider="${escapeHtml(name)}" aria-pressed="false">＋ 比較に追加</button></div><strong class="provider-name">${escapeHtml(name)}</strong><span class="provider-category">${escapeHtml(category)}</span><div class="provider-metrics"><span><small>無料枠</small><b>要確認</b></span><span><small>料金・上限</small><b>要確認</b></span></div><div class="provider-foot"><span class="unverified-dot"></span>公式ソース未照合</div></article>`).join('')}</div>
    <div class="api-research-note"><span>↗</span><div><strong>比較レポートには確認日と公式URLを必ず残す</strong><p>公式料金ページ・APIドキュメント・利用規約を照合し、Free Tier / 初回クレジット / カード要否を別々に記録します。</p></div></div>`;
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

function renderIntegrations() {
  return `${pageHeader('HANDOFF · CONNECTORS', '成果物を、使う場所へ。', 'Google Workspaceへ貼り付けやすいレポートや、CSV・Markdown・JSONのテンプレートを出力します。')}
    <div class="module-callout"><span>i</span><p><strong>Google Workspaceは未接続です。</strong> アカウント認証や書き込みは行いません。以下は接続状態と出力形式を整理する画面です。</p></div>
    <div class="integration-grid"><article class="integration-card panel-card"><div class="integration-head"><span class="google-g">G</span><span class="integration-state">未接続</span></div><span class="panel-kicker">GOOGLE WORKSPACE</span><h2>Google Docs / Sheets</h2><p>調査レポート、比較表、企画リスト、収集データを連携しやすい形式に整えます。</p><div class="integration-product"><span class="product-icon docs-icon">▤</span><span><strong>Google Docs</strong><small>要約・出典・次のアクション</small></span><span class="not-connected">未接続</span></div><div class="integration-product"><span class="product-icon sheets-icon">▦</span><span><strong>Google Sheets</strong><small>API比較・トレンド・収集データ</small></span><span class="not-connected">未接続</span></div><button class="module-secondary full-width" id="workspaceConnect">接続状態を確認</button></article>
      <article class="integration-card panel-card"><span class="panel-kicker">EXPORT FORMAT</span><h2>ファイルに書き出す</h2><p>資料作成や後続のワークフローに使えるテンプレートをダウンロードできます。</p><button class="export-format" data-export="markdown"><span class="file-badge md-badge">MD</span><span><strong>調査レポート</strong><small>結論・詳細・次の手・参照先</small></span><span>↓</span></button><button class="export-format" data-export="csv"><span class="file-badge csv-badge">CSV</span><span><strong>API比較シート</strong><small>料金・上限・モデル・確認日</small></span><span>↓</span></button><button class="export-format" data-export="json"><span class="file-badge json-badge">JSON</span><span><strong>エージェント依頼</strong><small>タスク・ソース・安全条件</small></span><span>↓</span></button></article></div>
    <div class="output-standard panel-card"><div><span class="panel-kicker">DELIVERY STANDARD</span><h2>納品の品質基準</h2></div><div class="standard-grid"><span><i>01</i><strong>結論・要約</strong><small>核心を先に伝える</small></span><span><i>02</i><strong>データ・コード</strong><small>表や再利用できる形に</small></span><span><i>03</i><strong>考察・次の一手</strong><small>具体的な行動へつなぐ</small></span><span><i>04</i><strong>参照ソース</strong><small>正確なURLと確認日</small></span></div></div>
    <div class="external-approval"><span>◈</span><p><strong>外部操作の確認</strong> SNS投稿・メール送信・ログイン・登録・課金などの操作は、実際に実行する前に内容を確認します。</p></div>`;
}

function renderLibrary() {
  return `${pageHeader('MY LIBRARY · SAVED WORK', '大切なアウトプットを、ここに。', '保存・共有機能の接続前です。デモのライブラリ画面です。')}
    <div class="module-callout"><span>i</span><p>このプロトタイプではチャット履歴や生成ファイルはサーバーに保存されません。ワークフロー設定のみ、利用中のブラウザに保存できます。</p></div>
    <div class="empty-library panel-card"><span class="empty-library-icon">▤</span><h2>ライブラリはまだ空です</h2><p>成果物の保存先を接続すると、レポートやコードをここで整理できます。</p><button class="module-secondary" data-open-module="integrations">出力と連携の設定を見る →</button></div>`;
}

export function renderModule(section) {
  if (section === 'agents') return renderAgentDirectory();
  if (section === 'skills') return renderSkillsDirectory();
  if (section === 'plugins') return renderPluginDirectory();
  if (section === 'research') return renderResearch();
  if (section === 'api') return renderApiLab();
  if (section === 'dev') return renderDevStudio();
  if (section === 'automation') return renderAutomation();
  if (section === 'integrations') return renderIntegrations();
  return renderLibrary();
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

export function bindModuleEvents(section, { usePrompt, showToast }) {
  if (['agents','skills','plugins'].includes(section)) bindDirectory(section, { usePrompt });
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
    document.querySelectorAll('.watch-provider').forEach((button) => button.addEventListener('click', () => {
      const providersInList = JSON.parse(localStorage.getItem('sparkdesk.api-watch') || '[]');
      const provider = button.dataset.provider;
      const next = providersInList.includes(provider) ? providersInList.filter((item) => item !== provider) : [...providersInList, provider];
      localStorage.setItem('sparkdesk.api-watch', JSON.stringify(next));
      const added = next.includes(provider);
      button.setAttribute('aria-pressed', String(added));
      button.textContent = added ? '✓ 比較に追加' : '＋ 比較に追加';
      showToast(added ? `${provider}を比較リストに追加しました` : `${provider}を比較リストから外しました`);
    }));
    const saved = JSON.parse(localStorage.getItem('sparkdesk.api-watch') || '[]');
    document.querySelectorAll('.watch-provider').forEach((button) => {
      if (saved.includes(button.dataset.provider)) { button.setAttribute('aria-pressed', 'true'); button.textContent = '✓ 比較に追加'; }
    });
    document.querySelector('#apiResearch').addEventListener('click', () => {
      const selected = JSON.parse(localStorage.getItem('sparkdesk.api-watch') || '[]');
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

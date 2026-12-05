import { bindModuleEvents, renderModule } from './modules.js';
import { bindAdvancedEvents, renderAdvancedModule } from './advanced.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const input = $('#promptInput');
const sendButton = $('#sendButton');
const toolPicker = $('#toolPicker');
const toolMenu = $('#toolMenu');
const modeHint = $('#modeHint');
const welcomeBlock = $('#welcomeBlock');
const suggestions = $('#suggestions');
const conversation = $('#conversation');
const previewPanel = $('#previewPanel');
const toastElement = $('#toast');
const moduleView = $('#moduleView');
const capabilityHub = $('#capabilityHub');
const attachmentInput = $('#attachmentInput');
const attachmentChip = $('#attachmentChip');
const mentionSuggestions = $('#mentionSuggestions');
const storageKeys = { chats: 'sparkdesk.chats.v2', team: 'sparkdesk.team.v1', agents: 'sparkdesk.custom-agents.v1' };
const providerLabels = {
  claude: ['anthropic', 'claude'],
  gpt: ['openai', 'gpt'],
  gemini: ['google', 'gemini'],
  deepseek: ['deepseek'],
  grok: ['xai', 'grok'],
  kimi: ['moonshot', 'kimi'],
  glm: ['zai', 'glm'],
  minimax: ['minimax'],
};
const catalog = [
  { id: 'claude', name: 'Claude', icon: 'C', role: '長文の整理・コード・Web制作', category: 'models', provider: 'anthropic' },
  { id: 'gpt', name: 'GPT', icon: 'G', role: '文章・企画・汎用タスク', category: 'models', provider: 'openai' },
  { id: 'gemini', name: 'Gemini', icon: 'Gm', role: '調査・比較・マルチモーダル', category: 'models', provider: 'google' },
  { id: 'deepseek', name: 'DeepSeek', icon: 'D', role: '論理推論・数学・コード', category: 'models', provider: 'deepseek' },
  { id: 'grok', name: 'Grok', icon: 'X', role: '率直な分析・アイデア', category: 'models', provider: 'xai' },
  { id: 'kimi', name: 'Kimi', icon: 'K', role: '長文読解・文書整理', category: 'models', provider: 'moonshot' },
  { id: 'glm', name: 'GLM', icon: 'Z', role: '文章・コード・多言語', category: 'models', provider: 'zai' },
  { id: 'minimax', name: 'MiniMax', icon: 'M', role: '文章・音声・マルチタスク', category: 'models', provider: 'minimax' },
  { id: 'research-agent', name: 'ディープリサーチ', icon: '⌕', role: '一次情報・出典・未確認事項を整理', category: 'research' },
  { id: 'slides-agent', name: 'AIスライド', icon: '▤', role: '構成・スライド案・話者メモ', category: 'productivity' },
  { id: 'website-agent', name: 'AIウェブサイト', icon: '▧', role: 'サイト要件・画面構成・UIの案', category: 'engineering' },
  { id: 'docs-agent', name: 'ドキュメント', icon: '✎', role: 'レポート・議事録・文章編集', category: 'productivity' },
  { id: 'sheets-agent', name: 'スプレッドシート', icon: '▦', role: '表設計・CSV・データ整理', category: 'productivity' },
  { id: 'dashboard-agent', name: 'ダッシュボード', icon: '◫', role: '指標・可視化・画面構成', category: 'engineering' },
  { id: 'architect-agent', name: 'ソフトウェア設計', icon: '⌘', role: 'アーキテクチャ・実装計画・レビュー', category: 'engineering' },
  { id: 'commerce-agent', name: 'ECデザイナー', icon: '◇', role: '商品ページ・導線・販促案', category: 'marketing' },
  { id: 'seo-agent', name: 'SEOスペシャリスト', icon: '⌕', role: '検索意図・ページ構成・メタデータ', category: 'marketing' },
  { id: 'meeting-agent', name: '議事録アシスタント', icon: '◉', role: '決定・担当・期限を分けて記録', category: 'business' },
  { id: 'game-agent', name: 'ゲームデザイナー', icon: '◈', role: 'ゲームルール・レベル・プロトタイプ', category: 'engineering' },
];
const categories = [
  ['all', 'すべて'], ['models', 'AIモデル'], ['research', '研究'], ['engineering', 'エンジニアリング'],
  ['productivity', '個人の生産性'], ['marketing', '営業・マーケティング'], ['business', 'ビジネス部門'], ['custom', 'カスタムAI'],
];
const modeCopy = {
  multi: '選択したAI・エージェントに依頼します。接続前はデモ応答です。',
  search: 'ライブ検索は未接続です。確認できない出典を作らないでください。',
  create: 'アイデアや文章を形にします。生成結果は用途に応じてご確認ください。',
};
const modeLabels = { multi: 'マルチ', search: '検索', create: '作成' };
let currentMode = 'multi';
let currentSection = 'home';
let chatMode = 'auto';
let toastTimer;
let pendingFile = null;
let speechOutputEnabled = false;
let puterLoadPromise = null;
let puterConnected = false;
let puterConnectionGeneration = 0;
let modelCatalog = [];
let manusConnected = false;
let manusConnectionGeneration = 0;
let manusModelCatalog = [];
let catalogCategory = 'all';
let pendingAgentSelection = new Set();
let toastQueue = [];
let selectedTools = new Set(['spark']);
let chats = loadJson(storageKeys.chats, []);
let activeChatId = chats[0]?.id || null;
let teamIds = loadJson(storageKeys.team, ['claude', 'gpt', 'gemini', 'deepseek', 'research-agent', 'slides-agent', 'website-agent', 'docs-agent']);
let customAgents = loadJson(storageKeys.agents, []);

function loadJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value ?? fallback;
  } catch { return fallback; }
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastElement.classList.remove('show'), 3000);
}

function saveLocal(key, value, message = 'このブラウザーに保存しました') {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (message) showToast(message);
    return true;
  } catch {
    showToast('ブラウザーの保存容量が不足しています。不要な履歴を削除してください');
    return false;
  }
}

function persistChats() {
  chats.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  chats = chats.slice(0, 30);
  try { localStorage.setItem(storageKeys.chats, JSON.stringify(chats)); }
  catch { showToast('履歴を保存できませんでした。古い履歴を削除してください'); }
  renderHistory();
}

function activeChat() {
  return chats.find((chat) => chat.id === activeChatId) || null;
}

function newId() {
  return globalThis.crypto?.randomUUID?.() || `chat-${Date.now()}-${Math.floor(Math.random() * 1e7)}`;
}

function createChat(title = '新しいチャット') {
  const chat = { id: newId(), title, messages: [], files: [], updatedAt: Date.now() };
  chats.unshift(chat);
  activeChatId = chat.id;
  persistChats();
  renderChat(chat);
  setActiveSection('home');
  if (window.matchMedia('(max-width: 680px)').matches) setMobileView('chat');
  input.focus();
  return chat;
}

function renderHistory() {
  const list = $('#historyList');
  list.replaceChildren();
  const sorted = [...chats].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 8);
  if (!sorted.length) {
    const empty = document.createElement('p');
    empty.className = 'history-empty';
    empty.textContent = '会話はまだありません';
    list.append(empty);
    return;
  }
  sorted.forEach((chat) => {
    const row = document.createElement('div');
    row.className = `history-row${chat.id === activeChatId ? ' selected' : ''}`;
    const open = document.createElement('button');
    open.className = `history-item${chat.id === activeChatId ? ' selected' : ''}`;
    open.type = 'button';
    open.title = chat.title;
    open.innerHTML = '<span class="history-bullet" aria-hidden="true"></span>';
    const title = document.createElement('span');
    title.textContent = chat.title;
    open.append(title);
    open.addEventListener('click', () => { activeChatId = chat.id; renderChat(chat); setActiveSection('home'); renderHistory(); if (window.matchMedia('(max-width: 680px)').matches) setMobileView('chat'); });
    const rename = document.createElement('button');
    rename.type = 'button'; rename.className = 'history-control'; rename.textContent = '✎'; rename.setAttribute('aria-label', `「${chat.title}」の名前を変更`);
    rename.addEventListener('click', () => {
      const next = window.prompt('チャット名', chat.title);
      if (next?.trim()) { chat.title = next.trim().slice(0, 80); persistChats(); renderChat(chat); }
    });
    const remove = document.createElement('button');
    remove.type = 'button'; remove.className = 'history-control'; remove.textContent = '×'; remove.setAttribute('aria-label', `「${chat.title}」を削除`);
    remove.addEventListener('click', () => {
      if (!window.confirm(`「${chat.title}」をこのブラウザーから削除しますか？`)) return;
      chats = chats.filter((item) => item.id !== chat.id);
      if (activeChatId === chat.id) activeChatId = chats[0]?.id || null;
      persistChats(); renderChat(activeChat());
    });
    row.append(open, rename, remove);
    list.append(row);
  });
  const fileCount = chats.reduce((count, chat) => count + (chat.files?.length || 0), 0);
  $('#libraryCount').textContent = String(fileCount);
}

function createMessage(role, text, options = {}) {
  const article = document.createElement('article');
  article.className = `message ${role === 'user' ? 'user-message' : 'assistant-message'}`;
  const avatar = document.createElement('span');
  avatar.className = 'message-avatar';
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = role === 'user' ? 'Y' : (options.icon || '✦');
  const body = document.createElement('div');
  body.className = 'message-body';
  const label = document.createElement('div');
  label.className = 'message-label';
  label.textContent = role === 'user' ? 'あなた' : (options.label || 'SparkDesk · デモ応答');
  const content = document.createElement('div');
  content.className = 'message-text';
  content.textContent = text;
  body.append(label, content);
  article.append(avatar, body);
  conversation.append(article);
  return { article, content };
}

function renderChat(chat) {
  conversation.replaceChildren();
  if (!chat) {
    $('#chatTitle').textContent = 'スーパーチーム';
    if (currentSection === 'home' || currentSection === 'superteam') $('#breadcrumbTitle').textContent = '新しいチャット';
    welcomeBlock.classList.remove('hidden');
    suggestions.classList.remove('hidden');
    capabilityHub.classList.remove('hidden');
    conversation.classList.add('hidden');
    previewPanel.classList.add('hidden');
    return;
  }
  $('#chatTitle').textContent = chat.title || 'スーパーチーム';
  if (currentSection === 'home' || currentSection === 'superteam') $('#breadcrumbTitle').textContent = chat.title || '新しいチャット';
  for (const message of (chat.messages || [])) {
    const rendered = createMessage(message.role, message.text, { label: message.label, icon: message.icon });
    if (message.role !== 'user') addAnswerActions(rendered.article, message.text);
  }
  const hasMessages = (chat.messages || []).length > 0;
  welcomeBlock.classList.toggle('hidden', hasMessages);
  suggestions.classList.toggle('hidden', hasMessages);
  capabilityHub.classList.toggle('hidden', hasMessages);
  conversation.classList.toggle('hidden', !hasMessages);
  if (chat.files?.length) renderFiles(chat.files);
}

function setActiveSection(section) {
  const isHome = section === 'home' || section === 'superteam';
  currentSection = isHome ? section : section;
  const hasConversation = Boolean(activeChat()?.messages?.length);
  welcomeBlock.classList.toggle('hidden', !isHome || hasConversation);
  $('#composerWrap').classList.toggle('hidden', !isHome);
  $('#teamChatHeader').classList.toggle('hidden', !isHome);
  suggestions.classList.toggle('hidden', !isHome || hasConversation);
  capabilityHub.classList.toggle('hidden', !isHome || hasConversation);
  conversation.classList.toggle('hidden', !isHome || !hasConversation);
  moduleView.classList.toggle('hidden', isHome);
  $('#breadcrumbTitle').textContent = isHome ? (activeChat()?.title || (section === 'superteam' ? 'スーパーチーム' : '新しいチャット')) : (sectionTitles[section] || '新しいチャット');
  $$('.nav-item[data-nav]').forEach((item) => item.classList.toggle('active', item.dataset.nav === section || (section === 'home' && item.dataset.nav === 'home')));
  if (isHome) { previewPanel.classList.toggle('hidden', !hasConversation); return; }
  previewPanel.classList.add('hidden');
  const advanced = ['browser', 'meeting', 'video', 'playground', 'creator'].includes(section);
  const libraryItems = section === 'library' ? collectLibraryItems() : [];
  moduleView.innerHTML = advanced ? renderAdvancedModule(section) : renderModule(section, { libraryItems });
  if (advanced) {
    bindAdvancedEvents(section, { showToast, usePrompt: { fill: (text, mode = 'multi') => { setMode(mode); setActiveSection('home'); input.value = text; input.focus(); input.setSelectionRange(input.value.length, input.value.length); } } });
  } else {
    bindModuleEvents(section, {
      showToast,
      libraryItems,
      usePrompt: {
        submit: (text, mode = 'multi') => { setMode(mode); setActiveSection('home'); input.value = text; submitPrompt(); },
        fill: (text, mode = 'multi') => { setMode(mode); setActiveSection('home'); input.value = text; input.focus(); input.setSelectionRange(input.value.length, input.value.length); },
        openModule: (target) => setActiveSection(target),
      },
    });
  }
}

const sectionTitles = {
  home: '新しいチャット', superteam: 'スーパーチーム', agents: 'AIチーム', skills: 'Skillsライブラリ', plugins: 'プラグイン接続', research: 'トレンド調査', creator: 'Creator Studio', browser: 'ブラウザー検索', meeting: '会議ロビー',
  video: '動画編集', playground: 'コードプレイグラウンド', dev: '開発スタジオ', api: 'AI APIラボ', automation: '自動化フロー',
  integrations: 'Google Workspace', library: 'マイライブラリ',
};

function setMode(mode) {
  currentMode = mode;
  $$('.mode-tab').forEach((tab) => {
    const isActive = tab.dataset.mode === mode;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
  modeHint.textContent = modeCopy[mode];
  $('#webToggle').classList.toggle('enabled', mode === 'search');
}

function setChatMode(mode) {
  chatMode = mode;
  $$('.quick-action[data-chat-mode], #askAllButton').forEach((button) => button.classList.remove('active'));
  if (mode === 'all') $('#askAllButton').classList.add('active');
  else $(`[data-chat-mode="${mode}"]`)?.classList.add('active');
  showToast(mode === 'all' ? '@all: 選択メンバーへ順に依頼します' : '依頼先は自動選択にしました');
}

function updateToolPicker() {
  const names = [...selectedTools].map((tool) => ({ spark: 'チームAI', research: 'リサーチ', writer: 'ライター', analyst: '分析' }[tool]));
  $('#toolPickerLabel').textContent = names.length === 1 ? names[0] : `${names.length}つの役割`;
  toolPicker.querySelector('.tool-picker-icon').textContent = names.length > 1 ? '✦' : '✧';
}

function agentById(id) {
  return customAgents.find((agent) => agent.id === id) || catalog.find((agent) => agent.id === id);
}

function getTeamMembers() {
  return teamIds.map(agentById).filter(Boolean);
}

function renderTeamRoster() {
  const roster = $('#teamRoster');
  roster.replaceChildren();
  getTeamMembers().slice(0, 8).forEach((member) => {
    const row = document.createElement('div');
    row.className = 'sidebar-member';
    const icon = document.createElement('span'); icon.className = `sidebar-member-icon member-${member.category || 'custom'}`; icon.textContent = member.icon || '✦';
    const name = document.createElement('span'); name.className = 'sidebar-member-name'; name.textContent = member.name;
    const status = document.createElement('small'); status.className = 'sidebar-member-status';
    status.textContent = member.category === 'models' ? (modelCatalog.length ? (findModelForProvider(member.id) ? '利用可能' : 'モデルなし') : '接続待ち') : 'エージェント';
    row.append(icon, name, status);
    roster.append(row);
  });
}

function findModelForProvider(agentId) {
  const aliases = providerLabels[agentId] || [];
  if (!aliases.length) return modelCatalog.find((item) => item.id === $('#modelSelect').value) || null;
  return modelCatalog.find((item) => aliases.some((alias) => `${item.provider || ''} ${item.id || ''} ${item.name || ''}`.toLowerCase().includes(alias))) || null;
}

function renderCatalogCards() {
  const search = ($('#agentSearch').value || '').trim().toLocaleLowerCase();
  const visible = [...catalog, ...customAgents].filter((agent) => {
    const matchesCategory = catalogCategory === 'all' || agent.category === catalogCategory || (catalogCategory === 'custom' && agent.custom);
    const haystack = `${agent.name} ${agent.role} ${agent.category}`.toLocaleLowerCase();
    return matchesCategory && haystack.includes(search);
  });
  const container = $('#agentCatalogCards');
  container.replaceChildren();
  visible.forEach((agent) => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'agent-card'; card.setAttribute('aria-pressed', String(pendingAgentSelection.has(agent.id)));
    const icon = document.createElement('span'); icon.className = 'agent-card-icon'; icon.textContent = agent.icon || '✦';
    const copy = document.createElement('span'); copy.className = 'agent-card-copy';
    const title = document.createElement('strong'); title.textContent = agent.name;
    const role = document.createElement('small'); role.textContent = agent.role;
    const badge = document.createElement('span'); badge.className = 'agent-skill-badge'; badge.textContent = agent.category === 'models' ? (findModelForProvider(agent.id)?.name || '接続後に確認') : (agent.custom ? 'カスタム' : '専門エージェント');
    copy.append(title, role, badge);
    const check = document.createElement('span'); check.className = 'agent-card-check'; check.setAttribute('aria-hidden', 'true'); check.textContent = '✓';
    card.append(icon, copy, check);
    card.addEventListener('click', () => {
      if (pendingAgentSelection.has(agent.id)) pendingAgentSelection.delete(agent.id); else pendingAgentSelection.add(agent.id);
      card.setAttribute('aria-pressed', String(pendingAgentSelection.has(agent.id)));
      $('#selectedAgentCount').textContent = `${pendingAgentSelection.size}件選択中`;
    });
    container.append(card);
  });
  $('#catalogCount').textContent = `${visible.length}件`;
}

function openAgentCatalog() {
  pendingAgentSelection = new Set(teamIds);
  $$('.agent-category').forEach((button) => button.classList.toggle('active', button.dataset.category === catalogCategory));
  renderCatalogCards();
  $('#selectedAgentCount').textContent = `${pendingAgentSelection.size}件選択中`;
  $('#agentDialog').showModal();
}

function renderCategories() {
  const container = $('#agentCategories');
  container.setAttribute('role', 'group');
  container.replaceChildren();
  categories.forEach(([id, label]) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `agent-category${catalogCategory === id ? ' active' : ''}`; button.dataset.category = id; button.textContent = label;
    button.setAttribute('aria-pressed', String(catalogCategory === id));
    button.addEventListener('click', () => { catalogCategory = id; renderCategories(); renderCatalogCards(); });
    container.append(button);
  });
}

function populateModelSelect() {
  const select = $('#modelSelect');
  const filter = ($('#modelSearch').value || '').trim().toLowerCase();
  const previous = select.value;
  const items = modelCatalog.filter((model) => `${model.provider || ''} ${model.name || ''} ${model.id || ''}`.toLowerCase().includes(filter)).slice(0, 800);
  select.replaceChildren();
  if (!items.length) {
    const option = document.createElement('option'); option.textContent = modelCatalog.length ? '一致するモデルがありません' : 'モデル一覧を取得できませんでした'; select.append(option); select.disabled = true;
    refreshQuickModelSelect();
    updatePrivacyNotice();
    return;
  }
  items.forEach((model) => {
    const option = document.createElement('option'); option.value = model.id;
    const cost = model.cost?.input !== undefined ? ` · 入力 ${model.cost.input}¢/${model.cost.tokens || 1000000} tokens` : '';
    option.textContent = `${model.name || model.id} · ${model.provider || 'provider未表示'}${cost}`;
    select.append(option);
  });
  select.disabled = false;
  if (items.some((item) => item.id === previous)) select.value = previous;
  refreshQuickModelSelect();
  renderTeamRoster();
  renderCatalogCards();
  updatePrivacyNotice();
}

function loadPuterSdk() {
  if (window.puter) return Promise.resolve(window.puter);
  if (puterLoadPromise) return puterLoadPromise;
  puterLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.puter.com/v2/';
    script.async = true;
    script.onload = () => window.puter ? resolve(window.puter) : reject(new Error('Puter.js did not initialize'));
    script.onerror = () => reject(new Error('Puter.js SDK could not be loaded'));
    document.head.append(script);
  }).catch((error) => { puterLoadPromise = null; throw error; });
  return puterLoadPromise;
}

async function connectPuter() {
  if (!$('#puterConsent').checked) { showToast('外部AI送信の説明を確認してチェックしてください'); return; }
  const connectButton = $('#connectPuter');
  const disconnectButton = $('#disconnectPuter');
  const attemptId = ++puterConnectionGeneration;
  connectButton.disabled = true;
  connectButton.textContent = '接続しています…';
  disconnectButton.textContent = '接続を中止';
  disconnectButton.previousElementSibling.textContent = 'アプリ側の接続処理を中止します。認証処理はPuter側で継続する場合があります。';
  $('#puterConnectionState').textContent = 'SDKを読み込み、利用者アカウントを確認しています';
  puterConnected = false;
  modelCatalog = [];
  $('#modelSearch').disabled = true;
  $('#modelSelect').disabled = true;
  updatePrivacyNotice();
  try {
    const puter = await loadPuterSdk();
    if (attemptId !== puterConnectionGeneration) return;
    const models = await puter.ai.listModels();
    if (attemptId !== puterConnectionGeneration) return;
    if (!Array.isArray(models) || !models.length) throw new Error('利用可能なモデルが返りませんでした');
    modelCatalog = models.filter((model) => model?.id);
    if (!modelCatalog.length) throw new Error('モデルIDが含まれていません');
    puterConnected = true;
    $('#puterConnectionState').textContent = `接続済み · ${modelCatalog.length}モデル · 使用量はPuterアカウントに計上`;
    updatePrivacyNotice();
    $('#modelSearch').disabled = false;
    populateModelSelect();
    showToast(`Puterのモデル一覧を取得しました（${modelCatalog.length}件）`);
  } catch (error) {
    if (attemptId !== puterConnectionGeneration) return;
    puterConnected = false;
    updatePrivacyNotice();
    $('#puterConnectionState').textContent = `接続できませんでした: ${error.message || 'ネットワークまたは認証を確認してください'}`;
    showToast('Puterに接続できません。利用可能なネットワーク・アカウントを確認してください');
  } finally {
    if (attemptId === puterConnectionGeneration) {
      connectButton.disabled = false;
      connectButton.textContent = '同意してモデル一覧を読み込む';
      disconnectButton.textContent = 'アプリからの送信を停止';
      disconnectButton.previousElementSibling.textContent = '新しい送信を停止します。進行中の依頼とPuterログアウトは中止しません。';
    }
  }
}

function updatePrivacyNotice() {
  const selector = $('#chatProviderSelect');
  const notice = $('#privacyNotice');
  const hint = $('#chatProviderHint');
  const provider = selector?.value || 'demo';
  refreshQuickModelSelect();
  const puterOption = selector?.querySelector('option[value="puter"]');
  const manusOption = selector?.querySelector('option[value="manus"]');
  if (puterOption) puterOption.textContent = `Puter.js · ${puterConnected ? '接続済' : '未接続'}`;
  if (manusOption) manusOption.textContent = `Manus AI · ${manusConnected ? '接続済' : '未接続'}`;

  const selectedPuterModel = getSelectedModel();
  const selectedManusModel = getSelectedManusModel();
  let hintText = 'デモ応答です。外部AIへは送信しません。';
  let privacyText = '会話履歴はこのブラウザー内に保存 · 外部AIへはまだ送信していません';
  if (provider === 'puter') {
    hintText = !puterConnected
      ? 'Puter未接続です。AI設定で同意して接続するまで送信されません。'
      : !$('#puterConsent')?.checked
        ? 'Puterへの送信には、AI設定で送信内容と利用者アカウント条件への同意が必要です。'
        : selectedPuterModel
          ? `Puterの「${selectedPuterModel.name || selectedPuterModel.id}」へ送信します。利用者アカウントの枠・条件が適用されます。`
          : 'Puterは接続済みです。AI設定でチャットモデルを選んでください。';
    privacyText = puterConnected
      ? '履歴はこのブラウザー内に保存 · 選択時はPuterとモデルへ送信'
      : 'Puter未接続 · この送信先を選ぶと送信は保留されます';
  } else if (provider === 'manus') {
    hintText = !manusConnected
      ? 'Manus未接続です。AI設定で同意してモデル一覧を取得するまで送信されません。'
      : !$('#manusConsent')?.checked
        ? 'Manusへの送信には、AI設定で会話送信とプロジェクトクレジット利用への同意が必要です。'
        : selectedManusModel
          ? `Manusの「${selectedManusModel.name || selectedManusModel.id}」へ会話を送信し、Manusプロジェクトのクレジットを消費します。`
          : 'Manusは接続済みです。AI設定から実行時モデルを選んでください。';
    privacyText = manusConnected
      ? selectedManusModel
        ? `Manus AI · ${selectedManusModel.name || selectedManusModel.id} · 会話送信時にプロジェクトクレジットを使用`
        : 'Manus AI接続済 · 送信前にモデル選択が必要'
      : 'Manus未接続 · この送信先を選ぶと送信は保留されます';
  }
  if (notice) notice.textContent = privacyText;
  if (hint) hint.textContent = hintText;
}

function getSelectedManusModel() {
  return manusModelCatalog.find((model) => model.id === $('#manusModelSelect').value) || null;
}

function populateManusModelSelect() {
  const select = $('#manusModelSelect');
  const previous = select.value;
  select.replaceChildren(new Option('モデルを選択してください', ''));
  manusModelCatalog.forEach((model) => {
    select.append(new Option(`${model.name || model.id} · ${model.provider || 'provider未表示'}`, model.id));
  });
  select.disabled = !manusConnected || !manusModelCatalog.length;
  if (manusModelCatalog.some((model) => model.id === previous)) select.value = previous;
  else select.value = '';
  refreshQuickModelSelect();
  updatePrivacyNotice();
}

function refreshQuickModelSelect() {
  const select = $('#quickModelSelect');
  if (!select) return;
  const provider = $('#chatProviderSelect')?.value || 'demo';
  const selectedId = provider === 'puter' ? $('#modelSelect')?.value : provider === 'manus' ? $('#manusModelSelect')?.value : '';
  const available = [
    ...(puterConnected ? modelCatalog.slice(0, 800).map((model) => ({ provider: 'puter', model })) : []),
    ...(manusConnected ? manusModelCatalog.slice(0, 800).map((model) => ({ provider: 'manus', model })) : []),
  ];
  select.replaceChildren(new Option('SparkDesk · デモ応答', 'demo'));
  available.forEach(({ provider: source, model }, index) => {
    const option = new Option(`${model.name || model.id} · ${source === 'puter' ? 'Puter' : 'Manus'}`, `model-${index}`);
    option.dataset.provider = source;
    option.dataset.modelId = model.id;
    select.append(option);
  });
  select.disabled = available.length === 0;
  const match = [...select.options].find((option) => option.dataset.provider === provider && option.dataset.modelId === selectedId);
  select.value = match?.value || 'demo';
  $('#quickModelHint').textContent = available.length
    ? '選択するとAI送信先も切り替わります。利用枠・料金は各サービスの条件に従います。'
    : 'AI設定でManusまたはPuterを接続すると、利用可能なモデルをここから選べます。';
}

function speakText(text) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    showToast('この端末の音声読み上げ機能は利用できません');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.onerror = () => showToast('音声読み上げを開始できませんでした');
  window.speechSynthesis.speak(utterance);
}

async function connectManus() {
  if (!$('#manusConsent').checked) { showToast('Manusへのモデル一覧取得と会話送信の説明を確認して同意してください'); return; }
  const button = $('#connectManus');
  const attemptId = ++manusConnectionGeneration;
  button.disabled = true;
  button.textContent = 'Manusモデル一覧を取得しています…';
  manusConnected = false;
  manusModelCatalog = [];
  populateManusModelSelect();
  $('#manusConnectionState').textContent = '同意を確認済み · 実行時モデル一覧をサーバーから取得しています';
  try {
    const response = await fetch('/api/models', { headers: { Accept: 'application/json' }, cache: 'no-store' });
    const payload = await response.json().catch(() => null);
    if (attemptId !== manusConnectionGeneration) return;
    if (!response.ok || payload?.error) {
      throw new Error(payload?.error?.message || `モデル一覧の取得に失敗しました (HTTP ${response.status})`);
    }
    const models = Array.isArray(payload?.models)
      ? payload.models.filter((model) => typeof model?.id === 'string' && model.id.length > 0)
      : [];
    if (!models.length) throw new Error('利用可能なManusモデルが返りませんでした');
    manusModelCatalog = models;
    manusConnected = true;
    populateManusModelSelect();
    $('#manusConnectionState').textContent = `${models.length}モデルを取得済み · 送信先とチャットモデルは別途選択`;
    showToast(`Manusモデル一覧を取得しました（${models.length}件）。Composerの送信先もManusに選んでください`);
  } catch (error) {
    if (attemptId !== manusConnectionGeneration) return;
    manusConnected = false;
    manusModelCatalog = [];
    populateManusModelSelect();
    $('#manusConnectionState').textContent = `接続できませんでした · ${String(error.message || 'ネットワークまたはサーバー設定を確認してください').slice(0, 160)}`;
    showToast('Manusモデル一覧を取得できませんでした。送信先は自動で切り替わりません');
  } finally {
    if (attemptId === manusConnectionGeneration) {
      button.disabled = false;
      button.textContent = '同意してManusモデル一覧を取得';
    }
  }
}

function disconnectManus() {
  const wasConnecting = $('#connectManus').disabled;
  manusConnectionGeneration += 1;
  $('#connectManus').disabled = false;
  $('#connectManus').textContent = '同意してManusモデル一覧を取得';
  manusConnected = false;
  manusModelCatalog = [];
  populateManusModelSelect();
  $('#manusConnectionState').textContent = wasConnecting
    ? 'アプリからのモデル取得を中止 · 実行中のチャット依頼は中止されません'
    : 'Manusへの新しい送信を停止 · 実行中のチャット依頼は中止されません';
  showToast(wasConnecting ? 'アプリ側のモデル一覧取得を中止しました' : 'Manusへの新しい送信を停止しました');
}

function getSelectedModel() {
  return modelCatalog.find((model) => model.id === $('#modelSelect').value) || null;
}

function buildPrompt(prompt, agent, fileText = '') {
  let composed = prompt;
  if (agent) composed = `あなたは「${agent.name}」です。役割: ${agent.role || ''}\n方針: ${agent.systemPrompt || '正確さを優先し、未確認事項は明示する。'}\n\n依頼:\n${prompt}`;
  const toolInstructions = {
    spark: 'Spark AI: 回答全体を整理し、要点から簡潔に答える。',
    research: 'リサーチャー: 根拠・一次情報・未確認事項を区別する。ライブ検索が接続されていない限り、調査したふりや出典URLの作成をしない。',
    writer: 'ライター: 読者・目的に合う自然な文章を作り、必要なら見出しと推敲案を示す。',
    analyst: 'アナリスト: 前提、事実、推論、リスクを分け、比較や計算は方法を明示する。',
  };
  const selectedInstructions = [...selectedTools].map((tool) => toolInstructions[tool]).filter(Boolean);
  if (selectedInstructions.length) composed = `選択された役割ごとの方針をすべて適用してください。\n${selectedInstructions.map((text, index) => `${index + 1}. ${text}`).join('\n')}\n\n依頼:\n${composed}`;
  if (currentMode === 'search') composed += '\n\n制約: ライブWeb検索は接続されていません。今のWeb情報を確認したふりをせず、出典URLを捏造しないでください。';
  if (fileText) composed += `\n\n--- 添付テキスト（ユーザー提供）---\n${fileText.slice(0, 80000)}\n--- 添付ここまで ---`;
  return composed;
}

async function readTextAttachment(file) {
  const name = file.name.toLowerCase();
  const textLike = file.type.startsWith('text/') || /\.(txt|md|csv)$/.test(name);
  if (!textLike) return '';
  if (file.size > 150000) throw new Error('テキスト添付は150KB以下にしてください');
  return file.text();
}

async function callPuter(prompt, model, agent, file) {
  const puter = window.puter;
  if (!puter?.ai?.chat) throw new Error('AIエンジンが接続されていません');
  const textAttachment = file ? await readTextAttachment(file) : '';
  const finalPrompt = buildPrompt(prompt, agent, textAttachment);
  const response = file && file.type.startsWith('image/')
    ? await puter.ai.chat(finalPrompt, file, { model: model.id, stream: true })
    : await puter.ai.chat(finalPrompt, { model: model.id, stream: true });
  let text = '';
  const message = createMessage('assistant', '応答を受信しています…', { label: `${model.name || model.id} · Puter` });
  for await (const part of response) {
    if (part?.type === 'text' && typeof part.text === 'string') {
      text += part.text;
      message.content.textContent = text;
      conversation.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }
  if (!text.trim()) text = 'モデルからテキスト応答がありませんでした。';
  message.content.textContent = text;
  addAnswerActions(message.article, text);
  return { text, label: `${model.name || model.id} · Puter`, icon: '✦' };
}

async function callManus(prompt, model, agent, file) {
  if (!manusConnected || !model) throw new Error('Manus未接続またはモデル未選択です。依頼文は保持されています');
  if (!$('#manusConsent').checked) throw new Error('Manusへの会話送信には、AI設定での同意が必要です');
  if (file?.type?.startsWith('image/')) throw new Error('Manusのチャット中継はテキスト専用です。画像は送信していません。画像を外すかPuterを明示的に選んでください');
  const textAttachment = file ? await readTextAttachment(file) : '';
  const finalPrompt = buildPrompt(prompt, agent, textAttachment);
  if (finalPrompt.length > 12000) {
    throw new Error(`Manusの1メッセージ上限12,000文字を超えています（${finalPrompt.length.toLocaleString('ja-JP')}文字）。内容を短くして再試行してください。入力と添付は保持されています`);
  }
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    cache: 'no-store',
    body: JSON.stringify({ model: model.id, messages: [{ role: 'user', content: finalPrompt }] }),
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.error) {
    throw new Error(payload?.error?.message || `Manus AIへの送信に失敗しました (HTTP ${response.status})`);
  }
  if (typeof payload?.text !== 'string' || !payload.text.trim()) {
    throw new Error('Manusモデルからテキスト応答がありませんでした。依頼文を保持しています');
  }
  const text = payload.text.trim();
  const label = `${model.name || model.id} · Manus AI`;
  const message = createMessage('assistant', text, { label, icon: 'M' });
  addAnswerActions(message.article, text);
  return { text, label, icon: 'M' };
}

function demoResponse(prompt) {
  if (currentMode === 'search') {
    return `「${prompt}」の調査依頼を受け付けました。\n\nこのデモではライブWeb検索・SNS取得・出典確認を行っていません。AIを接続しても検索機能は別途必要です。実際の調査では、公式情報を確認してURLと確認日を記録してください。`;
  }
  return `「${prompt}」の依頼を受け付けました。\n\nこれはUI確認用のデモ応答です。実AIへ相談するには「AI・API設定」から外部AI接続を有効にしてください。会話内容は選んだAIサービスへ送信され、利用者の利用枠・費用条件が適用されます。`;
}

function addActivityLog(state = '完了') {
  const details = document.createElement('details');
  details.className = 'activity-log';
  const summary = document.createElement('summary');
  summary.textContent = `作業ステータス · ${state}`;
  const list = document.createElement('ol');
  ['入力を受け取りました', '応答を準備しました', '内容をチャットに追加しました'].forEach((text) => {
    const item = document.createElement('li'); item.textContent = text; list.append(item);
  });
  details.append(summary, list);
  conversation.append(details);
}

function addAnswerActions(article, answer) {
  const body = article?.querySelector('.message-body');
  if (!body || body.querySelector('.answer-actions')) return;
  const actions = document.createElement('div'); actions.className = 'answer-actions';
  const preview = document.createElement('button'); preview.type = 'button'; preview.textContent = '▤ プレビュー';
  preview.addEventListener('click', () => setMobileView('workspace', 'preview'));
  const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = '▣ コピー';
  copy.addEventListener('click', () => copyText(answer));
  const speak = document.createElement('button'); speak.type = 'button'; speak.textContent = '読み上げ'; speak.setAttribute('aria-label', '回答を音声で読み上げる');
  speak.addEventListener('click', () => speakText(answer));
  actions.append(preview, copy, speak); body.append(actions);
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); showToast('クリップボードにコピーしました'); }
  catch {
    const helper = document.createElement('textarea'); helper.value = text; helper.style.position = 'fixed'; helper.style.opacity = '0'; document.body.append(helper); helper.select(); document.execCommand('copy'); helper.remove(); showToast('クリップボードにコピーしました');
  }
}

function setWorkspaceTab(tab) {
  const mapping = { todo: '#todoPane', preview: '#previewPane', files: '#filesPane' };
  Object.entries(mapping).forEach(([key, selector]) => {
    const active = key === tab;
    $(selector).classList.toggle('hidden', !active);
    const button = $(`[data-workspace-tab="${key}"]`);
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  $('#previewHeading').textContent = ({ todo: '作業TODO', preview: 'アウトプットプレビュー', files: 'ローカル成果物' })[tab];
}

function setMobileView(view, workspaceTab = 'todo') {
  document.body.dataset.mobileView = view;
  $$('.mobile-bottom-nav button').forEach((button) => button.classList.toggle('selected', button.dataset.mobileView === view));
  if (view === 'workspace') {
    previewPanel.classList.remove('hidden');
    setWorkspaceTab(workspaceTab);
  }
}

function updateTodo(done = false) {
  const list = $('#todoList');
  const labels = ['依頼を整理する', currentMode === 'search' ? '検索機能の接続状態を確認する' : '応答を作成する', '内容と未確認事項を確認する'];
  list.replaceChildren();
  labels.forEach((label, index) => {
    const item = document.createElement('li');
    const check = document.createElement('span'); check.className = `todo-check${done && index < 2 ? ' complete' : ''}`; check.textContent = done && index < 2 ? '✓' : String(index + 1);
    const text = document.createElement('span'); text.textContent = label;
    item.append(check, text); list.append(item);
  });
}

function renderFiles(files = []) {
  const container = $('#workspaceFileList');
  if (!container) return;
  container.replaceChildren();
  files.forEach((file, index) => {
    const row = document.createElement('div'); row.className = 'workspace-file-item';
    const icon = document.createElement('span'); icon.className = 'file-badge md-badge'; icon.textContent = file.type || 'TXT';
    const copy = document.createElement('span'); copy.className = 'workspace-file-copy';
    const title = document.createElement('strong'); title.textContent = file.name;
    const info = document.createElement('small'); info.textContent = file.createdAt ? new Date(file.createdAt).toLocaleString('ja-JP') : 'このブラウザー内';
    copy.append(title, info);
    const download = document.createElement('button'); download.type = 'button'; download.className = 'module-secondary'; download.textContent = '保存'; download.setAttribute('aria-label', `${file.name}をダウンロード`);
    download.addEventListener('click', () => downloadTextFile(file.name, file.content || '', file.mime || 'text/plain;charset=utf-8'));
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'history-control'; remove.textContent = '×'; remove.setAttribute('aria-label', `${file.name}を削除`);
    remove.addEventListener('click', () => {
      const chat = activeChat(); if (!chat) return;
      chat.files.splice(index, 1); persistChats(); renderFiles(chat.files);
    });
    row.append(icon, copy, download, remove); container.append(row);
  });
  if (!files.length) { const empty = document.createElement('p'); empty.className = 'workspace-empty'; empty.textContent = 'このチャットに保存された成果物はありません'; container.append(empty); }
}

function collectLibraryItems() {
  const items = [];
  chats.forEach((chat) => {
    (Array.isArray(chat.files) ? chat.files : []).forEach((file) => {
      if (!file || typeof file.content !== 'string') return;
      items.push({
        chatId: String(chat.id || ''),
        chatTitle: String(chat.title || 'チャット').slice(0, 80),
        name: String(file.name || '名称未設定'),
        type: String(file.type || 'TXT'),
        mime: String(file.mime || 'text/plain;charset=utf-8'),
        content: file.content,
        createdAt: file.createdAt || chat.updatedAt || null,
      });
    });
  });
  return items.sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
}

function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = filename; document.body.append(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function saveChatFile(chat, name, content, type = 'TXT', mime = 'text/plain;charset=utf-8') {
  chat.files ||= [];
  chat.files.unshift({ name, content, type, mime, createdAt: Date.now() });
  chat.files = chat.files.slice(0, 20);
  persistChats();
  renderFiles(chat.files);
}

function makeDocument(prompt, answer) {
  const short = [...prompt.replace(/[\s。！？!?]+$/g, '')].slice(0, 30).join('') || 'チャットのまとめ';
  $('#previewHeading').textContent = `${short}｜ブリーフ`;
  $('#documentTitle').textContent = `${short}を、\nわかりやすく整理する`;
  $('#documentIntro').textContent = answer.slice(0, 1200) || `「${short}」についての会話です。`;
  const sheet = $('#documentSheet');
  const intro = $('#documentIntro');
  const divider = sheet.querySelector('.doc-divider');
  const sections = [...sheet.querySelectorAll('.doc-point, .doc-callout')];
  sections.forEach((node) => node.remove());
  sheet.querySelectorAll('.document-result-note').forEach((node) => node.remove());
  divider.insertAdjacentHTML('afterend', '<p class="document-result-note">会話の内容をローカルプレビューに反映しました。出典・外部検索は実行していません。</p>');
  saveChatFile(activeChat(), `${short.slice(0, 22)}-summary.txt`, `${short}\n\n${intro.textContent}\n\n${answer}`, 'TXT');
  sheet.classList.remove('editing'); sheet.contentEditable = 'false';
  $('#editHint').classList.add('hidden');
  $('#documentSheet').classList.remove('hidden'); $('#sourcesView').classList.add('hidden');
  $$('.preview-tab[data-preview-tab]').forEach((tab) => tab.classList.toggle('active', tab.dataset.previewTab === 'document'));
  setWorkspaceTab('preview');
}

async function submitPrompt() {
  const prompt = input.value.trim();
  if (!prompt || sendButton.disabled) { if (!prompt) input.focus(); return; }
  const file = pendingFile;
  const activeProvider = $('#chatProviderSelect').value;
  const isGroup = chatMode === 'all' || /(^|\s)@all\b/i.test(prompt);
  const mentionedAgent = isGroup ? null : getTeamMembers().find((member) => prompt.toLocaleLowerCase().includes(`@${member.name.toLocaleLowerCase()}`));
  const requestedAgent = mentionedAgent || (chatMode !== 'auto' && chatMode !== 'all' ? agentById(chatMode) : null);
  const selectedModel = activeProvider === 'puter'
    ? (mentionedAgent?.category === 'models' ? (findModelForProvider(mentionedAgent.id) || getSelectedModel()) : getSelectedModel())
    : activeProvider === 'manus' ? getSelectedManusModel() : null;
  const externalEnabled = activeProvider === 'puter'
    ? Boolean(puterConnected && window.puter?.ai?.chat && selectedModel)
    : activeProvider === 'manus' ? Boolean(manusConnected && selectedModel) : false;
  if (activeProvider === 'puter') {
    if (!$('#puterConsent').checked) { showToast('Puterへの送信には、AI設定で送信内容と利用者アカウント条件への同意が必要です'); return; }
    if (!puterConnected || !window.puter?.ai?.chat) { showToast('Puter未接続です。AI設定から接続してください。送信先は切り替わりません'); return; }
    if (!selectedModel) { showToast('Puterモデルを選んでください。依頼文は送信されていません'); return; }
  }
  if (activeProvider === 'manus') {
    if (isGroup) { showToast('@allはManusで複数AIとして実行できません。Puterを明示選択するか、@allを外してください'); return; }
    if (!$('#manusConsent').checked) { showToast('Manusへの送信には、AI設定で会話送信とプロジェクトクレジット利用への同意が必要です'); return; }
    if (!manusConnected || !selectedModel) { showToast('Manus未接続またはモデル未選択です。AI設定を確認してください。依頼文は保持されています'); return; }
    if (file?.type?.startsWith('image/')) { showToast('Manusのチャット中継は画像未対応です。画像は送信されていません。添付を外すかPuterを明示選択してください'); return; }
  }
  if (!activeChat()) createChat();
  const chat = activeChat();
  let groupModels = [];
  if (activeProvider === 'puter' && externalEnabled && isGroup) {
    groupModels = getTeamMembers().filter((member) => member.category === 'models').map((member) => findModelForProvider(member.id)).filter(Boolean).slice(0, 3);
    if (!groupModels.length) groupModels = [selectedModel];
    const confirmed = window.confirm(`この依頼を最大${groupModels.length + 1}回、選択モデルへ送信して統合します。内容はPuter経由で処理され、使用量・費用が利用者のアカウントに反映されます。続けますか？`);
    if (!confirmed) return;
  }
  const groupAgentConfigs = groupModels.map((model) => {
    const member = getTeamMembers().find((item) => item.category === 'models' && findModelForProvider(item.id)?.id === model.id);
    return { id: member?.id || null, name: member?.name || '', role: member?.role || '', systemPrompt: member?.systemPrompt || '', modelId: model.id };
  });
  const requestConfigKey = JSON.stringify({
    provider: activeProvider,
    mode: currentMode,
    tools: [...selectedTools].sort(),
    selectedModelId: selectedModel?.id || null,
    requestedAgent: requestedAgent ? { id: requestedAgent.id, name: requestedAgent.name, role: requestedAgent.role, systemPrompt: requestedAgent.systemPrompt } : null,
    groupAgentConfigs,
  });
  const userText = file ? `${prompt}\n\n[添付: ${file.name}]` : prompt;
  const attachmentKey = file ? JSON.stringify([file.name, file.size, file.lastModified, file.type]) : '';
  const requestedGroupModelIds = groupModels.map((model) => model.id);
  const previousError = chat.messages[chat.messages.length - 1];
  let previousUserIndex = chat.messages.length - 2;
  while (previousUserIndex >= 0 && chat.messages[previousUserIndex]?.role !== 'user') previousUserIndex -= 1;
  const previousUser = previousUserIndex >= 0 ? chat.messages[previousUserIndex] : null;
  const sameGroupModels = Array.isArray(previousUser?.groupModelIds) && JSON.stringify(previousUser.groupModelIds) === JSON.stringify(requestedGroupModelIds);
  const retryFailedRequest = previousError?.label === '接続エラー'
    && previousUser?.role === 'user'
    && previousUser.text === userText
    && Boolean(previousUser.isGroupRequest) === isGroup
    && previousUser.externalRequest === externalEnabled
    && previousUser.activeProvider === activeProvider
    && previousUser.requestConfigKey === requestConfigKey
    && (previousUser.attachmentKey || '') === attachmentKey
    && (!isGroup || sameGroupModels);
  let requestMessageIndex;
  let groupRequestId;
  if (retryFailedRequest) {
    chat.messages.pop();
    requestMessageIndex = previousUserIndex;
    groupRequestId = isGroup ? (previousUser.groupRequestId || newId()) : null;
    if (isGroup && !previousUser.groupRequestId) previousUser.groupRequestId = groupRequestId;
    renderChat(chat);
  } else {
    requestMessageIndex = chat.messages.length;
    groupRequestId = isGroup ? newId() : null;
    chat.messages.push({ role: 'user', text: userText, isGroupRequest: isGroup, groupRequestId, groupModelIds: requestedGroupModelIds, externalRequest: externalEnabled, activeProvider, requestConfigKey, attachmentKey });
    if (chat.messages.length === 1) {
      chat.title = prompt.slice(0, 34) || '新しいチャット';
      $('#chatTitle').textContent = chat.title;
      $('#breadcrumbTitle').textContent = chat.title;
    }
    createMessage('user', userText);
  }
  const cachedGroupMessages = isGroup && groupRequestId
    ? chat.messages.filter((message) => message.role === 'assistant' && message.groupRequestId === groupRequestId && requestedGroupModelIds.includes(message.groupModelId))
    : [];
  const completedGroupModelIds = new Set(cachedGroupMessages.map((message) => message.groupModelId));
  const results = cachedGroupMessages.map((message) => ({ text: message.text, label: message.label, icon: message.icon, modelId: message.groupModelId }));
  chat.updatedAt = Date.now();
  persistChats();
  input.value = ''; input.style.height = 'auto';
  pendingFile = null; attachmentInput.value = ''; attachmentChip.classList.add('hidden');
  welcomeBlock.classList.add('hidden'); suggestions.classList.add('hidden'); capabilityHub.classList.add('hidden'); conversation.classList.remove('hidden');
  previewPanel.classList.remove('hidden'); setWorkspaceTab('todo'); updateTodo(false);
  sendButton.disabled = true;
  const thinking = document.createElement('div'); thinking.className = 'thinking-row'; thinking.setAttribute('role', 'status');
  thinking.textContent = externalEnabled ? `${activeProvider === 'manus' ? 'Manus AI' : 'Puter'}へ送信しています…` : 'デモ応答を準備しています…'; conversation.append(thinking);
  try {
    if (activeProvider === 'puter' && externalEnabled && isGroup) {
      for (const model of groupModels) {
        if (completedGroupModelIds.has(model.id)) continue;
        const matchingAgent = getTeamMembers().find((member) => member.category === 'models' && findModelForProvider(member.id)?.id === model.id);
        const result = await callPuter(prompt, model, matchingAgent, file);
        results.push({ ...result, modelId: model.id });
        chat.messages.push({ role: 'assistant', text: result.text, label: result.label, icon: result.icon || '✦', groupRequestId, groupModelId: model.id });
        chat.updatedAt = Date.now();
        persistChats();
      }
      const synthesisPrompt = `次の複数回答を統合してください。共通点、意見の違い、確認が必要な事実を短く分け、裏付けのない断定や出典URLの捏造をしないでください。\n\n${results.map((result, index) => `【回答${index + 1}】\n${result.text}`).join('\n\n')}`;
      const summary = await callPuter(synthesisPrompt, selectedModel, null, null);
      results.push(summary);
    } else if (activeProvider === 'puter' && externalEnabled) {
      results.push(await callPuter(prompt, selectedModel, requestedAgent || null, file));
    } else if (activeProvider === 'manus' && externalEnabled) {
      results.push(await callManus(prompt, selectedModel, requestedAgent || null, file));
    } else {
      const demo = demoResponse(prompt);
      const demoMessage = createMessage('assistant', demo, { label: 'SparkDesk · デモ応答' });
      addAnswerActions(demoMessage.article, demo);
      results.push({ text: demo, label: 'SparkDesk · デモ応答' });
    }
    const finalText = results.map((result) => result.text).join('\n\n');
    const finalResults = externalEnabled && isGroup ? results.slice(-1) : results;
    chat.messages.push(...finalResults.map((result) => ({ role: 'assistant', text: result.text, label: result.label, icon: result.icon || '✦' })));
    chat.updatedAt = Date.now();
    persistChats();
    try {
      thinking.remove(); addActivityLog('応答を追加しました'); updateTodo(true);
      makeDocument(prompt, finalText);
      if (speechOutputEnabled) speakText(finalText);
      if (file) saveChatFile(chat, file.name, file.type.startsWith('text/') ? await file.text() : `画像添付: ${file.name}（画像本体はブラウザーに保存していません）`, file.type.startsWith('image/') ? 'IMG' : 'TXT', file.type || 'text/plain;charset=utf-8');
      showToast(externalEnabled ? `${activeProvider === 'manus' ? 'Manus AI' : 'Puter'}の応答を受信しました。内容を確認してください` : 'デモ応答を表示しました。実AIへは送信していません');
    } catch (postProcessError) {
      thinking.remove();
      showToast(`AI応答は履歴に保存されましたが、プレビューまたはファイル保存に失敗しました: ${postProcessError.message || '保存先を確認してください'}`);
    }
  } catch (error) {
    thinking.remove();
    if (!isGroup) chat.messages.splice(requestMessageIndex + 1);
    renderChat(chat);
    input.value = prompt;
    input.style.height = 'auto';
    if (file) setPendingAttachment(file);
    const retryNote = isGroup ? '\n完了済みモデルの回答は履歴に保持し、再送時は未完了モデルだけを実行します。' : '';
    const providerName = activeProvider === 'manus' ? 'Manus AI' : activeProvider === 'puter' ? 'Puter' : 'デモ応答';
    const message = `${providerName}の応答に失敗しました: ${error.message || '接続状態・利用枠・モデルを確認してください'}\n利用枠やネットワーク、モデル提供状況が原因の可能性があります。別サービスへ自動転送していません。${retryNote}`;
    createMessage('assistant', message, { label: '接続エラー' });
    chat.messages.push({ role: 'assistant', text: message, label: '接続エラー' });
    chat.updatedAt = Date.now(); persistChats(); updateTodo(true); showToast('AI接続に失敗しました。エラー内容を確認してください');
  } finally {
    sendButton.disabled = false;
    conversation.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
}

function renderMentionMenu(query, start, end) {
  const members = getTeamMembers().filter((member) => `${member.name} ${member.role}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8);
  mentionSuggestions.replaceChildren();
  mentionSuggestions.setAttribute('role', 'group');
  const allButton = document.createElement('button'); allButton.type = 'button'; allButton.textContent = '@all · 選択したチームに依頼';
  allButton.addEventListener('click', () => insertMention('all', start, end)); mentionSuggestions.append(allButton);
  members.forEach((member) => {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = `${member.icon || '✦'} ${member.name} — ${member.role}`;
    button.addEventListener('click', () => insertMention(member.name, start, end)); mentionSuggestions.append(button);
  });
  mentionSuggestions.classList.remove('hidden');
  $('#mentionButton').setAttribute('aria-expanded', 'true');
}

function insertMention(name, start, end) {
  const before = input.value.slice(0, start);
  const after = input.value.slice(end);
  const insertion = `@${name} `;
  input.value = before + insertion + after;
  input.focus();
  const cursor = before.length + insertion.length;
  input.setSelectionRange(cursor, cursor);
  mentionSuggestions.classList.add('hidden');
  $('#mentionButton').setAttribute('aria-expanded', 'false');
  if (name === 'all') setChatMode('all');
}

function setPendingAttachment(file) {
  pendingFile = file || null;
  if (!file) { attachmentChip.classList.add('hidden'); return; }
  $('#attachmentName').textContent = `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB`;
  attachmentChip.classList.remove('hidden');
}

function startVoiceInput() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { showToast('このブラウザーでは音声入力に対応していません。iPadOS/Safariの設定を確認してください'); return; }
  if (!window.confirm('音声はブラウザー／OSの標準音声認識で処理され、認識サービスへ送信される場合があります。SparkDeskは音声自体を保存しません。認識した文字を確認してから送信できます。音声入力を開始しますか？')) return;
  const recognition = new Recognition();
  recognition.lang = 'ja-JP'; recognition.interimResults = false; recognition.maxAlternatives = 1;
  recognition.onresult = (event) => { input.value = `${input.value}${input.value ? ' ' : ''}${event.results[0][0].transcript}`; input.focus(); showToast('音声を入力しました'); };
  recognition.onerror = () => showToast('音声入力に失敗しました。マイク権限を確認してください');
  try { recognition.start(); }
  catch { showToast('音声入力を開始できません。マイク権限や他の音声入力を確認してください'); }
}

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#themeToggle').textContent = dark ? 'ダーク' : 'ライト';
  $('#themeToggle').setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem('sparkdesk.theme', dark ? 'dark' : 'light'); } catch { /* optional preference */ }
}

// Main chat and tool controls.
$('#newChatButton').addEventListener('click', () => createChat());
$$('.nav-item').forEach((item) => item.addEventListener('click', () => {
  const section = item.dataset.nav;
  setActiveSection(section);
  if (window.matchMedia('(max-width: 680px)').matches) setMobileView('chat');
  if (section === 'research') setMode('search');
  else if (section === 'home' || section === 'superteam') setMode('multi');
  showToast(sectionTitles[section] || item.textContent.trim());
}));
$$('.capability-card').forEach((button) => button.addEventListener('click', () => setActiveSection(button.dataset.openModule)));
$$('.suggestion-card').forEach((card) => card.addEventListener('click', () => { input.value = card.dataset.prompt; input.focus(); input.setSelectionRange(input.value.length, input.value.length); }));
$$('.mode-tab').forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
$$('.quick-action[data-chat-mode]').forEach((button) => button.addEventListener('click', () => setChatMode(button.dataset.chatMode)));
$('#askAllButton').addEventListener('click', () => setChatMode('all'));
$('#mentionButton').addEventListener('click', () => { const cursor = input.selectionStart; input.setRangeText('@', cursor, cursor, 'end'); input.focus(); input.dispatchEvent(new Event('input')); });
$('#composerAddAgent').addEventListener('click', openAgentCatalog);
$('#sidebarAddAgent').addEventListener('click', openAgentCatalog);
$('#openAgentCatalog').addEventListener('click', openAgentCatalog);
$('#confirmAgents').addEventListener('click', () => {
  teamIds = [...pendingAgentSelection];
  saveLocal(storageKeys.team, teamIds, 'チームメンバーをこのブラウザーに保存しました');
  renderTeamRoster();
  $('#agentDialog').close();
});
$('#agentSearch').addEventListener('input', renderCatalogCards);
$('#createCustomAgent').addEventListener('click', () => {
  const name = $('#customAgentName').value.trim();
  const role = $('#customAgentRole').value.trim();
  const systemPrompt = $('#customAgentPrompt').value.trim();
  if (!name || !role || !systemPrompt) { showToast('名前・役割・システムプロンプトを入力してください'); return; }
  const agent = { id: `custom-${newId()}`, name, icon: $('#customAgentIcon').value.trim() || '✦', role, systemPrompt, category: 'custom', custom: true };
  customAgents.push(agent);
  saveLocal(storageKeys.agents, customAgents, 'カスタムAIを追加しました');
  pendingAgentSelection.add(agent.id);
  $('#customAgentName').value = ''; $('#customAgentRole').value = ''; $('#customAgentPrompt').value = '';
  renderCatalogCards(); $('#selectedAgentCount').textContent = `${pendingAgentSelection.size}件選択中`;
});
$('#apiSettingsButton').addEventListener('click', () => $('#apiDialog').showModal());
$('#connectPuter').addEventListener('click', connectPuter);
$('#connectManus').addEventListener('click', connectManus);
$('#disconnectManus').addEventListener('click', disconnectManus);
$('#chatProviderSelect').addEventListener('change', updatePrivacyNotice);
$('#quickModelSelect').addEventListener('change', (event) => {
  const option = event.currentTarget.selectedOptions[0];
  const provider = option?.dataset.provider || 'demo';
  $('#chatProviderSelect').value = provider;
  if (provider === 'puter') {
    $('#modelSearch').value = '';
    populateModelSelect();
    $('#modelSelect').value = option.dataset.modelId;
  }
  if (provider === 'manus') $('#manusModelSelect').value = option.dataset.modelId;
  updatePrivacyNotice();
  showToast(provider === 'demo' ? 'デモ応答を選択しました。実AIへは送信しません' : `${option.textContent}を選択しました`);
});
$('#modelSelect').addEventListener('change', updatePrivacyNotice);
$('#manusModelSelect').addEventListener('change', updatePrivacyNotice);
$('#puterConsent').addEventListener('change', updatePrivacyNotice);
$('#manusConsent').addEventListener('change', updatePrivacyNotice);
$('#modelSearch').addEventListener('input', populateModelSelect);
$('#disconnectPuter').textContent = 'アプリからの送信を停止';
$('#disconnectPuter').previousElementSibling.textContent = '新しい送信を停止します。進行中の依頼とPuterログアウトは中止しません。';
$('#disconnectPuter').addEventListener('click', () => {
  const wasConnecting = $('#connectPuter').disabled;
  puterConnectionGeneration += 1;
  $('#connectPuter').disabled = false;
  $('#connectPuter').textContent = '同意してモデル一覧を読み込む';
  puterConnected = false;
  modelCatalog = [];
  $('#modelSearch').disabled = true; $('#modelSelect').disabled = true;
  $('#modelSelect').replaceChildren(new Option('接続後にモデル一覧を取得'));
  $('#disconnectPuter').textContent = 'アプリからの送信を停止';
  $('#disconnectPuter').previousElementSibling.textContent = '新しい送信を停止します。進行中の依頼とPuterログアウトは中止しません。';
  updatePrivacyNotice();
  $('#puterConnectionState').textContent = wasConnecting
    ? 'アプリ側で接続を中止 · Puter側の認証処理は継続する場合があります'
    : '新規送信を停止 · 実行中の依頼は中止されず、Puterログアウトも別途必要です';
  showToast(wasConnecting ? 'アプリ側で接続を中止しました。Puter側の認証状態は残る場合があります' : '新しいAI送信を停止しました。進行中の依頼は継続します');
  renderTeamRoster();
});
$('#byokInfo').addEventListener('click', () => showToast('BYOKには認証済みバックエンドと安全な秘密情報保管が必要です'));
$('#themeToggle').addEventListener('click', () => setTheme(document.documentElement.dataset.theme !== 'dark'));
$('#helpButton').addEventListener('click', () => showToast('ライブ検索・会議ホスト・動画書き出し・Google OAuthは未接続です'));
$('#shareButton').addEventListener('click', () => $('#shareDialog').showModal());
$('#toolPicker').addEventListener('click', () => {
  const willOpen = toolMenu.classList.contains('hidden'); toolMenu.classList.toggle('hidden', !willOpen); toolPicker.setAttribute('aria-expanded', String(willOpen));
});
toolMenu.querySelectorAll('[data-tool]').forEach((button) => button.addEventListener('click', () => {
  const tool = button.dataset.tool;
  if (selectedTools.has(tool)) {
    if (selectedTools.size === 1) { showToast('役割を1つ以上選んでください'); return; }
    selectedTools.delete(tool);
  } else selectedTools.add(tool);
  button.setAttribute('aria-checked', String(selectedTools.has(tool))); updateToolPicker();
}));
document.addEventListener('click', (event) => {
  if (!toolMenu.contains(event.target) && !toolPicker.contains(event.target)) { toolMenu.classList.add('hidden'); toolPicker.setAttribute('aria-expanded', 'false'); }
  if (!mentionSuggestions.contains(event.target) && event.target !== input && event.target !== $('#mentionButton')) {
    mentionSuggestions.classList.add('hidden');
    $('#mentionButton').setAttribute('aria-expanded', 'false');
  }
});
$('#webToggle').addEventListener('click', () => { setMode(currentMode === 'search' ? 'multi' : 'search'); showToast('ウェブ検索はリンクを開くブラウザー画面から利用できます'); });
$('#attachButton').addEventListener('click', () => attachmentInput.click());
attachmentInput.addEventListener('change', () => setPendingAttachment(attachmentInput.files?.[0] || null));
$('#removeAttachment').addEventListener('click', () => { pendingFile = null; attachmentInput.value = ''; attachmentChip.classList.add('hidden'); });
$('#voiceInputButton').addEventListener('click', startVoiceInput);
$('#voiceOutputButton').addEventListener('click', (event) => {
  speechOutputEnabled = !speechOutputEnabled;
  event.currentTarget.innerHTML = `<span aria-hidden="true">◖))</span><span class="voice-output-label">読み上げ ${speechOutputEnabled ? 'ON' : 'OFF'}</span>`;
  event.currentTarget.setAttribute('aria-pressed', String(speechOutputEnabled));
  event.currentTarget.setAttribute('aria-label', `音声読み上げを${speechOutputEnabled ? 'オン' : 'オフ'}`);
  if (!speechOutputEnabled && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  showToast(speechOutputEnabled ? '新しい回答を端末の音声で読み上げます。音声入力はマイクボタンから開始してください' : '自動読み上げを停止しました');
});
$('#sendButton').addEventListener('click', submitPrompt);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) { event.preventDefault(); submitPrompt(); }
  if (event.key === 'Escape') {
    mentionSuggestions.classList.add('hidden');
    $('#mentionButton').setAttribute('aria-expanded', 'false');
  }
});
input.addEventListener('input', () => {
  input.style.height = 'auto'; input.style.height = `${Math.min(input.scrollHeight, 220)}px`;
  const cursor = input.selectionStart;
  const before = input.value.slice(0, cursor);
  const match = before.match(/(?:^|\s)@([^\s@]*)$/);
  if (match) renderMentionMenu(match[1], cursor - match[1].length - 1, cursor);
  else {
    mentionSuggestions.classList.add('hidden');
    $('#mentionButton').setAttribute('aria-expanded', 'false');
  }
});

// Workspace tabs and document actions.
$$('[data-workspace-tab]').forEach((button) => button.addEventListener('click', () => setWorkspaceTab(button.dataset.workspaceTab)));
$$('.preview-tab[data-preview-tab]').forEach((tab) => tab.addEventListener('click', () => {
  const sources = tab.dataset.previewTab === 'sources';
  $$('.preview-tab[data-preview-tab]').forEach((item) => item.classList.toggle('active', item === tab));
  $('#documentSheet').classList.toggle('hidden', sources); $('#sourcesView').classList.toggle('hidden', !sources);
}));
$('#closePreview').addEventListener('click', () => {
  previewPanel.classList.add('hidden');
  if (window.matchMedia('(max-width: 680px)').matches) setMobileView('chat');
});
$('#editDocument').addEventListener('click', () => { const sheet = $('#documentSheet'); sheet.contentEditable = 'true'; sheet.classList.add('editing'); $('#editHint').classList.remove('hidden'); sheet.focus(); });
$('#doneEditing').addEventListener('click', () => { const sheet = $('#documentSheet'); sheet.contentEditable = 'false'; sheet.classList.remove('editing'); $('#editHint').classList.add('hidden'); showToast('変更をプレビューに反映しました'); });
$('#copyDocument').addEventListener('click', () => copyText($('#documentSheet').innerText.replace(/\n{3,}/g, '\n\n')));
$('#exportDocument').addEventListener('click', () => downloadTextFile('sparkdesk-output.txt', $('#documentSheet').innerText.replace(/\n{3,}/g, '\n\n')));

// Mobile view switcher.
$$('.mobile-bottom-nav [data-mobile-view]').forEach((button) => button.addEventListener('click', () => setMobileView(button.dataset.mobileView)));

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); input.focus(); }
});

// Restore local preferences and initialize the workspace.
let savedTheme = false;
try { savedTheme = localStorage.getItem('sparkdesk.theme') === 'dark'; } catch { /* optional preference */ }
setTheme(savedTheme);
updatePrivacyNotice();
renderCategories(); renderTeamRoster(); renderHistory();
if (activeChatId) renderChat(activeChat());
else renderChat(null);
if (window.matchMedia('(max-width: 680px)').matches) document.body.dataset.mobileView = 'chat';

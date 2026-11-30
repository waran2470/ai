import { bindModuleEvents, renderModule } from './modules.js';

const input = document.querySelector('#promptInput');
const sendButton = document.querySelector('#sendButton');
const toolPicker = document.querySelector('#toolPicker');
const toolMenu = document.querySelector('#toolMenu');
const modeHint = document.querySelector('#modeHint');
const welcomeBlock = document.querySelector('#welcomeBlock');
const suggestions = document.querySelector('#suggestions');
const conversation = document.querySelector('#conversation');
const previewPanel = document.querySelector('#previewPanel');
const toastElement = document.querySelector('#toast');
const moduleView = document.querySelector('#moduleView');
const capabilityHub = document.querySelector('#capabilityHub');
const selectedTools = new Set(['spark']);
let currentMode = 'multi';
let toastTimer;
const sectionTitles = {
  home: '新しいチャット',
  research: 'トレンド調査',
  dev: '開発スタジオ',
  api: '無料AI APIラボ',
  automation: '自動化フロー',
  integrations: '連携・出力',
  library: 'マイライブラリ',
};

const toolNames = {
  spark: 'Spark AI',
  research: 'リサーチャー',
  writer: 'ライター',
  analyst: 'アナリスト',
};

const modeCopy = {
  multi: '複数のAIが協力して、最適な答えを見つけます',
  search: 'ウェブ上の情報を調べ、出典と一緒にまとめます',
  create: 'アイデアや文章を、すぐ使える形に仕上げます',
};

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastElement.classList.remove('show'), 2500);
}

function setActiveSection(section) {
  const isHome = section === 'home';
  const hasConversation = conversation.children.length > 0;
  welcomeBlock.classList.toggle('hidden', !isHome || hasConversation);
  document.querySelector('#composerWrap').classList.toggle('hidden', !isHome);
  suggestions.classList.toggle('hidden', !isHome || hasConversation);
  capabilityHub.classList.toggle('hidden', !isHome || hasConversation);
  conversation.classList.toggle('hidden', !isHome || !hasConversation);
  moduleView.classList.toggle('hidden', isHome);
  document.querySelector('#breadcrumbTitle').textContent = sectionTitles[section] || sectionTitles.home;
  document.querySelectorAll('.nav-item[data-nav]').forEach((item) => item.classList.toggle('active', item.dataset.nav === section));
  previewPanel.classList.add('hidden');
  if (isHome) return;
  moduleView.innerHTML = renderModule(section);
  bindModuleEvents(section, {
    showToast,
    usePrompt: {
      submit: (text, mode = 'multi') => {
        setMode(mode);
        setActiveSection('home');
        input.value = text;
        submitPrompt();
      },
      fill: (text, mode = 'multi') => {
        setMode(mode);
        setActiveSection('home');
        input.value = text;
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      },
      openModule: (target) => setActiveSection(target),
    },
  });
}

function updateToolPicker() {
  const names = [...selectedTools].map((tool) => toolNames[tool]);
  document.querySelector('#toolPickerLabel').textContent = names.length === 1 ? names[0] : `${names.length}つのAIツール`;
  toolPicker.querySelector('.tool-picker-icon').textContent = names.length > 1 ? '✦' : '✧';
}

function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    const isActive = tab.dataset.mode === mode;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
  modeHint.textContent = modeCopy[mode];
  if (mode === 'search') {
    document.querySelector('#webToggle').classList.add('enabled');
  } else if (mode === 'multi') {
    document.querySelector('#webToggle').classList.remove('enabled');
  }
}

function createMessage(role, text) {
  const article = document.createElement('article');
  article.className = `message ${role === 'user' ? 'user-message' : 'assistant-message'}`;
  const avatar = document.createElement('span');
  avatar.className = 'message-avatar';
  avatar.textContent = role === 'user' ? 'Y' : '✦';
  const body = document.createElement('div');
  body.className = 'message-body';
  const label = document.createElement('div');
  label.className = 'message-label';
  label.textContent = role === 'user' ? 'あなた' : 'SparkDesk AI · デモ';
  const content = document.createElement('div');
  content.className = 'message-text';
  content.textContent = text;
  body.append(label, content);
  article.append(avatar, body);
  conversation.append(article);
  return article;
}

function makeResponse(prompt) {
  const isQuestion = /[?？]|とは|何|どう|教えて|調べ|比較|トレンド|最新/.test(prompt);
  if (currentMode === 'search' || document.querySelector('#webToggle').classList.contains('enabled')) {
    return `「${prompt}」について、要点を3つに整理しました。\n\n1. まず全体像と背景を押さえる\n2. 信頼できる情報源を複数照合する\n3. 実際の目的に合わせて次のアクションを決める\n\nデモ画面のため、実際のウェブ検索は行っていません。回答の構成イメージとしてご覧ください。`;
  }
  if (currentMode === 'create') {
    return `「${prompt}」をもとに、たたき台を作成しました。\n\nまず伝えたいことをひとつに絞り、読み手にとっての価値が自然に伝わる構成にしています。プレビューから文章を直接編集したり、テキストとして書き出したりできます。\n\nこれはデモ用のサンプルです。`;
  }
  if (isQuestion) {
    return `「${prompt}」を考えるときは、全体像・具体例・次の一歩の順に整理すると、判断しやすくなります。\n\n複数の視点を組み合わせることで、いま分かっていることと、さらに確かめたいことを分けて考えられます。右側のプレビューに、要点をまとめたアウトプットを用意しました。\n\nこれはSparkDeskのデモ応答です。実際のAI生成や外部検索は接続されていません。`;
  }
  return `「${prompt}」について、まずは使いやすいたたき台を用意しました。\n\n目的と読み手に合わせて要点を並べ、次に手を動かしやすい形にまとめています。プレビューの「編集する」から直接調整してください。\n\nこれはSparkDeskのデモ応答です。実際のAI生成は接続されていません。`;
}

function makeDocument(prompt) {
  const plainPrompt = prompt.replace(/[\s。！？!?]+$/g, '');
  const short = [...plainPrompt].slice(0, 30).join('') || 'アイデアを形にする';
  document.querySelector('#previewHeading').textContent = `${short}｜ブリーフ`;
  document.querySelector('#documentTitle').textContent = `${short}を、\nわかりやすく整理する`;
  document.querySelector('#documentIntro').textContent = `「${plainPrompt}」というテーマについて、伝えたいことを簡潔にまとめました。目的に合わせて、プレビュー内のテキストを自由に編集できます。`;
  previewPanel.classList.remove('hidden');
  document.querySelectorAll('.preview-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.previewTab === 'document'));
  document.querySelector('#documentSheet').classList.remove('hidden');
  document.querySelector('#sourcesView').classList.add('hidden');
  document.querySelector('#editHint').classList.add('hidden');
  document.querySelector('#documentSheet').contentEditable = 'false';
  document.querySelector('#documentSheet').classList.remove('editing');
}

function addAnswerActions() {
  const lastMessage = conversation.querySelector('.assistant-message:last-child .message-body');
  const actions = document.createElement('div');
  actions.className = 'answer-actions';
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.textContent = '▤  プレビューを見る';
  preview.addEventListener('click', () => previewPanel.classList.remove('hidden'));
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = '▣  回答をコピー';
  copy.addEventListener('click', async () => {
    const answer = lastMessage.querySelector('.message-text')?.textContent || '';
    await copyText(answer);
  });
  actions.append(preview, copy);
  lastMessage.append(actions);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('クリップボードにコピーしました');
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
    showToast('クリップボードにコピーしました');
  }
}

function submitPrompt() {
  const prompt = input.value.trim();
  if (!prompt || sendButton.disabled) {
    if (!prompt) input.focus();
    return;
  }
  welcomeBlock.classList.add('hidden');
  suggestions.classList.add('hidden');
  capabilityHub.classList.add('hidden');
  conversation.classList.remove('hidden');
  createMessage('user', prompt);
  input.value = '';
  input.style.height = 'auto';
  sendButton.disabled = true;
  const thinking = document.createElement('div');
  thinking.className = 'thinking-row';
  thinking.innerHTML = '<span class="thinking-dots"><i></i><i></i><i></i></span> 回答をまとめています';
  conversation.append(thinking);
  conversation.scrollIntoView({ behavior: 'smooth', block: 'end' });
  window.setTimeout(() => {
    thinking.remove();
    createMessage('assistant', makeResponse(prompt));
    makeDocument(prompt);
    addAnswerActions();
    sendButton.disabled = false;
    showToast('デモ用アウトプットを作成しました');
    conversation.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, 750);
}

// Composer: modes, tool selection, suggested prompts and keyboard submission.
document.querySelectorAll('.mode-tab').forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
toolPicker.addEventListener('click', () => {
  const willOpen = toolMenu.classList.contains('hidden');
  toolMenu.classList.toggle('hidden', !willOpen);
  toolPicker.setAttribute('aria-expanded', String(willOpen));
});
toolMenu.querySelectorAll('[data-tool]').forEach((button) => button.addEventListener('click', () => {
  const tool = button.dataset.tool;
  if (selectedTools.has(tool)) {
    if (selectedTools.size === 1) {
      showToast('AIツールは1つ以上選択してください');
      return;
    }
    selectedTools.delete(tool);
  } else {
    selectedTools.add(tool);
  }
  button.setAttribute('aria-checked', String(selectedTools.has(tool)));
  updateToolPicker();
}));
document.addEventListener('click', (event) => {
  if (!toolMenu.contains(event.target) && !toolPicker.contains(event.target)) {
    toolMenu.classList.add('hidden');
    toolPicker.setAttribute('aria-expanded', 'false');
  }
});
document.querySelectorAll('.suggestion-card').forEach((card) => card.addEventListener('click', () => {
  input.value = card.dataset.prompt;
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}));
document.querySelector('#webToggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  button.classList.toggle('enabled');
  showToast(button.classList.contains('enabled') ? 'ウェブ検索モードをオンにしました' : 'ウェブ検索モードをオフにしました');
});
sendButton.addEventListener('click', submitPrompt);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    submitPrompt();
  }
});
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = `${Math.min(input.scrollHeight, 220)}px`;
});

// Preview tabs, editing, copy and text export.
document.querySelectorAll('.preview-tab').forEach((tab) => tab.addEventListener('click', () => {
  const showSources = tab.dataset.previewTab === 'sources';
  document.querySelectorAll('.preview-tab').forEach((item) => item.classList.toggle('active', item === tab));
  document.querySelector('#documentSheet').classList.toggle('hidden', showSources);
  document.querySelector('#sourcesView').classList.toggle('hidden', !showSources);
}));
document.querySelector('#closePreview').addEventListener('click', () => previewPanel.classList.add('hidden'));
document.querySelector('#editDocument').addEventListener('click', () => {
  const sheet = document.querySelector('#documentSheet');
  sheet.contentEditable = 'true';
  sheet.classList.add('editing');
  document.querySelector('#editHint').classList.remove('hidden');
  sheet.focus();
  showToast('プレビュー内のテキストを編集できます');
});
document.querySelector('#doneEditing').addEventListener('click', () => {
  const sheet = document.querySelector('#documentSheet');
  sheet.contentEditable = 'false';
  sheet.classList.remove('editing');
  document.querySelector('#editHint').classList.add('hidden');
  showToast('変更をプレビューに保存しました');
});
document.querySelector('#copyDocument').addEventListener('click', () => {
  const sheet = document.querySelector('#documentSheet');
  copyText(sheet.innerText.replace(/\n{3,}/g, '\n\n'));
});
document.querySelector('#exportDocument').addEventListener('click', () => {
  const sheet = document.querySelector('#documentSheet');
  const blob = new Blob([sheet.innerText.replace(/\n{3,}/g, '\n\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'sparkdesk-output.txt';
  anchor.click();
  URL.revokeObjectURL(url);
  showToast('テキストファイルを書き出しました');
});

// Navigation and sample history controls.
document.querySelector('#newChatButton').addEventListener('click', () => {
  setActiveSection('home');
  welcomeBlock.classList.remove('hidden');
  suggestions.classList.remove('hidden');
  capabilityHub.classList.remove('hidden');
  conversation.replaceChildren();
  conversation.classList.add('hidden');
  previewPanel.classList.add('hidden');
  input.value = '';
  input.focus();
  showToast('新しいチャットを始めましょう');
});
document.querySelectorAll('.history-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelectorAll('.history-item').forEach((row) => row.classList.remove('selected'));
  item.classList.add('selected');
  showToast(`「${item.textContent.trim()}」を選択しました`);
}));
document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => {
  setActiveSection(item.dataset.nav);
  if (item.dataset.nav === 'home') setMode('multi');
  if (item.dataset.nav === 'research') setMode('search');
  showToast(sectionTitles[item.dataset.nav] || item.textContent.trim());
}));
document.querySelectorAll('.capability-card').forEach((button) => button.addEventListener('click', () => setActiveSection(button.dataset.openModule)));
document.querySelector('#explorePlans').addEventListener('click', () => showToast('プラン情報はデモではご利用いただけません'));
document.querySelector('#attachButton').addEventListener('click', () => showToast('ファイル添付はデモではご利用いただけません'));
document.querySelectorAll('.icon-button, .quiet-icon:not(#closePreview), .small-avatar').forEach((button) => button.addEventListener('click', () => showToast('SparkDeskへようこそ')));
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    input.focus();
  }
});

const codeStorageKey = 'sparkdesk.playground.v1';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function header(eyebrow, title, description, badge = 'ローカル機能') {
  return `<div class="module-page-header"><div><span class="module-overline">${eyebrow}</span><h1>${title}</h1><p>${description}</p></div><span class="module-status"><i></i>${badge}</span></div>`;
}

function renderCreatorStudio() {
  return `${header('CREATOR STUDIO · V0', '配信から、次の投稿まで。', '配信企画、見どころメモ、クリップ用の文章をひとつの作業台で準備します。', 'ローカル作業')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>このv0は配信サイトへ接続せず、動画をAIへアップロードしません。</strong> 配信VODの解析・自動クリップ・AI動画生成には、対応するサービス連携と利用者の同意が必要です。見どころを手動で記録し、既存AIチャットへテキストの依頼を渡せます。</p></div>
    <section class="creator-intro panel-card"><div><span class="panel-kicker">STREAM → SHORTS → STORY</span><h2>配信を、再利用できるコンテンツへ。</h2><p>配信タイトルやゲーム名、見どころを整理して、次の企画やクリップ作業につなげます。</p></div><div class="creator-step-row"><span>01 配信を整理</span><i>→</i><span>02 見どころを記録</span><i>→</i><span>03 投稿案を作る</span></div></section>
    <div class="creator-grid"><section class="creator-card panel-card"><span class="panel-kicker">STREAM BRIEF</span><h2>配信企画・振り返り</h2><label class="field-label" for="creatorTopic">配信テーマ</label><input id="creatorTopic" maxlength="140" placeholder="例：新作ゲーム初見、参加型イベント"><label class="field-label" for="creatorPlatform">配信プラットフォーム</label><select id="creatorPlatform"><option>Twitch</option><option>YouTube Live</option><option>その他</option></select><label class="field-label" for="creatorGoal">今回の目標</label><select id="creatorGoal"><option>視聴者との交流を増やす</option><option>新しい視聴者に見つけてもらう</option><option>クリップ・Shortsを作る</option><option>配信を安定させる</option></select><button class="module-primary" id="creatorPlanPrompt" type="button">AIに企画を相談 →</button></section>
    <section class="creator-card panel-card"><span class="panel-kicker">HIGHLIGHT LOG · LOCAL</span><h2>見どころを記録</h2><p class="creator-note">記録はこのブラウザーだけに保存。配信の自動取得・映像解析はしません。</p><div class="creator-highlight-row"><label class="field-label" for="highlightTime">時間（例 12:34）</label><input id="highlightTime" inputmode="numeric" maxlength="8" placeholder="00:00"><button class="module-secondary" id="addHighlight" type="button">＋ 見どころ追加</button></div><label class="field-label" for="highlightNote">何が起きた？</label><input id="highlightNote" maxlength="160" placeholder="例：逆転勝利、面白いリアクション"><div id="creatorHighlights" class="creator-highlight-list" aria-live="polite"></div><div class="creator-utility-row"><button class="module-secondary" id="exportHighlights" type="button">見どころCSVを保存</button><button class="module-secondary" id="clearHighlights" type="button">一覧を消去</button></div></section>
    <section class="creator-card panel-card creator-deliverables"><span class="panel-kicker">AI CREATOR TOOLS</span><h2>配信素材を、投稿・制作物へ。</h2><div class="creator-tool-grid"><button type="button" data-creator-prompt="次の配信から切り抜き候補を3つ考えてください。配信内容の入力が必要な場合は確認し、事実を作らず候補ごとに冒頭フック、想定尺、縦動画向けタイトル、字幕の方向性を提案してください。"><strong>クリップ企画</strong><small>候補・フック・タイトル案</small><span>依頼文を作る →</span></button><button type="button" data-creator-prompt="配信後の振り返りレポートを作るテンプレートを作成してください。視聴数などの実データがなければ数値を捏造せず、入力欄として示してください。"><strong>配信レポート</strong><small>振り返り・改善メモ</small><span>依頼文を作る →</span></button><button type="button" data-creator-prompt="この配信企画を5枚のスライド構成にしてください。1)テーマと視聴者 2)進行 3)参加ポイント 4)クリップ候補 5)次回改善。確認できない実績数値は使わないでください。"><strong>企画スライド</strong><small>AI Slides風の構成案</small><span>依頼文を作る →</span></button></div></section></div>`;
}

function renderBrowser() {
  return `${header('BROWSER · SEARCH', 'いつものWebを、ここから。', '標準の検索サイトやHTTPSページを開きます。結果は通常のブラウザーで表示され、学校ネットワークの制限を回避しません。')}
    <div class="module-callout"><span>i</span><p><strong>学校のiPadでの利用可否は管理設定次第です。</strong> ブロックされた場合は学校の管理者に許可を相談してください。プロキシ・VPN・フィルター回避は行いません。</p></div>
    <section class="browser-card panel-card"><div class="browser-card-heading"><span class="panel-kicker">WEB SEARCH</span><h2>検索キーワード</h2></div><form id="browserSearchForm" class="browser-search-form"><label class="visually-hidden" for="browserQuery">検索語句</label><input id="browserQuery" type="search" required placeholder="調べたい言葉を入力"/><label class="visually-hidden" for="searchProvider">検索サービス</label><select id="searchProvider"><option value="https://www.google.com/search?q=">Google</option><option value="https://www.bing.com/search?q=">Bing</option><option value="https://duckduckgo.com/?q=">DuckDuckGo</option></select><button class="module-primary" type="submit">検索を開く ↗</button></form><p class="browser-helper">選んだ検索サービスへ直接移動します。利用できない場合は端末・学校の管理者に確認してください。</p></section>
    <section class="browser-card panel-card"><div class="browser-card-heading"><span class="panel-kicker">OPEN A WEBSITE</span><h2>HTTPSページを開く</h2></div><form id="openSiteForm" class="browser-search-form"><label class="visually-hidden" for="websiteUrl">開くWebサイトのURL</label><input id="websiteUrl" type="url" inputmode="url" placeholder="https://example.com"/><button class="module-secondary" type="submit">外部ブラウザーで開く ↗</button></form><div class="browser-shortcuts"><a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">YouTube <span>↗</span></a><a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a><a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer">MDN <span>↗</span></a></div></section>
    <div class="external-approval"><span>◈</span><p><strong>検索語句は選択した検索サービスへ送られます。</strong> 学校の端末・ネットワークの利用規則に従ってください。</p></div>`;
}

function renderMeeting() {
  return `${header('MEETING LOBBY · WEBRTC', '人と話す場所へつなぐ。', 'Zoom、Google Meet、Teams、Jitsiなどの会議リンクを開くロビーです。会議の作成・認証・録画は各サービス側で行います。')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>このアプリは会議室をホストしません。</strong> 既存の会議招待URLを入力して外部サービスを開きます。会議URLを知っている人が参加できる設定もあるため、共有先を確認してください。</p></div>
    <section class="meeting-card panel-card"><div class="meeting-icon" aria-hidden="true">◉</div><span class="panel-kicker">JOIN A MEETING</span><h2>会議リンクを入力</h2><p>主催者から受け取ったHTTPSの招待リンクを貼り付けてください。</p><form id="meetingForm"><label class="field-label" for="meetingUrl">会議URL</label><input id="meetingUrl" type="url" inputmode="url" placeholder="https://meet.google.com/..." required/><div class="meeting-form-actions"><button class="module-primary" type="submit">会議を開く ↗</button><button class="module-secondary" id="copyMeetingLink" type="button">リンクをコピー</button></div></form><div class="meeting-provider-list"><span>対応例</span><span>Zoom</span><span>Google Meet</span><span>Microsoft Teams</span><span>Jitsi</span></div></section>
    <div class="meeting-requirements"><h2>会議をSparkDeskに直接統合する場合</h2><p>LiveKitやJitsi等の会議基盤、認証済みのルームトークン、マイク／カメラ権限、管理者設定が必要です。録画・文字起こし・AI議事録は参加者の同意を得てから有効にします。</p><button class="module-secondary" type="button" data-open-api-settings>外部連携の要件を見る</button></div>`;
}

function renderVideo() {
  return `${header('VIDEO DESK · LOCAL MEDIA', '動画を見て、編集範囲を決める。', '動画をこの端末内でプレビューし、トリム範囲と字幕を準備します。ファイルを外部に送信しません。')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>動画クリップは対応ブラウザーで無音のWebMまたはMP4に書き出せます。</strong> 端末のMediaRecorder対応状況で使えない場合があります。書き出し動画に元の音声は含まれず、字幕は別ファイルです。</p></div>
    <section class="video-workbench panel-card"><div class="video-toolbar"><div><span class="panel-kicker">LOCAL VIDEO</span><strong id="videoFileName">動画を選択してください</strong></div><label class="module-primary video-file-button" for="videoFileInput">動画を選ぶ<input id="videoFileInput" type="file" accept="video/*"/></label></div><div class="video-stage" id="videoStage"><video id="localVideo" controls playsinline preload="metadata" aria-label="選択した動画のプレビュー"></video><p id="videoEmpty">動画はこのブラウザー内でプレビューされます。</p></div><div class="video-edit-controls"><div class="video-time-row"><label>開始 (秒)<input id="clipStart" type="number" min="0" step="0.1" value="0"/></label><button class="module-secondary" id="setClipStart" type="button">現在位置を開始に</button><label>終了 (秒)<input id="clipEnd" type="number" min="0" step="0.1" value="0"/></label><button class="module-secondary" id="setClipEnd" type="button">現在位置を終了に</button></div><div class="video-edit-actions"><button class="module-primary" id="previewClip" type="button" disabled>選択範囲を再生</button><button class="module-secondary" id="exportClip" type="button" disabled>無音クリップを書き出す</button><span id="clipStatus" role="status">ファイル未選択</span></div></div></section>
    <section class="caption-card panel-card"><div><span class="panel-kicker">CAPTIONS · WEBVTT</span><h2>字幕テキスト</h2><p>テキストは字幕ファイルとしてダウンロードできます。動画への焼き込みは行いません。</p></div><label class="visually-hidden" for="captionText">字幕の本文</label><textarea id="captionText" rows="3" placeholder="字幕テキストを入力"></textarea><button class="module-secondary" id="downloadVtt" type="button">VTT字幕を保存</button></section>`;
}

function renderPlayground() {
  return `${header('CODE PLAYGROUND · LOCAL PREVIEW', '書いて、すぐ試す。', 'HTML・CSS・JavaScriptを編集し、ネットワークを制限したiframeでプレビューします。コードはこのブラウザーに保存できます。')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>任意コードの実行にはリスクがあります。</strong> プレビューは別オリジン相当のsandboxに置き、外部通信を無効化します。ダウンロードしたHTMLはiframe sandboxの外で開かれるため、CSPを付けても完全な隔離ではありません。信頼できないコードは実行・開かないでください。</p></div>
    <div class="game-starter-card panel-card"><div><span class="panel-kicker">GAME BUILDER · HTML5 CANVAS</span><strong>ミニゲーム制作を始める</strong><p>Canvasを使った2Dの回避ゲーム雛形。キーボードとタッチで遊べるコードをエディターに読み込みます。</p></div><button class="module-secondary" id="loadGameStarter" type="button">ゲーム雛形を読み込む</button></div>
    <div class="playground-layout"><section class="playground-editor panel-card"><div class="playground-toolbar"><div class="playground-tabs" role="tablist" aria-label="コードの種類"><button class="playground-tab active" type="button" role="tab" aria-selected="true" data-code-tab="html">HTML</button><button class="playground-tab" type="button" role="tab" aria-selected="false" data-code-tab="css">CSS</button><button class="playground-tab" type="button" role="tab" aria-selected="false" data-code-tab="js">JavaScript</button></div><button class="module-secondary" id="runPlayground" type="button">▶ 実行</button></div><label class="visually-hidden" id="codeEditorLabel" for="playgroundHtml">HTMLコード</label><textarea class="playground-code" id="playgroundHtml" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HTMLコード"></textarea><textarea class="playground-code hidden" id="playgroundCss" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="CSSコード"></textarea><textarea class="playground-code hidden" id="playgroundJs" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="JavaScriptコード"></textarea><div class="playground-actions"><button class="module-secondary" id="savePlayground" type="button">このブラウザーに保存</button><button class="module-secondary" id="copyPlayground" type="button">コードをコピー</button><button class="module-secondary" id="downloadPlayground" type="button">HTMLを保存</button></div></section><section class="playground-preview panel-card"><div class="playground-preview-heading"><div><span class="panel-kicker">SANDBOX PREVIEW</span><strong>実行結果</strong></div><span class="sandbox-badge">ネットワーク制限</span></div><iframe id="playgroundFrame" title="サンドボックス内のコードプレビュー" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></section></div>`;
}

export function renderAdvancedModule(section) {
  if (section === 'creator') return renderCreatorStudio();
  if (section === 'browser') return renderBrowser();
  if (section === 'meeting') return renderMeeting();
  if (section === 'video') return renderVideo();
  if (section === 'playground') return renderPlayground();
  return '';
}

function downloadFile(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
  }
}

function openExternal(url, showToast) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  showToast('外部ページを新しいタブで開きます。利用できない場合はポップアップ設定を確認してください');
}

function bindCreatorStudio(showToast, usePrompt) {
  const storageKey = 'sparkdesk.creator-highlights.v1';
  const rows = document.querySelector('#creatorHighlights');
  let highlights = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) highlights = saved.filter((item) => item && typeof item.time === 'string' && typeof item.note === 'string').slice(0, 100);
  } catch { /* A damaged local list is treated as empty. */ }
  const render = () => {
    rows.replaceChildren();
    if (!highlights.length) {
      const empty = document.createElement('p'); empty.className = 'creator-empty'; empty.textContent = '見どころはまだありません。時間とメモを入力して追加できます。'; rows.append(empty); return;
    }
    highlights.forEach((item, index) => {
      const row = document.createElement('div'); row.className = 'creator-highlight-item';
      const time = document.createElement('time'); time.textContent = item.time;
      const note = document.createElement('span'); note.textContent = item.note;
      const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '削除'; remove.setAttribute('aria-label', `${item.time}の見どころを削除`);
      remove.addEventListener('click', () => { highlights.splice(index, 1); save(); });
      row.append(time, note, remove); rows.append(row);
    });
  };
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(highlights)); render(); }
    catch { showToast('保存できませんでした。ブラウザーの保存容量・設定を確認してください'); }
  };
  render();
  document.querySelector('#addHighlight').addEventListener('click', () => {
    const timeInput = document.querySelector('#highlightTime');
    const noteInput = document.querySelector('#highlightNote');
    const time = timeInput.value.trim(); const note = noteInput.value.trim();
    if (!/^\d{1,3}:[0-5]\d$/.test(time)) { showToast('時間は「分:秒」（例 12:34）で入力してください'); timeInput.focus(); return; }
    if (!note) { showToast('見どころの内容を入力してください'); noteInput.focus(); return; }
    if (highlights.length >= 100) { showToast('ローカル保存できる見どころは100件までです'); return; }
    highlights.push({ time, note }); highlights.sort((a, b) => { const seconds = (value) => value.split(':').reduce((n, part) => n * 60 + Number(part), 0); return seconds(a.time) - seconds(b.time); });
    save(); timeInput.value = ''; noteInput.value = ''; showToast('見どころをこのブラウザーに保存しました');
  });
  document.querySelector('#clearHighlights').addEventListener('click', () => {
    if (!highlights.length || !window.confirm('このブラウザーに保存された見どころ一覧を削除しますか？')) return;
    highlights = []; save(); showToast('見どころ一覧を削除しました');
  });
  document.querySelector('#exportHighlights').addEventListener('click', () => {
    if (!highlights.length) { showToast('先に見どころを追加してください'); return; }
    const quote = (value) => `"${String(value).replace(/"/g, '""')}"`;
    const csv = '\ufeff時間,メモ\r\n' + highlights.map((item) => `${quote(item.time)},${quote(item.note)}`).join('\r\n');
    downloadFile('sparkdesk-highlights.csv', csv, 'text/csv;charset=utf-8');
  });
  const makeBrief = () => {
    const topic = document.querySelector('#creatorTopic').value.trim() || '未指定';
    const platform = document.querySelector('#creatorPlatform').value;
    const goal = document.querySelector('#creatorGoal').value;
    const items = highlights.map((item) => `- ${item.time}: ${item.note}`).join('\n') || '（まだ記録なし）';
    return `配信企画を一緒に考えてください。\nテーマ: ${topic}\nプラットフォーム: ${platform}\n目標: ${goal}\n見どころメモ（利用者入力）:\n${items}\nクリップ候補は内容を創作せず、冒頭フック、縦型動画用タイトル、字幕・投稿文の案を提案してください。動画そのものの解析や書き出しはこのチャットでは利用できないため、必要な入力を質問してください。`;
  };
  document.querySelector('#creatorPlanPrompt').addEventListener('click', () => usePrompt.fill(makeBrief()));
  document.querySelectorAll('[data-creator-prompt]').forEach((button) => button.addEventListener('click', () => {
    const context = makeBrief(); usePrompt.fill(`${button.dataset.creatorPrompt}\n\n配信情報:\n${context}`);
  }));
}

function bindBrowser(showToast) {
  document.querySelector('#browserSearchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.querySelector('#browserQuery').value.trim();
    const base = document.querySelector('#searchProvider').value;
    if (!query) return;
    openExternal(`${base}${encodeURIComponent(query)}`, showToast);
  });
  document.querySelector('#openSiteForm').addEventListener('submit', (event) => {
    event.preventDefault();
    let url;
    try { url = new URL(document.querySelector('#websiteUrl').value.trim()); } catch { showToast('有効なHTTPS URLを入力してください'); return; }
    if (url.protocol !== 'https:') { showToast('HTTPSのWebサイトのみ開けます'); return; }
    openExternal(url.href, showToast);
  });
}

function bindMeeting(showToast) {
  const urlInput = document.querySelector('#meetingUrl');
  document.querySelector('#meetingForm').addEventListener('submit', (event) => {
    event.preventDefault();
    let url;
    try { url = new URL(urlInput.value.trim()); } catch { showToast('会議のHTTPS招待URLを入力してください'); return; }
    if (url.protocol !== 'https:') { showToast('HTTPSの会議リンクのみ開けます'); return; }
    if (!window.confirm(`この会議リンクを開きますか？\n接続先ホスト: ${url.host}\nリンクを持つ人が参加できる設定もあります。参加権限を確認してください。`)) return;
    openExternal(url.href, showToast);
  });
  document.querySelector('#copyMeetingLink').addEventListener('click', async () => {
    if (!urlInput.value.trim()) { showToast('先に会議リンクを入力してください'); return; }
    await copyText(urlInput.value.trim());
    showToast('会議リンクをコピーしました');
  });
  document.querySelector('[data-open-api-settings]').addEventListener('click', () => {
    document.querySelector('#apiDialog').showModal();
  });
}

function bindVideo(showToast) {
  const fileInput = document.querySelector('#videoFileInput');
  const video = document.querySelector('#localVideo');
  const empty = document.querySelector('#videoEmpty');
  const startInput = document.querySelector('#clipStart');
  const endInput = document.querySelector('#clipEnd');
  const playButton = document.querySelector('#previewClip');
  const exportButton = document.querySelector('#exportClip');
  const status = document.querySelector('#clipStatus');
  let videoUrl = '';
  let clipLoop = false;
  let metadataReady = false;
  let exportInProgress = false;
  let activeRecorder = null;
  let drawFrame = 0;
  video.controls = false;
  const rangeButtons = [document.querySelector('#setClipStart'), document.querySelector('#setClipEnd')];
  const vttButton = document.querySelector('#downloadVtt');
  const exportMimeType = () => {
    if (!window.MediaRecorder || typeof HTMLCanvasElement.prototype.captureStream !== 'function') return '';
    return ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']
      .find((type) => { try { return MediaRecorder.isTypeSupported(type); } catch { return false; } }) || '';
  };
  const setControlsEnabled = (enabled) => {
    startInput.disabled = !enabled;
    endInput.disabled = !enabled;
    rangeButtons.forEach((button) => { button.disabled = !enabled; });
    playButton.disabled = !enabled;
    vttButton.disabled = !enabled;
    exportButton.disabled = !enabled || !validRange() || !exportMimeType() || exportInProgress;
  };
  const validRange = () => metadataReady && Number.isFinite(video.duration) && video.duration > 0
    && Number.isFinite(startInput.valueAsNumber) && Number.isFinite(endInput.valueAsNumber)
    && startInput.valueAsNumber >= 0 && startInput.valueAsNumber < endInput.valueAsNumber
    && endInput.valueAsNumber <= video.duration;
  const updateRangeState = () => {
    const valid = validRange();
    playButton.disabled = !valid;
    vttButton.disabled = !valid;
    exportButton.disabled = !valid || !exportMimeType() || exportInProgress;
    if (metadataReady) status.textContent = valid
      ? `動画の長さ ${video.duration.toFixed(1)} 秒 · トリム範囲を確認済み · ローカルのみ${exportMimeType() ? '' : ' · このブラウザーでは動画書き出し非対応'}`
      : '開始・終了を確認してください（0 ≤ 開始 < 終了 ≤ 動画の長さ）';
  };
  fileInput.addEventListener('change', () => {
    clipLoop = false;
    video.pause();
    video.removeAttribute('src');
    video.load();
    metadataReady = false;
    setControlsEnabled(false);
    startInput.value = '0';
    endInput.value = '0';
    startInput.removeAttribute('max');
    endInput.removeAttribute('max');
    status.textContent = 'ファイル未選択';
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = '';
    const file = fileInput.files?.[0];
    if (!file) return;
    videoUrl = URL.createObjectURL(file);
    video.src = videoUrl;
    video.load();
    document.querySelector('#videoFileName').textContent = file.name;
    empty.classList.add('hidden');
    status.textContent = 'メタデータを読み込み中';
  });
  video.addEventListener('loadedmetadata', () => {
    if (!Number.isFinite(video.duration) || video.duration <= 0) {
      metadataReady = false;
      status.textContent = '無効な動画形式または長さです。別の動画ファイルを選んでください';
      return;
    }
    metadataReady = true;
    startInput.max = String(video.duration);
    endInput.max = String(video.duration);
    endInput.value = String(video.duration);
    setControlsEnabled(true);
    updateRangeState();
  });
  video.addEventListener('error', () => {
    metadataReady = false;
    clipLoop = false;
    setControlsEnabled(false);
    status.textContent = '動画を読み込めませんでした。形式またはファイルを確認してください';
  });
  startInput.addEventListener('input', updateRangeState);
  endInput.addEventListener('input', updateRangeState);
  const setTime = (input, value) => {
    const numeric = Number(value);
    if (!metadataReady || !Number.isFinite(numeric) || !Number.isFinite(video.duration)) return;
    input.value = String(Math.max(0, Math.min(video.duration, numeric)));
    updateRangeState();
  };
  document.querySelector('#setClipStart').addEventListener('click', () => {
    if (!metadataReady) return;
    setTime(startInput, video.currentTime);
    if (Number(startInput.value) >= Number(endInput.value)) setTime(endInput, video.duration);
    showToast('トリム開始位置を設定しました');
  });
  document.querySelector('#setClipEnd').addEventListener('click', () => {
    if (!metadataReady) return;
    setTime(endInput, video.currentTime);
    if (Number(endInput.value) <= Number(startInput.value)) setTime(startInput, 0);
    showToast('トリム終了位置を設定しました');
  });
  playButton.addEventListener('click', async () => {
    const start = Number(startInput.value);
    const end = Number(endInput.value);
    if (!validRange()) { showToast('有効な動画と範囲（0 ≤ 開始 < 終了 ≤ 動画の長さ）を設定してください'); return; }
    clipLoop = true;
    video.currentTime = start;
    try { await video.play(); status.textContent = `選択範囲 ${start.toFixed(1)}–${end.toFixed(1)} 秒を再生中`; }
    catch { clipLoop = false; showToast('この動画を再生できませんでした'); }
  });
  video.addEventListener('timeupdate', () => {
    if ((clipLoop || exportInProgress) && (!validRange() || video.currentTime >= Number(endInput.value))) {
      video.pause();
      clipLoop = false;
      if (exportInProgress && activeRecorder?.state === 'recording') activeRecorder.stop();
      if (metadataReady) status.textContent = '選択範囲のプレビューが終了しました';
    }
  });
  exportButton.addEventListener('click', async () => {
    const start = Number(startInput.value);
    const end = Number(endInput.value);
    const mimeType = exportMimeType();
    if (!validRange()) { showToast('有効な動画と範囲を設定してください'); return; }
    if (!mimeType) { showToast('このブラウザーは動画クリップ書き出しに対応していません。プレビューとVTT字幕をご利用ください'); return; }
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1920 / video.videoWidth);
    canvas.width = Math.max(2, Math.floor(video.videoWidth * scale));
    canvas.height = Math.max(2, Math.floor(video.videoHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) { showToast('動画の描画を初期化できませんでした'); return; }
    exportButton.disabled = true;
    fileInput.disabled = true;
    setControlsEnabled(false);
    status.textContent = '選択範囲を無音動画として記録しています…';
    exportInProgress = true;
    try {
      if (Math.abs(video.currentTime - start) > 0.03) {
        await new Promise((resolve, reject) => {
          const onSeeked = () => { cleanup(); resolve(); };
          const onError = () => { cleanup(); reject(new Error('開始位置へ移動できませんでした')); };
          const cleanup = () => { video.removeEventListener('seeked', onSeeked); video.removeEventListener('error', onError); };
          video.addEventListener('seeked', onSeeked, { once: true });
          video.addEventListener('error', onError, { once: true });
          video.currentTime = start;
        });
      }
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const stream = canvas.captureStream(30);
      activeRecorder = new MediaRecorder(stream, { mimeType });
      const chunks = [];
      const stopped = new Promise((resolve, reject) => {
        activeRecorder.addEventListener('dataavailable', (event) => { if (event.data?.size) chunks.push(event.data); });
        activeRecorder.addEventListener('error', () => reject(new Error('動画記録に失敗しました')));
        activeRecorder.addEventListener('stop', resolve, { once: true });
      });
      activeRecorder.start(250);
      const draw = () => {
        if (!exportInProgress) return;
        try { context.drawImage(video, 0, 0, canvas.width, canvas.height); } catch { /* frame can be temporarily unavailable */ }
        drawFrame = requestAnimationFrame(draw);
      };
      draw();
      video.currentTime = start;
      await video.play();
      await stopped;
      const blob = new Blob(chunks, { type: activeRecorder.mimeType || mimeType });
      if (!blob.size) throw new Error('書き出しデータが空でした');
      const extension = blob.type.includes('mp4') ? 'mp4' : 'webm';
      downloadFile(`sparkdesk-clip.${extension}`, blob, blob.type);
      status.textContent = `書き出しました · ${extension.toUpperCase()} · 無音 · ${Math.max(0, end - start).toFixed(1)}秒`;
      showToast('無音動画クリップを書き出しました。元音声・字幕は含まれません');
    } catch (error) {
      status.textContent = `書き出しに失敗しました: ${error.message || 'ブラウザーの対応状況を確認してください'}`;
      showToast('動画の書き出しに失敗しました。元ファイルは変更されていません');
    } finally {
      if (drawFrame) cancelAnimationFrame(drawFrame);
      if (activeRecorder?.state === 'recording') activeRecorder.stop();
      activeRecorder?.stream?.getTracks().forEach((track) => track.stop());
      video.pause();
      exportInProgress = false;
      activeRecorder = null;
      fileInput.disabled = false;
      setControlsEnabled(metadataReady);
      updateRangeState();
    }
  });
  document.querySelector('#downloadVtt').addEventListener('click', () => {
    const text = document.querySelector('#captionText').value.trim();
    if (!text) { showToast('字幕テキストを入力してください'); return; }
    const start = Number(startInput.value);
    const end = Number(endInput.value);
    if (!validRange()) { showToast('有効な動画と範囲（0 ≤ 開始 < 終了 ≤ 動画の長さ）を設定してください'); return; }
    const stamp = (seconds) => {
      const whole = Math.floor(seconds);
      const hours = String(Math.floor(whole / 3600)).padStart(2, '0');
      const minutes = String(Math.floor((whole % 3600) / 60)).padStart(2, '0');
      const secs = String(whole % 60).padStart(2, '0');
      const millis = String(Math.floor((seconds - whole) * 1000)).padStart(3, '0');
      return `${hours}:${minutes}:${secs}.${millis}`;
    };
    downloadFile('sparkdesk-captions.vtt', `WEBVTT\n\n1\n${stamp(start)} --> ${stamp(end)}\n${text}\n`, 'text/vtt;charset=utf-8');
    showToast('VTT字幕を書き出しました（動画への焼き込みではありません）');
  });
}

function readPlayground() {
  try {
    const value = JSON.parse(localStorage.getItem(codeStorageKey) || 'null');
    if (value && typeof value.html === 'string') return value;
  } catch { /* use starter sample */ }
  return {
    html: '<main><p class="eyebrow">SPARKDESK · PLAYGROUND</p><h1>Hello, world.</h1><p>HTMLを編集して、右側のプレビューで確認できます。</p><button id="demoButton">クリックしてみる</button><p id="demoOutput" aria-live="polite"></p></main>',
    css: 'body { font: 16px system-ui, sans-serif; color: #26352c; padding: 28px; }\nmain { max-width: 540px; margin: 0 auto; }\n.eyebrow { color: #238857; letter-spacing: .12em; font-size: 12px; }\nbutton { padding: 10px 14px; border: 0; border-radius: 8px; background: #258757; color: white; }',
    js: 'document.querySelector("#demoButton").addEventListener("click", () => {\n  document.querySelector("#demoOutput").textContent = "プレビュー内のJavaScriptが動きました。";\n});',
  };
}

function bindPlayground(showToast) {
  const editors = { html: document.querySelector('#playgroundHtml'), css: document.querySelector('#playgroundCss'), js: document.querySelector('#playgroundJs') };
  const frame = document.querySelector('#playgroundFrame');
  const code = readPlayground();
  editors.html.value = code.html;
  editors.css.value = code.css || '';
  editors.js.value = code.js || '';
  document.querySelector('#loadGameStarter').addEventListener('click', () => {
    editors.html.value = '<main class="game"><header><p>SPARKDESK · MINI GAME</p><h1>星をよけろ</h1><span id="score">SCORE 0</span></header><canvas id="gameCanvas" width="720" height="420" tabindex="0" role="img" aria-label="星を避けるゲーム。左右キーまたは画面上の指の移動で操作。スペースまたはタップで再開"></canvas><p class="instructions">左右キー / タッチで移動 · 星に当たらないように！ · 終了後はスペースまたはタップで再開</p></main>';
    editors.css.value = 'body { margin: 0; background: #f2f6f0; color: #294634; font: 16px system-ui, sans-serif; }\n.game { max-width: 720px; margin: 20px auto; padding: 16px; }\nheader { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\nheader p { color: #33875b; font-size: 11px; letter-spacing: .12em; }\nh1 { margin: 4px 0; font-size: 24px; }\n#score { margin-left: auto; font: 700 14px monospace; }\ncanvas { display: block; width: 100%; height: auto; border: 1px solid #b9d0bd; border-radius: 12px; background: #10251d; touch-action: none; }\n.instructions { color: #62766a; font-size: 13px; line-height: 1.6; }';
    editors.js.value = 'const canvas = document.querySelector("#gameCanvas");\nconst ctx = canvas.getContext("2d");\nconst scoreLabel = document.querySelector("#score");\nconst player = { x: 350, y: 365, w: 34, h: 18, speed: 6 };\nconst keys = new Set();\nlet stars = [];\nlet score = 0;\nlet ended = false;\nlet frame = 0;\n\nfunction reset() { stars = []; score = 0; ended = false; player.x = 350; }\nwindow.addEventListener("keydown", event => {\n  if (["ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();\n  keys.add(event.key);\n  if (ended && event.key === " ") reset();\n});\nwindow.addEventListener("keyup", event => keys.delete(event.key));\ncanvas.addEventListener("pointermove", event => {\n  const rect = canvas.getBoundingClientRect();\n  player.x = Math.max(0, Math.min(canvas.width - player.w, (event.clientX - rect.left) * canvas.width / rect.width - player.w / 2));\n});\ncanvas.addEventListener("pointerdown", () => { if (ended) reset(); });\nfunction tick() {\n  frame++;\n  if (!ended) {\n    if (keys.has("ArrowLeft") || keys.has("a")) player.x -= player.speed;\n    if (keys.has("ArrowRight") || keys.has("d")) player.x += player.speed;\n    player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));\n    if (frame % 28 === 0) stars.push({ x: 12 + Math.random() * (canvas.width - 24), y: -12, r: 7 + Math.random() * 6, v: 2 + Math.min(score / 200, 4) });\n    stars.forEach(star => { star.y += star.v; });\n    stars = stars.filter(star => star.y < canvas.height + 15);\n    score++;\n    for (const star of stars) {\n      const dx = star.x - (player.x + player.w / 2);\n      const dy = star.y - (player.y + player.h / 2);\n      if (Math.hypot(dx, dy) < star.r + 12) ended = true;\n    }\n  }\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  ctx.fillStyle = "#10251d"; ctx.fillRect(0, 0, canvas.width, canvas.height);\n  ctx.fillStyle = "#c9e9d0"; stars.forEach(star => { ctx.beginPath(); ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2); ctx.fill(); });\n  ctx.fillStyle = "#5ecb84"; ctx.fillRect(player.x, player.y, player.w, player.h);\n  scoreLabel.textContent = "SCORE " + Math.floor(score / 6);\n  if (ended) { ctx.fillStyle = "rgba(5,15,10,.72)"; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = "white"; ctx.textAlign = "center"; ctx.font = "bold 28px system-ui"; ctx.fillText("GAME OVER", canvas.width / 2, 190); ctx.font = "16px system-ui"; ctx.fillText("タップ / SPACE でもう一度", canvas.width / 2, 228); }\n  requestAnimationFrame(tick);\n}\ntick();';
    document.querySelectorAll('[data-code-tab]').forEach((tab) => {
      const active = tab.dataset.codeTab === 'html';
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    Object.entries(editors).forEach(([name, editor]) => editor.classList.toggle('hidden', name !== 'html'));
    document.querySelector('#codeEditorLabel').textContent = 'HTMLコード';
    updatePreview();
    showToast('2Dゲーム雛形を読み込みました。編集してプレビューを実行できます');
  });
  document.querySelectorAll('[data-code-tab]').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-code-tab]').forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    Object.entries(editors).forEach(([name, editor]) => editor.classList.toggle('hidden', name !== button.dataset.codeTab));
    const label = document.querySelector('#codeEditorLabel');
    label.textContent = `${button.textContent}コード`;
    editors[button.dataset.codeTab].focus();
  }));
  const updatePreview = () => {
    const jsLiteral = JSON.stringify(editors.js.value).replace(/<\//g, '<\\/');
    const html = editors.html.value;
    const css = editors.css.value;
    frame.srcdoc = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; frame-src 'none'; font-src data:; object-src 'none'; base-uri 'none'; form-action 'none'"><style>${css}</style></head><body>${html}<script>try { new Function(${jsLiteral})() } catch (error) { document.body.insertAdjacentHTML('beforeend', '<pre style="color:#9b3b34;white-space:pre-wrap"></pre>'); document.querySelector('pre').textContent = error.message; }<\/script></body></html>`;
  };
  updatePreview();
  document.querySelector('#runPlayground').addEventListener('click', () => { updatePreview(); showToast('sandbox内でプレビューを更新しました'); });
  document.querySelector('#savePlayground').addEventListener('click', () => {
    try {
      localStorage.setItem(codeStorageKey, JSON.stringify({ html: editors.html.value, css: editors.css.value, js: editors.js.value }));
      showToast('コードをこのブラウザーに保存しました');
    } catch {
      showToast('コードを保存できませんでした。このブラウザーの保存容量・設定を確認してください');
    }
  });
  document.querySelector('#copyPlayground').addEventListener('click', async () => {
    await copyText(`<!-- HTML -->\n${editors.html.value}\n\n/* CSS */\n${editors.css.value}\n\n// JavaScript\n${editors.js.value}`);
    showToast('コードをコピーしました');
  });
  document.querySelector('#downloadPlayground').addEventListener('click', () => {
    const jsLiteral = JSON.stringify(editors.js.value).replace(/<\//g, '<\\/');
    const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; frame-src 'none'; font-src data:; object-src 'none'; base-uri 'none'; form-action 'none'"><style>${editors.css.value}</style></head><body>${editors.html.value}<script>new Function(${jsLiteral})()<\/script></body></html>`;
    downloadFile('sparkdesk-playground.html', html, 'text/html;charset=utf-8');
  });
}

export function bindAdvancedEvents(section, { showToast, usePrompt }) {
  if (section === 'creator') bindCreatorStudio(showToast, usePrompt);
  if (section === 'browser') bindBrowser(showToast);
  if (section === 'meeting') bindMeeting(showToast);
  if (section === 'video') bindVideo(showToast);
  if (section === 'playground') bindPlayground(showToast);
}

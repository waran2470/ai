const codeStorageKey = 'sparkdesk.playground.v1';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function header(eyebrow, title, description, badge = 'ローカル機能') {
  return `<div class="module-page-header"><div><span class="module-overline">${eyebrow}</span><h1>${title}</h1><p>${description}</p></div><span class="module-status"><i></i>${badge}</span></div>`;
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
    <div class="module-callout warning-callout"><span>!</span><p><strong>動画の再エンコード／編集済み動画の書き出しは未接続です。</strong> iPad Safariでは形式や処理上限が異なるため、現時点ではプレビュー、区間選択、字幕データの書き出しまでです。</p></div>
    <section class="video-workbench panel-card"><div class="video-toolbar"><div><span class="panel-kicker">LOCAL VIDEO</span><strong id="videoFileName">動画を選択してください</strong></div><label class="module-primary video-file-button" for="videoFileInput">動画を選ぶ<input id="videoFileInput" type="file" accept="video/*"/></label></div><div class="video-stage" id="videoStage"><video id="localVideo" controls playsinline preload="metadata" aria-label="選択した動画のプレビュー"></video><p id="videoEmpty">動画はこのブラウザー内でプレビューされます。</p></div><div class="video-edit-controls"><div class="video-time-row"><label>開始 (秒)<input id="clipStart" type="number" min="0" step="0.1" value="0"/></label><button class="module-secondary" id="setClipStart" type="button">現在位置を開始に</button><label>終了 (秒)<input id="clipEnd" type="number" min="0" step="0.1" value="0"/></label><button class="module-secondary" id="setClipEnd" type="button">現在位置を終了に</button></div><div class="video-edit-actions"><button class="module-primary" id="previewClip" type="button" disabled>選択範囲を再生</button><span id="clipStatus" role="status">ファイル未選択</span></div></div></section>
    <section class="caption-card panel-card"><div><span class="panel-kicker">CAPTIONS · WEBVTT</span><h2>字幕テキスト</h2><p>テキストは字幕ファイルとしてダウンロードできます。動画への焼き込みは行いません。</p></div><label class="visually-hidden" for="captionText">字幕の本文</label><textarea id="captionText" rows="3" placeholder="字幕テキストを入力"></textarea><button class="module-secondary" id="downloadVtt" type="button">VTT字幕を保存</button></section>`;
}

function renderPlayground() {
  return `${header('CODE PLAYGROUND · LOCAL PREVIEW', '書いて、すぐ試す。', 'HTML・CSS・JavaScriptを編集し、ネットワークを制限したiframeでプレビューします。コードはこのブラウザーに保存できます。')}
    <div class="module-callout warning-callout"><span>!</span><p><strong>任意コードの実行にはリスクがあります。</strong> プレビューは別オリジン相当のsandboxに置き、外部通信を無効化します。ダウンロードしたHTMLはiframe sandboxの外で開かれるため、CSPを付けても完全な隔離ではありません。信頼できないコードは実行・開かないでください。</p></div>
    <div class="playground-layout"><section class="playground-editor panel-card"><div class="playground-toolbar"><div class="playground-tabs" role="tablist" aria-label="コードの種類"><button class="playground-tab active" type="button" role="tab" aria-selected="true" data-code-tab="html">HTML</button><button class="playground-tab" type="button" role="tab" aria-selected="false" data-code-tab="css">CSS</button><button class="playground-tab" type="button" role="tab" aria-selected="false" data-code-tab="js">JavaScript</button></div><button class="module-secondary" id="runPlayground" type="button">▶ 実行</button></div><label class="visually-hidden" id="codeEditorLabel" for="playgroundHtml">HTMLコード</label><textarea class="playground-code" id="playgroundHtml" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="HTMLコード"></textarea><textarea class="playground-code hidden" id="playgroundCss" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="CSSコード"></textarea><textarea class="playground-code hidden" id="playgroundJs" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="JavaScriptコード"></textarea><div class="playground-actions"><button class="module-secondary" id="savePlayground" type="button">このブラウザーに保存</button><button class="module-secondary" id="copyPlayground" type="button">コードをコピー</button><button class="module-secondary" id="downloadPlayground" type="button">HTMLを保存</button></div></section><section class="playground-preview panel-card"><div class="playground-preview-heading"><div><span class="panel-kicker">SANDBOX PREVIEW</span><strong>実行結果</strong></div><span class="sandbox-badge">ネットワーク制限</span></div><iframe id="playgroundFrame" title="サンドボックス内のコードプレビュー" sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe></section></div>`;
}

export function renderAdvancedModule(section) {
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
  const status = document.querySelector('#clipStatus');
  let videoUrl = '';
  let clipLoop = false;
  let metadataReady = false;
  video.controls = false;
  const rangeButtons = [document.querySelector('#setClipStart'), document.querySelector('#setClipEnd')];
  const vttButton = document.querySelector('#downloadVtt');
  const setControlsEnabled = (enabled) => {
    startInput.disabled = !enabled;
    endInput.disabled = !enabled;
    rangeButtons.forEach((button) => { button.disabled = !enabled; });
    playButton.disabled = !enabled;
    vttButton.disabled = !enabled;
  };
  const validRange = () => metadataReady && Number.isFinite(video.duration) && video.duration > 0
    && Number.isFinite(startInput.valueAsNumber) && Number.isFinite(endInput.valueAsNumber)
    && startInput.valueAsNumber >= 0 && startInput.valueAsNumber < endInput.valueAsNumber
    && endInput.valueAsNumber <= video.duration;
  const updateRangeState = () => {
    const valid = validRange();
    playButton.disabled = !valid;
    vttButton.disabled = !valid;
    if (metadataReady) status.textContent = valid
      ? `動画の長さ ${video.duration.toFixed(1)} 秒 · トリム範囲を確認済み · ローカルのみ`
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
    if (clipLoop && (!validRange() || video.currentTime >= Number(endInput.value))) {
      video.pause();
      clipLoop = false;
      if (metadataReady) status.textContent = '選択範囲のプレビューが終了しました';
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

export function bindAdvancedEvents(section, { showToast }) {
  if (section === 'browser') bindBrowser(showToast);
  if (section === 'meeting') bindMeeting(showToast);
  if (section === 'video') bindVideo(showToast);
  if (section === 'playground') bindPlayground(showToast);
}

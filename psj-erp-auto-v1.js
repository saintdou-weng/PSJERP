/* PSJERP · ERP 自動匯入（2026-12-17 Paul：ERP 資料庫匯出已排程，匯入也不要再手動拖）
   流程：Windows 排程「VRT ERP 資料庫匯出」跑完 → 開 PSJERP（網址帶 ?erpauto=1）→ 本模組讀已連接的 ERP_export 資料夾
        → 只挑上次自動匯入之後有變動的檔 → 走頁面原本的辨識＋核對（handleFiles）
        → 只有「核對沒有 ❌」且「筆數沒有比舊資料少 10% 以上」的檔才自動確認（confirmERPAll，舊資料同範圍取代、不重複）
        → 原本的雲端同步上傳，上傳完原本的 ERP 更新摘要自動發 Telegram。
   有檔被擋下或資料夾權限失效：頁面顯示紅色提示，並發一則簡短通知到同一個 Telegram（erp_digest），不會默默略過。
   只讀資料夾，不改、不刪任何檔；不寫回 clothes.exe。 */
(function (g) {
  'use strict';
  if (g.PSJErpAuto) return;
  var DBN = 'psjerp_erpauto', ST = 'kv', LSK = 'psjerp_erpauto_state';
  var EXT = /\.(txt|xls|xlsx|csv)$/i;
  var running = false;

  function idb() { return new Promise(function (res, rej) { var r = indexedDB.open(DBN, 1); r.onupgradeneeded = function () { r.result.createObjectStore(ST); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  function kvGet(k) { return idb().then(function (d) { return new Promise(function (res) { var q = d.transaction(ST).objectStore(ST).get(k); q.onsuccess = function () { res(q.result); }; q.onerror = function () { res(undefined); }; }); }); }
  function kvSet(k, v) { return idb().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction(ST, 'readwrite'); t.objectStore(ST).put(v, k); t.oncomplete = function () { res(); }; t.onerror = function () { rej(t.error); }; }); }); }
  function state() { try { return JSON.parse(localStorage.getItem(LSK) || '{}'); } catch (e) { return {}; } }
  function saveState(s) { try { localStorage.setItem(LSK, JSON.stringify(s)); } catch (e) {} }
  function now() { var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function fmtN(n) { return Number(n || 0).toLocaleString('en-US'); }

  /* 資料夾裡（含 U1016、N 等子資料夾，最多兩層）所有 ERP 檔 */
  async function listFiles(dir, path, depth, out) {
    for await (var ent of dir.values()) {
      var p = path ? path + '/' + ent.name : ent.name;
      if (ent.kind === 'directory') { if (depth < 2 && !/^[_.~]/.test(ent.name)) await listFiles(ent, p, depth + 1, out); }
      else if (EXT.test(ent.name) && !/^[_.~]/.test(ent.name)) out.push({ path: p, h: ent });
    }
    return out;
  }

  /* 判斷哪些檔可以自動確認；其餘標 skip 並寫原因 */
  function gate(force) {
    var ok = [], held = [], same = [], other = [];
    (IMPQ || []).forEach(function (q) {
      if (q.done) return;
      if (q.err) { held.push({ file: q.file, why: '讀取失敗：' + q.err }); return; }
      if (!q.P) { q.skip = true; other.push(q.file); return; }
      var bad = (q.P.checks || []).filter(function (c) { return c.ok === false; });
      if (bad.length) { q.skip = true; held.push({ file: q.file, why: '核對不符：' + bad.map(function (c) { return c.msg; }).join('；') }); return; }
      var rows = q.P.rows.length, old = q.existing && q.existing.rows;
      /* 和雲端已有的同一份一模一樣（筆數、合計都相同）→ 不用重匯 */
      if (!force && old === rows && JSON.stringify(q.existing.totals || {}) === JSON.stringify(q.P.meta.totals || {})) { q.skip = true; same.push(q.file); return; }
      if (old && rows < old * 0.9) { q.skip = true; held.push({ file: q.file, why: '筆數 ' + fmtN(rows) + ' 比舊資料 ' + fmtN(old) + ' 少超過 10%' }); return; }
      if (!rows) { q.skip = true; held.push({ file: q.file, why: '0 筆' }); return; }
      q.skip = false; ok.push(q);
    });
    return { ok: ok, held: held, same: same, other: other };
  }

  async function notify(text) {
    try { if (typeof cloudReady === 'function' && cloudReady() && typeof cpost === 'function') await cpost({ action: 'erp_digest', text: text, files: [] }); } catch (e) { console.warn('erp auto notify', e); }
  }

  async function waitSync(maxMs) {
    var t0 = Date.now();
    await sleep(1500);
    while (Date.now() - t0 < maxMs) {
      var dirty = (DB.erpfiles || []).some(function (f) { return f.dirty || !f.version; });
      if (!CLOUD.busy && !dirty) return true;
      if (!CLOUD.busy && dirty) { try { await cloudSync(false); } catch (e) {} }
      await sleep(3000);
    }
    return false;
  }

  async function run(opts) {
    opts = opts || {};
    if (running) return { ok: false, msg: '已在執行' };
    running = true;
    var s = state(); s.lastTry = now(); s.msg = '執行中…'; s.level = 'busy'; saveState(s); paint();
    try {
      var dir = await kvGet('dir');
      if (!dir) throw new Error('還沒連接 ERP_export 資料夾：請按「📂 連接 ERP_export 資料夾」');
      var perm = await dir.queryPermission({ mode: 'read' });
      if (perm !== 'granted' && opts.user) perm = await dir.requestPermission({ mode: 'read' });
      if (perm !== 'granted') { var e = new Error('資料夾讀取權限需要再按一次允許（按「▶ 立即自動匯入一次」，Chrome 問的時候選「每次造訪都允許」）'); e.perm = true; throw e; }
      /* 2026-12-17 修正：只看匯出程式寫的兩個子資料夾 U1016、N，而且只看最近 3 天內產生的檔；
         ERP_export 根目錄和其他舊檔、log 檔一律不碰（第一次把整個資料夾都匯入，舊檔蓋掉了新資料）。 */
      var all = (await listFiles(dir, '', 0, [])).filter(function (x) { return /^(U1016|N)\/[^/]+$/i.test(x.path); });
      var seen = (await kvGet('seen')) || {}, files = [], sig = {}, cutoff = Date.now() - 3 * 864e5, recent = [];
      for (var i = 0; i < all.length; i++) {
        var f = await all[i].h.getFile(); if (f.lastModified < cutoff) continue;
        recent.push({ path: all[i].path, f: f });
      }
      /* 同一個檔名只取最新的 */
      var byName = {}; recent.forEach(function (x) { var n = x.f.name.toLowerCase(); if (!byName[n] || byName[n].f.lastModified < x.f.lastModified) byName[n] = x; });
      Object.keys(byName).forEach(function (n) { var x = byName[n], v = x.f.size + '|' + x.f.lastModified; sig[x.path] = v;
        if (opts.all || seen[x.path] !== v) files.push(new File([x.f], x.f.name, { type: x.f.type, lastModified: x.f.lastModified })); });
      /* 依時間由舊到新排：同一份報表（同範圍）有兩個檔時，最新的最後進佇列、留下來 */
      files.sort(function (a, b) { return a.lastModified - b.lastModified; });
      if (!files.length) { s = state(); s.last = now(); s.msg = '沒有新的 ERP 檔（U1016、N 最近 3 天的 ' + Object.keys(byName).length + ' 個檔都和上次相同）'; s.level = 'ok'; saveState(s); paint(); return { ok: true, n: 0 }; }
      IMPQ = (IMPQ || []).filter(function (q) { return q.done; });
      await handleFiles(files);
      var G = gate(!!opts.all);  /* 重新校正：同一批也重匯，讓這次匯出的最新數值蓋回被舊檔改過的單據 */
      if (G.ok.length) confirmERPAll();
      var synced = G.ok.length ? await waitSync(60 * 60 * 1000) : true;  /* 大檔（CODK75 等）上傳可能超過 15 分鐘 */
      /* 匯入成功的檔才記成「已處理」；被擋下的下次還會再看 */
      var heldSet = {}; G.held.forEach(function (h) { heldSet[h.file] = 1; }); (G.other || []).forEach(function (f) { heldSet[f] = 1; });  /* 看不懂的檔不記成「看過」：之後程式支援了會再讀 */
      Object.keys(sig).forEach(function (k) { var name = k.split('/').pop(); if (!heldSet[name]) seen[k] = sig[k]; });
      if (synced) await kvSet('seen', seen);
      s = state(); s.last = now();
      s.result = { imported: G.ok.map(function (q) { return { file: q.file, rows: q.P.rows.length }; }), held: G.held, same: G.same.length, synced: synced };
      s.msg = '自動匯入 ' + G.ok.length + ' 個檔' + (G.same.length ? '，' + G.same.length + ' 個和雲端相同略過' : '') + (G.other.length ? '，' + G.other.length + ' 個非 ERP 報表不處理' : '') + (G.held.length ? '，擋下 ' + G.held.length + ' 個' : '') + (synced ? '，已上雲端' : '，⚠️ 雲端上傳沒完成');
      s.level = G.held.length || !synced ? 'warn' : 'ok'; saveState(s); paint();
      /* 沒等到就繼續看：之後傳完了，把訊息改成已上雲端 */
      if (!synced) (async function () { if (await waitSync(3 * 60 * 60 * 1000)) { var z = state(); z.msg = String(z.msg || '').replace('，⚠️ 雲端上傳沒完成', '，已上雲端（' + now() + '）'); if (z.level === 'warn' && !(z.result && z.result.held && z.result.held.length)) z.level = 'ok'; if (z.result) z.result.synced = true; saveState(z); paint(); } })();
      if (G.held.length || !synced) await notify('⚠️ ERP 自動匯入（' + now() + '）\n' + (G.ok.length ? '✅ 已匯入 ' + G.ok.length + ' 個檔\n' : '') + G.held.slice(0, 10).map(function (h) { return '⛔ ' + h.file + '：' + h.why; }).join('\n') + (G.held.length > 10 ? '\n…另 ' + (G.held.length - 10) + ' 個' : '') + (synced ? '' : '\n⚠️ 雲端上傳沒有完成，請打開 PSJERP 按「全部同步」') + '\n被擋下的檔沒有匯入，請打開 PSJERP「收件匣・匯入」查看。');
      return { ok: true, n: G.ok.length, held: G.held.length, synced: synced };
    } catch (err) {
      s = state(); s.msg = String(err.message || err); s.level = 'err'; saveState(s); paint();
      if (opts.auto) await notify('⚠️ ERP 自動匯入沒有完成（' + now() + '）\n' + s.msg);
      return { ok: false, msg: s.msg };
    } finally { running = false; }
  }

  async function connect() {
    if (!g.showDirectoryPicker) { alertBox('這個瀏覽器不能連接資料夾，請用 Chrome。'); return; }
    try {
      var dir = await g.showDirectoryPicker({ id: 'erp_export', mode: 'read' });
      await kvSet('dir', dir);
      var s = state(); s.folder = dir.name; s.msg = '已連接「' + dir.name + '」'; s.level = 'ok'; saveState(s); paint();
    } catch (e) { if (e && e.name !== 'AbortError') alertBox(String(e.message || e)); }
  }
  function alertBox(m) { var s = state(); s.msg = m; s.level = 'err'; saveState(s); paint(); }

  /* 面板：放在「收件匣・匯入」頁最上面 */
  function panelHTML() {
    var s = state(), c = { ok: '#16a34a', warn: '#d97706', err: '#dc2626', busy: '#2563eb' }[s.level] || '#64748b';
    var R = s.result, det = '';
    if (R) det = (R.imported && R.imported.length ? '<div>✅ ' + R.imported.map(function (x) { return esc(x.file) + ' ' + fmtN(x.rows); }).join('、') + '</div>' : '') +
      (R.held && R.held.length ? R.held.map(function (h) { return '<div style="color:#dc2626">⛔ ' + esc(h.file) + '：' + esc(h.why) + '</div>'; }).join('') : '');
    return '<div class="panel mt" id="erpAutoPanel" style="border-left:5px solid ' + c + '"><h2 style="margin:0 0 6px">🤖 ERP 自動匯入</h2>' +
      '<p class="small muted" style="margin:0 0 6px">公司電腦週一到週五 08:00 從 ERP 資料庫匯出後（假日關機時，開機後自動補跑），自動打開這頁、讀 ERP_export、核對無誤才匯入並上雲端、發 Telegram 摘要。核對不符或筆數變少的檔不會匯入，會另外通知。</p>' +
      '<div class="small">資料夾：<b>' + esc(s.folder || '未連接') + '</b>　上次執行：' + esc(s.last || s.lastTry || '—') + '</div>' +
      '<div style="margin:6px 0;color:' + c + ';font-weight:600">' + esc(s.msg || '') + '</div>' + det +
      (s.eta ? '<div class="small" style="margin-top:4px">🧶 布到廠推算：' + (s.eta.ok ? '已送生產平台（' + esc(s.eta.at) + '），還沒到 ' + fmtN(s.eta.open) + ' 項，台北出貨到進廠約 ' + s.eta.days + ' 天' + (s.erpdaily ? (s.erpdaily.ok ? '；倉庫／成品／接單每日數量也送了' : '；⚠️ 倉庫每日數量沒送成功') : '') : '⚠️ 沒送成功（' + esc(s.eta.at) + '）：' + esc(s.eta.err || '')) + '</div>' : '') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn" id="erpAutoConn">📂 連接 ERP_export 資料夾</button><button class="btn pri" id="erpAutoRun">▶ 立即自動匯入一次</button><button class="btn" id="erpAutoFix" title="把 U1016、N 最近 3 天的檔全部重新核對一次：和雲端不同的（例如被舊檔蓋掉的）換回這次匯出的版本">🔁 用最新匯出重新校正</button></div></div>';
  }
  function paint() {
    var el = document.getElementById('erpAutoPanel');
    if (el) { el.outerHTML = panelHTML(); bind(); }
  }
  function bind() {
    var a = document.getElementById('erpAutoConn'), b = document.getElementById('erpAutoRun');
    if (a) a.onclick = connect;
    if (b) b.onclick = function () { run({ user: true }); };
    var c = document.getElementById('erpAutoFix'); if (c) c.onclick = function () { run({ user: true, all: true }); };
  }
  function mount() {
    if (!/smart-import/.test(location.hash) || document.getElementById('erpAutoPanel')) return;
    var host = document.getElementById('page') || document.querySelector('main');
    var anchor = host && (host.querySelector('.panel') || host.firstElementChild);
    if (!anchor) return;
    anchor.insertAdjacentHTML('beforebegin', panelHTML()); bind();
  }

  /* 2027-01-01：ERP 匯入後，用主料採購單＋實際進貨算「布哪天到廠」，推到生產平台雲端（tool=fabriceta）給 AI 排單用。只讀 ERP 資料；失敗只記在面板，不影響匯入。 */
  function loadJs(u) { return new Promise(function (res, rej) { var e = document.createElement('script'); e.src = u; e.onload = res; e.onerror = function () { rej(new Error('載入失敗 ' + u)); }; document.head.appendChild(e); }); }
  async function publishEta() {
    var s, base = (g.PROD_SITE || 'https://saintdou-weng.github.io/vrt-prod/'), v = '?v=' + new Date().toISOString().slice(0, 10);
    try {
      if (!g.VRTSmartSync) await loadJs(base + 'vrt-smart-sync-v3.js' + v);
      if (!g.VRTFabricEta) await loadJs(base + 'vrt-fabric-eta-v1.js' + v);
      var R = await g.VRTFabricEta.publish({ DB: DB, url: g.PROD_GAS }), ok = !(R.push && R.push.ok === false);
      /* 2027-01-02：倉庫收發、成品入庫、接單、出貨每天的數量（不含金額）→ 生產各部門日週報 */
      var ed = null; try { if (!g.VRTErpDaily) await loadJs(base + 'vrt-erp-daily-v1.js' + v); ed = await g.VRTErpDaily.publish({ DB: DB, url: g.PROD_GAS }); } catch (e2) { console.warn('erpdaily', e2); }
      s = state(); s.erpdaily = { at: now(), ok: !!ed, rows: ed ? ed.rows.length : 0 }; s.eta = { at: now(), ok: ok, rows: R.rows.length, days: R.days, open: R.rows.filter(function (r) { return r.status === 'est'; }).length, old: R.rows.filter(function (r) { return r.status === 'old'; }).length }; saveState(s); paint(); return R;
    } catch (e) { s = state(); s.eta = { at: now(), ok: false, err: String(e && e.message || e) }; saveState(s); paint(); return { ok: false, err: s.eta.err }; }
  }

  function boot() {
    new MutationObserver(function () { mount(); }).observe(document.body, { childList: true, subtree: true });
    g.addEventListener('hashchange', mount); mount();
    if (/[?&]erpauto=1/.test(location.search)) {
      /* 等頁面資料和雲端設定讀完再跑 */
      var t0 = Date.now();
      (function wait() {
        if (typeof handleFiles === 'function' && typeof confirmERPAll === 'function' && typeof DB !== 'undefined' && DB && typeof CLOUD !== 'undefined' && !CLOUD.busy) {
          if (location.hash !== '#smart-import') location.hash = '#smart-import';
          setTimeout(function () { run({ auto: true }).then(function (r) { publishEta(); document.title = (r.ok ? (r.held ? '⚠️ ' : '✅ ') : '❌ ') + 'ERP 自動匯入 · ' + document.title; }); }, 4000);
        } else if (Date.now() - t0 < 120000) setTimeout(wait, 1000);
        else run({ auto: true }).then(publishEta);
      })();
    }
  }
  g.PSJErpAuto = { run: run, publishEta: publishEta, connect: connect, state: state, gate: gate };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);

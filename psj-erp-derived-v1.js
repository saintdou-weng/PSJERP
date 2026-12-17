/* PSJERP · 用 ERP 資料自動產生「製單結案」「成品入庫」月報，並和會計 email 版逐月對照（2026-12-17 Paul：不要每次等會計結完寄信）
   來源：
   - 製單結案：ERP W_CODK75 製單資料綜合查詢（mclose_yn＝Y、mclose_date、mclose_user），每週三、五自動匯入（DB.prodorders）
   - 成品入庫：ERP W_CST580 成品入庫資料報表（fg_date、erp_qty），每週三、五自動匯入（DB.fg）
   - 會計版：製單結案月報（DB.refdocs kind=prodclose）、成品入庫（accRows('fg')）
   只讀資料、不改任何紀錄；會計版到了以會計為準，ERP 版讓會計寄信前就先看得到。 */
(function (g) {
  'use strict';
  if (g.PSJErpDerived) return;
  var L = function (z, e) { return typeof tt === 'function' ? tt(z, e) : z; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var N = function (v) { var n = +v; return isFinite(n) ? n : 0; };
  var F = function (v) { return typeof fmt === 'function' ? fmt(v) : Number(v || 0).toLocaleString('en-US'); };
  var M = function (v) { return typeof money === 'function' ? money(v, 0) : '$' + Math.round(v).toLocaleString('en-US'); };
  var lv = function (a) { return typeof live === 'function' ? live(a || []) : (a || []); };
  var KEY = function (v) { return String(v == null ? '' : v).trim().toUpperCase(); };
  var ym = function (d) { var s = String(d || ''); return /^\d{4}-\d{2}/.test(s) ? s.slice(0, 7) : ''; };
  var st = { cm: '', fm: '' };
  var askedAcc = false;

  function accFG() { try { return typeof accRows === 'function' ? (accRows('fg') || []) : []; } catch (e) { return []; } }
  function needAcc() {
    if (askedAcc || typeof accLoad !== 'function' || accFG().length) return;
    askedAcc = true;
    try { accLoad(false).then(function () { if (CUR === 'finished-goods' || CUR === 'prod-close') rerender(); }); } catch (e) {}
  }

  /* ---------- 製單結案 ---------- */
  function closeData() {
    var erp = lv(DB.prodorders).filter(function (r) { return r.closed && ym(r.closed_date); });
    var acc = lv(DB.refdocs).filter(function (r) { return r.kind === 'prodclose' && /^\d{4}-\d{2}$/.test(r.period || ''); });
    var months = {};
    erp.forEach(function (r) { var m = ym(r.closed_date); (months[m] = months[m] || { erp: [], acc: [] }).erp.push(r); });
    acc.forEach(function (r) { var m = r.period; (months[m] = months[m] || { erp: [], acc: [] }).acc.push(r); });
    var erpBy = {}; erp.forEach(function (r) { erpBy[KEY(r.my_no)] = r; });
    return { months: months, erpBy: erpBy };
  }
  function closePanel() {
    var D = closeData(), ms = Object.keys(D.months).sort().reverse().slice(0, 12);
    if (!ms.length) return '';
    if (ms.indexOf(st.cm) < 0) st.cm = ms[0];
    var rows = ms.map(function (m) {
      var x = D.months[m], ids = {}; x.erp.forEach(function (r) { ids[KEY(r.my_no)] = 1; });
      var both = x.acc.filter(function (r) { return ids[KEY(r.my_no)]; }).length;
      var accOnly = x.acc.length - both, erpOnly = x.erp.length - both;
      var mark = !x.acc.length ? '<span class="small muted">' + L('會計月報未到', 'no accounting report yet') + '</span>' : (accOnly === 0 ? '✅' : '⚠️') + ' ' + F(both) + ' / ' + F(x.acc.length);
      return '<tr class="click" onclick="PSJErpDerived.cm(\'' + m + '\')"' + (m === st.cm ? ' style="font-weight:bold;background:var(--surface-2)"' : '') + '><td><button type="button" class="btn sm">' + m + '</button></td><td class="r">' + F(x.erp.length) + '</td><td class="r">' + F(x.erp.reduce(function (s, r) { return s + N(r.qty); }, 0)) + '</td><td class="r">' + F(x.erp.reduce(function (s, r) { return s + N(r.prod_qty); }, 0)) + '</td><td class="r">' + F(x.erp.reduce(function (s, r) { return s + N(r.fg_qty); }, 0)) + '</td><td class="r">' + (x.acc.length ? F(x.acc.length) : '—') + '</td><td>' + mark + '</td><td class="r">' + (x.acc.length ? F(erpOnly) : '—') + '</td></tr>';
    }).join('');
    var x = D.months[st.cm], accIds = {}; x.acc.forEach(function (r) { accIds[KEY(r.my_no)] = 1; });
    var det = x.erp.slice().sort(function (a, b) { return String(b.closed_date).localeCompare(String(a.closed_date)); }).slice(0, 300).map(function (r) {
      var diff = N(r.prod_qty) - N(r.fg_qty);
      return '<tr><td class="mono">' + esc(r.my_no) + '</td><td>' + esc(r.type) + '</td><td>' + esc(r.cust) + '</td><td>' + esc(r.style) + '</td><td>' + esc(r.closed_date) + '</td><td>' + esc(r.closed_by || '') + '</td><td class="r">' + F(r.qty) + '</td><td class="r">' + F(r.prod_qty) + '</td><td class="r">' + F(r.fg_qty) + '</td><td class="r">' + F(diff) + '</td><td>' + (x.acc.length ? (accIds[KEY(r.my_no)] ? '✅' : '—') : '') + '</td></tr>';
    }).join('');
    var accOnly = x.acc.filter(function (r) { return !D.erpBy[KEY(r.my_no)] || ym(D.erpBy[KEY(r.my_no)].closed_date) !== st.cm; });
    var ao = accOnly.length ? '<p class="small" style="margin:8px 0 2px"><b>⚠️ ' + L('會計月報有、ERP 這個月沒有的', 'In the accounting list but not closed in ERP this month') + '（' + accOnly.length + '）</b>：' + accOnly.slice(0, 30).map(function (r) { var e = D.erpBy[KEY(r.my_no)]; return esc(r.my_no) + (e ? '（ERP ' + esc(e.closed_date) + '）' : '（ERP 未結案）'); }).join('、') + '</p>' : '';
    return '<div class="panel" id="erpDerivedClose" style="border-left:5px solid #2563eb"><h2 style="margin:0 0 4px">🤖 ' + L('ERP 製單結案（自動，每週三、五更新）', 'Closed orders from ERP (auto, Wed & Fri)') + '</h2>' +
      '<p class="hint" style="margin:0 0 8px">' + L('資料直接來自 ERP W_CODK75（會計在 ERP 按結案就有），不用等會計寄月報。會計月報到了會自動對照：✅＝會計清單上的單 ERP 同月都已結案；⚠️＝有對不上的，下方列出。', 'Straight from ERP W_CODK75. When the accounting list arrives it is checked: ✅ every order on it is closed in ERP the same month; ⚠️ mismatches listed below.') + '</p>' +
      '<div class="tbl-wrap"><table class="t"><thead><tr><th>' + L('結案月', 'Month') + '</th><th class="r">' + L('ERP 結案張數', 'ERP closed') + '</th><th class="r">' + L('訂單件數', 'Order qty') + '</th><th class="r">' + L('生產件數', 'Cut pcs') + '</th><th class="r">' + L('累計入庫', 'FG in') + '</th><th class="r">' + L('會計月報張數', 'Accounting') + '</th><th>' + L('對照', 'Check') + '</th><th class="r">' + L('只在 ERP', 'ERP only') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<h3 style="margin:12px 0 4px">' + esc(st.cm) + ' · ' + L('ERP 結案明細', 'ERP closing detail') + ' · ' + F(x.erp.length) + '</h3>' + ao +
      '<div class="tbl-wrap" style="max-height:420px;overflow:auto"><table class="t"><thead><tr><th>' + L('自編單號', 'Self key') + '</th><th>' + L('類別', 'Type') + '</th><th>' + L('客戶', 'Customer') + '</th><th>' + L('款式', 'Style') + '</th><th>' + L('結案日', 'Closed') + '</th><th>' + L('結案人', 'By') + '</th><th class="r">' + L('訂單', 'Order') + '</th><th class="r">' + L('生產', 'Cut') + '</th><th class="r">' + L('入庫', 'FG in') + '</th><th class="r">' + L('生產−入庫', 'Cut−FG') + '</th><th>' + L('會計清單', 'Acct') + '</th></tr></thead><tbody>' + det + '</tbody></table></div></div>';
  }

  /* ---------- 成品入庫 ---------- */
  function fgPanel() {
    var erp = lv(DB.fg), acc = accFG(); needAcc();
    var by = {};
    erp.forEach(function (r) { var m = ym(r.fg_date); if (!m) return; (by[m] = by[m] || { eq: 0, en: 0, aq: null, av: null, an: 0 }); by[m].eq += N(r.erp_qty); by[m].en++; });
    acc.forEach(function (r) { var m = r.period; if (!/^\d{4}-\d{2}$/.test(m || '')) return; var o = (by[m] = by[m] || { eq: 0, en: 0, aq: null, av: null, an: 0 }); o.aq = (o.aq || 0) + N(r.qty); o.av = (o.av || 0) + N(r.value); o.an++; });
    var ms = Object.keys(by).sort().reverse().slice(0, 12);
    if (!ms.length) return '';
    var rows = ms.map(function (m) {
      var o = by[m], d = o.aq == null ? null : o.eq - o.aq;
      var mark = o.aq == null ? '<span class="small muted">' + L('會計報表未到', 'no accounting report yet') + '</span>' : (Math.abs(d) < 1 ? '✅ ' + L('件數相同', 'same qty') : '⚠️ ' + L('差 ', 'diff ') + F(d));
      return '<tr><td>' + m + '</td><td class="r">' + F(o.en) + '</td><td class="r"><b>' + F(o.eq) + '</b></td><td class="r">' + (o.aq == null ? '—' : F(o.aq)) + '</td><td class="r">' + (o.av == null ? '—' : M(o.av)) + '</td><td>' + mark + '</td></tr>';
    }).join('');
    return '<div class="panel" id="erpDerivedFG" style="border-left:5px solid #2563eb"><h2 style="margin:0 0 4px">🤖 ' + L('ERP 成品入庫月報（自動，每週三、五更新）', 'FG stock-in from ERP (auto, Wed & Fri)') + '</h2>' +
      '<p class="hint" style="margin:0 0 8px">' + L('件數直接來自 ERP W_CST580，不用等會計寄報表；會計報表到了會逐月對照件數（✅ 相同／⚠️ 差幾件）。金額目前以會計報表為準（ERP 單價來源待核對），會計報表未到的月份先只看件數。', 'Quantities straight from ERP W_CST580, checked month by month against accounting when it arrives. Value follows the accounting report for now.') + '</p>' +
      '<div class="tbl-wrap"><table class="t"><thead><tr><th>' + L('月份', 'Month') + '</th><th class="r">' + L('ERP 筆數', 'ERP rows') + '</th><th class="r">' + L('ERP 入庫件數', 'ERP qty') + '</th><th class="r">' + L('會計件數', 'Acct qty') + '</th><th class="r">' + L('會計金額', 'Acct value') + '</th><th>' + L('對照', 'Check') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }

  function inject() {
    try {
      var page = document.getElementById('page'); if (!page) return;
      var html = CUR === 'prod-close' ? closePanel() : CUR === 'finished-goods' ? fgPanel() : '';
      if (!html) return;
      var old = document.getElementById(CUR === 'prod-close' ? 'erpDerivedClose' : 'erpDerivedFG'); if (old) old.remove();
      var head = page.querySelector(':scope > .ph');
      var anchor = head || null;
      if (anchor && anchor.parentNode === page) anchor.insertAdjacentHTML('afterend', html); else page.insertAdjacentHTML('afterbegin', html);
    } catch (e) { console.warn('erp derived', e); }
  }

  function boot() {
    if (typeof rerender !== 'function') return setTimeout(boot, 500);
    var orig = rerender;
    rerender = function () { var r = orig.apply(this, arguments); inject(); return r; };
    if (typeof CUR !== 'undefined' && (CUR === 'prod-close' || CUR === 'finished-goods')) inject();
  }
  g.PSJErpDerived = {
    cm: function (m) { st.cm = m; inject(); var el = document.getElementById('erpDerivedClose'); if (el) el.scrollIntoView({ block: 'start' }); },
    closeData: closeData, inject: inject
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);

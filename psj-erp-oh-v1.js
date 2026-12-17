/* PSJERP · 製造費用（W_CCS450）兩件事（2026-12-17）
   1) 同一個月只算一份：製造費用是「每月一列」，不同批次的檔（舊 csv、補月份 csv、資料庫匯出）重疊時，
      同一月份只取最新匯入批次的那一列（批次號 ERP-YYYYMMDD-NNN 越新越優先）。舊批次保留、不刪，只是不重複加總。
      （起因：12/17 自動匯入誤把舊的 W_CCS450_overhead.csv 再匯一次，每月變兩份。）
   2) 支援 ERP 資料庫直接匯出的格式（sv_cost_pay：yymm、fa_id、pay01～pay20、n1～n20 科目名稱），
      pay01～pay20 依序對應 S01～S20 ＝ OH_CATS 的 20 個科目；同月多個廠別加總成一列。 */
(function (g) {
  'use strict';
  if (g.PSJErpOH) return;

  function batchOf(r) { return String(r.import_batch_id || r.batch || ''); }
  function dedupeByMonth(rows) {
    var best = {};
    rows.forEach(function (r, i) { var m = r.month; if (!m) return; var b = best[m]; if (!b || batchOf(r) > batchOf(b.r) || (batchOf(r) === batchOf(b.r) && i > b.i)) best[m] = { r: r, i: i }; });
    return rows.filter(function (r, i) { return !r.month || (best[r.month] && best[r.month].i === i); });
  }

  function parseCCS450db(aoa, file, rep) {
    var hi = aoa.findIndex(function (r) { var c = r.map(cellS); return c.indexOf('yymm') >= 0 && c.indexOf('pay01') >= 0; });
    if (hi < 0) throw new Error('找不到表頭（yymm / pay01）');
    var H = aoa[hi].map(cellS), ix = function (n) { return H.indexOf(n); };
    var by = {}, names = [];
    for (var k = 1; k <= 20; k++) { var j = ix('n' + k); names.push(j >= 0 && aoa[hi + 1] ? cellS(aoa[hi + 1][j]) : ''); }
    for (var i = hi + 1; i < aoa.length; i++) {
      var r = aoa[i], raw = cellS(r[ix('yymm')]), m = raw.match(/^(\d{4})\D?(\d{2})/);
      if (!m) continue;
      var ym = m[1] + '-' + m[2];
      var o = by[ym] || (by[ym] = { month: ym, erp: 1, total: 0, _row: i + 1 });
      OH_CATS.forEach(function (c, n) { var v = numV(r[ix('pay' + String(n + 1).padStart(2, '0'))]) || 0; o[c[0]] = Math.round(((o[c[0]] || 0) + v) * 100) / 100; });
    }
    var rows = Object.keys(by).sort().map(function (k) { var o = by[k]; o.total = Math.round(OH_CATS.reduce(function (s, c) { return s + (o[c[0]] || 0); }, 0) * 100) / 100; return o; });
    if (!rows.length) throw new Error('沒有資料');
    var ms = rows.map(function (r) { return r.month; }), tot = sum(rows, 'total');
    var nm = names.filter(Boolean);
    return { rep: rep, rows: rows, meta: { key: rep + '|db', label: '製造費用 ' + ms[0] + ' ～ ' + ms[ms.length - 1] + '（' + rows.length + ' 個月，ERP 資料庫）', range: [ms[0] + '-01', ms[ms.length - 1] + '-28'], totals: { n: rows.length, amount: tot } },
      checks: [{ ok: rows.length > 0, msg: rows.length + ' 個月 · USD ' + fmt(tot, 0) }, { ok: null, msg: nm.length ? 'ERP 科目：' + nm.slice(0, 4).join('、') + (nm.length > 4 ? '…共 ' + nm.length + ' 項' : '') : '沒有科目名稱欄（n1～n20）' }] };
  }

  function boot() {
    if (typeof live !== 'function' || typeof REPORTS === 'undefined' || typeof PARSERS === 'undefined' || typeof OH_CATS === 'undefined') return setTimeout(boot, 400);
    var orig = live;
    live = function (arr) { var out = orig(arr); return (typeof DB !== 'undefined' && arr === DB.factorycost) ? dedupeByMonth(out) : out; };
    PARSERS.parseCCS450db = parseCCS450db;
    if (!REPORTS.some(function (r) { return r.parser === 'parseCCS450db'; })) {
      var base = REPORTS.find(function (r) { return r.k === 'ccs450'; }) || {};
      /* 放在最前面：表頭 yymm＋pay01 只有這種檔有 */
      REPORTS.unshift(Object.assign({}, base, { k: 'ccs450', fn: 'W_CCS450', zh: '製造費用（ERP 資料庫）', en: 'Factory overhead (ERP DB)', ds: 'factorycost', parser: 'parseCCS450db', hdr: ['yymm', 'pay01', 'pay20'], title: null, file: 'CCS450.txt' }));
    }
    try { if (typeof rerender === 'function' && typeof CUR !== 'undefined' && CUR === 'factory-cost') rerender(); } catch (e) {}
  }
  g.PSJErpOH = { dedupeByMonth: dedupeByMonth, parseCCS450db: parseCCS450db };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);

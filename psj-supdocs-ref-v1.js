/* PSJERP · 採購單／收貨單卡：供應商出貨／品質文件（參考，唯讀）
   2026-12-29 Paul「加參考區」。資料來自生產平台 PO 交期頁的「供應商出貨／品質文件」（雲端 tool podelivery_supdocs）。
   只讀不寫：不改 ERP 採購、收貨、庫存、應付、QC 任何數字；ERP 正式資料一律以 ERP 為準。 */
(function (g) {
  'use strict';
  const TOOL = 'podelivery_supdocs', TYPE = { invoice: '發票', packing: '裝箱單', bl: '提單', color: '色差表', inspection: '驗貨報告', other: '其他' };
  const E = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const F = (n, d) => (n == null || n === '' || !isFinite(n)) ? '—' : Number(n).toLocaleString(undefined, { maximumFractionDigits: d == null ? 2 : d });
  let REC = null, LOADING = null;
  const gas = () => String(g.PROD_GAS || '').trim();
  async function load() {
    if (REC) return REC; if (LOADING) return LOADING;
    LOADING = (async () => {
      if (!gas()) return (REC = []);
      const m = await fetch(gas() + '?action=smartManifest&tool=' + TOOL + '&t=' + Date.now(), { redirect: 'follow', cache: 'no-store' }).then(r => r.json());
      const H = ((m && (m.data || m)) || {}).hashes || {}, out = [];
      for (const k of Object.keys(H)) {
        const b = await fetch(gas() + '?action=smartBucket&tool=' + TOOL + '&bucket=' + encodeURIComponent(k) + '&hash=' + encodeURIComponent(H[k]), { redirect: 'follow' }).then(r => r.json());
        ((b && b.data && b.data.records) || (b && b.records) || []).forEach(r => { const v = r && r._vrtValue || r; if (v && v.id && !v._deleted && !v.deleted) out.push(v); });
      }
      return (REC = out);
    })().catch(e => { console.warn('[supdocs ref]', e); LOADING = null; return []; });
    return LOADING;
  }
  const norm = s => String(s || '').trim().toUpperCase();
  function hits(k, r) {
    const po = norm(r.purchase_no), rc = norm(r.recv_no), out = [];
    for (const b of REC || []) {
      const L = (b.lines || []).filter(l => (k === 'purchase' && po && norm(l.erpPo) === po) || (k === 'receiving' && rc && norm(l.erpRecv) === rc));
      const byBatch = k === 'receiving' && rc && String((b.erp && b.erp.recv) || '').toUpperCase().split(/[\s,;／/]+/).indexOf(rc) >= 0;
      if (L.length || byBatch) out.push({ b, L });
    }
    return out;
  }
  function html(list) {
    if (!list.length) return '<div class="small muted">這張單目前沒有對到的供應商出貨／品質文件。</div>';
    return list.map(({ b, L }) => {
      const docs = (b.docs || []).map(d => d.driveId ? `<a href="https://drive.google.com/file/d/${encodeURIComponent(d.driveId)}/view" target="_blank" rel="noopener" title="${E(d.fileName)}">📄${E(TYPE[d.type] || d.type)}</a>` : `<span title="${E(d.fileName)}">📄${E(TYPE[d.type] || d.type)}</span>`).join(' ');
      const qc = b.qc && b.qc.status === 'supplier-pass' ? '供應商檢驗全過' : b.qc && b.qc.status ? '品質文件待核' : '還沒有品質文件';
      const rows = L.map(l => `<tr><td>${E(l.code)}</td><td>${E(l.color || '')}</td><td style="text-align:right">${F(l.qty, 0)} ${E(l.unit || '')}</td><td style="text-align:right">${l.price == null ? '—' : F(l.price, 4) + (l.per && l.per > 1 ? '/' + l.per : '')}</td><td style="text-align:right">${F(l.amount)}</td></tr>`).join('');
      return `<div style="border:1px solid var(--line,#dde);border-radius:10px;padding:8px 10px;margin-bottom:8px">
<div><b>${E(b.invoice || b.id)}</b> · ${E(b.supplier || '')} · ${E(b.invoiceDate || '')}${b.vessel ? ' · ' + E(b.vessel) : ''}</div>
<div class="small muted">${E(qc)}${b.erp && b.erp.recv ? ' · ERP 入庫 ' + E(b.erp.recv) : ''}</div>
${rows ? `<div style="overflow:auto;margin-top:6px"><table class="small" style="width:100%"><thead><tr><th>料號／布號</th><th>顏色</th><th>發票數量</th><th>單價</th><th>金額</th></tr></thead><tbody>${rows}</tbody></table></div>` : ''}
<div class="small" style="margin-top:6px">原件：${docs || '—'}</div></div>`;
    }).join('');
  }
  function section() { return '<div class="sec" id="supdocRefSec"><h4>📑 供應商文件（參考）</h4><div class="small muted" style="margin-bottom:6px">發票、提單、色差表、驗貨報告只當參考；採購、入庫、庫存、應付、QC 數字以 ERP 為準，這裡不改。</div><div id="supdocRefBody" class="small muted">讀取中…</div></div>'; }
  function hook() {
    const orig = g.openRec; if (typeof orig !== 'function' || orig._supdoc) return false;
    const w = function (k, id, edit) {
      const ret = orig.apply(this, arguments);
      try {
        if (edit || (k !== 'purchase' && k !== 'receiving')) return ret;
        const r = typeof g.findRec === 'function' ? g.findRec(k, id) : null; if (!r) return ret;
        const db = document.querySelector('#drawer .db'); if (!db || db.querySelector('#supdocRefSec')) return ret;
        const first = db.querySelector('.sec'); first ? first.insertAdjacentHTML('afterend', section()) : db.insertAdjacentHTML('beforeend', section());
        load().then(() => { const el = document.getElementById('supdocRefBody'); if (el) { el.className = ''; el.innerHTML = html(hits(k, r)); } });
      } catch (e) { console.warn('[supdocs ref]', e); }
      return ret;
    };
    w._supdoc = true; g.openRec = w; try { openRec = w; } catch (_) { } return true;
  }
  if (!hook()) document.addEventListener('DOMContentLoaded', hook);
  g.PSJSupDocRef = { load, hits, html, _rec: () => REC };
})(window);

/* Abnormal case management. Case data stays in the existing private cloud store. */
(function () {
 'use strict';
 if (typeof RENDER === 'undefined' || typeof storeBatch !== 'function') return;
 const L = (zh, en) => tt(zh, en);
 const CATEGORIES = [
  ['quality', '品質／客訴', 'Quality / complaints'],
  ['material', '布料／輔料', 'Fabric / trims'],
  ['production', '生產／工藝', 'Production / methods'],
  ['equipment', '設備／器具', 'Equipment / tools'],
  ['inventory', '庫存／物流', 'Inventory / logistics'],
  ['delivery', '交期／出貨', 'Delivery / shipping'],
  ['purchase', '採購／供應商', 'Purchasing / suppliers'],
  ['finance', '財務／對帳', 'Finance / reconciliation'],
  ['people', '人事／考勤', 'People / attendance'],
  ['system', '系統／權限／流程', 'Systems / access / process'],
  ['document', '文件／表單', 'Documents / forms'],
  ['other', '其他／內部追蹤', 'Other / internal follow-up']
 ];
 const STATUSES = [['open', '待處理', 'Open'], ['investigating', '調查中', 'Investigating'],
  ['correcting', '改善中', 'Correcting'], ['monitoring', '追蹤驗證', 'Monitoring'], ['closed', '已結案', 'Closed']];
 const SEVERITIES = [['critical', '極嚴重', 'Critical'], ['high', '高', 'High'], ['medium', '中', 'Medium'], ['low', '低', 'Low']];
 const date = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
 const state = () => S('abnormal');
 const internal = r => !!r && r.kind === 'abn_internal';
 const closed = r => /closed|已結案/i.test(r.status || '');
 const allCases = () => live(DB.refdocs || []).filter(r => r.kind === 'abn' || internal(r));
 const history = r => { try { const h = typeof r.hist === 'string' ? JSON.parse(r.hist || '[]') : r.hist; return Array.isArray(h) ? h.slice() : []; } catch (_) { return []; } };
 const category = r => CATEGORIES.find(c => c[0] === r.category);
 const label = c => c ? L(c[1], c[2]) : L('未分類（舊資料）', 'Unclassified (existing)');
 const opts = (a, value, empty) => (empty ? `<option value="">${esc(empty)}</option>` : '') + a.map(c => `<option value="${c[0]}" ${c[0] === value ? 'selected' : ''}>${esc(L(c[1], c[2]))}</option>`).join('');
 const input = (key, title, value, type) => `<label>${esc(title)}<input class="inp" id="am_${key}" type="${type || 'text'}" value="${esc(value == null ? '' : value)}" ${type === 'number' ? 'min="0" max="100"' : ''}></label>`;
 const area = (key, title, value) => `<label style="grid-column:1/-1">${esc(title)}<textarea class="inp" id="am_${key}" rows="3">${esc(value || '')}</textarea></label>`;
 const val = key => (document.getElementById('am_' + key) || {}).value || '';
 const copy = r => JSON.parse(JSON.stringify(r));
 let editing = null, creatingScope = 'formal', saving = false;
 const legacyRender = RENDER.abnormal;
 T.abnormal = ['異常報告', 'Abnormal reports', 'របាយការណ៍មិនប្រក្រតី'];
 T.sub_abnormal = ['正式與內部案件分開管理；分類、負責人、期限、進度及結案紀錄。', 'Separate formal and internal cases, with categories, owners, due dates and progress.'];

 function persistCase(next, before) {
  if (!['abn', 'abn_internal'].includes(next.kind)) throw new Error('Invalid case kind');
  if (!Array.isArray(DB.refdocs)) DB.refdocs = [];
  const at = nowStamp(), key = (before && before.import_key) || 'ref|abn-case-' + next.id;
  const priorMeta = (DB.erpfiles || []).find(f => f.key === key);
  // Replace only this case within its original batch, preserving all sibling records.
  const records = DB.refdocs.filter(r => r.import_key === key && r.id !== next.id).map(copy);
  Object.assign(next, {import_key:key, synced_at:at});
  if (!next.source_system) next.source_system = 'VRT_REF';
  if (!next.source_record_id) next.source_record_id = next.id;
  records.push(next);
  const dates = records.map(r => r.date || r.src_date).filter(Boolean).sort();
  const meta = Object.assign({}, priorMeta || {}, {key, rep:'refdoc', fn:'REF',
   file:priorMeta && priorMeta.file || 'abnormal-cases', label:priorMeta && priorMeta.label || 'Abnormal cases',
   rows:records.length, at, dirty:true, range:dates.length ? [dates[0], dates[dates.length - 1]] : [date(), date()]});
  storeBatch('refdoc', key, meta, records);
  audit('abnormal', next.id, before ? 'EDIT' : 'CREATE', before || null, copy(next));
  persist();
 }

 async function save(next, before) {
  if (saving) return false;
  saving = true;
  try {
   persistCase(next, before);
   closeDrawer(); rerender();
   if (cloudReady()) {
    await cloudSync(false);
    const pending = (DB.erpfiles || []).find(f => f.key === next.import_key && f.dirty);
    toast(pending ? L('已存本機，等待雲端同步', 'Saved locally; cloud sync pending') : L('已儲存並同步雲端', 'Saved and synced'));
   } else toast(L('已存本機；雲端未連線', 'Saved locally; cloud is offline'));
   return true;
  } catch (e) { toast(L('儲存失敗：', 'Save failed: ') + (e.message || e)); return false; }
  finally { saving = false; }
 }

 function controls(r) {
  const p = closed(r) ? 100 : Math.max(0, Math.min(100, Number(r.progress) || 0));
  return `<div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px">
   <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="st info">${esc(label(category(r)))}</span>
   <span class="small">${esc(L('負責人', 'Owner'))}：${esc(r.owner || '—')} · ${esc(L('完成度', 'Progress'))} ${p}%</span>
   <button class="btn sm" style="margin-left:auto" onclick="AbnormalManager.edit('${encodeURIComponent(r.id)}')">✏️ ${L('編輯案件', 'Edit case')}</button>
   <button class="btn sm pri" onclick="AbnormalManager.progress('${encodeURIComponent(r.id)}')">＋ ${L('更新進度', 'Update progress')}</button>${window.AbnormalInbox?AbnormalInbox.caseButton(r):''}</div>
   <progress value="${p}" max="100" aria-label="${esc(L('完成度', 'Progress'))}" style="width:100%;height:12px;margin-top:8px"></progress>
   ${r.evidence ? `<p class="small">${esc(L('驗證／結案依據', 'Verification / closure evidence'))}：${esc(r.evidence)}</p>` : ''}
   ${r.notes ? `<p class="small" style="white-space:pre-wrap">${esc(L('舊備註', 'Existing notes'))}：${esc(r.notes)}</p>` : ''}</div>`;
 }
 function find(encoded) { return allCases().find(r => r.id === decodeURIComponent(encoded)); }
 function edit(encoded) {
  const r = encoded ? find(encoded) : null;
  if (encoded && !r) return;
  editing = r ? copy(r) : null;
  creatingScope = r ? (internal(r) ? 'internal' : 'formal') : state().scope || 'formal';
  const v = r || {date:date(), status:'open', sev:'medium', progress:0};
  showModal(`<h2>${r ? L('編輯案件', 'Edit case') : L('新增案件', 'New case')} · ${creatingScope === 'internal' ? L('內部異常', 'Internal') : L('正式異常', 'Formal')}</h2>
   <p class="small muted">${creatingScope === 'internal' ? L('內部案件不納入台北月報，也不發送 Telegram。', 'Internal cases are excluded from Taipei reports and Telegram.') : L('正式案件可納入月報；新增或修改不會自動發送通知。', 'Formal cases can appear in monthly reports. Saving does not send a notification.')}</p>
   <form onsubmit="event.preventDefault();AbnormalManager.saveEdit()"><div class="grid2" style="gap:10px">
   ${input('case', L('案件編號（留空自動產生）', 'Case number (blank = automatic)'), v.case)}
   <label>${L('分類', 'Category')}<select class="inp" id="am_category" required>${opts(CATEGORIES, v.category, L('請選分類', 'Choose a category'))}</select></label>
   ${input('date', L('發生日期', 'Date'), v.date, 'date')}${input('target', L('目標期限', 'Due date'), v.target, 'date')}
   ${input('owner', L('負責人', 'Owner'), v.owner)}${input('cust', L('客戶／部門', 'Customer / department'), v.cust)}
   ${input('style', L('款式／關聯項目', 'Style / related item'), v.style)}${input('po', 'PO', v.po)}
   <label>${L('狀態', 'Status')}<select class="inp" id="am_status">${opts(STATUSES, v.status)}</select></label>
   <label>${L('嚴重程度', 'Severity')}<select class="inp" id="am_sev">${opts(SEVERITIES, v.sev)}</select></label>
   ${input('progress', L('完成度 %', 'Progress %'), v.progress, 'number')}
   ${area('issue', L('異常描述（必填）', 'Issue (required)'), v.issue)}
   ${area('root', L('根本原因', 'Root cause'), v.root)}${area('imm', L('立即措施', 'Immediate action'), v.imm)}
   ${area('ca', L('改善措施', 'Corrective action'), v.ca)}${area('remarks', L('補充資訊', 'Remarks'), v.remarks)}
   ${area('evidence', L('驗證／結案依據（結案必填）', 'Verification / closure evidence (required to close)'), v.evidence)}
   ${area('update', L('本次更新說明', 'Update note'), '')}</div>
   <div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="btn" onclick="closeDrawer()">${L('取消', 'Cancel')}</button><button class="btn pri" type="submit">💾 ${L('儲存案件', 'Save case')}</button></div></form>`);
 }
 function validate(next) {
  if (!next.issue || !category(next)) { toast(L('請填異常描述並選擇分類', 'Enter the issue and category')); return false; }
  if (!Number.isFinite(next.progress) || next.progress < 0 || next.progress > 100) { toast(L('完成度必須介於 0–100', 'Progress must be 0–100')); return false; }
  if (closed(next) && !next.evidence) { toast(L('結案前請填驗證／結案依據', 'Closure evidence is required')); return false; }
  if (closed(next)) next.progress = 100;
  return true;
 }
 async function saveEdit() {
  const before = editing, id = before ? before.id : 'abn_' + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '_' + Math.random().toString(36).slice(2));
  const next = Object.assign({}, before || {}, {id, kind:before ? before.kind : creatingScope === 'internal' ? 'abn_internal' : 'abn'});
  ['case','category','date','target','owner','cust','style','po','status','sev','issue','root','imm','ca','remarks','evidence'].forEach(k => next[k] = val(k).trim());
  next.progress = Number(val('progress'));
  if (!next.case) next.case = (internal(next) ? 'INT-' : 'AR-') + date().replace(/-/g, '') + '-' + id.slice(-8).toUpperCase();
  if (allCases().some(r => r.id !== id && r.case === next.case)) { toast(L('案件編號重複，請更換', 'Case number already exists')); return; }
  if (!validate(next)) return;
  const text = val('update').trim() || L(before ? '更新案件資料' : '建立案件', before ? 'Case updated' : 'Case created');
  const h = history(next); h.push({d:nowStamp(), src:next.owner || 'VRT ERP', t:text, status:next.status, progress:next.progress});
  next.hist = JSON.stringify(h); next.latest = text; next.updated_at = nowStamp();
  await save(next, before);
 }
 function progress(encoded) {
  const r = find(encoded); if (!r) return;
  editing = copy(r);
  showModal(`<h2>${L('更新進度', 'Update progress')} · ${esc(r.case)}</h2><form onsubmit="event.preventDefault();AbnormalManager.saveProgress()"><div class="grid2" style="gap:10px">
   <label>${L('狀態', 'Status')}<select class="inp" id="am_status">${opts(STATUSES, r.status)}</select></label>
   ${input('progress', L('完成度 %', 'Progress %'), closed(r) ? 100 : r.progress || 0, 'number')}
   ${input('owner', L('負責人', 'Owner'), r.owner)}${input('target', L('目標期限', 'Due date'), r.target, 'date')}
   ${area('update', L('本次進度（必填）', 'Progress note (required)'), '')}
   ${area('evidence', L('驗證／結案依據（結案必填）', 'Verification / closure evidence'), r.evidence)}</div>
   <p class="small muted">${L('儲存後會追加時間軸，保留之前的紀錄。', 'Saving appends to the timeline and preserves earlier entries.')}</p>
   <button type="button" class="btn" onclick="closeDrawer()">${L('取消', 'Cancel')}</button> <button class="btn pri" type="submit">💾 ${L('儲存進度', 'Save progress')}</button></form>`);
 }
 async function saveProgress() {
  if (!editing) return;
  const text = val('update').trim(); if (!text) { toast(L('請填本次進度', 'Enter a progress note')); return; }
  const next = Object.assign({}, editing, {status:val('status'), progress:Number(val('progress')), owner:val('owner').trim(), target:val('target'), evidence:val('evidence').trim()});
  // Legacy cases may remain unclassified until their full case form is edited.
  if (!Number.isFinite(next.progress) || next.progress < 0 || next.progress > 100) { toast(L('完成度必須介於 0–100', 'Progress must be 0–100')); return; }
  if (closed(next)) { if (!next.evidence) { toast(L('結案前請填驗證／結案依據', 'Closure evidence is required')); return; } next.progress = 100; }
  const h = history(next); h.push({d:nowStamp(), src:next.owner || 'VRT ERP', t:text, status:next.status, progress:next.progress});
  next.hist = JSON.stringify(h); next.latest = text; next.updated_at = nowStamp();
  await save(next, editing);
 }

 function tabs() {
  const st = state(), scope = st.scope || 'formal', all = allCases();
  return `<div class="toolbar"><div class="seg">${[['formal', L('正式異常', 'Formal')], ['internal', L('內部異常', 'Internal')]].map(([k, title]) => `<button class="${scope === k ? 'on' : ''}" onclick="AbnormalManager.scope('${k}')">${title} ${all.filter(r => internal(r) === (k === 'internal')).length}</button>`).join('')}</div></div>`;
 }

 function periodMatch(r,st){
  const p=st.abnPeriod||'all',d=st.abnDate||date(),v=String(r.date||'').slice(0,10);
  if(p==='all')return true;if(p==='day')return v===d;if(p==='month')return v.slice(0,7)===d.slice(0,7);if(p==='year')return v.slice(0,4)===d.slice(0,4);
  const x=new Date(d+'T00:00:00Z'),y=new Date(v+'T00:00:00Z');if(isNaN(x)||isNaN(y))return false;x.setUTCDate(x.getUTCDate()-((x.getUTCDay()+6)%7));return y>=x&&y.getTime()<x.getTime()+7*86400000;
 }
 let visible=[];
 function chartCases(list){
  const groups=CATEGORIES.concat([['unclassified','未分類','Unclassified']]).map(c=>({c,n:list.filter(r=>(category(r)?.[0]||'unclassified')===c[0]).length})).filter(x=>x.n);
  return '<div class="panel"><h2>類別分布 / Cases by category</h2>'+groups.map(({c,n})=>'<div style="display:grid;grid-template-columns:minmax(120px,1fr) 2fr 30px;gap:8px;align-items:center;margin:8px 0"><button class="btn sm" onclick="S(\'abnormal\').category=\''+c[0]+'\';rerender()">'+esc(c[1]+' / '+c[2])+'</button><div style="height:14px;background:var(--line);border-radius:6px"><div style="height:100%;width:'+(100*n/Math.max(1,list.length))+'%;background:#3e8ab5;border-radius:6px"></div></div><b>'+n+'</b></div>').join('')+(!groups.length?'<p class="small muted">無資料 / No cases</p>':'')+'</div>';
 }
 function reportFiltered(){
  const st=state(),list=visible.slice(),scope=st.scope==='internal'?'內部參考 / Internal only — not for external distribution':'正式案件 / Formal cases',groups=CATEGORIES.concat([['unclassified','未分類','Unclassified']]).map(c=>({c,n:list.filter(r=>(category(r)?.[0]||'unclassified')===c[0]).length})).filter(x=>x.n);
  const h='<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>VRT Abnormal Report</title><style>body{font:14px/1.5 Arial,sans-serif;color:#16334a;max-width:1000px;margin:32px auto;padding:20px}h1{font-size:24px}table{width:100%;border-collapse:collapse}td,th{padding:9px;border:1px solid #c8d9e2;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere}th{background:#194b68;color:#fff}.b{background:#388bb9;height:18px;display:inline-block;vertical-align:middle}article{break-inside:avoid;border-bottom:1px solid #b9cad5;padding:10px 0}small{color:#587185}</style><h1>VRT 異常分析報告 / Abnormal Case Report</h1><p>'+esc(scope)+' · '+esc(st.abnPeriod||'all')+' · '+esc(st.abnDate||date())+'</p><h2>摘要 / Summary</h2><p>案件 / Cases: '+list.length+' | 未結案 / Open: '+list.filter(r=>!closed(r)).length+' | 已結案 / Closed: '+list.filter(closed).length+'</p><h2>分類 / Categories</h2>'+groups.map(({c,n})=>'<p>'+esc(c[1]+' / '+c[2])+' <span class="b" style="width:'+Math.round(350*n/Math.max(1,list.length))+'px"></span> '+n+'</p>').join('')+'<h2>案件明細 / Case details</h2><p><small>案件內容保留原文；英文欄名及分類為雙語，未自動翻譯內文。 / Case text is retained in its original language.</small></p>'+list.map(r=>'<article><b>'+esc(r.case+' · '+r.date+' · '+(category(r)?category(r).slice(1).join(' / '):'未分類 / Unclassified'))+'</b><p>'+esc(r.issue||'')+'</p><p>最新 / Latest: '+esc(r.latest||'—')+'</p><p>負責 / Owner: '+esc(r.owner||'—')+' | 期限 / Due: '+esc(r.target||'—')+' | 狀態 / Status: '+esc((STATUSES.find(x=>x[0]===r.status)||['',r.status||'—','']).slice(1).join(' / '))+'</p></article>').join('')+'</html>';
  const u=URL.createObjectURL(new Blob([h],{type:'text/html;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='VRT-Abnormal-'+(st.scope||'formal')+'-'+(st.abnDate||date())+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500);
 }
 RENDER.abnormal = function () {
  const st = state(), scope = st.scope || 'formal', isInternal = scope === 'internal';
  if (!isInternal && st.view === 'reports') {
   const previous = st.v; st.v = 'rep'; const h = legacyRender(); st.v = previous;
   return tabs() + `<button class="btn sm" onclick="S('abnormal').view='cases';rerender()">← ${L('返回案件', 'Back to cases')}</button>` + h;
  }
  const all = allCases().filter(r => internal(r) === isInternal && periodMatch(r,st)), open = all.filter(r => !closed(r));
  const overdue = open.filter(r => r.target && r.target < date());
  let h = pageHead('abnormal', `<button class="btn sm pri" onclick="AbnormalManager.edit()">＋ ${L('新增案件', 'New case')}</button>` + (window.AbnormalInbox?AbnormalInbox.toolbar():'') + (isInternal ? '' : `<button class="btn sm" onclick="S('abnormal').view='reports';rerender()">${L('正式月報', 'Formal monthly report')}</button>`));
  h += tabs() + (isInternal ? `<p class="note">🔒 ${L('僅內部追蹤，不納入台北月報、不發 Telegram。', 'Internal tracking only. Excluded from Taipei reports and Telegram.')}</p>` : '');
  h += `<div class="toolbar"><label>期間 / Period <select class="inp" onchange="S('abnormal').abnPeriod=this.value;rerender()">${opts([['all','全部','All'],['day','日','Day'],['week','週','Week'],['month','月','Month'],['year','年','Year']],st.abnPeriod||'all')}</select></label><input class="inp" type="date" value="${esc(st.abnDate||date())}" onchange="S('abnormal').abnDate=this.value;rerender()"><button class="btn sm" onclick="AbnormalManager.reportFiltered()">📊 中英報告 / Report</button></div>`;
  h += `<div class="toolbar" style="gap:8px;flex-wrap:wrap"><label>${L('分類', 'Category')} <select class="inp" style="width:auto" onchange="S('abnormal').category=this.value;rerender()"><option value="">${L('全部分類', 'All categories')}</option>${opts(CATEGORIES, st.category)}<option value="unclassified" ${st.category === 'unclassified' ? 'selected' : ''}>${L('未分類（舊資料）', 'Unclassified (existing)')}</option></select></label>
   <label>${L('狀態', 'Status')} <select class="inp" style="width:auto" onchange="S('abnormal').statusFilter=this.value;rerender()"><option value="">${L('全部狀態', 'All statuses')}</option>${opts(STATUSES, st.statusFilter)}<option value="overdue" ${st.statusFilter === 'overdue' ? 'selected' : ''}>${L('已逾期', 'Overdue')}</option></select></label>
   <label>${L('排序', 'Sort')} <select class="inp" style="width:auto" onchange="S('abnormal').caseSort=this.value;rerender()">${opts([['updated', '最近更新', 'Recently updated'], ['event', '事件日期', 'Event date'], ['subject', '案件主題', 'Subject'], ['code', '案件編號', 'Case number']], st.caseSort || 'updated')}</select></label>
   <input class="inp" style="width:240px" aria-label="${esc(L('搜尋案件', 'Search cases'))}" placeholder="${esc(L('搜尋編號、負責人、內容…', 'Search case, owner, issue…'))}" value="${esc(st.caseSearch || '')}" onchange="S('abnormal').caseSearch=this.value;rerender()"></div>`;
  const query = String(st.caseSearch || '').trim().toLowerCase();
  const list = all.filter(r => (!st.category || (st.category === 'unclassified' ? !category(r) : r.category === st.category)) &&
   (!st.statusFilter || (st.statusFilter === 'overdue' ? overdue.includes(r) : r.status === st.statusFilter)) &&
   (!query || [r.case,r.issue,r.owner,r.cust,r.style,r.po,r.latest,r.notes].join(' ').toLowerCase().includes(query)))
   .sort((a, b) => Number(closed(a)) - Number(closed(b)) || (st.caseSort === 'subject' ? String(a.issue || '').localeCompare(String(b.issue || '')) : st.caseSort === 'code' ? String(a.case || '').localeCompare(String(b.case || '')) : st.caseSort === 'event' ? String(b.latest_source_at || b.date || '').localeCompare(String(a.latest_source_at || a.date || '')) : String(b.updated_at || b.date || '').localeCompare(String(a.updated_at || a.date || ''))));
  visible=list;const opened=list.filter(r=>!closed(r)),late=opened.filter(r=>r.target&&r.target<date());
  h += `<div class="kpis">${kpi(L('案件總數','Total cases'),list.length)}${kpi(L('未結案','Open'),opened.length)}${kpi(L('已結案','Closed'),list.length-opened.length)}${kpi(L('已逾期','Overdue'),late.length,'','',late.length?'warn':'good')}</div>`+chartCases(list);
  h += list.map(r => window.abnCaseCard(r)).join('') || `<div class="panel empty">${L('沒有符合的案件，可按「新增案件」建立。', 'No matching cases. Use New case to add one.')}</div>`;
  return h;
 };
 // Internal records use a separate kind. Existing monthly-report queries only read kind=abn.
 const blocked = (k, id) => k === 'abnormal' && (state().scope === 'internal' || internal(allCases().find(r => r.id === id)));
 const originalSend = window.sendSummary;
 window.sendSummary = function (k, id) { if (blocked(k, id)) { toast(L('內部異常不發送 Telegram', 'Internal cases cannot be sent to Telegram')); return; } return originalSend.apply(this, arguments); };
 const originalCopy = window.abnCopy;
 window.abnCopy = function () { if (state().scope === 'internal') { toast(L('內部異常不產生對外月報', 'Internal cases are excluded from external reports')); return; } return originalCopy.apply(this, arguments); };
 const originalMonth = window.abnMonthText;
 window.abnMonthText = function () { return state().scope === 'internal' ? '' : originalMonth.apply(this, arguments); };
 window.AbnormalManager = {categories:CATEGORIES, records:allCases, reportFiltered, history, persistCase, controls, edit, progress, saveEdit, saveProgress,
  scope:scope => { state().scope = scope; state().view = 'cases'; state().category = ''; state().statusFilter = ''; state().caseSearch = ''; rerender(); }};
 if (typeof rerender === 'function' && /abnormal/.test(location.hash)) rerender();
})();

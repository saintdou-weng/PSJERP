/* PSJERP 主輔料價格追蹤 v1.0
   資料：W_CPU795 採購單價（DB.price）。每個料號（＋尺寸、單位、幣別）算期間加權均價，
   對「期間前最後一次」與「去年同期」，看漲跌、多付多少、用在哪些客戶款式。
   第 1 層：主料／輔料卡＋廠商表 → 第 2 層：料號表 → 第 3 層：料號歷史（年表、曲線、每一筆採購）。
   漲價通知試算：廠商／料名關鍵字＋漲幅＋生效日 → 用近 12 個月採購量估一年多付多少（存在這台裝置）。 */
(function(){
 if(typeof RENDER==='undefined')return;
 const K='pricetrack', L=(z,e)=>LANG===0?z:e;
 Object.assign(T,{pricetrack:['主輔料價格追蹤','Material price tracking','តាមដានតម្លៃសម្ភារៈ'],
  sub_pricetrack:['W_CPU795 每次採購單價：每個料號本期均價對上一次、去年同期，看漲多少、多付多少、用在哪些客戶款式；可加漲價通知試算一年影響。點料號看歷史。','Purchase price per item vs last purchase and same period last year; extra cost; customers affected; price-notice simulation.']});
 try{ if(!LS.get('psjerp_nav6_'+K)){const s=S(K);s.pt='Y';s.anchor=ymd(TODAY)} }catch(e){}
 const PT={type:'',sup:'',q:'',only:'',sort:'extra',notice:null,multi:{},gran:''};
 window.PT_=PT;
 const FAB=/^(Y|YD|YDS|YARD|M|MT|MTR|METER|KG|KGS|LB|LBS)$/i, FABN=/布|FABRIC|TWILL|POPLIN|JERSEY|CANVAS|DRILL|OXFORD|LINING|FUSING|INTERLINING|KNIT|DENIM/i;
 const typeOf=r=>(FAB.test(String(r.unit||'').trim())||FABN.test(r.material||''))?'main':'trim';
 const d10=v=>String(v||'').slice(0,10);
 const opt=(v,l,c)=>`<option value="${esc(v)}" ${String(v)===String(c)?'selected':''}>${esc(l)}</option>`;
 const up=r=>{const v=+(r.unit_price!=null?r.unit_price:r.price);return isFinite(v)&&v>0?v:null};
 const keyOf=r=>[keyN(r.material_no||r.material),keyN(r.size),keyN(/^K$/i.test(r.unit||'')?'PC':r.unit),keyN(r.currency||'USD')].join('|');
 const unitOf=r=>/^K$/i.test(r.unit||'')?'PC':(r.unit||'');
 const qn=r=>(+r.qty||0)*(/^K$/i.test(r.unit||'')?1000:1);   /* 單位 K：數量是千個 → 換成個，配每個單價 */
 const wav=rs=>{const q=sum(rs,qn);return q>0?sum(rs,r=>qn(r)*up(r))/q:(rs.length?sum(rs,up)/rs.length:null)};
 const pct=(a,b)=>(a!=null&&b)?(a/b-1)*100:null;
 const chip=v=>v==null?'<span class="muted">—</span>':`<b style="color:${v>0.05?'var(--crit,#d33)':v<-0.05?'var(--ok,#2a8)':'inherit'}">${v>0?'▲':v<0?'▼':''}${fmt(Math.abs(v),1)}%</b>`;
 const p3=v=>v==null?'—':(v<0.1?fmt(v,4):fmt(v,3));
 const ordIdx=()=>{ if(GC.has('ptord'))return GC.get('ptord'); const m=new Map(); try{ordersView().forEach(o=>{const k=keyN(o.my_no);if(k&&!m.has(k))m.set(k,o)})}catch(e){} GC.set('ptord',m); return m };
 const custOf=r=>{const o=ordIdx().get(keyN(r.my_no));return o?[o.cust||'',o.style||'']:null};

 /* 所有料號的歷史（全部期間，只算一次） */
 function items(){ if(GC.has('ptitems'))return GC.get('ptitems'); const M=new Map();
  live(DB.price||[]).forEach(r=>{ if(!up(r)||!d10(r.purchase_date))return; const k=keyOf(r); let it=M.get(k);
   if(!it)M.set(k,it={k,no:r.material_no||'',name:r.material||'',size:r.size||'',unit:unitOf(r),cur:r.currency||'USD',type:typeOf(r),rows:[],sups:new Set()});
   it.rows.push(r); if(r.supplier)it.sups.add(r.supplier); if(!it.name&&r.material)it.name=r.material });
  const out=[...M.values()]; out.forEach(it=>{ it.rows.sort((a,b)=>d10(a.purchase_date).localeCompare(d10(b.purchase_date))); const ps=it.rows.map(up); it.min=Math.min(...ps); it.max=Math.max(...ps); it.first=d10(it.rows[0].purchase_date); it.last=d10(it.rows[it.rows.length-1].purchase_date) });
  GC.set('ptitems',out); return out }

 function ptKey(r,p){const d=d10(r.purchase_date);if(p==='Y')return d.slice(0,4);if(p==='D')return d;if(p==='W'){const x=parseD(d);return x?ymd(addD(x,-((x.getDay()+6)%7))):''}if(p==='Q')return d.slice(0,4)+'-Q'+Math.ceil(+d.slice(5,7)/3);return d.slice(0,7)}
 function ptMulti(){const p=S(K).pt;if(PT.gran!==p){PT.gran=p;delete PT.multi.period}return PT.multi}
 const ptFields=[['supplier','廠商','Supplier'],['material_no','料號','Item code'],['currency','幣別','Currency'],['type','類別','Category'],['customer','客戶','Customer'],['style','款式','Style'],['purchase_no','採購單','Purchase PO']];
 function ptVal(r,k){return k==='type'?typeOf(r):k==='customer'?(custOf(r)||[])[0]:k==='style'?(custOf(r)||[])[1]:r[k]}
 function ptRowOK(r){return Object.entries(ptMulti()).every(([k,v])=>k==='period'||!v.length||v.includes(String(ptVal(r,k)||'')))}
 function ptMultiHTML(R){const f=ptMulti(),p=S(K).pt,raw=live(DB.price||[]),scope=raw.filter(r=>f.period?.length?f.period.includes(ptKey(r,p)):R.all||inR(r.purchase_date,R));const sel=(k,l,values)=>{const chosen=f[k]||[],vals=[...new Set([...values,...chosen].filter(Boolean).map(String))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));if(!vals.length)return '';return '<label style="display:grid;min-width:0;gap:3px"><span class="small muted">'+esc(l)+'</span><select multiple data-vrt-multi data-vrt-key="pt-'+k+'" class="inp" onchange="ptMultiSet(\''+k+'\',this)"><option value="">'+L('全部','All')+'</option>'+vals.map(v=>'<option value="'+esc(v)+'" '+(chosen.includes(v)?'selected':'')+'>'+esc(k==='type'?(v==='main'?L('主料','Fabric'):L('輔料','Trims')):v)+'</option>').join('')+'</select></label>'};return '<div class="panel" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(135px,100%),1fr));gap:6px;margin:8px 0">'+(!['ALL','C'].includes(p)?sel('period',L('期間（多選）','Periods'),raw.map(r=>ptKey(r,p))):'')+ptFields.map(([k,z,e])=>sel(k,L(z,e),scope.map(r=>ptVal(r,k)))).join('')+'<button class="btn sm" onclick="ptMultiClear()">'+L('清除篩選','Clear filters')+'</button></div>'}
 window.ptMultiSet=(k,e)=>{ptMulti()[k]=[...e.selectedOptions].map(o=>o.value).filter(Boolean);rerender()};
 window.ptMultiClear=()=>{PT.multi={};PT.type='';PT.sup='';PT.only='';PT.q='';rerender()};
 function calc(R){ const mf=ptMulti(),periods=mf.period||[],mode=S(K).pt,ck='ptcalc|'+(R.all?'all':ymd(R.from)+'|'+ymd(R.to))+'|'+mode+'|'+JSON.stringify(mf); if(GC.has(ck))return GC.get(ck);
  const Ry=R.all?null:{from:new Date(R.from.getFullYear()-1,R.from.getMonth(),R.from.getDate()),to:new Date(R.to.getFullYear()-1,R.to.getMonth(),R.to.getDate())};
  const res=[]; items().forEach(it=>{ let ins,before;const scoped=it.rows.filter(ptRowOK);if(!scoped.length)return;
   if(periods.length){ins=scoped.filter(r=>periods.includes(ptKey(r,mode)));if(!ins.length)return;const fd=d10(ins[0].purchase_date),pr=scoped.filter(r=>d10(r.purchase_date)<fd),pd=pr.length?d10(pr[pr.length-1].purchase_date):null;before=pd?pr.filter(r=>d10(r.purchase_date)===pd):[];}
   else if(R.all){ const lastD=d10(scoped[scoped.length-1].purchase_date); ins=scoped.filter(r=>d10(r.purchase_date)===lastD); const pr=scoped.filter(r=>d10(r.purchase_date)<lastD); const pd=pr.length?d10(pr[pr.length-1].purchase_date):null; before=pd?pr.filter(r=>d10(r.purchase_date)===pd):[] }
   else { ins=scoped.filter(r=>inR(r.purchase_date,R)); if(!ins.length)return; const fd=ymd(R.from); const pr=scoped.filter(r=>d10(r.purchase_date)<fd); const pd=pr.length?d10(pr[pr.length-1].purchase_date):null; before=pd?pr.filter(r=>d10(r.purchase_date)===pd):[] }
   const cur=wav(ins), prev=before.length?wav(before):null, yoy=Ry&&!periods.length?wav(scoped.filter(r=>inR(r.purchase_date,Ry))):null;
   const qty=sum(ins,qn), amt=sum(ins,r=>qn(r)*up(r));
   const cus=new Set(); ins.forEach(r=>{const c=custOf(r);if(c&&c[0])cus.add(c[0])});
   res.push({it,ins,cur,prev,prevD:before.length?d10(before[0].purchase_date):'',yoy,chg:pct(cur,prev),chgY:pct(cur,yoy),qty,amt,extra:(prev!=null&&cur!=null)?(cur-prev)*qty:null,sups:[...new Set(ins.map(r=>r.supplier).filter(Boolean))],cus:[...cus]}) });
  GC.set(ck,res); return res }

 const filt=(rows)=>rows.filter(x=>(!PT.type||x.it.type===PT.type)&&(!PT.sup||x.sups.includes(PT.sup))&&(!PT.only||(PT.only==='up'?(x.chg||0)>0.05:(x.chg||0)<-0.05))&&(!PT.q||[x.it.no,x.it.name,x.it.size,...x.sups,...x.cus].join(' ').toUpperCase().includes(PT.q.toUpperCase())));

 /* ── 漲價通知（這台裝置） ── */
 const NK='psjerp_pricenotice';
 const notices=()=>{try{return LS.get(NK)||[]}catch(e){return []}};
 const setNotices=a=>{LS.set(NK,a);GC.delete('ptnot');rerender()};
 function noticeCalc(n){ const to=TODAY, from=addD(TODAY,-365); const s=String(n.sup||'').toUpperCase().trim(), kws=String(n.kw||'').toUpperCase().split(/[,，、;；]+/).map(x=>x.trim()).filter(Boolean);
  /* 廠商：直接跟它買的＋同料號曾跟它買過的（例：YKK 拉鍊也經大江 TACHIANG 進）；料名關鍵字（逗號分開，任一個符合）也算 */
  const brand=new Set(); if(s)live(DB.price||[]).forEach(r=>{if(String(r.supplier||'').toUpperCase().includes(s)&&r.material_no)brand.add(keyN(r.material_no))});
  const txt=r=>(String(r.material||'')+' '+String(r.material_no||'')).toUpperCase();
  const hit=r=>(s&&(String(r.supplier||'').toUpperCase().includes(s)||brand.has(keyN(r.material_no))||txt(r).includes(s)))||kws.some(k=>txt(r).includes(k));
  const rs=live(DB.price||[]).filter(r=>up(r)&&inR(r.purchase_date,{from,to})&&hit(r));
  const amt=sum(rs,r=>qn(r)*up(r)); const by=new Map(); rs.forEach(r=>{const k=keyOf(r);let b=by.get(k);if(!b)by.set(k,b={no:r.material_no,name:r.material,size:r.size,unit:unitOf(r),qty:0,amt:0,sups:new Set(),cus:new Set()});b.qty+=qn(r);b.amt+=qn(r)*up(r);if(r.supplier)b.sups.add(r.supplier);const c=custOf(r);if(c&&c[0])b.cus.add(c[0])});
  const tot=sum(live(DB.price||[]).filter(r=>up(r)&&inR(r.purchase_date,{from,to})),r=>qn(r)*up(r));
  const bs=new Map(); rs.forEach(r=>{const k=r.supplier||'—';bs.set(k,(bs.get(k)||0)+qn(r)*up(r))});
  return {rs,amt,extra:amt*(+n.pct||0)/100,share:tot?amt/tot*100:null,items:[...by.values()].sort((a,b)=>b.amt-a.amt),bySup:[...bs.entries()].sort((a,b)=>b[1]-a[1])} }

 let LOADING=false;
 function render(){ const st=S(K), R=st.pt==='ALL'?{all:true}:rangeOf(st);
  /* 開頁時整包資料庫還在載入：價格先讀到舊物件就被換掉 → 重讀一次 */
  if(window.dsLoaded&&dsLoaded('price')&&!(DB.price||[]).length&&(DB.erpfiles||[]).some(f=>f.rep==='cpu795')&&window.DS_LAZY&&!LOADING){ DS_LAZY.LOADED.delete('price') }
  if(window.dsLoaded&&!dsLoaded('price')){ if(!LOADING&&window.ensureDS){LOADING=true;ensureDS(['price']).then(()=>{LOADING=false;GC.delete('ptitems');[...GC.keys()].forEach(k=>{if(String(k).startsWith('ptcalc'))GC.delete(k)});if(CUR===K)rerender()}).catch(e=>{LOADING=false;try{toast(String(e.message||e))}catch(_){}})}
   return pageHead(K)+`<div class="note">⏳ ${L('讀取採購單價（W_CPU795）…資料較多，約需十幾秒','Loading purchase prices…')}</div>` }
  let h=pageHead(K,`<button class="btn sm" onclick="ptExport()">⬇ ${L('匯出 Excel','Export')}</button>`);
  h+=pnav(K,{all:true});
  if(!(DB.price||[]).length)return h+`<div class="note">${L('還沒有採購單價資料（W_CPU795）。請到「收件匣・匯入」匯入 W_CPU795 採購單價報表。','No purchase-price data (W_CPU795) yet.')}</div>`;
  h+=ptMultiHTML(R);if(ptMulti().period?.length)h+='<p class="small muted">'+L('多期間以首次符合採購日前的最後一次交易為對照；去年同期暫不計。','Multi-period comparison uses last purchase before first matching purchase; YoY unavailable.')+'</p>';const all=calc(R), rows=filt(all);
  const cat=t=>{const rs=all.filter(x=>x.it.type===t);return {n:rs.length,amt:sum(rs,'amt'),up:rs.filter(x=>(x.chg||0)>0.05).length,dn:rs.filter(x=>(x.chg||0)<-0.05).length,ex:sum(rs,x=>x.extra||0)}};
  const card=(t,ic,l)=>{const c=cat(t);return `<div class="kpi ${PT.type===t?'on':''}" style="cursor:pointer;${PT.type===t?'outline:2px solid var(--accent,#c9a227)':''}" onclick="ptSet('type','${PT.type===t?'':t}')"><div class="l">${ic} ${l}</div><div class="v num">${fmt(c.n)}<small> ${L('項','items')}</small></div><div class="d">${L('採購額','Spend')} ${money(c.amt,0)} · ▲${c.up} ▼${c.dn}<br>${L('比上次多付','Extra vs last')} <b>${money(c.ex,0)}</b></div></div>`};
  h+=`<div class="kpis">${card('main','🧶',L('主料（布）','Fabric'))}${card('trim','🧷',L('輔料','Trims'))}${kpi(L('漲價項目','Items up'),fmt(rows.filter(x=>(x.chg||0)>0.05).length),'',L('降價 ','Down ')+fmt(rows.filter(x=>(x.chg||0)<-0.05).length))}${kpi(L('本期比上次多付','Extra paid vs last price'),money(sum(rows,x=>x.extra||0),0),'',L('＝(本期均價−上次單價)×本期數量','(avg − last) × qty'))}</div>`;
  /* 廠商表 */
  const S2=new Map(); all.filter(x=>!PT.type||x.it.type===PT.type).forEach(x=>(x.sups.length?x.sups:['—']).forEach(s=>{let a=S2.get(s);if(!a)S2.set(s,a={s,n:0,amt:0,up:0,ex:0,w:0,wc:0});a.n++;const sh=x.amt/(x.sups.length||1);a.amt+=sh;if((x.chg||0)>0.05)a.up++;a.ex+=(x.extra||0)/(x.sups.length||1);if(x.chg!=null){a.w+=sh;a.wc+=sh*x.chg}}));
  const sups=[...S2.values()].sort((a,b)=>b.amt-a.amt);
  h+=`<details class="panel" ${PT.sup?'':'open'} style="margin:10px 0"><summary><b>🏭 ${L('廠商比較','By supplier')}</b> <span class="small muted">${L('點廠商只看它的料號','tap a supplier to filter')}</span></summary><div class="tbl-wrap"><table class="t cards"><thead><tr><th>${L('廠商','Supplier')}</th><th class="r">${L('料號數','Items')}</th><th class="r">${L('採購額','Spend')}</th><th class="r">${L('均價變化（金額加權）','Avg change')}</th><th class="r">${L('漲價項','Up')}</th><th class="r">${L('多付','Extra')}</th></tr></thead><tbody>${sups.slice(0,40).map(a=>`<tr style="cursor:pointer" onclick="ptSet('sup',${esc(JSON.stringify(PT.sup===a.s?'':a.s))})" class="${PT.sup===a.s?'on':''}"><td class="lead" data-l="">${esc(a.s)}${PT.sup===a.s?' ✔':''}</td><td class="r num" data-l="${L('料號數','Items')}">${fmt(a.n)}</td><td class="r num" data-l="${L('採購額','Spend')}">${money(a.amt,0)}</td><td class="r" data-l="${L('均價變化','Avg change')}">${chip(a.w?a.wc/a.w:null)}</td><td class="r num" data-l="${L('漲價項','Up')}">${fmt(a.up)}</td><td class="r num" data-l="${L('多付','Extra')}">${money(a.ex,0)}</td></tr>`).join('')}</tbody></table></div></details>`;
  /* 漲價通知 */
  const N=notices();
  h+=`<details class="panel" ${N.length?'open':''} style="margin:10px 0"><summary><b>📣 ${L('漲價通知試算','Price-increase notices')}</b> <span class="small muted">${L('廠商來信說要漲價時，加在這裡，用近 12 個月採購量估一年多付多少（存在這台裝置）','add a supplier notice; impact from the last 12 months purchases')}</span></summary>
   <div class="row" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0"><input class="inp" id="ptnS" placeholder="${L('廠商關鍵字（例：YKK）','Supplier keyword')}" style="width:150px"><input class="inp" id="ptnK" placeholder="${L('料名關鍵字，逗號分開（可空）','Item keywords, comma-separated')}" style="width:220px"><input class="inp" id="ptnP" type="number" step="0.1" placeholder="${L('漲幅 %','Increase %')}" style="width:90px"><input class="inp" id="ptnD" type="date" title="${L('生效日','Effective')}"><button class="btn sm pri" onclick="ptAddN()">＋ ${L('加入','Add')}</button></div>
   ${N.length?`<div class="tbl-wrap"><table class="t cards"><thead><tr><th>${L('通知','Notice')}</th><th>${L('生效日','Effective')}</th><th class="r">${L('近 12 月採購額','12-mo spend')}</th><th class="r">${L('佔全部採購','Share')}</th><th class="r">${L('一年多付（估）','Extra / yr')}</th><th></th></tr></thead><tbody>${N.map((n,i)=>{const c=noticeCalc(n);return `<tr style="cursor:pointer" onclick="ptNotice(${i})"><td class="lead" data-l="">${esc(n.sup||'')}${n.kw?' · '+esc(n.kw):''} <b>+${fmt(+n.pct,1)}%</b></td><td data-l="${L('生效日','Effective')}">${esc(n.from||'—')}</td><td class="r num" data-l="${L('近 12 月採購額','12-mo spend')}">${money(c.amt,0)}</td><td class="r num" data-l="${L('佔全部採購','Share')}">${c.share==null?'—':fmt(c.share,1)+'%'}</td><td class="r num" data-l="${L('一年多付','Extra / yr')}"><b>${money(c.extra,0)}</b></td><td data-l=""><button class="btn sm" onclick="event.stopPropagation();ptDelN(${i})">✕</button></td></tr>`}).join('')}</tbody></table></div>`:`<p class="small muted">${L('還沒有通知。','No notices yet.')}</p>`}</details>`;
  /* 料號表 */
  const so={extra:(a,b)=>(b.extra||0)-(a.extra||0),chg:(a,b)=>(b.chg??-1e9)-(a.chg??-1e9),amt:(a,b)=>b.amt-a.amt,name:(a,b)=>String(a.it.name).localeCompare(String(b.it.name))}[PT.sort];
  rows.sort(so);
  h+=`<div class="panel" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0"><input class="inp" placeholder="🔍 ${L('料號／料名／廠商／客戶','Item / supplier / customer')}" value="${esc(PT.q)}" onchange="ptSet('q',this.value)" style="min-width:200px">
   <div class="seg">${[['','全部','All'],['up','只看漲價','Up only'],['dn','只看降價','Down only']].map(([v,z,e])=>`<button class="${PT.only===v?'on':''}" onclick="ptSet('only','${v}')">${L(z,e)}</button>`).join('')}</div>
   <select class="inp" onchange="ptSet('sort',this.value)">${[['extra','多付最多','Most extra'],['chg','漲幅最大','Biggest rise'],['amt','採購額最大','Biggest spend'],['name','料名','Name']].map(([v,z,e])=>opt(v,L('排序：','Sort: ')+L(z,e),PT.sort)).join('')}</select>
   ${PT.type||PT.sup?`<button class="btn sm" onclick="PT_.type='';PT_.sup='';rerender()">✕ ${esc([PT.type==='main'?L('主料','Fabric'):PT.type==='trim'?L('輔料','Trims'):'',PT.sup].filter(Boolean).join(' · '))}</button>`:''}<span class="small muted">${fmt(rows.length)} ${L('項','items')}</span></div>`;
  if(!rows.length)return h+`<div class="note">${L('這段期間沒有符合的採購。換個期間（年／全部）或清掉篩選。','No purchases in this period.')}</div>`;
  h+=`<div class="tbl-wrap"><table class="t cards"><thead><tr><th>${L('料號／料名','Item')}</th><th>${L('廠商','Supplier')}</th><th class="r">${R.all?L('最近單價','Latest'):L('本期均價','Period avg')}</th><th class="r">${L('上次單價','Last price')}</th><th class="r">${L('比上次','vs last')}</th><th class="r">${L('比去年同期','vs LY')}</th><th class="r">${L('歷史最低～最高','Low–high')}</th><th class="r">${L('數量','Qty')}</th><th class="r">${L('金額','Amount')}</th><th class="r">${L('多付','Extra')}</th><th>${L('客戶','Customers')}</th></tr></thead><tbody>`;
  rows.slice(0,300).forEach(x=>{ const it=x.it;
   h+=`<tr style="cursor:pointer" onclick="ptOpen(${esc(JSON.stringify(it.k))})"><td class="lead" data-l=""><span class="mono">${esc(it.no)}</span> ${it.type==='main'?'🧶':'🧷'} ${esc(it.name)}${it.size?` <span class="small muted">${esc(it.size)}</span>`:''}</td><td data-l="${L('廠商','Supplier')}" class="small">${esc(x.sups.join(', '))}</td><td class="r num" data-l="${L('本期均價','Avg')}">${p3(x.cur)} <span class="small muted">${esc(it.cur)}/${esc(it.unit)}</span></td><td class="r num" data-l="${L('上次單價','Last')}">${p3(x.prev)}${x.prevD?`<div class="small muted">${esc(x.prevD)}</div>`:''}</td><td class="r" data-l="${L('比上次','vs last')}">${chip(x.chg)}</td><td class="r" data-l="${L('比去年同期','vs LY')}">${chip(x.chgY)}</td><td class="r num small" data-l="${L('最低～最高','Low–high')}">${p3(it.min)}～${p3(it.max)}</td><td class="r num" data-l="${L('數量','Qty')}">${fmt(x.qty)}</td><td class="r num" data-l="${L('金額','Amount')}">${money(x.amt,0)}</td><td class="r num" data-l="${L('多付','Extra')}">${x.extra==null?'—':money(x.extra,0)}</td><td class="small" data-l="${L('客戶','Customers')}">${esc(x.cus.slice(0,4).join(', '))}${x.cus.length>4?'…':''}</td></tr>` });
  h+=`</tbody></table></div>${rows.length>300?`<p class="small muted">${L('只列前 300 項，用搜尋或篩選縮小。','First 300 shown.')}</p>`:''}`;
  h+=`<p class="small muted" style="margin-top:10px">${L('算法：同料號＋尺寸＋單位＋幣別算一項；本期均價＝數量加權；「上次」＝期間開始前最後一次採購；單位 K（每千個）已換成每個。紅＝漲、綠＝降。主料＝單位為碼／米／公斤或料名是布。','Same item+size+unit+currency = one item; period average is qty-weighted; “last” = last purchase before the period; K units converted to per piece.')}</p>`;
  return h }
 RENDER[K]=render;

 /* 第 3 層：料號歷史 */
 window.ptOpen=function(k){ const it=items().find(i=>i.k===k); if(!it)return; const rs=it.rows;
  const Y=new Map(); rs.forEach(r=>{const y=d10(r.purchase_date).slice(0,4);let a=Y.get(y);if(!a)Y.set(y,a=[]);a.push(r)});
  const ys=[...Y.keys()].sort(); let prevA=null;
  const yr=ys.map(y=>{const a=Y.get(y), w=wav(a), o={y,w,min:Math.min(...a.map(up)),max:Math.max(...a.map(up)),n:a.length,qty:sum(a,qn),amt:sum(a,r=>qn(r)*up(r)),chg:pct(w,prevA)};prevA=w;return o});
  /* 曲線：每一筆採購單價，依廠商分色 */
  const W=640,H=200,P=34; const t0=parseD(it.first).getTime(), t1=Math.max(parseD(it.last).getTime(),t0+864e5); const lo=it.min*0.97, hi=it.max*1.03||1;
  const X=d=>P+(parseD(d).getTime()-t0)/(t1-t0)*(W-P*2), Yp=v=>H-P+-(v-lo)/((hi-lo)||1)*(H-P*2);
  const cols=['#c9a227','#4a90d9','#d9534f','#2a9d8f','#9b59b6','#e67e22']; const sp=[...it.sups];
  let svg=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;background:var(--surface,#fff);border-radius:8px"><line x1="${P}" y1="${H-P}" x2="${W-P}" y2="${H-P}" stroke="currentColor" stroke-opacity=".2"/>`;
  [lo,(lo+hi)/2,hi].forEach(v=>{svg+=`<text x="2" y="${Yp(v)+4}" font-size="10" fill="currentColor" opacity=".6">${p3(v)}</text>`});
  ys.forEach(y=>{const d=y+'-01-01';if(parseD(d).getTime()>=t0)svg+=`<text x="${X(d)}" y="${H-P+14}" font-size="10" fill="currentColor" opacity=".6" text-anchor="middle">${y}</text>`});
  sp.concat(sp.length?[]:['']).forEach((s,si)=>{const a=rs.filter(r=>(r.supplier||'')===s); if(!a.length)return; const c=cols[si%cols.length];
   svg+=`<polyline fill="none" stroke="${c}" stroke-width="1.5" points="${a.map(r=>X(d10(r.purchase_date)).toFixed(1)+','+Yp(up(r)).toFixed(1)).join(' ')}"/>`+a.map(r=>`<circle cx="${X(d10(r.purchase_date)).toFixed(1)}" cy="${Yp(up(r)).toFixed(1)}" r="2.5" fill="${c}"><title>${esc(d10(r.purchase_date)+' '+(r.supplier||'')+' '+p3(up(r)))}</title></circle>`).join('')});
  svg+=`</svg><div class="small" style="display:flex;gap:10px;flex-wrap:wrap">${sp.map((s,i)=>`<span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${cols[i%cols.length]}"></i> ${esc(s)}</span>`).join('')}</div>`;
  /* 同料號不同廠商比較 */
  const bySup=sp.length>1?`<h3 style="margin:12px 0 4px">🏭 ${L('廠商比較（近 12 個月）','Suppliers (last 12 months)')}</h3><div class="tbl-wrap"><table class="t"><thead><tr><th>${L('廠商','Supplier')}</th><th class="r">${L('均價','Avg')}</th><th class="r">${L('最近單價','Latest')}</th><th class="r">${L('次數','Buys')}</th><th class="r">${L('數量','Qty')}</th></tr></thead><tbody>${sp.map(s=>{const a=rs.filter(r=>r.supplier===s&&inR(r.purchase_date,{from:addD(TODAY,-365),to:TODAY}));const last=rs.filter(r=>r.supplier===s).pop();return `<tr><td>${esc(s)}</td><td class="r num">${p3(a.length?wav(a):null)}</td><td class="r num">${p3(last?up(last):null)} <span class="small muted">${esc(last?d10(last.purchase_date):'')}</span></td><td class="r num">${fmt(a.length)}</td><td class="r num">${fmt(sum(a,qn))}</td></tr>`}).join('')}</tbody></table></div>`:'';
  const recent=rs.slice().reverse().slice(0,80);
  showModal(`<h2>${it.type==='main'?'🧶':'🧷'} <span class="mono">${esc(it.no)}</span> ${esc(it.name)}</h2>
   <p class="small muted">${esc([it.size,it.cur+'/'+it.unit,L('採購 ','Buys ')+rs.length+L(' 次',''),it.first+' ～ '+it.last].filter(Boolean).join(' · '))}</p>
   ${svg}
   <h3 style="margin:12px 0 4px">📅 ${L('每年均價','By year')}</h3><div class="tbl-wrap"><table class="t"><thead><tr><th>${L('年','Year')}</th><th class="r">${L('加權均價','Avg')}</th><th class="r">${L('比前一年','vs prev yr')}</th><th class="r">${L('最低～最高','Low–high')}</th><th class="r">${L('次數','Buys')}</th><th class="r">${L('數量','Qty')}</th><th class="r">${L('金額','Amount')}</th></tr></thead><tbody>${yr.slice().reverse().map(o=>`<tr><td>${o.y}</td><td class="r num"><b>${p3(o.w)}</b></td><td class="r">${chip(o.chg)}</td><td class="r num small">${p3(o.min)}～${p3(o.max)}</td><td class="r num">${fmt(o.n)}</td><td class="r num">${fmt(o.qty)}</td><td class="r num">${money(o.amt,0)}</td></tr>`).join('')}</tbody></table></div>
   ${bySup}
   <h3 style="margin:12px 0 4px">🧾 ${L('每一筆採購（最新在上）','Every purchase (latest first)')}</h3><div class="tbl-wrap"><table class="t"><thead><tr><th>${L('日期','Date')}</th><th>${L('採購單','PO')}</th><th>${L('廠商','Supplier')}</th><th>${L('顏色','Colour')}</th><th class="r">${L('數量','Qty')}</th><th class="r">${L('單價','Price')}</th><th>${L('自編單號／客戶／款式','Order / customer / style')}</th></tr></thead><tbody>${recent.map(r=>{const c=custOf(r);return `<tr><td>${esc(d10(r.purchase_date))}</td><td class="mono small">${esc(r.purchase_no)}</td><td class="small">${esc(r.supplier||'')}</td><td class="small">${esc(r.color||'')}${r.color_zh?' '+esc(r.color_zh):''}</td><td class="r num">${fmt(qn(r))} ${esc(unitOf(r))}</td><td class="r num">${p3(up(r))}</td><td class="small">${esc(r.my_no||'')}${c?' · '+esc(c[0])+' · '+esc(c[1]):''}</td></tr>`}).join('')}</tbody></table></div>${rs.length>80?`<p class="small muted">${L('只列最近 80 筆','Latest 80 shown')}</p>`:''}
   <button class="btn" onclick="closeDrawer()">${esc(t('close'))}</button>`) };

 window.ptNotice=function(i){ const n=notices()[i]; if(!n)return; const c=noticeCalc(n);
  showModal(`<h2>📣 ${esc(n.sup||'')}${n.kw?' · '+esc(n.kw):''} +${fmt(+n.pct,1)}%</h2><p class="small muted">${L('生效日 ','Effective ')}${esc(n.from||'—')} · ${L('近 12 個月採購額 ','12-mo spend ')}${money(c.amt,0)}${c.share!=null?` · ${L('佔全部採購 ','share ')}${fmt(c.share,1)}%`:''} · ${L('一年多付（估） ','extra / yr ')}<b>${money(c.extra,0)}</b></p>
   <p class="small">${L('進貨管道：','Bought via: ')}${c.bySup.map(([k,v])=>esc(k)+' '+money(v,0)).join(' · ')}</p>
   <div class="tbl-wrap"><table class="t"><thead><tr><th>${L('料號／料名','Item')}</th><th>${L('廠商','Supplier')}</th><th class="r">${L('近 12 月數量','Qty')}</th><th class="r">${L('金額','Amount')}</th><th class="r">${L('多付（估）','Extra')}</th><th>${L('客戶','Customers')}</th></tr></thead><tbody>${c.items.slice(0,100).map(b=>`<tr><td><span class="mono">${esc(b.no||'')}</span> ${esc(b.name||'')} <span class="small muted">${esc(b.size||'')}</span></td><td class="small">${esc([...b.sups].join(', '))}</td><td class="r num">${fmt(b.qty)} ${esc(b.unit)}</td><td class="r num">${money(b.amt,0)}</td><td class="r num">${money(b.amt*(+n.pct||0)/100,0)}</td><td class="small">${esc([...b.cus].join(', '))}</td></tr>`).join('')}</tbody></table></div>
   <button class="btn" onclick="closeDrawer()">${esc(t('close'))}</button>`) };
 window.ptAddN=function(){ const g=id=>(document.getElementById(id)||{}).value||''; const n={sup:g('ptnS').trim(),kw:g('ptnK').trim(),pct:+g('ptnP'),from:g('ptnD')};
  if(!(n.sup||n.kw)||!(n.pct>0)){toast(L('請填廠商或料名關鍵字，和漲幅 %','Enter a supplier/item keyword and %'));return} setNotices(notices().concat([n])) };
 window.ptDelN=function(i){ const a=notices(); if(!a[i])return; if(!confirm(L('刪除這則漲價通知？','Delete this notice?')))return; a.splice(i,1); setNotices(a) };
 window.ptSet=function(k,v){ PT[k]=v; rerender() };
 window.ptExport=function(){ const st=S(K), R=st.pt==='ALL'?{all:true}:rangeOf(st); const rows=filt(calc(R));
  const A=[[L('類別','Type'),L('料號','Item no'),L('料名','Item'),L('尺寸','Size'),L('單位','Unit'),L('幣別','Currency'),L('廠商','Supplier'),L('本期均價','Avg'),L('上次單價','Last'),L('上次日期','Last date'),L('比上次%','vs last %'),L('去年同期均價','LY avg'),L('比去年%','vs LY %'),L('歷史最低','Low'),L('歷史最高','High'),L('數量','Qty'),L('金額','Amount'),L('多付','Extra'),L('客戶','Customers')]];
  rows.forEach(x=>A.push([x.it.type==='main'?L('主料','Fabric'):L('輔料','Trim'),x.it.no,x.it.name,x.it.size,x.it.unit,x.it.cur,x.sups.join(', '),x.cur,x.prev,x.prevD,x.chg==null?'':+x.chg.toFixed(2),x.yoy,x.chgY==null?'':+x.chgY.toFixed(2),x.it.min,x.it.max,x.qty,+x.amt.toFixed(2),x.extra==null?'':+x.extra.toFixed(2),x.cus.join(', ')]));
  const wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(A),L('價格追蹤','Prices'));
  const N=notices(); if(N.length){const B=[[L('廠商關鍵字','Supplier'),L('料名關鍵字','Item'),L('漲幅%','%'),L('生效日','Effective'),L('近12月採購額','12-mo spend'),L('一年多付(估)','Extra/yr')]];N.forEach(n=>{const c=noticeCalc(n);B.push([n.sup,n.kw,n.pct,n.from,+c.amt.toFixed(2),+c.extra.toFixed(2)])});XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(B),L('漲價通知','Notices'))}
  XLSX.writeFile(wb,'VRT_價格追蹤_'+periodLabel(st.pt==='ALL'?'ALL':st.pt,R.all?{from:DATA_START,to:TODAY}:R).replace(/[\\\/:*?"<>|\s]+/g,'_')+'.xlsx') };
 try{ if(CUR===K)rerender(); else if(decodeURIComponent(location.hash).replace(/^#(solo-)?/,'')===K)setTimeout(()=>{try{route()}catch(e){}},300) }catch(e){}
})();

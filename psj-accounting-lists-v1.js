/* PSJERP accounting period lists and guarded closed production order report import. */
(function(){
 const L=(z,e,k)=>tt(z,e,k), num=v=>v==null||v===''?null:(typeof v==='number'&&Number.isFinite(v)?v:(String(v).trim()!==''&&Number.isFinite(Number(String(v).replace(/,/g,'')))?Number(String(v).replace(/,/g,'')):null)), txt=v=>String(v==null?'':v).trim(), sumN=(a,k)=>a.reduce((s,x)=>s+(num(x[k])||0),0);
 const clean=v=>txt(v).toLowerCase().replace(/[\s._\u3000]+/g,'');
 function date(v){if(typeof v==='number'&&v>=30000&&v<=70000)return new Date(Date.UTC(1899,11,30)+Math.floor(v)*86400000).toISOString().slice(0,10);
  let s=txt(v),m=s.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](20\d{2})$/),n=s.match(/^(20\d{2})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
  if(m)s=m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');else if(n)s=n[1]+'-'+n[2].padStart(2,'0')+'-'+n[3].padStart(2,'0');else return '';
  const d=new Date(s+'T00:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===s?s:'';}
 function sheetRows(wb,sn,cap){const w=wb.Sheets[sn];if(!w||!w['!ref'])return [];const r=XLSX.utils.decode_range(w['!ref']);r.s={r:0,c:0};r.e.c=Math.min(r.e.c,60);if(cap)r.e.r=Math.min(r.e.r,cap-1);return XLSX.utils.sheet_to_json(w,{header:1,raw:true,defval:null,blankrows:true,range:r});}
 const fields={my_no:/selfkey-?inno|自編單號/,type:/ordertype|訂單類別/,order_date:/orderreceiveddate|接單日期/,cust:/customer|客戶/,style:/^款式代號|^style$/,style_name:/styledescription|款式名稱/,qty:/orderqty|訂單件數/,prod_qty:/cuttingpcs|生產件數/,fg_qty:/accfg-inqty|累計成品入庫/,adj_qty:/accadjqty|累計成品調整/,transfer_qty:/transferqty|調撥量/,double_check:/doublecheck|覆核/,closed:/^結案closed$|^closed$/,loss:/^wiploss$/,loss_pct:/^wiploss%$/,closed_date:/closedate|結案日期/,close_month:/closemonth|結案月份/,remark:/remark|備註/};
 function closeHeader(rows){for(let i=0;i<Math.min(rows.length,12);i++){const keys={};for(const [k,re] of Object.entries(fields)){const c=rows[i].findIndex(x=>re.test(clean(x)));if(c>=0)keys[k]=c;}if(['my_no','closed','closed_date','qty','prod_qty','fg_qty','cust','style'].every(k=>keys[k]!=null))return {i,keys};}return null;}
 function parseClosed(rows){const h=closeHeader(rows);if(!h)return null;const out=[],seen=new Map(),errors=[];for(let i=h.i+1;i<rows.length;i++){const row=rows[i],v=k=>row[h.keys[k]],id=txt(v('my_no')),type=txt(v('type')),flag=txt(v('closed')).toUpperCase(),d=date(v('closed_date'));if(!id||/^(total|合計|總計)$/i.test(id))continue;if(flag!=='Y'||!d){errors.push('Row '+(i+1)+': invalid close date / status');continue;}
  const r={kind:'prodclose',rid:id,my_no:id,type,order_date:date(v('order_date')),cust:txt(v('cust')),style:txt(v('style')),style_name:txt(v('style_name')),closed_date:d,src_date:d,period:d.slice(0,7),closed:'Y',remark:txt(v('remark'))};for(const k of ['qty','prod_qty','fg_qty','adj_qty','transfer_qty','double_check','loss','loss_pct'])r[k]=num(v(k));if(!r.cust||!r.style||['qty','prod_qty','fg_qty'].some(k=>r[k]==null)){errors.push('Row '+(i+1)+': missing order fields');continue;}const key=r.period+'|'+r.my_no;if(seen.has(key)){if(JSON.stringify(seen.get(key))!==JSON.stringify(r))errors.push('Row '+(i+1)+': conflicting duplicate '+id);continue;}seen.set(key,r);out.push(r);}
  if(!out.length)errors.push('No valid closed orders');return {rows:out,errors};}
 function detect(wb){const n=wb.SheetNames||[];for(const sn of n){const header=sheetRows(wb,sn,12);if(closeHeader(header))return {kind:'close',...parseClosed(sheetRows(wb,sn))};}
  if(n.some(x=>/^\s*20\d{2}\s*WIP\s*$/i.test(x))&&n.some(x=>/closing\s*wip/i.test(x)))return {kind:'wip'};
  if(n.some(x=>/直接人工及製造費用/.test(x))&&n.some(x=>/產值人工明細|每工人產值/.test(x)))return {kind:'expense'};return null;}
 async function msgBooks(f){const z=XLSX.CFB.read(new Uint8Array(await f.arrayBuffer()),{type:'array'}),out=[];for(let i=0;i<z.FileIndex.length;i++){const e=z.FileIndex[i],path=z.FullPaths[i]||'';if(!/\/__substg1\.0_37010102$/i.test(path)||!e.content||e.content.length<8)continue;const b=Uint8Array.from(e.content);if(!((b[0]===80&&b[1]===75)||(b[0]===208&&b[1]===207)))continue;try{const wb=XLSX.read(b,{type:'array'});const hit=detect(wb);if(hit)out.push({f:new File([b],f.name.replace(/\.msg$/i,'')+'-attachment-'+(i+1)+'.'+(b[0]===80?'xlsx':'xls')),hit});}catch(e){}}
  return out;}
 const q=[];let busy=false;
 const kinds={close:L('製單結案','Closed production orders'),wip:'WIP',expense:L('製造費用','Factory expense')};
 const refs=()=>live(DB.refdocs||[]).filter(r=>r.kind==='prodclose');
 const monthData=(all,m)=>all.filter(r=>r.period===m);
 const exp=()=>typeof accExpense==='function'?accExpense():[];
 const wip=()=>typeof accRows==='function'?accRows('wip'):[];
 function saveExcel(filename,head,rows){const w=XLSX.utils.book_new();const sh=XLSX.utils.aoa_to_sheet([head,...rows]);XLSX.utils.book_append_sheet(w,sh,'Report');XLSX.writeFile(w,filename);}
 const WHEAD=['Month','WIP rows','Customers','Styles','WIP pcs','WIP USD','Fabric USD','Trims USD'];
 function wipSummary(a){return [...new Set(a.map(r=>r.period).filter(m=>/^\d{4}-\d\d$/.test(m)))].sort().reverse().map(m=>{const r=monthData(a,m);return [m,r.length,new Set(r.map(x=>x.customer).filter(Boolean)).size,new Set(r.map(x=>x.style).filter(Boolean)).size,sumN(r,'wipQty'),sumN(r,'wipAmount'),sumN(r,'fabricAmount'),sumN(r,'trimAmount')];});}
 window.wipMonthExport=y=>saveExcel('WIP_'+y+'.xlsx',WHEAD,wipSummary(wip()).filter(r=>r[0].startsWith(String(y)+'-')));
 window.wipMonthOpen=m=>{if(!/^\d{4}-\d\d$/.test(m))return;const st=S('wip');st.pt='M';st.anchor=m+'-01';if(window.WIPV){WIPV.q='';WIPV.f='';WIPV.tab='detail';}navDone('wip');};
 T['prod-close']=['製單結案','Production order closed list','បញ្ជីបិទការបញ្ជាផលិតកម្ម'];T.sub_prod_close=['會計製單結案月報：依實際結案日期比較，不覆寫 ERP 製單主檔。','Monthly production-order closing report, grouped by actual close date; no ERP master overwrite.'];
 const oldmod=MODS.findIndex(x=>x[0]==='ordercenter');MODS.splice(oldmod>=0?oldmod+1:0,0,['prod-close','📋','g_order','prod']);
 let cView='month',cYear='',cMonth='',cDay='',cQuery='',cLimit=100,eYear='',eMonth='';
 window.closeView=v=>{cView=v;cYear='';cMonth='';cDay='';cLimit=100;rerender();};
 window.closeYear=v=>{cYear=v;cMonth='';cDay='';cLimit=100;rerender();};
 window.closeMonth=v=>{cView='month';cYear='';cMonth=v;cDay='';cLimit=100;rerender();};
 window.closeDay=v=>{cDay=v;cLimit=100;rerender();};
 window.closeQuery=v=>{cQuery=v;cLimit=100;rerender();};
 window.closeMore=()=>{cLimit+=100;rerender();};
 window.expYear=v=>{eYear=v;eMonth='';rerender();};window.expMonth=v=>{eMonth=v;rerender();};
 const selYear=(years,val,fn)=>'<select class="inp" style="width:auto" onchange="'+fn+'(this.value)">'+years.map(y=>'<option '+(y===val?'selected':'')+'>'+esc(y)+'</option>').join('')+'</select>';
 const table=(head,rows)=>'<div class="tbl-wrap"><table class="t"><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
 const td=(v,i)=>'<td'+(i?' class="r"':'')+'>'+esc(v==null?'—':String(v))+'</td>';
 const toNum=v=>v==null?'—':fmt(v),toMoney=v=>v==null?'—':money(v,2);
 const CHEAD=['Month','Closed orders','Customers','Styles','Order qty','Cutting pcs','FG in','Adjustment','Transfer','WIP loss'];
 const summaryKeys=['qty','prod_qty','fg_qty','adj_qty','transfer_qty','loss'];
 function cSummary(records,key){
   const periods=new Map();
   for(const r of records){const period=key(r);if(!period)continue;if(!periods.has(period))periods.set(period,[]);periods.get(period).push(r);}
   return [...periods.keys()].sort().reverse().map(period=>{
     const rows=periods.get(period);
     const distinct=k=>new Set(rows.map(r=>r[k]).filter(Boolean)).size;
     return [period,distinct('my_no'),distinct('cust'),distinct('style'),...summaryKeys.map(k=>sumN(rows,k))];
   });
 }
 const validClosed=()=>refs().filter(r=>/^\d{4}-(0[1-9]|1[0-2])$/.test(r.period));
 const monthly=rows=>cSummary(rows,r=>r.period);
 const yearly=rows=>cSummary(rows,r=>r.period.slice(0,4));
 const daily=rows=>cSummary(rows,r=>/^\d{4}-\d{2}-\d{2}$/.test(r.closed_date)?r.closed_date:'');
 const cScope=rows=>cView==='year'?rows.filter(r=>r.period.startsWith(cYear+'-')):monthData(rows,cMonth);
 const dKeys=['my_no','cust','style','order_date','closed_date','qty','prod_qty','fg_qty','adj_qty','transfer_qty','loss','remark'];
 const dHead=['Self key','Customer','Style','Order date','Closed date','Order qty','Cutting pcs','FG in','Adjustment','Transfer','WIP loss','Remark'];
 window.closeExport=()=>saveExcel('Production_Closed_'+cView+'.xlsx',[cView==='year'?'Year':'Month',...CHEAD.slice(1)],cView==='year'?yearly(validClosed()):monthly(validClosed()));
 window.closeDetailExport=()=>saveExcel('Production_Closed_Detail_'+(cDay||cMonth||cYear)+'.xlsx',dHead,cScope(validClosed()).filter(r=>!cDay||r.closed_date===cDay).map(r=>dKeys.map(k=>r[k])));
 function closePeriodRows(head,rows,fn,selected){
   const labels=[head,L('結案製單','Closed orders'),L('客戶','Customers'),L('款式','Styles'),L('訂單件數','Order qty'),L('生產件數','Cut pcs'),L('累計入庫','FG in'),L('調整','Adjustment'),L('調撥','Transfer'),'WIP loss'];
   return table(labels,rows.map(([period,...values])=>`<tr class="click" onclick="${fn}('${period}')" ${period===selected?'style="font-weight:bold;background:var(--surface-2)"':''}><td><button type="button" class="btn sm" aria-pressed="${period===selected}">${esc(period)}</button></td>${values.map(v=>td(fmt(v),true)).join('')}</tr>`));
 }
 RENDER['prod-close']=function(){
   const all=validClosed(),months=monthly(all),years=yearly(all),yearMode=cView==='year';
   let h=pageHead('prod-close','<button class="btn pri sm" onclick="go(\'smart-import\')">🧠 '+L('智慧匯入','Smart import')+'</button>');
   if(!months.length)return h+'<div class="panel empty">'+L('尚未匯入製單結案月報。可從首頁拖放原 MSG 或 Excel。','No closing reports yet. Drop the original MSG or Excel into Smart Import.')+'</div>';
   if(yearMode){if(!years.some(r=>r[0]===cYear))cYear=years[0][0];}
   else if(!months.some(r=>r[0]===cMonth))cMonth=months[0][0];
   const monthLabel=L('月','Month'),yearLabel=L('年','Year'),scope=cScope(all);
   h+=`<div class="panel" data-own-period-view><div class="toolbar" style="justify-content:space-between;flex-wrap:wrap"><h2>${yearMode?L('年度製單結案','Annual closed production orders'):L('月別製單結案','Monthly closed production orders')}</h2><div class="toolbar"><button class="btn sm ${yearMode?'':'pri'}" onclick="closeView('month')" aria-pressed="${!yearMode}">${monthLabel}</button><button class="btn sm ${yearMode?'pri':''}" onclick="closeView('year')" aria-pressed="${yearMode}">${yearLabel}</button><button class="btn sm" onclick="closeExport()">⬇ Excel</button></div></div>`;
   h+=closePeriodRows(yearMode?L('年度','Year'):L('月份','Month'),yearMode?years:months,yearMode?'closeYear':'closeMonth',yearMode?cYear:cMonth)+'</div>';
   const parts=yearMode?monthly(scope):daily(scope);
   if(parts.length){
     h+=`<div class="panel mt" data-own-period-view><div class="toolbar"><h2>${esc(yearMode?cYear:cMonth)} · ${yearMode?L('每月結案','Closings by month'):L('每日結案','Closings by day')}</h2>${cDay?'<button class="btn sm" onclick="closeDay(\'\')">'+L('整月','Whole month')+'</button>':''}</div>`;
     h+=closePeriodRows(yearMode?L('月份','Month'):L('結案日','Closed date'),parts,yearMode?'closeMonth':'closeDay',cDay)+'</div>';
   }
   const query=cQuery.toLowerCase();
   const rows=scope.filter(r=>(!cDay||r.closed_date===cDay)&&(!query||[r.my_no,r.cust,r.style,r.remark].join(' ').toLowerCase().includes(query))).sort((a,b)=>txt(b.closed_date).localeCompare(txt(a.closed_date))||txt(a.my_no).localeCompare(txt(b.my_no)));
   const labels=[L('自編單號','Self key'),L('客戶','Customer'),L('款式','Style'),L('接單日','Received'),L('結案日','Closed'),L('訂單件數','Order qty'),L('生產件數','Cut pcs'),L('入庫','FG in'),L('調整','Adj.'),L('調撥','Transfer'),'WIP loss',L('備註','Remark')];
   h+=`<div class="panel mt" data-own-period-view><div class="toolbar" style="flex-wrap:wrap"><h2>${esc(cDay||(yearMode?cYear:cMonth))} · ${L('結案明細','Closing detail')} · ${fmt(rows.length)} ${L('筆','records')}</h2><input class="inp" type="search" placeholder="${L('搜尋自編單號／客戶／款式','Search order / customer / style')}" value="${esc(cQuery)}" onchange="closeQuery(this.value)"><button class="btn sm" onclick="closeDetailExport()">⬇ Excel</button></div>`;
   h+=table(labels,rows.slice(0,cLimit).map(r=>'<tr>'+dKeys.map((k,i)=>td(i>=5&&i<=10?toNum(r[k]):r[k],i>=5&&i<=10)).join('')+'</tr>'));
   if(rows.length>cLimit)h+=`<button class="btn sm" onclick="closeMore()">${L('更多','More')} (${fmt(rows.length-cLimit)})</button>`;
   return h+'</div>';
 };
 const EHEAD=['Month','Direct labor USD','Manufacturing overhead USD','Total manufacturing cost USD','MoM %','Associates','Work days','PV USD'];
 function expenseRows(all){return all.slice().sort((a,b)=>b.period.localeCompare(a.period)).map(r=>{const d=num(r.directLabor),o=num(r.overhead),v=num(r.totalCost),t=v==null&&d!=null&&o!=null?d+o:v;const m=r.period,previous=ymd(new Date(+m.slice(0,4),+m.slice(5)-2,1)).slice(0,7),pr=all.find(x=>x.period===previous);const pt=pr?num(pr.totalCost)??(num(pr.directLabor)!=null&&num(pr.overhead)!=null?num(pr.directLabor)+num(pr.overhead):null):null;return [m,d,o,t,t!=null&&pt?(t-pt)/pt*100:null,num(r.associates),num(r.workDays),num(r.pv)];});}
 window.expExport=()=>saveExcel('Factory_Expense_'+eYear+'.xlsx',EHEAD,expenseRows(exp()).filter(r=>r[0].startsWith(eYear+'-')));
 const oldE=RENDER['acc-expense'];RENDER['acc-expense']=function(){const all=exp(),years=[...new Set(all.map(r=>r.period.slice(0,4)))].sort().reverse();let h=oldE.apply(this,arguments);if(!years.length){if(!ACC_CACHE.loading&&!ACC_CACHE._expenseAsked){ACC_CACHE._expenseAsked=true;accLoad(false).then(()=>{if(CUR==='acc-expense')rerender()});}return h;}
  if(!years.includes(eYear))eYear=years[0];const R=expenseRows(all).filter(r=>r[0].startsWith(eYear+'-'));if(!R.some(r=>r[0]===eMonth))eMonth=R[0][0];const panel='<div class="panel mt"><div class="toolbar" style="justify-content:space-between;flex-wrap:wrap"><h2>'+L('月別製造費用比較（會計）','Monthly manufacturing expense (Accounting)')+'</h2>'+selYear(years,eYear,'expYear')+'<button class="btn sm" onclick="expExport()">⬇ Excel</button></div><p class="hint">'+L('直接人工＋製造費用＝製造成本；未提供的值不填零。下方原 ACC 頁仍可匯入、編輯和同步。','Direct labor + overhead = manufacturing cost. Missing values remain blank. Original ACC page below retains import, edit and sync.')+'</p>'+table([L('月份','Month'),L('直接人工 USD','Direct labor USD'),L('製造費用 USD','Overhead USD'),L('合計 USD','Total USD'),L('月比','MoM'),L('人數','Associates'),L('工作天','Work days'),L('產值 USD','PV USD')],R.map(r=>'<tr class="click" '+(r[0]===eMonth?'style="font-weight:bold;background:var(--surface-2)" ':'')+'onclick="expMonth(\''+r[0]+'\')">'+r.map((v,i)=>td(i===0?v:i===4?(v==null?'—':fmt(v,1)+'%'):(i===5||i===6)?toNum(v):toMoney(v),i)).join('')+'</tr>'))+'</div>';
  return h.replace('<div class="pframe-wrap">',panel+'<div class="pframe-wrap">');};
 const links=()=>'<div class="toolbar" style="flex-wrap:wrap;gap:8px;margin:8px 0"><a class="btn sm" href="#wip">⏳ WIP</a><a class="btn sm" href="#acc-expense">🏭 '+L('製造費用（月報）','Factory expense (monthly)')+'</a><a class="btn sm" href="#prod-close">📋 '+L('製單結案（月報）','Closed orders (monthly)')+'</a></div>';
 const oldD=RENDER.dashboard;RENDER.dashboard=function(){return links()+oldD.apply(this,arguments);};
 const oldW=RENDER.wip;RENDER.wip=function(){return links()+oldW.apply(this,arguments);};
 const oldF=RENDER['factory-cost'];if(oldF)RENDER['factory-cost']=function(){return links()+oldF.apply(this,arguments);};
 const oldPV=window.renderPeriodView;if(typeof oldPV==='function')window.renderPeriodView=function(k){if(k==='factory-cost')return links()+oldPV.apply(this,arguments);return oldPV.apply(this,arguments);};
 const oldH=handleFiles;handleFiles=async function(list){const rest=[];for(const f of [...list]){let found=false;try{if(/\.msg$/i.test(f.name)){const a=await msgBooks(f);for(const x of a){q.push({f:x.f,name:f.name,...x.hit});found=true;}}else if(/\.(xlsx|xls|xlsm|xlsb)$/i.test(f.name)){const wb=XLSX.read(await f.arrayBuffer(),{type:'array'}),v=detect(wb);if(v){q.push({f,name:f.name,...v});found=true;}}}catch(e){if(/製單結案|production order closed|factory exp|\bwip\b/i.test(f.name)){q.push({name:f.name,kind:'error',errors:[String(e.message||e)]});found=true;}}if(!found)rest.push(f);}
  if(rest.length)await oldH(rest);if(q.some(x=>!x.done)){go('smart-import');rerender();}};
 window.accountingQueueRemove=i=>{if(!busy){q.splice(i,1);rerender();}};
 window.accountingQueueConfirm=async i=>{if(busy||!q[i]||q[i].done)return;const x=q[i];if(x.errors?.length)return;busy=true;try{
  if(x.kind==='close'){if(!confirm(L('確認依結案日期匯入 '+x.rows.length+' 筆？同一月份及自編單號去重，不改 ERP 主檔。','Import '+x.rows.length+' closed rows? Merge by month and self key; ERP master unchanged.')))return;
   const periods=[...new Set(x.rows.map(r=>r.period))];for(const m of periods){const merged=new Map(monthData(refs(),m).map(r=>[r.my_no,r]));for(const r of monthData(x.rows,m))merged.set(r.my_no,r);const records=[...merged.values()].map(r=>{const z={...r};for(const k of ['id','import_key','source_record_id','source_system','source_file','import_batch_id','synced_at','deleted_at'])delete z[k];return z;});refImport('prodclose_'+m,records,{file:x.name,label:'Production closed '+m});}
   x.done='local';cView='month';cYear='';cMonth='';cDay='';cLimit=100;toast(L('已儲存結案月報；雲端狀態依同步確認','Closing report saved; check cloud sync status'));go('prod-close');
  }else if(x.kind==='wip'||x.kind==='expense'){await sendToAcc([x.f],x.kind);x.done='handoff';}
 }catch(e){toast(String(e.message||e));}finally{busy=false;if(CUR==='smart-import')rerender();}};
 const oldI=RENDER['smart-import'];RENDER['smart-import']=function(){let h=oldI.apply(this,arguments);if(!q.length)return links()+h;const panel='<div class="panel mt"><h2>'+L('會計／製單結案匯入佇列','Accounting / closing import queue')+'</h2><p class="hint">'+L('依實際工作表辨識。WIP、製造費用交由原 ACC 匯入及雲端；製單結案按月合併，確認後才儲存。','Recognised by workbook structure. WIP and expense go through existing ACC import; closing reports merge by month after confirmation.')+'</p>'+table([L('檔案','File'),L('目的地','Destination'),L('核對','Check'),L('操作','Action')],q.map((x,i)=>'<tr>'+td(x.name)+td(kinds[x.kind]||'Error')+td(x.errors?.length?x.errors.join(' / '):x.kind==='close'?x.rows.length+' rows · '+[...new Set(x.rows.map(r=>r.period))].join(', ')+' · '+fmt(sumN(x.rows,'qty'))+' pcs':L('已辨識，交原匯入器核對','Recognised; original importer verifies'))+'<td>'+(x.done?esc(x.done==='local'?L('已本機儲存；雲端待核','Saved locally; verify cloud'):L('已交 ACC；核對匯入結果','Handed to ACC; verify import')):'<button class="btn sm pri" '+(busy||x.errors?.length?'disabled ':'')+'onclick="accountingQueueConfirm('+i+')">'+L('確認匯入','Confirm import')+'</button>')+' <button class="btn sm" onclick="accountingQueueRemove('+i+')">✕</button></td></tr>'))+'</div>';return links()+panel+h;};
 const fi=document.getElementById('fileIn');if(fi)fi.setAttribute('accept',(fi.getAttribute('accept')||'')+',.msg,.xlsb,.xlsm');
 window.PSJAccountingLists={version:'20261207.1',parseClosed,closeHeader,date,wipSummary,expenseRows,cSummary,detect};
 /* Forecast reference: read-only separate page; operational renderers unchanged. */
 for(const k of ['wip','acc-expense','prod-close']){const old=RENDER[k];if(typeof old!=='function')continue;RENDER[k]=function(){const h=old.apply(this,arguments);if(typeof h!=='string')return h;return h+'<div class="panel mt" style="text-align:center"><a class="btn" target="_blank" rel="noopener" href="https://saintdou-weng.github.io/ac-admin/apps/admin/forecast_variance.html?scope='+(k==='acc-expense'?'erp':'prod')+'">📈 '+L('智能推算與差異分析','Forecast &amp; variance')+' ↗</a> <a class="btn" target="_blank" rel="noopener" href="https://saintdou-weng.github.io/ac-admin/apps/admin/budget_actual_analysis.html?scope=erp">🧮 '+L('預算模擬與實績比對','Budget &amp; actual')+' ↗</a></div>'}}
 try{renderNav();if(['wip','acc-expense','prod-close','smart-import','dashboard'].includes(CUR))rerender();}catch(e){console.warn(e)}
})();
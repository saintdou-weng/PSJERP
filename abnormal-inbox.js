/* Private abnormal-case inbox. File content is never sent to a public repository. */
(function(g){
 'use strict';
 if(!g.AbnormalManager||!g.AbnormalImportCore)return;
 const M=g.AbnormalManager,C=g.AbnormalImportCore,L=(zh,en)=>tt(zh,en),MAX=10*1024*1024,TOTAL=20*1024*1024,CHUNK=24000;
 const E=esc,A=v=>E(JSON.stringify(String(v))),rows=()=>DB.refdocs||[],events=()=>live(rows()).filter(r=>r.kind==='abn_event');
 const list=v=>{try{const a=typeof v==='string'?JSON.parse(v):v;return Array.isArray(a)?a:[];}catch{return [];}};
 const uid=()=>crypto.randomUUID(),stamp=()=>new Date().toISOString(),ext=n=>(String(n).match(/\.([^.]+)$/)||[])[1]?.toLowerCase()||'';
 const safeName=n=>String(n||'attachment').split(/[\\/]/).pop().replace(/[\x00-\x1f]/g,'_');
 const b64=u=>{const a=[];for(let i=0;i<u.length;i+=32768)a.push(String.fromCharCode(...u.subarray(i,i+32768)));return btoa(a.join(''));};
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const digest=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',typeof value==='string'?new TextEncoder().encode(value):value))).map(x=>x.toString(16).padStart(2,'0')).join('');
 let pending=[],folder=null,folderScope='internal',auto=false,scanning=false,processing=false,message='',seen={},ready=false,parserPromise,initializing,localQueue=Promise.resolve();
 function db(){return new Promise((resolve,reject)=>{const r=indexedDB.open('psjerp_abnormal_inbox_v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
 async function localGet(key){const d=await db();try{return await new Promise((resolve,reject)=>{const r=d.transaction('kv').objectStore('kv').get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}finally{d.close();}}
 async function localPut(key,value){const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(value,key);t.oncomplete=()=>resolve();t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}finally{d.close();}}
 async function init(){if(ready)return;if(initializing)return initializing;return initializing=(async()=>{try{const saved=await localGet('state');if(saved){pending=saved.pending||[];seen=saved.seen||{};auto=!!saved.auto;folderScope=saved.folderScope||'internal';}folder=await localGet('folder');}catch(e){message='待確認清單無法存檔：'+e.message;}ready=true;paint();})();}
 function saveLocal(){const snapshot={pending:pending.map(j=>Object.assign({},j)),seen:Object.assign({},seen),auto,folderScope};localQueue=localQueue.catch(()=>{}).then(()=>localPut('state',snapshot));return localQueue;}
 function paint(){if(typeof rerender==='function'&&S('abnormal').view==='inbox'&&/abnormal/.test(location.hash))rerender();}
 function notify(text){message=text;paint();}
 function parsers(){if(g.AbnormalParsers)return Promise.resolve(g.AbnormalParsers);return parserPromise||(parserPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='vendor/abnormal-parsers.js?v=20261201.1';s.onload=()=>resolve(g.AbnormalParsers);s.onerror=()=>{parserPromise=null;reject(Error('郵件讀取元件載入失敗，請重新整理後再試'));};document.head.appendChild(s);}));}
 function htmlText(html){if(!html)return '';const d=new DOMParser().parseFromString(String(html),'text/html');d.querySelectorAll('script,style,noscript,iframe,object').forEach(n=>n.remove());d.querySelectorAll('br,p,div,tr,li,h1,h2,h3').forEach(n=>n.appendChild(d.createTextNode('\n')));return C.clean((d.body||d.documentElement)?.textContent||'');}
 function docxText(raw,p){let tooLarge=false;const z=p.unzipSync(raw,{filter:f=>{if(f.name==='word/document.xml'&&f.originalSize>2*1024*1024)tooLarge=true;return f.name==='word/document.xml'&&f.originalSize<=2*1024*1024;}});if(tooLarge)throw Error('Word 文字內容過大，請分拆文件');if(!z['word/document.xml'])throw Error('不是可讀取的 DOCX 文件（加密或掃描圖檔請另行處理）');const x=new DOMParser().parseFromString(p.strFromU8(z['word/document.xml']),'application/xml');if(x.getElementsByTagName('parsererror').length)throw Error('Word 文件格式損壞');const text=Array.from(x.querySelectorAll('*')).filter(n=>/(^|:)p$/i.test(n.nodeName)).map(n=>Array.from(n.querySelectorAll('*')).filter(t=>/(^|:)t$/i.test(t.nodeName)).map(t=>t.textContent).join('')).filter(Boolean).join('\n');if(!text.trim())throw Error('Word 沒有可讀取文字；掃描頁請先轉成可辨識文字');return text;}
 async function fileRecord(name,type,raw){if(raw.byteLength>MAX)throw Error(safeName(name)+' 超過每檔 10 MB 限制');const u=raw instanceof Uint8Array?raw:new Uint8Array(raw);return {id:'af_'+await digest(u),name:safeName(name),mime:type||'application/octet-stream',size:u.length,data:b64(u)};}
 async function parseFile(file){
  if(file.size>MAX)throw Error(file.name+' 超過每檔 10 MB 限制');
  const p=await parsers(),raw=new Uint8Array(await file.arrayBuffer()),kind=ext(file.name),warnings=[];
  let source={filename:file.name,subject:file.name.replace(/\.[^.]+$/,''),text:'',modifiedAt:file.lastModified},embedded=[];
  const attachments=[await fileRecord(file.name,file.type,raw)];
  if(kind==='docx'){
   source.text=docxText(raw,p);
  }else if(kind==='eml'){
   const e=await p.PostalMime.parse(raw,{maxNestingDepth:30,maxHeadersSize:256*1024,maxPartCount:200,maxRfc822NestingDepth:3});
   Object.assign(source,{subject:e.subject||source.subject,text:e.text||htmlText(e.html),sentAt:e.date,from:[e.from?.name,e.from?.address].filter(Boolean).join(' '),messageId:e.messageId||'',inReplyTo:e.inReplyTo||'',references:e.references||''});
   embedded=(e.attachments||[]).map(a=>({name:a.filename||'attachment',mime:a.mimeType,raw:typeof a.content==='string'?new TextEncoder().encode(a.content):new Uint8Array(a.content)}));
  }else if(kind==='msg'){
   const r=new p.MsgReader(raw.buffer),e=r.getFileData();if(e.error)throw Error(e.error);
   const headers=e.headers?await p.PostalMime.parse(e.headers+'\r\n\r\n',{maxHeadersSize:256*1024}):{};
   Object.assign(source,{subject:e.subject||headers.subject||source.subject,text:e.body||htmlText(e.bodyHtml),sentAt:headers.date||e.clientSubmitTime||e.messageDeliveryTime,from:[e.senderName,e.senderEmail].filter(Boolean).join(' '),messageId:e.messageId||headers.messageId||'',inReplyTo:headers.inReplyTo||'',references:headers.references||''});
   for(const a of e.attachments||[]){try{const f=r.getAttachment(a);embedded.push({name:f.fileName||a.fileName||'attachment',mime:a.attachMimeTag,raw:new Uint8Array(f.content)});}catch(_){warnings.push('有附件無法單獨展開；仍保留於原始 MSG。');}}
   if(!source.text&&e.compressedRtf)warnings.push('郵件只有 RTF 內文，請核對原始郵件後補充摘要。');
  }else if(kind==='txt'||kind==='md')source.text=new TextDecoder().decode(raw);
  else throw Error('支援 DOCX、MSG、EML、TXT；其他附件請隨郵件匯入');
  let total=raw.length;
  for(const a of embedded){
   if(a.raw.length>MAX||total+a.raw.length>TOTAL){warnings.push(safeName(a.name)+' 未單獨展開（大小限制）；原始郵件仍完整保留。');continue;}
   total+=a.raw.length;attachments.push(await fileRecord(a.name,a.mime,a.raw));
   try{const text=ext(a.name)==='docx'?docxText(a.raw,p):ext(a.name)==='txt'?new TextDecoder().decode(a.raw):'';if(text)source.text+='\n\n【附件：'+safeName(a.name)+'】\n'+text;}catch(e){warnings.push(safeName(a.name)+'：'+e.message);}
  }
  source.subject=String(source.subject||'').slice(0,500);source.from=String(source.from||'').slice(0,1000);source.messageId=String(source.messageId||'').slice(0,4096);source.references=String(source.references||'').slice(0,16000);
  if(source.text.length>2*1024*1024)throw Error('可讀取的文字過大，請分拆文件');
  const fingerprint=await digest(JSON.stringify([source.messageId||'',C.normalizeSubject(source.subject),source.sentAt||C.sourceDate(source).day,source.from||'',C.clean(source.text),embedded.length?attachments.slice(1).map(a=>a.id).sort():[]]));
  const scope=S('abnormal').scope||'formal',sections=C.splitReport?C.splitReport(source):[source];
  return Promise.all(sections.map(async part=>{const analysis=C.analyze(part),match=C.match(part,M.records(),events());return {id:'ae_'+(sections.length===1?fingerprint:await digest(fingerprint+'|'+part.reportSection)),source:part,attachments,warnings,analysis,match,category:analysis.category,date:analysis.date.day,summary:analysis.summary,subject:part.subject,caseId:match.caseId,scope,createdAt:stamp()};}));
 }
 function duplicate(job){return events().some(e=>e.id===job.id)||pending.some(p=>p.id===job.id);}
 function refreshMatches(){for(const j of pending){if(j.caseChoiceEdited)continue;j.match=C.match(j.source,M.records(),events());j.caseId=j.match.caseId;}}
 async function acceptFiles(files,scopeOverride){
  if(scanning)return [];scanning=true;notify('正在讀取文件／郵件…');let added=0,skipped=0,normal=0;const errors=[],processed=[];
  try{await init();for(const f of Array.from(files).slice(0,20)){
   try{const jobs=await parseFile(f);for(const job of jobs){if(scopeOverride)job.scope=scopeOverride;if(duplicate(job)){skipped++;continue;}if(!job.analysis.abnormal&&!job.caseId&&!job.analysis.titleOnly){normal++;continue;}if(pending.length>=100||pending.reduce((n,j)=>n+j.attachments.reduce((a,f)=>a+f.size,0),0)+job.attachments.reduce((n,f)=>n+f.size,0)>50*1024*1024)throw Error('待確認清單已滿，請先處理');pending.push(job);added++;await saveLocal();if(canAuto(job))await commitJob(job,true);}processed.push(f);}catch(e){errors.push(f.name+'：'+e.message);}
  }}finally{scanning=false;notify(`已整理 ${added} 件；正常／無明確異常略過 ${normal} 件；重複略過 ${skipped} 件。`+(files.length>20?'每次最多讀取 20 檔。':'')+(errors.length?'\n'+errors.join('\n'):''));}return processed;
 }
 function canAuto(job){
  if(!auto||job.analysis.confidence!=='high'||!job.analysis.abnormal||job.analysis.titleOnly||job.analysis.date.inferred||job.warnings.length)return false;
  if(job.caseId){const r=M.records().find(r=>r.id===job.caseId);return !!r&&job.match.confidence==='high'&&(r.kind==='abn_internal')===(job.scope==='internal')&&!/closed|已結案/i.test(r.status);}
  return job.match.reason==='建議建立新案件';
 }
 function putBatch(key,recs,label,date){const at=nowStamp();const records=recs.map(r=>Object.assign({source_system:'VRT_REF',source_record_id:r.id,import_key:key,synced_at:at},r));storeBatch('refdoc',key,{key,rep:'refdoc',fn:'REF',file:'abnormal-inbox',label,rows:records.length,at,dirty:true,version:null,range:[date,date]},records);}
 function attachmentRows(a){const chunks=[];for(let i=0;i<a.data.length;i+=CHUNK)chunks.push({id:a.id+'_'+chunks.length,kind:'abn_file_chunk',file_id:a.id,part:chunks.length,data:a.data.slice(i,i+CHUNK)});return [{id:a.id,kind:'abn_file',name:a.name,mime:a.mime,size:a.size,parts:chunks.length,sha256:a.id.slice(3)},...chunks];}
 async function commitJob(job,automatic){
  if(processing)return false;if(events().some(e=>e.id===job.id)){pending=pending.filter(j=>j.id!==job.id);await saveLocal();return true;}
  if(!M.categories.some(c=>c[0]===job.category)||!job.summary.trim()||job.summary.length>6000||!job.subject.trim()||job.subject.length>500||!/^\d{4}-\d{2}-\d{2}$/.test(job.date)||isNaN(Date.parse(job.date))){toast('請確認標題（最多 500 字）、日期、分類與摘要（最多 6000 字）');return false;}
  const selected=job.caseId&&M.records().find(r=>r.id===job.caseId);
  if(job.caseId&&!selected){toast('對應案件已不存在，請重新選擇');return false;}
  if(selected&&(selected.kind==='abn_internal')!==(job.scope==='internal')){toast('正式／內部類型與所選案件不同，請先核對');return false;}
  if(automatic&&!canAuto(job))return false;
  processing=true;let applied=false;const backup={refs:rows().slice(),files:(DB.erpfiles||[]).slice(),audit:(DB.audit||[]).slice()};
  try{
   const at=nowStamp(),id=selected?selected.id:'abn_'+uid(),next=Object.assign({},selected||{id,kind:job.scope==='internal'?'abn_internal':'abn',case:(job.scope==='internal'?'INT-':'AR-')+job.date.replace(/-/g,'')+'-'+uid().slice(0,8).toUpperCase(),date:job.date,status:'open',sev:'medium',progress:0,issue:job.subject+'\n'+job.summary,hist:'[]'}, {category:selected?.category||job.category,updated_at:at});
   const eventAt=job.analysis.date.day===job.date?job.analysis.date.at:job.date+'T12:00:00+07:00';
   if(!selected||Date.parse(eventAt)>=Date.parse(selected.latest_source_at||selected.updated_at||selected.date)){next.latest=job.summary;next.latest_source_at=eventAt;}
   const text=C.clean(job.source.text),textParts=[];for(let i=0;i<text.length;){let end=Math.min(i+CHUNK,text.length);if(end<text.length&&/[\uD800-\uDBFF]/.test(text[end-1])&&/[\uDC00-\uDFFF]/.test(text[end]))end--;textParts.push({id:job.id+'_text_'+textParts.length,kind:'abn_event_text',event_id:job.id,part:textParts.length,text:text.slice(i,end)});i=end;}
   const event={id:job.id,kind:'abn_event',case_id:id,scope:job.scope,event_date:eventAt,date:job.date,imported_at:stamp(),subject:job.subject,summary:job.summary,source_from:job.source.from||'',source_name:job.source.filename,message_id:job.source.messageId||'',references:job.source.references||'',text_parts:textParts.length,file_ids:JSON.stringify(job.attachments.map(a=>a.id)),category_suggested:job.category,classification:'content-rules-v1',automatic:automatic?'YES':'NO'};
   for(const a of job.attachments)if(!rows().some(r=>r.id===a.id&&r.kind==='abn_file'))putBatch('ref|abn-file-'+a.id,attachmentRows(a),'Abnormal attachment',job.date);
   putBatch('ref|abn-event-'+job.id,[event,...textParts],'Abnormal history',job.date);M.persistCase(next,selected||null);persist();applied=true;
   pending=pending.filter(p=>p.id!==job.id);refreshMatches();await saveLocal();
   if(cloudReady())await cloudSync(false);
   const dirty=(DB.erpfiles||[]).some(f=>f.dirty&&(/ref\|abn-/.test(f.key)||f.key===next.import_key));
   message=(selected?'已追加歷史紀錄：':'已建立案件：')+next.case+(dirty||!cloudReady()?'（已存本機，等待雲端同步）':'（已同步雲端）');paint();return true;
  }catch(e){
   // Roll back only before the source event has been durably accepted locally.
   if(!applied){DB.refdocs=backup.refs;DB.erpfiles=backup.files;DB.audit=backup.audit;persist();}
   message=(applied?'案件已存本機，但同步／待確認清單存檔未完成：':'匯入未完成：')+e.message;paint();return applied;
  }finally{processing=false;}
 }
 function editJob(id,key,value){const j=pending.find(j=>j.id===id);if(!j)return;if(!['subject','summary','category','date','caseId','scope'].includes(key))return;j[key]=value;if(key==='caseId')j.caseChoiceEdited=true;saveLocal().catch(e=>notify('待確認清單尚未存檔：'+e.message));if(key==='caseId'||key==='scope')paint();}
 async function confirmJob(id){const j=pending.find(j=>j.id===id);if(j)await commitJob(j,false);}
 async function ignoreJob(id){pending=pending.filter(j=>j.id!==id);await saveLocal();paint();}
 function open(){S('abnormal').view='inbox';init();rerender();}
 function toolbar(){return `<button class="btn sm" onclick="AbnormalInbox.open()">📥 ${L('智慧匯入異常','Smart anomaly import')}${pending.length?' ('+pending.length+')':''}</button>`;}
 const catOptions=value=>M.categories.map(c=>`<option value="${c[0]}" ${value===c[0]?'selected':''}>${E(L(c[1],c[2]))}</option>`).join('');
 function render(){
  refreshMatches();
  let h=pageHead('abnormal',`<button class="btn sm" onclick="S('abnormal').view='cases';rerender()">← ${L('返回案件','Back to cases')}</button>`);
  h+=`<div class="panel"><h2>📥 Word／郵件收件匣</h2><p class="small">選入 DOCX、MSG、EML 或 TXT，系統先整理分類、日期、摘要與可能對應案件。確認後，新案件自動編號；舊案件追加一筆歷史，原檔及附件一併保留。</p>
   <div id="abnDrop" style="border:2px dashed var(--line);padding:18px;border-radius:8px"><label class="btn pri" style="cursor:pointer">選擇檔案（可多選）<input type="file" hidden multiple accept=".docx,.msg,.eml,.txt,.md" onchange="AbnormalInbox.files(this.files);this.value='' "></label><span class="small muted">　或拖曳檔案到這裡；每次最多 20 檔、每檔 10 MB。</span></div>
   <div class="toolbar" style="gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn sm" onclick="AbnormalInbox.chooseFolder()">📂 選擇郵件下載資料夾</button><button class="btn sm" onclick="AbnormalInbox.scan()">檢查新檔</button>${folder?'<button class="btn sm" onclick="AbnormalInbox.stopFolder()">停止資料夾掃描</button>':''}
   <label class="small"><input type="checkbox" style="width:auto" ${auto?'checked':''} onchange="AbnormalInbox.setAuto(this.checked)"> 高把握自動入庫</label></div>
   <p class="small muted">${folder?'目前資料夾：'+E(folder.name)+'。每分鐘檢查一次；預設匯入為'+(folderScope==='internal'?'內部異常':'正式異常')+'。':'未選擇資料夾。'}僅在此網站頁面開著且取得讀取權限時掃描；瀏覽器關閉後停止。資料夾內原檔不會被更動。</p>
   <p class="small muted">依標題及內容拆分事件；正常採購、一般通知及無明確異常的段落略過。分類與摘要依內容規則產生，可以直接修改。只有標題、日期不明、同標題但無回覆鏈、已結案或類型衝突的郵件，一律待確認。匯入不會發送台北或 Telegram 通知。</p>
   ${message?`<p class="note" style="white-space:pre-wrap">${E(message)}</p>`:''}</div>`;
  const jobs=pending.slice().sort((a,b)=>b.date.localeCompare(a.date)||a.subject.localeCompare(b.subject));
  h+=`<h2>待確認 ${jobs.length} 件</h2>`;
  for(const j of jobs){const change=k=>`AbnormalInbox.editJob(${A(j.id)},'${k}',this.value)`;
   h+=`<div class="panel" style="margin-bottom:12px"><div class="small muted">${E(j.source.filename)} · ${E(j.analysis.date.basis)} · ${E(j.analysis.review)}</div>
    <div class="grid2" style="gap:8px;margin-top:8px"><label>案件主題<input class="inp" value="${E(j.subject)}" onchange="${change('subject')}"></label><label>事件日期<input class="inp" type="date" value="${E(j.date)}" onchange="${change('date')}"></label>
    <label>分類（新案件採用，舊案保留原分類）<select class="inp" onchange="${change('category')}">${catOptions(j.category)}</select></label><label>類型<select class="inp" onchange="${change('scope')}"><option value="formal" ${j.scope==='formal'?'selected':''}>正式異常</option><option value="internal" ${j.scope==='internal'?'selected':''}>內部異常（不對外）</option></select></label>
    <label style="grid-column:1/-1">新建／追加案件<select class="inp" onchange="${change('caseId')}"><option value="">＋ 建立新案件並自動編號</option>${M.records().map(r=>`<option value="${E(r.id)}" ${j.caseId===r.id?'selected':''}>${r.kind==='abn_internal'?'🔒 ':''}${E(r.case)} · ${E(String(r.issue||'').split('\n')[0])}</option>`).join('')}</select><span class="small muted">${E(j.match.reason)}</span></label>
    <label style="grid-column:1/-1">本次摘要<textarea class="inp" rows="5" onchange="${change('summary')}">${E(j.summary)}</textarea></label></div>
    <details style="margin-top:8px"><summary>原文及附件 ${j.attachments.length} 個</summary><pre class="small" style="white-space:pre-wrap;max-height:300px;overflow:auto">${E(j.source.text||'只有標題，沒有可讀取內文。')}</pre><p class="small">${j.attachments.map(a=>E(a.name)+' ('+Math.ceil(a.size/1024)+' KB)').join('<br>')}</p></details>
    ${j.warnings.length?`<p class="note">${j.warnings.map(E).join('<br>')}</p>`:''}<div style="display:flex;gap:8px;margin-top:12px"><button class="btn pri" ${processing?'disabled':''} onclick="AbnormalInbox.confirmJob(${A(j.id)})">確認並${j.caseId?'追加歷史':'建立案件'}</button><button class="btn" onclick="AbnormalInbox.ignoreJob(${A(j.id)})">略過</button></div></div>`;
  }
  return h+(jobs.length?'':'<div class="panel empty">尚無待確認檔案。可選擇檔案或連接郵件下載資料夾。</div>');
 }
 async function chooseFolder(){try{if(!g.showDirectoryPicker){toast('此瀏覽器不支援資料夾掃描，請用「選擇檔案」匯入');return;}folder=await g.showDirectoryPicker({mode:'read'});folderScope=S('abnormal').scope||'formal';await localPut('folder',folder);await saveLocal();paint();await scan();}catch(e){if(e.name!=='AbortError')notify('資料夾未連接：'+e.message);}}
 async function stopFolder(){folder=null;await localPut('folder',null);paint();}
 async function scan(){
  await init();if(!folder){toast('請先選擇郵件下載資料夾');return;}if(scanning)return;
  try{if(await folder.queryPermission({mode:'read'})!=='granted'){notify('資料夾讀取權限已失效，請按「選擇郵件下載資料夾」重新連接');return;}
   const files=[];for await(const entry of folder.values()){if(entry.kind!=='file'||!/\.(msg|eml|docx|txt)$/i.test(entry.name))continue;const f=await entry.getFile(),key=f.name+'|'+f.size+'|'+f.lastModified;if(seen[f.name]===key)continue;if(files.length<20)files.push(f);}
   const processed=await acceptFiles(files,folderScope);for(const f of processed)seen[f.name]=f.name+'|'+f.size+'|'+f.lastModified;await saveLocal();
  }catch(e){notify('資料夾掃描未完成：'+e.message);}
 }
 async function setAuto(value){auto=!!value;await saveLocal();paint();}
 function caseButton(r){const n=events().filter(e=>e.case_id===r.id).length;return `<button class="btn sm" onclick="AbnormalInbox.timeline(${A(r.id)},0)">📚 歷史／附件${n?' '+n:''}</button>`;}
 function eventText(e){return rows().filter(r=>r.kind==='abn_event_text'&&r.event_id===e.id).sort((a,b)=>+a.part-+b.part).map(r=>r.text||'').join('');}
 function timeline(id,page=0){const r=M.records().find(r=>r.id===id);if(!r)return;
  const imported=events().filter(e=>e.case_id===id).map(e=>({at:e.event_date,title:e.subject,text:e.summary,from:e.source_from||e.source_name,event:e}));
  const manual=M.history(r).map((h,i)=>({at:h.d,title:'進度更新',text:h.t,from:h.src,index:i}));
  const history=imported.concat(manual).sort((a,b)=>String(b.at).localeCompare(String(a.at))),pages=Math.max(1,Math.ceil(history.length/10));page=Math.max(0,Math.min(page,pages-1));
  showModal(`<h2>📚 ${E(r.case)} · 歷史及附件</h2><p class="small">${E(String(r.issue||'').split('\n')[0])} · 共 ${history.length} 筆，依事件日期由新到舊；匯入日期另列。</p>
   ${history.slice(page*10,page*10+10).map(h=>`<section style="padding:12px 0;border-bottom:1px solid var(--line)"><b>${E(h.at)} · ${E(h.title)}</b><p class="small muted">${E(h.from||'')}${h.event?' · 匯入 '+E(h.event.imported_at):''}</p><p class="small" style="white-space:pre-wrap">${E(h.text||'')}</p>${h.event?`<details><summary>檢視原文</summary><pre class="small" style="white-space:pre-wrap;max-height:300px;overflow:auto">${E(eventText(h.event))}</pre></details><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${list(h.event.file_ids).map(fid=>{const f=rows().find(x=>x.kind==='abn_file'&&x.id===fid);return f?`<button class="btn sm" onclick="AbnormalInbox.download(${A(fid)})">📎 ${E(f.name)}</button>`:'';}).join('')}</div>`:''}</section>`).join('')||'<p>尚無歷史紀錄。按「更新進度」或匯入後續郵件即可追加。</p>'}
   <div style="display:flex;gap:8px;margin-top:12px"><button class="btn" ${page===0?'disabled':''} onclick="AbnormalInbox.timeline(${A(id)},${page-1})">上一頁</button><span>${page+1} / ${pages}</span><button class="btn" ${page+1===pages?'disabled':''} onclick="AbnormalInbox.timeline(${A(id)},${page+1})">下一頁</button><button class="btn" onclick="closeDrawer()">關閉</button></div>`);
 }
 async function download(id){try{const f=rows().find(r=>r.kind==='abn_file'&&r.id===id);if(!f)throw Error('附件尚未同步');const parts=rows().filter(r=>r.kind==='abn_file_chunk'&&r.file_id===id).sort((a,b)=>+a.part-+b.part);if(parts.length!==+f.parts)throw Error('附件尚未完整同步，請先同步雲端');const raw=bytes(parts.map(p=>p.data).join(''));if(raw.length!==+f.size||await digest(raw)!==f.sha256)throw Error('附件內容核對失敗，請重新同步');const url=URL.createObjectURL(new Blob([raw],{type:f.mime})),a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}catch(e){toast(e.message);}}
 const previous=RENDER.abnormal;RENDER.abnormal=function(){return S('abnormal').view==='inbox'?render():previous();};
 const rerenderOld=window.rerender;window.rerender=function(){const result=rerenderOld.apply(this,arguments);const drop=document.getElementById('abnDrop');if(drop){drop.ondragover=e=>{e.preventDefault();e.stopPropagation();};drop.ondrop=e=>{e.preventDefault();e.stopPropagation();acceptFiles(e.dataTransfer.files);};}return result;};
 g.AbnormalInbox={open,toolbar,render,files:acceptFiles,chooseFolder,stopFolder,scan,setAuto,editJob,confirmJob,ignoreJob,caseButton,timeline,download,
  parseFile,commitJob,eventText,attachmentRows,canAuto,init};
 init();setInterval(()=>{if(folder&&!scanning)scan();},60000);
})(window);

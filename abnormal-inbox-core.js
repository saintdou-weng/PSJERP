/* Content-based suggestions. No network calls, AI credentials or case data. */
(function(g){
 'use strict';
 const RULES=[
  ['quality',/色差|色花|客訴|品檢|品質|瑕疵|退樣|退回|不良|\b(?:defect|reject|complaint|quality|shade|color standard|colour standard|lab dip|datacolor)\b/gi],
  ['material',/布料|輔料|缺料|料號|\b(?:fabric|trim|material|yarn)\b/gi],
  ['production',/生產|工藝|車縫|裁剪|產能|\b(?:production|sewing|cutting|capacity|smv)\b/gi],
  ['equipment',/設備|器具|機修|故障|\b(?:equipment|machine|repair|breakdown|tool)\b/gi],
  ['inventory',/庫存|盤點|物流|倉庫|\b(?:inventory|warehouse|stock|logistic)\b/gi],
  ['delivery',/交期|出貨|延誤|遲交|\b(?:shipment|delivery|delay|overdue|shipping)\b/gi],
  ['purchase',/採購|供應商|染廠|\b(?:purchase|supplier|vendor|dyeing)\b/gi],
  ['finance',/對帳|應收|應付|帳款|發票|\b(?:invoice|payment|reconcil|receivable|payable|finance)\b/gi],
  ['people',/人事|考勤|出勤|缺勤|\b(?:attendance|payroll|employee|absence)\b/gi],
  ['system',/系統|權限|程式|登入|\b(?:system|permission|login|software|error)\b/gi],
  ['document',/文件|表單|版次|\b(?:document|form|revision|specification)\b/gi]
 ];
 const ANOMALY=/異常|色差|色花|客訴|瑕疵|退回|退樣|不良|缺料|故障|遺失|延誤|遲交|不符|不足|差異|超標|反覆|未核准|未完成|\b(?:abnormal|defect|reject\w*|complaint|shortage|breakdown|missing|delay\w*|overdue|mismatch|out of spec|not approved|not completed|incorrect|failed)\b/gi;
 const clean=s=>String(s||'').replace(/\r\n?/g,'\n').replace(/\u0000/g,'').trim();
 const normalizeSubject=s=>clean(s).replace(/^(?:(?:re|fw|fwd|回覆|回复|轉寄|转发)\s*[:：]\s*)+/i,'').replace(/\.(?:docx|msg|eml|txt)$/i,'').replace(/[_\s]+/g,' ').trim().toLowerCase();
 const hits=(s,re)=>[...new Set((String(s).match(re)||[]).map(x=>x.toLowerCase()))];
 function validDay(y,m,d){const x=new Date(Date.UTC(+y,+m-1,+d));return x.getUTCFullYear()===+y&&x.getUTCMonth()===+m-1&&x.getUTCDate()===+d?`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`:'';}
 function sourceDate(source){
  if(source.sentAt){const d=new Date(source.sentAt);if(!isNaN(d))return {day:new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).format(d),at:d.toISOString(),basis:'郵件日期',inferred:false};}
  const text=clean(source.text),patterns=[/(?:報告日期|报告日期|report date)\s*[:：]?\s*(20\d{2})\s*[年\/.\-]\s*(\d{1,2})\s*[月\/.\-]\s*(\d{1,2})/i,/(20\d{2})[-\/.](\d{1,2})[-\/.](\d{1,2})/];
  for(const re of patterns){const m=text.match(re);if(m){const day=validDay(m[1],m[2],m[3]);if(day)return {day,at:day+'T12:00:00+07:00',basis:'文件日期',inferred:false};}}
  const f=String(source.filename||'').match(/(20\d{2})[-_]?([01]\d)[-_]?([0-3]\d)/);if(f){const day=validDay(f[1],f[2],f[3]);if(day)return {day,at:day+'T12:00:00+07:00',basis:'檔名日期（待核對）',inferred:true};}
  const day=new Date(source.modifiedAt||Date.now()).toISOString().slice(0,10);return {day,at:day+'T12:00:00+07:00',basis:'檔案日期（待核對）',inferred:true};
 }
 function summarize(source){
  const lines=clean(source.text).split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const start=lines.findIndex(x=>/主管摘要|目前結論|目前进度|目前進度|executive summary|latest update/i.test(x));
  const nextSection=start>=0?lines.findIndex((x,i)=>i>start&&/^(?:[二三四五六七八九十]+[、．.]|[2-9][.)]\s)/.test(x)):-1;
  const selected=start>=0?lines.slice(start+1,nextSection>start?nextSection:start+13):lines;
  const paragraphs=selected.filter(x=>x.length>=28&&!/^\s*(?:from|to|cc|subject|sent|寄件者|收件者)\s*[:：]/i.test(x));
  const scored=paragraphs.map((text,i)=>({text,i,score:hits(text,ANOMALY).length*3+(/目前|尚未|預計|最新|pending|expected|latest/i.test(text)?2:0)-i*.08}));
  const chosen=scored.sort((a,b)=>b.score-a.score).slice(0,2).sort((a,b)=>a.i-b.i).map(x=>x.text);
  const summary=(chosen.length?chosen.join('\n'):lines.slice(0,3).join('\n')).slice(0,1800);
  return summary||'只有標題，尚無內文；請補充證據或內容後確認。';
 }
 function analyze(source){
  const subject=clean(source.subject||source.filename),text=clean(source.text),combined=subject+'\n'+text;
  const ranked=RULES.map(([id,re])=>({id,words:hits(combined,re),score:hits(text,re).length+hits(subject,re).length*3})).sort((a,b)=>b.score-a.score);
  const abnormalWords=hits(combined,ANOMALY),winner=ranked[0],titleOnly=text.length<40,date=sourceDate(source);
  const confidence=!titleOnly&&abnormalWords.length>=2&&winner.score>=4&&!date.inferred?'high':abnormalWords.length?'medium':'low';
  return {category:winner.score?winner.id:'other',confidence,abnormal:!!abnormalWords.length,titleOnly,date,
   reasons:abnormalWords.slice(0,8),categoryReasons:winner.words.slice(0,6),summary:summarize(source),
   review:!abnormalWords.length?'未找到明確異常線索':titleOnly?'只有標題／短內文，需要確認':date.inferred?date.basis:confidence==='high'?'依內容規則判讀；請核對':'需要確認分類及案件'};
 }
 function match(source,cases,events){
  const combined=(source.subject||'')+'\n'+(source.text||'');
  const explicit=cases.filter(r=>r.case&&combined.toLowerCase().includes(String(r.case).toLowerCase()));
  if(explicit.length===1)return {caseId:explicit[0].id,confidence:'high',reason:'內文包含完整案件編號'};
  const ids=[...(String(source.references||'').match(/<[^>]+>/g)||[]),source.inReplyTo].filter(Boolean);
  const thread=[...new Set(events.filter(e=>e.message_id&&ids.includes(e.message_id)).map(e=>e.case_id))];
  if(thread.length===1&&cases.some(r=>r.id===thread[0]))return {caseId:thread[0],confidence:'high',reason:'郵件回覆鏈對應既有案件'};
  const title=normalizeSubject(source.subject),same=[...new Set(events.filter(e=>title&&normalizeSubject(e.subject)===title).map(e=>e.case_id))];
  if(same.length===1&&cases.some(r=>r.id===same[0]))return {caseId:same[0],confidence:'medium',reason:'標題相同，需確認是否同一問題'};
  return {caseId:'',confidence:'low',reason:explicit.length>1||thread.length>1||same.length>1?'有多個可能案件，請選擇':'建議建立新案件'};
 }

 // A positive evidence gate, separate from category keywords. Missing documents alone are not an incident.
 const evidence=/再次(?:故障|損壞)|反覆(?:故障|損壞)|故障|損壞|停業|停產|停供|漲價|涨价|價格上漲|价格上涨|供應風險|供货风险|客訴|色差|色花|不良|缺料|遲交|延誤|短缺|數量不符|数量不符|不一致|超標|異常[：:]|異常事件|\b(?:breakdown|broken|defective|complaint|shortage|mismatch|overdue|delay(?:ed)?|price increase|cease operations|out of spec|failed)\b/i;
 const routine=/屬正常|属于正常|正常(?:布料|採購|采购|流程)|並非客訴|并非客诉|not a complaint|routine purchase|normal purchase/i;
 function analyzeEvidence(source){
  const result=analyze(source),text=clean(source.text),subject=clean(source.subject),lines=text.split(/\n+/);
  const factual=lines.filter(x=>!/^\s*(?:來源|source|建議|建议|主管追蹤|資料限制|建议系统|建議系統)/i.test(x)&&!/若.*(?:故障|延誤|客訴)|如.*(?:故障|延誤|客訴)|沒有.*(?:客訴|異常)|並非.*(?:客訴|異常)|未確認.*(?:故障台數|故障的確切台數)/i.test(x)||evidence.test(x.replace(/(?:未確認|未确认).*?(?:故障台數|故障的確切台數)/g,'')));
  const found=factual.filter(x=>evidence.test(x)&&!routine.test(x));
  const explicit=evidence.test(subject)||found.length>0;
  result.abnormal=explicit;result.confidence=explicit&&!result.date.inferred&&!result.titleOnly?'medium':'low'; // no unsupervised case creation from heuristic alone
  result.review=explicit?'有異常線索，核對事件與影響後入庫':routine.test(text)?'正常業務；不列異常':'未找到明確事件；待核對，不自動建案';
  if(/鈕扣|纽扣|標籤|标签|button|label|布料|fabric/i.test(subject))result.category='material';
  if(/打號機|打号机|機台|機器|設備|labeller|labeler|machine/i.test(subject))result.category='equipment';
  if(explicit&&found.length)result.summary=found.slice(0,4).join('\n').slice(0,1800);
  return result;
 }
 function splitReport(source){
  const lines=clean(source.text).split(/\n/),heads=[];
  for(let i=0;i<lines.length;i++){const t=lines[i].trim();if(/^(?:0[1-9]|[1-9]\d)[\s.、．]+.{3,150}$/.test(t)&&/｜|／|：|:/.test(t))heads.push(i);}
  if(heads.length<2)return [source];
  return heads.map((start,i)=>{let end=heads[i+1]??lines.length;for(let j=start+1;j<end;j++)if(/^(?:主管追蹤清單|主管追踪清单|資料限制與核對說明|建议系统归档位置|建議系統歸檔位置)\s*$/.test(lines[j].trim())){end=j;break}
   return {...source,subject:lines[start].trim().replace(/^\d+\s*[.、．]?\s*/,''),text:lines.slice(start+1,end).join('\n'),reportSection:i+1,reportTitle:source.subject};});
 }
 g.AbnormalImportCore={analyze:analyzeEvidence,splitReport,match,normalizeSubject,sourceDate,summarize,clean};
})(typeof window==='undefined'?globalThis:window);

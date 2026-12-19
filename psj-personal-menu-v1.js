/* Local-only menu presentation. Original controls and routes are retained. */
(()=>{'use strict';
const D=document,H=D.documentElement, app=H.dataset.psjPersonalMenus;if(!['hr','erp','gas'].includes(app)||new URLSearchParams(location.search).has('qr'))return;
const key='psj_user_menu_v1:'+app;
const read=()=>{try{let a=JSON.parse(localStorage.getItem(key)||'{}');return a&&typeof a==='object'&&!Array.isArray(a)?a:{}}catch(_){return {}}};
let P=read();const map=k=>P[k]&&typeof P[k]==='object'&&!Array.isArray(P[k])?P[k]:(P[k]={});const set=(k,id,value)=>{map(k)[id]=value;try{localStorage.setItem(key,JSON.stringify(P))}catch(_){}};
const sw=['','#a94763','#af6425','#9c7907','#398159','#297887','#3e66ad','#6953a3','#a44b92'];
const label=(z,e,k)=>/^en/i.test(H.lang)?e:/^(km|kh)/i.test(H.lang)?k:z;
const titles=[['系統原色','Original','ពណ៌ដើម'],['玫瑰','Rose','ផ្កាកុលាប'],['橘','Orange','ទឹកក្រូច'],['金','Gold','មាស'],['綠','Green','បៃតង'],['青','Teal','ខៀវបៃតង'],['藍','Blue','ខៀវ'],['紫','Violet','ស្វាយ'],['桃','Magenta','ផ្កាឈូក']];
const isFixed=id=>/(?:^|[-_.])(?:settings|smart-import|data-management|sources|architecture|audit|sync)(?:$|[-_.])/.test(id);
const node=(tag,cls,txt)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const btn=(txt,fn)=>{const b=node('button','psjm-btn',txt);b.type='button';b.addEventListener('click',fn);return b};
const keyOf=n=>n?.dataset.route||n?.dataset.k||n?.dataset.hraHomeCard||n?.getAttribute('href')?.match(/^#([\w.-]+)$/)?.[1]||'';
const name=n=>(n.querySelector('b,[data-vrt-menu-label],span:not(.ic):not(.ct)')?.textContent||n.textContent||keyOf(n)).trim().replace(/\s+/g,' ').slice(0,90);
const titled=(n,id)=>({id,n,label:name(n)});
const seen=new WeakMap();
function ordered(list, ids){const m=new Map(list.map(x=>[x.id,x]));return [...(Array.isArray(ids)?ids:[]),...list.map(x=>x.id)].flatMap(id=>{const a=m.get(id);m.delete(id);return a?[a]:[]})}
function slots(parent,current,next){if(current.length!==next.length||current.every((x,i)=>x===next[i]))return;const anchors=current.map(n=>{const p=D.createComment('psj-menu');n.before(p);return p});next.forEach((n,i)=>anchors[i].after(n));anchors.forEach(p=>p.remove());}
function applyColor(n,val){const c=sw[Number(val)]||'';if(c){if(n.style.getPropertyValue('--psjm-tint')!==c)n.style.setProperty('--psjm-tint',c);if(!n.classList.contains('psjm-color'))n.classList.add('psjm-color');}else if(n.classList.contains('psjm-color')){n.style.removeProperty('--psjm-tint');n.classList.remove('psjm-color')}}
function models(){
 const side=D.querySelector(app==='gas'?'#ga-sidebar':'#nav');if(!side)return [];
 let groups=[],g;
 for(const n of side.children){
   if(n.matches('.nav-group[data-psj-group]')){
     const h=n.querySelector('.nav-caption');const ns=[...n.children].filter(a=>a.matches('.nav-btn[data-route]')); if(h&&ns.length)groups.push({id:n.dataset.psjGroup,h,parent:n,wrap:n,items:ns.map(a=>titled(a,keyOf(a))),block:[n]});g=null;continue;
   }
   if(n.matches('.nav-g[data-psj-group],.nav-caption[data-psj-group]')){g={id:n.dataset.psjGroup,h:n,parent:side,items:[],block:[n]};groups.push(g);continue}
   if(!g||n.matches('.psjm-own'))continue;
   if(n.matches('a[href^="#"],button.nav-btn[data-route]')&&keyOf(n)){g.items.push(titled(n,keyOf(n)));g.block.push(n)}
   else if(n.matches('a.nav-btn.legacy-nav'))g.block.push(n);
   else g=null;
 }
 return groups.filter(g=>g.items.length).map(g=>{const label=g.h.querySelector('.psjm-label')?.textContent||g.h.textContent;g.label=label.trim();return g});
}
function swap(arr,i,d){const j=i+d;if(j<0||j>=arr.length)return;const out=arr.slice();[out[i],out[j]]=[out[j],out[i]];return out.map(x=>x.id)}
function apply(){
 let ms=models();const fixed=g=>g.id==='admin'||/(?:^|_)sys(?:tem)?(?:$|_)/.test(g.id)||g.items.every(x=>isFixed(x.id));
 const pageOrder=map('pageOrder'),go=map('groupOrder'),pc=map('pageColor'),fo=map('folded'),gc=map('groupColor');
 for(const g of ms){
   if(!seen.has(g.h))seen.set(g.h,g.items.map(x=>x.id));
   const original=ordered(g.items,seen.get(g.h)), movable=original.filter(x=>!isFixed(x.id));
   const desired=ordered(movable,pageOrder[g.id]);slots(g.parent,g.items.filter(x=>!isFixed(x.id)).map(x=>x.n),desired.map(x=>x.n));
   const closed=fo[g.id]===true;let f=g.h.querySelector('.psjm-fold');
   if(!f){const tx=node('span','psjm-label',g.label);f=btn('',()=>{set('folded',g.id,map('folded')[g.id]!==true);refresh()});f.classList.add('psjm-fold','psjm-own');g.h.replaceChildren(tx,f)}
   const ft=closed?'▸':'▾';if(f.dataset.arrow!==ft)f.dataset.arrow=ft;
   f.setAttribute('aria-expanded',String(!closed));f.setAttribute('aria-label',(closed?label('展開','Expand','ពង្រីក'):label('收起','Collapse','បង្រួម'))+' '+g.label);
   for(const n of (g.wrap?g.items.map(x=>x.n):g.block.slice(1)))n.classList.toggle('psjm-hidden',closed);
   applyColor(g.h,gc[g.id]);g.items.forEach(x=>applyColor(x.n,pc[g.id+'|'+x.id]));
 }
 ms=models(); const side=ms[0]?.wrap?.parentElement||ms[0]?.parent;if(!side)return;
 // Reorder only groups with identical structural mode. Unknown widgets stay in their slots.
 for(const mode of [false,true]){
   const group=ms.filter(g=>!!g.wrap===mode&&!fixed(g));if(group.length<2)continue;
   const idKey=mode?'wrapped':'plain';const origKey='origin'+idKey;
   const base=ordered(group,seen.get(side)?.[origKey]);if(!seen.has(side))seen.set(side,{});if(!seen.get(side)[origKey])seen.get(side)[origKey]=base.map(x=>x.id);
   const target=ordered(base,go[idKey]);
   if(target.some((g,i)=>g!==group[i])){
     const markers=group.map(g=>{const a=D.createComment('psj-menu-group');g.block[0].before(a);return a});
     const blocks=target.map(g=>{const f=D.createDocumentFragment();g.block.forEach(n=>f.append(n));return f});
     blocks.forEach((b,i)=>markers[i].after(b));markers.forEach(a=>a.remove());
   }
 }
 const bar=side.querySelector(':scope > .psjm-side-button');
 if(!bar){const b=btn(label('選單排版','Menu layout','រៀបម៉ឺនុយ'),()=>open('side'));b.classList.add('psjm-own','psjm-side-button');const first=models()[0];(first?.wrap||first?.h)?.before(b)}
}
const homeCfg={
 hr:{g:'[data-hra-home-grid]',c:'[data-hra-home-card]'},
 erp:{g:'#page .quick-grid',c:'a.quick-link[href^="#"]'},
 gas:{g:'.ga-home-menu>.module-grid',c:'button[data-route]'}
}[app];
function homes(){return [...D.querySelectorAll(homeCfg.g)].map((g,i)=>({g,id:g.dataset.hraHomeGrid||'home',items:[...g.children].filter(x=>x.matches(homeCfg.c)&&keyOf(x)).map(x=>titled(x,keyOf(x)))})).filter(x=>x.items.length)}
function home(){
 const ms=homes(),colors=map('homeColor');
 for(const m of ms)m.items.forEach(x=>applyColor(x.n,colors[m.id+'|'+x.id]));
 const first=ms.find(m=>m.g.getClientRects().length);
 if(!first||first.g.previousElementSibling?.classList.contains('psjm-home-button')||D.querySelector('.psjm-home-button')?.parentElement===first.g.parentElement)return;
 D.querySelector('.psjm-home-button')?.remove();
 const b=btn(label('卡片個別配色','Card colours','ពណ៌កាត'),()=>open('home'));b.classList.add('psjm-own','psjm-home-button');first.g.before(b);
}
let dialog,kind,body,modeSelect;
function open(k){
 kind=k;
 if(!dialog){dialog=node('dialog','psjm-own psjm-dialog');dialog.setAttribute('data-noswipe','');dialog.addEventListener('close',()=>{kind=null});D.body.append(dialog);}
 dialog.replaceChildren();const top=node('div','psjm-top');top.append(node('strong','',k==='home'?label('卡片個別配色','Card colours','ពណ៌កាត'):label('左側選單設定','Sidebar menu','ម៉ឺនុយចំហៀង')),btn(label('關閉','Close','បិទ'),()=>dialog.close()));body=node('div','psjm-body');dialog.append(top,body);draw();if(!dialog.open)dialog.showModal();
}
function picker(container,type,id){
 const sel=node('select','psjm-choice');sel.setAttribute('aria-label',label('配色','Colour','ពណ៌'));
 titles.forEach((x,i)=>{const o=node('option','',label(...x));o.value=String(i);sel.append(o)});sel.value=String(Number(map(type)[id])||0);
 sel.onchange=()=>{set(type,id,Number(sel.value));refresh()};container.append(sel);
}
function r(labelText){const n=node('div','psjm-row');n.append(node('span','',labelText));return n}
function arrows(n,arr,x,setter){
 const i=arr.indexOf(x);for(const [d,g,s] of [[-1,'↑',label('上移','Move up','ឡើង')],[1,'↓',label('下移','Move down','ចុះ')]]){const b=btn(g,()=>{const a=swap(arr,i,d);if(a){setter(a);refresh();draw(x.id,d)}});b.dataset.psjmKey=x.id+':'+d;b.disabled=i+d<0||i+d>=arr.length;b.setAttribute('aria-label',s+' '+x.label);n.append(b)}
}
function draw(f,d){
 if(!body)return;body.replaceChildren();if(kind==='home'){for(const m of homes()){for(const x of m.items){const y=r(x.label);picker(y,'homeColor',m.id+'|'+x.id);body.append(y)}}return}
 const groups=models();
 for(const g of groups){
  const h=r(g.label);h.classList.add('psjm-group-row');picker(h,'groupColor',g.id);
  const same=groups.filter(x=>!!x.wrap===!!g.wrap&&x.id!=='admin'&&!/(?:^|_)sys(?:tem)?(?:$|_)/.test(x.id)&&!x.items.every(a=>isFixed(a.id)));
  if(same.includes(g))arrows(h,same,g,v=>set('groupOrder',g.wrap?'wrapped':'plain',v));body.append(h);
  const movable=g.items.filter(x=>!isFixed(x.id));for(const x of g.items){const y=r(x.label);picker(y,'pageColor',g.id+'|'+x.id);if(movable.includes(x))arrows(y,movable,x,v=>set('pageOrder',g.id,v));body.append(y)}
 }
 if(f)[...body.querySelectorAll('[data-psjm-key]')].find(x=>x.dataset.psjmKey===f+':'+d&&!x.disabled)?.focus({preventScroll:true});
}
const css=node('style');css.textContent='.psjm-color{box-shadow:inset 4px 0 var(--psjm-tint)!important;background-color:color-mix(in srgb,var(--psjm-tint) 19%,var(--surface,var(--card,transparent)))!important}.psjm-own.psjm-btn,.psjm-dialog .psjm-btn{padding:5px 9px;border:1px solid #8297a1;border-radius:7px;min-height:34px;color:inherit;background:transparent;cursor:pointer;font:inherit}.psjm-own.psjm-side-button{align-self:flex-start;margin:5px 6px;text-align:left;white-space:normal}.psjm-fold::before{content:attr(data-arrow)}.psjm-fold{float:inline-end;margin:-5px 0 0 4px;min-height:30px!important;min-width:32px}.psjm-hidden{display:none!important}.psjm-dialog{width:min(34rem,calc(100vw - 26px));max-height:min(80dvh,640px);padding:0;border:1px solid #8297a1;border-radius:12px;overflow:hidden;background:#f4f6f8;color:#18313e;z-index:2147480000}.psjm-dialog::backdrop{background:#10232d88}.psjm-top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border-bottom:1px solid #aebec5}.psjm-body{padding:8px;max-height:calc(min(80dvh,640px) - 58px);overflow:auto;overscroll-behavior:contain}.psjm-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;align-items:center;gap:4px;padding:4px 3px}.psjm-row>span{overflow-wrap:anywhere}.psjm-row>select{max-width:6.3em;background:white;color:#18313e;min-height:34px}.psjm-group-row{margin-top:7px;border-top:1px solid #aebec5;font-weight:700}.psjm-dialog button:disabled{opacity:.38}.psjm-home-button{margin:4px 0;text-align:start}@media print{.psjm-own{display:none!important}}';
let mo,frame=0;
function refresh(){mo?.disconnect();try{apply();home()}finally{mo?.observe(H,{subtree:true,childList:true,attributes:true,attributeFilter:['lang']});}}
function later(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})}
function boot(){D.head.append(css);mo=new MutationObserver(changes=>{if(changes.some(r=>!r.target.closest?.('.psjm-own')&&(r.target===H||r.target.closest?.('#nav,#ga-sidebar,[data-hra-home-grid],.quick-grid,.ga-home-menu')||[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&!n.classList.contains('psjm-own')&&(n.matches('#nav,#ga-sidebar,[data-hra-home-grid],.quick-grid,.ga-home-menu')||n.querySelector('#nav,#ga-sidebar,[data-hra-home-grid],.quick-grid,.ga-home-menu'))))))later()});refresh();}
window.addEventListener('storage',e=>{if(e.key===key){P=read();later()}});if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
/* Trial confined to the ACC accounting frames. Existing ERP handlers and data paths remain. */
(() => {
'use strict';
const d=document,head=d.querySelector('header.top'),main=d.querySelector('.app > .main')||d.querySelector('#page')?.parentElement;
const input=d.getElementById('gsearch'),search=input?.closest('.search'),lang=d.getElementById('langSw');
if(!head||!main||!search||!lang||d.getElementById('psjFinanceToolCss'))return;
const text=(zh,en,km)=>/^en/i.test(d.documentElement.lang)?en:/^(kh|km)/i.test(d.documentElement.lang)?km:zh;
const style=d.createElement('style');style.id='psjFinanceToolCss';style.textContent=`
body[data-finance-pilot] header.top{position:sticky!important;top:0!important;display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:4px!important;padding:4px 7px!important;min-height:42px!important}
body[data-finance-pilot] header.top #langSw{order:-2;display:inline-flex!important;align-items:center;gap:2px!important;flex:none!important;margin:0!important}
body[data-finance-pilot] header.top #langSw button{padding:4px!important;min-height:32px!important;white-space:nowrap!important}
body[data-finance-pilot] header.top #menuBtn{order:-1}
body[data-finance-pilot] header.top>#searchBtn,body[data-finance-pilot] header.top>.search,body[data-finance-pilot] header.top [data-psj-compact-tool="find"]{display:none!important}
body[data-finance-pilot] header.top #modeBadge,body[data-finance-pilot] header.top .user-chip{display:none!important}
body[data-finance-pilot] header.top #cloudBadge{min-width:0!important;max-width:70px!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body[data-finance-pilot] header.top #psjFinImport{display:inline-grid;place-items:center;min-width:34px;min-height:34px;border-radius:8px;margin-inline-start:auto;padding:0;flex:none}
body[data-finance-pilot] header.top #psjFinImport svg{width:18px;height:18px}
body[data-finance-pilot] #accFrame{height:calc(100dvh - 44px);min-height:400px}
#psjFinFooter{display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;padding:8px;border-top:1px solid var(--line)}
#psjFinImport[hidden],#psjFinFooter[hidden],#psjFinFooter #vrtRRBtn[hidden]{display:none!important}
#psjFinSearch{box-sizing:border-box;width:min(480px,calc(100% - 16px));max-width:none;max-height:80vh;overflow-y:auto;padding:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:12px}
#psjFinSearch::backdrop{background:#12283f64}
#psjFinSearch .search{display:flex!important;width:100%!important;max-width:none!important}
#psjFinSearch #sres{position:relative;inset:auto;flex-basis:100%;width:100%;z-index:auto}
#psjFinSearch .search:has(#sres:not([hidden])){flex-wrap:wrap}
#psjFinSearch .psjFinSearchHead{display:flex;justify-content:space-between;gap:6px;align-items:center;margin-bottom:7px}
`;d.head.append(style);
const mk=(tag,cl)=>{const e=d.createElement(tag);if(cl)e.className=cl;return e};
const footer=mk('footer');footer.id='psjFinFooter';footer.hidden=true;footer.dataset.noswipe='';
const dialog=mk('dialog');dialog.id='psjFinSearch';dialog.dataset.noswipe='';dialog.dataset.fx='off';
const dh=mk('div','psjFinSearchHead'),title=mk('b'),close=mk('button','btn sm');close.type='button';close.textContent='×';close.onclick=()=>dialog.close();dh.append(title,close);dialog.append(dh);d.body.append(dialog);
let find=mk('button','btn sm');find.type='button';footer.append(find);main.append(footer);
const trigger=mk('button','icon-btn');trigger.id='psjFinImport';trigger.type='button';trigger.hidden=true;
trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 3v11m-4-4 4 4 4-4M4 16v4h16v-4"/></svg>';
head.append(trigger);
const searchMark=d.createComment('finance original search');search.before(searchMark);
let refMark=null,ref=null,queued=false;
function frame(){return d.getElementById('accFrame');}
function child(){try{return frame()?.contentWindow?.ACCFinanceCompact;}catch(_){return null;}}
function active(){const page=location.hash||'';return /^#(?:solo-)?acc-(overview|wip|fg|expense)(?:$|[?&])/.test(page)&&!!frame();}
function openSearch(){
 if(!active())return;
 if(!dialog.open)dialog.showModal();
 input.focus();
}
function openReference(){
 if(!active())return;
 if(window.VRTReportRef?.open)window.VRTReportRef.open();
 else if(ref)d.getElementById('vrtRRBtn')?.click();
}
find.onclick=openSearch;
trigger.onclick=()=>{
 if(!active())return;
 const c=child();if(c?.openImport)c.openImport();
 else {try{frame()?.contentDocument?.getElementById('dropZone')?.scrollIntoView({block:'start'});}catch(_){}}
};
function relabel(){
 const si=text('智慧匯入','Smart import','នាំចូលឆ្លាតវៃ'),se=text('全站搜尋','Global search','ស្វែងរក');
 if(find.textContent!==se)find.textContent=se;
 if(title.textContent!==se)title.textContent=se;
 if(trigger.title!==si){trigger.title=si;trigger.setAttribute('aria-label',si);}
}
function sync(){
 queued=false;
 const enable=active();
 if(d.body.hasAttribute('data-finance-pilot')!==enable)d.body.toggleAttribute('data-finance-pilot',enable);
 trigger.hidden=!enable;footer.hidden=!enable;relabel();
 const live=d.getElementById('vrtRRBtn');
 if(live&&live!==ref){ref=live;refMark=d.createComment('finance original report reference');ref.before(refMark);}
 if(enable){
  if(search.parentNode!==dialog)dialog.append(search);
  if(ref&&ref.parentNode!==footer)footer.append(ref);
  const ready=!!child();
  footer.hidden=ready; // The two links are at the bottom of the actual finance content instead.
 }else{
  if(dialog.open)dialog.close();
  if(search.parentNode===dialog)searchMark.after(search);
  if(ref&&ref.parentNode===footer&&refMark?.isConnected)refMark.after(ref);
 }
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(sync);}}
new MutationObserver(schedule).observe(main,{childList:true,subtree:true});
new MutationObserver(schedule).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
d.addEventListener('load',e=>{if(e.target===frame())schedule();},true);
dialog.addEventListener('click',e=>{if(e.target.closest('#sres button'))setTimeout(()=>{if(dialog.open)dialog.close();},0);},true);
window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();schedule();});
window.PSJFinanceCompact={openSearch,openReference,ready:schedule};
sync();
})();

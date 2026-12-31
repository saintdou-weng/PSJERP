/* PSJERP linked sidebar trial — 2026-12-31. Presentation only.
 * Existing #nav and #rail .rail-foot are the source of truth; never change routes,
 * business data, original personal-menu preferences, or any other platform.
 */
(function(root,factory){
 if(typeof module==='object'&&module.exports) module.exports=factory(null);
 else factory(root).boot();
})(typeof window!=='undefined'?window:null,function(w){
 'use strict';
 const groupIcons={g_over:'◈',g_order:'🧾',g_matl:'🧶',g_mat:'🧶',g_make:'🏭',g_prod:'🏭',g_ship:'🚢',g_ap:'💳',g_cost:'💰',g_hub:'🔄',g_sys:'⚙',__links:'↗',__other:'⋯'};
 const chooseGroup=(groups,browse,reset)=>{
   const active=groups.find(g=>g.items.some(i=>i.current))?.id;
   return (!reset&&groups.some(g=>g.id===browse)?browse:active)||groups[0]?.id||'';
 };
 const ariaGroup=(g,active)=>g.name+(active&&g.items.some(i=>i.current)?' · '+g.items.find(i=>i.current).name:'');
 const core={chooseGroup,ariaGroup,groupIcons}; if(!w)return core;
 const d=w.document,H=d.documentElement,KEY='psjerp_sidebar_linked_v1';
 const q=(s,p=d)=>p.querySelector(s), qa=(s,p=d)=>Array.from(p.querySelectorAll(s));
 const isMobile=()=>w.matchMedia('(max-width:860px)').matches;
 const canHover=()=>w.matchMedia('(hover:hover) and (pointer:fine)').matches;
 const L=(zh,en,km)=>/^en/i.test(H.lang)?en:/^(km|kh)/i.test(H.lang)?km:zh;
 const text=n=>(n?.textContent||'').trim().replace(/\s+/g,' ');
 const getPref=()=>{try{return w.localStorage.getItem(KEY)!=='classic'}catch(_){return true}};
 const savePref=v=>{try{w.localStorage.setItem(KEY,v?'linked':'classic')}catch(_){}};
 const el=(tag,cls,value)=>{const n=d.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n};
 function btn(cls,value,title,fn){const n=el('button',cls,value);n.type='button';if(title){n.title=title;n.setAttribute('aria-label',title)}if(fn)n.addEventListener('click',fn);return n}
 const labelTitle=(n,t)=>{n.title=t;n.setAttribute('aria-label',t)};
 let rail,nav,foot,shell,bar,groupList,panel,panelHead,sectionRow,panelTitle,linkList,panelFoot,classicSwitch,toggle,brand,original,menuLayout,closeButton;
 let linked=true,compact=false,fallbackCompact=false,groups=[],sections=[],browse='',activeGroup='',snapshot='',lastHash='',lastSection='',lastLang='',queued=false,flyOpen=false,pin=false,leaveTimer=0,roving='',suppressFocus=false,slideAnim=null;
 function sourceItem(n){
   const href=n.getAttribute('href')||'';
   const icon=n.querySelector('.ic');
   const name=n.querySelector('span:not(.ic):not(.ct)')||null;
   return {source:n,href,key:n.dataset.k||href,name:text(name)||text(n),icon:text(icon)|| (href.startsWith('#')?'•':'↗'),badge:text(q('.ct',n)),badgeTitle:q('.ct',n)?.title||'',current:n.classList.contains('on'),tint:n.style.getPropertyValue('--psjm-tint')||'',title:n.title||''};
 }
 function readSource(){
   const list=[];let g=null;
   for(const n of nav.children){
     if(n.matches('.nav-g[data-psj-group],.nav-caption[data-psj-group]')){
       const id=n.dataset.psjGroup;g={id,name:text(q('.psjm-label',n)||n),icon:groupIcons[id]||'◈',tint:n.style.getPropertyValue('--psjm-tint')||'',items:[]};list.push(g);continue;
     }
     if(n.matches('a[href]')){
       if(!g){g={id:'__other',name:L('其他','Other','ផ្សេងទៀត'),icon:groupIcons.__other,items:[]};list.push(g)}
       g.items.push(sourceItem(n));continue;
     }
     // Leave preserved existing order controls and section switches in the original DOM.
   }
   // Some existing integrations insert nested links. Preserve all real nav anchors, not just the normal flat layout.
   const included=new Set(list.flatMap(x=>x.items.map(i=>i.source)));
   const extra=qa('a[href]',nav).filter(a=>!included.has(a));
   if(extra.length){let other=list.find(x=>x.id==='__other');if(!other){other={id:'__other',name:L('其他','Other','ផ្សេងទៀត'),icon:groupIcons.__other,items:[]};list.push(other)}other.items.push(...extra.map(sourceItem));}
   if(foot){const items=qa('a[href]',foot).map(sourceItem);if(items.length)list.push({id:'__links',name:L('平台連結','Platform links','តំណវេទិកា'),icon:groupIcons.__links,items});}
   return {
     groups:list.filter(x=>x.items.length),
     sections:qa('.sec-sw button',nav).map((n,i)=>({source:n,id:String(i),name:text(n),current:n.classList.contains('on')})),
     layout:q('.psjm-side-button',nav),
     footStatus:text(q('.ro-pill',foot||rail))
   };
 }
 function modelSignature(m){
   return JSON.stringify([H.lang,m.sections.map(s=>[s.id,s.name,s.current]),m.groups.map(g=>[g.id,g.name,g.icon,g.tint,g.items.map(i=>[i.key,i.href,i.name,i.icon,i.badge,i.badgeTitle,i.current,i.tint,i.title])]),!!m.layout,m.footStatus]);
 }
 function failOpen(error){linked=false;flyOpen=false;pin=false;H.classList.remove('psjerp-sb-linked','psjerp-sb-compact');updateVisibility();console.warn('[PSJERP sidebar trial] original menu restored',error)}
 function schedule(){if(queued)return;queued=true;w.requestAnimationFrame(()=>{queued=false;try{syncSource()}catch(e){failOpen(e)}})}
 function getGroup(id){return groups.find(g=>g.id===id)}
 function refreshCompact(){
   const next=!isMobile()&&(H.classList.contains('vs-off')||fallbackCompact);
   if(compact!==next){compact=next;pin=false;flyOpen=false;w.clearTimeout(leaveTimer);if(browse!==activeGroup&&activeGroup){browse=activeGroup;paintLinks();paintGroups()}}
   H.classList.toggle('psjerp-sb-compact',linked&&compact);
   updateVisibility();
 }
 function setLinked(v,persist){
   linked=v; if(persist)savePref(v);
   if(!linked)H.classList.remove('psjerp-sb-linked');
   if(!linked){flyOpen=false;pin=false;w.clearTimeout(leaveTimer);H.classList.remove('psjerp-sb-compact')}
   if(classicSwitch){classicSwitch.textContent=L('雙欄選單','Linked sidebar','ម៉ឺនុយពីរជួរ');labelTitle(classicSwitch,L('啟用雙欄側邊選單','Enable linked sidebar','បើកម៉ឺនុយពីរជួរ'));}
   if(linked){try{syncSource(true);refreshCompact()}catch(e){failOpen(e)}}
   updateVisibility();
 }
 function toggleRail(){
   if(isMobile()){rail.classList.toggle('open');return}
   const was=H.classList.contains('vs-off');
   const existing=q('#menuBtn');
   if(existing)existing.click();
   // The existing PSJ shell normally handles the VRT logo toggle and remembers it.
   // A local visual fallback keeps the control usable when the external shell is unavailable.
   if(H.classList.contains('vs-off')===was)fallbackCompact=!fallbackCompact;
   else fallbackCompact=false;
   refreshCompact();
 }
 function updateVisibility(){
   if(!shell)return;
   const mob=isMobile();const mobileOpen=rail.classList.contains('open');
   const visible=linked&&(!mob||mobileOpen)&&!d.body.classList.contains('solo');
   shell.toggleAttribute('inert',!visible);shell.setAttribute('aria-hidden',String(!visible));
   shell.classList.toggle('sb-compact',compact);shell.classList.toggle('sb-fly-open',compact&&flyOpen);
   const panelOpen=linked&&(!compact||flyOpen);
   panel.toggleAttribute('inert',!panelOpen);panel.setAttribute('aria-hidden',String(!panelOpen));
   // Do not trap the existing mobile drawer: preserve its usual dismiss mechanisms.
   const topMenu=q('#menuBtn');if(linked&&topMenu&&!mob)topMenu.setAttribute('aria-expanded',String(!compact));
   toggle.textContent=mob?'ERP':compact?'›':'‹';
   toggle.disabled=mob;
   labelTitle(toggle,compact?L('展開側欄','Expand sidebar','ពង្រីកម៉ឺនុយ'):L('收合側欄','Collapse sidebar','បង្រួមម៉ឺនុយ'));
   if(mob)labelTitle(toggle,'PSJERP');
   toggle.setAttribute('aria-expanded',String(!compact));
   closeButton.textContent=mob?'×':compact?'‹':'‹';
   labelTitle(closeButton,mob||compact?L('關閉選單','Close menu','បិទម៉ឺនុយ'):L('收合側欄','Collapse sidebar','បង្រួមម៉ឺនុយ'));
   for(const b of qa('.psj-sb-group',groupList)){b.setAttribute('aria-expanded',String(b.dataset.group===browse&&panelOpen))}
 }
 function stopLeave(){w.clearTimeout(leaveTimer);leaveTimer=0}
 function hideFly({restore=false}={}){
   stopLeave();if(!compact)return;const prior=browse;flyOpen=false;pin=false;updateVisibility();
   if(activeGroup&&browse!==activeGroup){browse=activeGroup;roving=restore?prior:activeGroup;paintLinks();paintGroups();updateVisibility()}
   if(restore){suppressFocus=true;q('.psj-sb-group[data-group="'+prior+'"]',groupList)?.focus({preventScroll:true});suppressFocus=false;}
 }
 function leaveSoon(){
   stopLeave();if(!compact||!flyOpen||pin)return;
   leaveTimer=w.setTimeout(()=>{
     if(shell.matches(':hover')||shell.contains(d.activeElement))return;
     hideFly();
   },400);
 }
 function showGroup(id,{open=false,keyboard=false}={}){
   if(!getGroup(id))return;stopLeave();const diff=id!==browse;browse=id;roving=id;
   if(compact&&open)flyOpen=true;
   if(diff)paintLinks(true);
   paintGroups();updateVisibility();
   if(keyboard)q('.psj-sb-group[data-group="'+id+'"]',groupList)?.focus({preventScroll:true});
 }
 function paintGroups(){
   if(!groupList)return;
   // Keep actual keyboard focus on the same group instead of rebuilding buttons on every hover.
   const valid=new Set(groups.map(g=>g.id));
   for(const n of Array.from(groupList.children))if(!valid.has(n.dataset.group))n.remove();
   groups.forEach((g,i)=>{
     let b=q('.psj-sb-group[data-group="'+g.id+'"]',groupList);
     if(!b){
       b=btn('psj-sb-group','',g.name);b.dataset.group=g.id;b.setAttribute('aria-controls','psj-sb-pane');
       b.append(el('span','psj-sb-gicon'),el('span','psj-sb-gname'),el('span','psj-sb-current-dot'));
       b.addEventListener('pointerenter',e=>{
         if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
         stopLeave();if(compact&&canHover()&&!pin&&!panel.contains(d.activeElement))showGroup(b.dataset.group,{open:true});
       });
       b.addEventListener('click',()=>{
         const id=b.dataset.group;
         if(compact&&flyOpen&&pin&&browse===id){hideFly();return}
         if(compact)pin=true;
         showGroup(id,{open:compact});
       });
       b.addEventListener('focus',()=>{if(compact&&!flyOpen&&!suppressFocus)showGroup(b.dataset.group,{open:true});stopLeave()});
       b.addEventListener('keydown',e=>{
         if(!['ArrowDown','ArrowUp','Home','End','ArrowRight'].includes(e.key))return;
         e.preventDefault();const ix=groups.findIndex(x=>x.id===b.dataset.group);
         if(e.key==='ArrowRight'){showGroup(b.dataset.group,{open:true});q('.psj-sb-link',linkList)?.focus();return}
         const n=e.key==='Home'?0:e.key==='End'?groups.length-1:(ix+(e.key==='ArrowDown'?1:-1)+groups.length)%groups.length;
         showGroup(groups[n].id,{open:true,keyboard:true});
       });
     }
     if(groupList.children[i]!==b)groupList.insertBefore(b,groupList.children[i]||null);
     b.querySelector('.psj-sb-gicon').textContent=g.icon;
     b.querySelector('.psj-sb-gname').textContent=g.name;
     b.querySelector('.psj-sb-gicon').setAttribute('aria-hidden','true');
     b.querySelector('.psj-sb-current-dot').setAttribute('aria-hidden','true');
     const current=g.id===activeGroup,selected=g.id===browse;
     b.classList.toggle('is-current',current);b.classList.toggle('is-selected',selected);if(g.tint)b.style.setProperty('--sb-group-tint',g.tint);else b.style.removeProperty('--sb-group-tint');
     b.setAttribute('aria-pressed',String(selected));labelTitle(b,ariaGroup(g,current));
     b.tabIndex=g.id===(roving||browse)?0:-1;
   });
 }
 function navigate(item,e){
   // Unmodified clicks use the source link so any existing handlers still run.
   // Modifier clicks retain the anchor's ordinary open-in-new-tab behaviour.
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button>0)return;
   const latest=groups.flatMap(g=>g.items).find(x=>x.key===item.key&&x.href===item.href);const n=latest?.source;if(n?.isConnected){e.preventDefault();n.click()}
   if(isMobile())rail.classList.remove('open');
   if(compact)hideFly({restore:shell.contains(d.activeElement)});
 }
 function paintSections(){
   sectionRow.replaceChildren();
   for(const s of sections){
     const b=btn('psj-sb-section',s.name,s.name,()=>{pin=compact;stopLeave();const fresh=sections.find(x=>x.id===s.id)?.source;if(fresh?.isConnected)fresh.click();schedule()});
     b.dataset.section=s.id;b.classList.toggle('is-current',s.current);b.setAttribute('aria-pressed',String(s.current));sectionRow.append(b);
   }
   sectionRow.hidden=sections.length===0;
 }
 function paintLinks(motion=false){
   if(!linkList)return;const g=getGroup(browse);
   panelTitle.textContent=g?.name||L('選單','Navigation','ម៉ឺនុយ');
   linkList.setAttribute('aria-label',panelTitle.textContent);linkList.replaceChildren();
   if(!g)return;
   for(const item of g.items){
     const a=el('a','psj-sb-link');a.href=item.href;a.dataset.sourceKey=item.key;
     // Preserve external target/rel and every original URL.
     for(const attr of ['target','rel','download','title'])if(item.source.hasAttribute(attr))a.setAttribute(attr,item.source.getAttribute(attr));
     if(item.title)a.title=item.title;
     const ic=el('span','psj-sb-lic',item.icon),nm=el('span','psj-sb-name',item.name),badge=el('span','psj-sb-badge',item.badge);
     ic.setAttribute('aria-hidden','true');if(item.badgeTitle)badge.title=item.badgeTitle;
     a.append(ic,nm);if(item.badge)a.append(badge);
     if(item.tint)a.style.setProperty('--sb-item-tint',item.tint);
     if(item.current){a.classList.add('is-current');a.setAttribute('aria-current','page')}
     a.addEventListener('click',e=>navigate(item,e));
     linkList.append(a);
   }
   // Reset the secondary column when groups change, not the page's scroll position.
   linkList.scrollTop=0;
   if(motion&&!w.matchMedia('(prefers-reduced-motion: reduce)').matches&&linkList.animate){slideAnim?.cancel();slideAnim=linkList.animate([{opacity:.55,transform:'translateX(-6px)'},{opacity:1,transform:'translateX(0)'}],{duration:180,easing:'cubic-bezier(.22,.75,.25,1)'})}
 }
 function syncSource(force=false){
   if(!rail||!nav||!linked)return;
   if(!q('a[href]',nav)){H.classList.remove('psjerp-sb-linked');return}
   const m=readSource(),sig=modelSignature(m),hash=w.location.hash,sec=m.sections.find(s=>s.current)?.id||'';
   if(!force&&sig===snapshot){
     // renderNav may replace otherwise identical original nodes; refresh source references.
     groups=m.groups;sections=m.sections;
     // Existing proxy listeners resolve original source via current model below, so a rerender
     // does not lose navigation. Repaint only if the route itself changed.
     if(hash===lastHash&&sec===lastSection){H.classList.add('psjerp-sb-linked');updateVisibility();return}
   }
   const lastFocus=d.activeElement,focusGroup=lastFocus?.dataset?.group,focusKey=lastFocus?.dataset?.sourceKey,focusSection=lastFocus?.dataset?.section,oldScroll=linkList.scrollTop;
   const reset=hash!==lastHash||sec!==lastSection;
   const before=browse;
   groups=m.groups;sections=m.sections;activeGroup=groups.find(x=>x.items.some(i=>i.current))?.id||'';
   browse=chooseGroup(groups,browse,reset);roving=browse;
   snapshot=sig;lastHash=hash;lastSection=sec;lastLang=H.lang;
   paintSections();paintGroups();paintLinks(before!==browse);
   if(before===browse)linkList.scrollTop=oldScroll;
   if(focusGroup&&getGroup(focusGroup))q('.psj-sb-group[data-group="'+focusGroup+'"]',groupList)?.focus({preventScroll:true});
   if(focusKey&&before===browse&&(!compact||flyOpen)&&(!isMobile()||rail.classList.contains('open')))qa('.psj-sb-link',linkList).find(a=>a.dataset.sourceKey===focusKey)?.focus({preventScroll:true});
   if(focusSection&&(!compact||flyOpen)&&(!isMobile()||rail.classList.contains('open')))qa('.psj-sb-section',sectionRow).find(a=>a.dataset.section===focusSection)?.focus({preventScroll:true});
   original.textContent=L('原版','Classic','បែបដើម');labelTitle(original,L('切回原版選單','Return to classic sidebar','ត្រឡប់ទៅម៉ឺនុយដើម'));
   menuLayout.textContent=L('選單排版','Menu layout','រៀបម៉ឺនុយ');menuLayout.hidden=!m.layout;
   panelFoot.textContent=m.footStatus;panelFoot.hidden=!m.footStatus;
   H.classList.add('psjerp-sb-linked');updateVisibility();
 }
 const CSS=`
 html.psjerp-sb-linked{--psj-sb-width:284px;--psj-sb-strip:64px;--psj-sb-radius:10px}
 html.psjerp-sb-linked.psjerp-sb-compact{--psj-sb-width:64px}
 #psj-sb-shell{display:none}
 #psj-sb-classic-switch{display:none}
 @media(min-width:861px){
 html.psjerp-sb-linked body:not(.solo) #app{grid-template-columns:var(--psj-sb-width) minmax(0,1fr)!important;transition:grid-template-columns .24s cubic-bezier(.22,.75,.25,1)}
 html.psjerp-sb-linked body:not(.solo) #app #rail{display:flex!important;width:var(--psj-sb-width)!important;height:100vh;height:100dvh;position:sticky;top:0;overflow:visible!important;z-index:35;padding:0!important;min-width:0;transition:width .24s cubic-bezier(.22,.75,.25,1)}
 html:not(.psjerp-sb-linked) #psj-sb-classic-switch{display:block}
 }
 html.psjerp-sb-linked body:not(.solo) #rail > .brand,
 html.psjerp-sb-linked body:not(.solo) #rail > #nav,
 html.psjerp-sb-linked body:not(.solo) #rail > .rail-foot,
 html.psjerp-sb-linked body:not(.solo) #rail > .rail-x,
 html.psjerp-sb-linked body:not(.solo) #rail > #psj-sb-classic-switch{display:none!important}
 html.psjerp-sb-linked body:not(.solo) #psj-sb-shell{display:flex;position:relative;width:100%;min-width:0;height:100%;min-height:0;isolation:isolate;color:var(--ink);background:var(--surface)}
 #psj-sb-shell *,#psj-sb-shell *::before,#psj-sb-shell *::after{box-sizing:border-box}
 #psj-sb-shell button{font:inherit;cursor:pointer}
 .psj-sb-strip{width:var(--psj-sb-strip);flex:0 0 var(--psj-sb-strip);background:var(--surface-2);border-right:1px solid var(--line);display:flex;align-items:center;flex-direction:column;padding:10px 5px 12px;gap:7px;min-height:0;z-index:2;position:relative}
 .psj-sb-toggle{position:relative;width:44px;height:42px;min-height:42px;display:grid;place-items:center;border:1px solid var(--line);border-radius:11px;background:var(--surface);color:var(--accent);font-size:25px!important;font-weight:700!important;line-height:1}
 .psj-sb-toggle:hover{border-color:var(--accent)}
 .psj-sb-groups{display:flex;flex-direction:column;align-items:stretch;gap:6px;width:100%;overflow:auto;min-height:0;scrollbar-width:thin;padding:2px 1px 10px}
 .psj-sb-group{width:100%;min-height:49px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:5px 3px;border-radius:9px;border:1px solid transparent;background:transparent;color:var(--ink-2);line-height:1.1;flex-shrink:0}
 .psj-sb-group[style*="--sb-group-tint"]{background:color-mix(in srgb,var(--sb-group-tint) 13%,var(--surface-2))}
 .psj-sb-group:hover{background:var(--surface);color:var(--ink)}
 .psj-sb-group.is-selected{background:var(--accent-soft);color:var(--accent-2);border-color:color-mix(in srgb,var(--accent) 28%,var(--line));box-shadow:0 2px 8px color-mix(in srgb,var(--accent) 12%,transparent)}
 .psj-sb-group.is-current::before{content:'';background:var(--accent);position:absolute;width:3px;height:24px;left:-2px;top:50%;transform:translateY(-50%);border-radius:3px}
 .psj-sb-gicon{font-size:20px;line-height:24px}.psj-sb-gname{font-size:9.5px;line-height:1.1;max-width:100%;text-align:center;overflow-wrap:anywhere;max-height:22px;overflow:hidden}
 .psj-sb-current-dot{display:none;position:absolute;right:5px;top:5px;width:6px;height:6px;background:var(--accent);border-radius:50%}
 .psj-sb-group.is-current .psj-sb-current-dot{display:block}
 .psj-sb-pane{flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden;background:var(--surface);min-height:0;border-right:1px solid var(--line)}
 .psj-sb-head{display:flex;align-items:center;gap:8px;padding:11px 10px 10px;border-bottom:1px solid var(--line-2);min-height:62px}
 .psj-sb-brand{flex:1;min-width:0}.psj-sb-brand b{display:block;font-size:17px;font-weight:750;line-height:1.1;color:var(--ink)}.psj-sb-brand small{font-size:10px;color:var(--muted)}
 .psj-sb-utility{border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:5px 8px;color:var(--ink-2);font-size:11px!important;white-space:nowrap;min-height:32px}
 .psj-sb-utility:hover{background:var(--surface-2);border-color:var(--accent)}
 .psj-sb-close{width:32px;height:32px;flex:none;font-size:22px!important;padding:0;border-radius:8px;background:transparent;border:1px solid var(--line);color:var(--ink-2);display:grid;place-items:center;line-height:1}
 .psj-sb-sections{display:flex;gap:5px;padding:10px 8px 7px;flex:none}
 .psj-sb-section{flex:1;min-width:0;min-height:36px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink-2);font-size:11px!important;font-weight:650!important;padding:5px 4px;line-height:1.22;overflow-wrap:anywhere}
 .psj-sb-section.is-current{color:var(--on-accent);background:var(--accent);border-color:var(--accent)}
 .psj-sb-title{padding:10px 12px 5px;font-weight:700;font-size:12px;color:var(--muted);letter-spacing:.02em;overflow-wrap:anywhere}
 .psj-sb-link-list{display:flex;flex-direction:column;gap:3px;padding:4px 7px 10px;overflow:auto;flex:1;min-height:0;scrollbar-width:thin}
 .psj-sb-link{position:relative;display:flex;gap:8px;align-items:center;min-height:39px;padding:8px 9px;border-radius:8px;color:var(--ink-2);font-size:13px;font-weight:570;text-decoration:none;line-height:1.35;flex-shrink:0;border:1px solid transparent}
 .psj-sb-link:hover{color:var(--ink);background:var(--surface-2)}
 .psj-sb-link[style*="--sb-item-tint"]{background:color-mix(in srgb,var(--sb-item-tint) 11%,var(--surface));border-color:color-mix(in srgb,var(--sb-item-tint) 22%,var(--line))}
 .psj-sb-link.is-current{color:var(--accent-2);background:var(--accent-soft);border-color:color-mix(in srgb,var(--accent) 28%,var(--line));font-weight:720}
 .psj-sb-link.is-current::before{content:'';position:absolute;width:3px;height:20px;border-radius:3px;background:var(--accent);left:2px;top:50%;transform:translateY(-50%)}
 .psj-sb-lic{width:20px;flex:0 0 20px;text-align:center;font-size:16px;line-height:1}
 .psj-sb-name{flex:1;min-width:0;overflow-wrap:anywhere}
 .psj-sb-badge{font-size:10px;color:var(--muted);max-width:46px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 .psj-sb-bottom{border-top:1px solid var(--line-2);padding:8px;display:flex;flex-direction:column;gap:6px}
 .psj-sb-status{color:var(--muted);font-size:10px;overflow-wrap:anywhere}
 .psj-sb-classic-switch{margin:0 12px 8px;padding:7px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--accent);cursor:pointer;font-size:12px}
 #psj-sb-shell.sb-compact .psj-sb-gname{display:none}
 #psj-sb-shell.sb-compact .psj-sb-group{min-height:45px}
 #psj-sb-shell.sb-compact .psj-sb-pane{position:absolute;top:0;bottom:0;left:var(--psj-sb-strip);width:236px;visibility:hidden;pointer-events:none;opacity:0;transform:translateX(-8px);border-radius:0 13px 13px 0;box-shadow:8px 10px 26px rgba(20,32,43,.17);transition:opacity .17s,transform .22s cubic-bezier(.22,.75,.25,1),visibility .22s}
 #psj-sb-shell.sb-compact.sb-fly-open .psj-sb-pane{visibility:visible;pointer-events:auto;opacity:1;transform:translateX(0)}
 @media(max-width:860px){
 html:not(.psjerp-sb-linked) #psj-sb-classic-switch{display:block}
 html.psjerp-sb-linked body:not(.solo) #app #rail{width:min(326px,90vw)!important;max-width:90vw;padding:0!important;overflow:hidden!important;z-index:55;min-width:0}
 #psj-sb-shell{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
 #psj-sb-shell .psj-sb-toggle{font-size:13px!important;cursor:default;background:var(--accent);color:var(--on-accent)}
 #psj-sb-shell .psj-sb-group{min-height:49px}#psj-sb-shell .psj-sb-link{min-height:44px}
 .psj-sb-close{width:40px;height:40px}
 }
 @media(prefers-reduced-motion:reduce){html.psjerp-sb-linked #app,html.psjerp-sb-linked #rail,#psj-sb-shell .psj-sb-pane{transition:none!important}}
 @media print{#psj-sb-shell,#psj-sb-classic-switch{display:none!important}}
 `;
 function build(){
   const st=el('style');st.id='psj-sb-linked-css';st.textContent=CSS;d.head.append(st);
   classicSwitch=btn('psj-sb-classic-switch',L('雙欄選單','Linked sidebar','ម៉ឺនុយពីរជួរ'),'',()=>setLinked(true,true));classicSwitch.id='psj-sb-classic-switch';rail.insertBefore(classicSwitch,nav);
   shell=el('div','psj-sb-shell');shell.id='psj-sb-shell';
   bar=el('div','psj-sb-strip');toggle=btn('psj-sb-toggle','‹','',toggleRail);
   groupList=el('div','psj-sb-groups');groupList.setAttribute('role','group');groupList.setAttribute('aria-label',L('選單分類','Navigation groups','ក្រុមម៉ឺនុយ'));
   bar.append(toggle,groupList);
   panel=el('section','psj-sb-pane');panel.id='psj-sb-pane';
   panelHead=el('div','psj-sb-head');brand=el('div','psj-sb-brand');brand.append(el('b','','ERP'),el('small','','PSJERP'));
   original=btn('psj-sb-utility','原版','',()=>setLinked(false,true));
   closeButton=btn('psj-sb-close','‹','',()=>{if(compact){hideFly({restore:true});return}toggleRail()});
   panelHead.append(brand,original,closeButton);
   sectionRow=el('div','psj-sb-sections');
   panelTitle=el('div','psj-sb-title');linkList=el('nav','psj-sb-link-list');
   const footer=el('div','psj-sb-bottom');menuLayout=btn('psj-sb-utility','選單排版','',()=>q('.psjm-side-button',nav)?.click());panelFoot=el('div','psj-sb-status');footer.append(menuLayout,panelFoot);
   panel.append(panelHead,sectionRow,panelTitle,linkList,footer);shell.append(bar,panel);rail.append(shell);
   shell.addEventListener('pointerenter',stopLeave);
   shell.addEventListener('pointerleave',e=>{if(!shell.contains(e.relatedTarget))leaveSoon()});
   panel.addEventListener('pointerenter',stopLeave);
   shell.addEventListener('focusin',stopLeave);
   shell.addEventListener('focusout',e=>{if(!shell.contains(e.relatedTarget))leaveSoon()});
   d.addEventListener('pointerdown',e=>{if(compact&&flyOpen&&!shell.contains(e.target)&&!e.target.closest('#menuBtn'))hideFly()},true);
   d.addEventListener('keydown',e=>{if(e.key==='Escape'&&compact&&flyOpen){hideFly({restore:shell.contains(d.activeElement)});}});
 }
 function boot(){
   if(H.dataset.psjPersonalMenus!=='erp'||w.PSJERPLinkedSidebar)return;
   rail=q('#rail');nav=q('#nav');if(!rail||!nav){d.addEventListener('DOMContentLoaded',boot,{once:true});return}
   w.PSJERPLinkedSidebar={version:'1.0.0',setMode:v=>setLinked(v!=='classic',true),get mode(){return linked?'linked':'classic'},get groups(){return groups.map(g=>({id:g.id,items:g.items.map(x=>x.href)}))}};
   foot=q('.rail-foot',rail);build();
   const param=new URLSearchParams(w.location.search).get('sidebar');
   setLinked(param==='classic'?false:param==='linked'?true:getPref(),false);
   new MutationObserver(schedule).observe(nav,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','style','href','title','data-k']});
   if(foot)new MutationObserver(schedule).observe(foot,{childList:true,subtree:true,characterData:true});
   new MutationObserver(records=>{if(records.some(r=>r.attributeName==='lang')){classicSwitch.textContent=L('雙欄選單','Linked sidebar','ម៉ឺនុយពីរជួរ');schedule()}else refreshCompact()}).observe(H,{attributes:true,attributeFilter:['class','lang']});
   new MutationObserver(()=>{if(!rail.classList.contains('open')&&isMobile()){flyOpen=false;pin=false}updateVisibility()}).observe(rail,{attributes:true,attributeFilter:['class']});
   new MutationObserver(updateVisibility).observe(d.body,{attributes:true,attributeFilter:['class']});
   w.addEventListener('hashchange',schedule);w.addEventListener('resize',()=>{refreshCompact();updateVisibility()});
   // Personal menu ordering/color hooks run later; observer keeps the visual mirror in sync.
   schedule();
 }
 return {...core,boot};
});

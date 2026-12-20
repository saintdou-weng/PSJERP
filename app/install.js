/* Independent platform installation. No account, storage, notification or service-worker changes. */
(()=>{
 'use strict';
 const w=window,d=document,root=location.pathname.split('/')[1];
 if(!['PSJERP','PSJGAS'].includes(root)||w.PSJStandaloneInstall||w.top!==w)return;
 w.PSJStandaloneInstall=true;
 const base='/'+root+'/app/';
 const labels={
  zh:['安裝 '+root+' App','這個 App 已安裝','目前瀏覽器沒有提供安裝提示','瀏覽器未完成安裝'],
  en:['Install '+root+' App','This app is already installed','This browser has not offered an install prompt','The browser did not complete installation'],
  km:['ដំឡើង '+root+' App','បានដំឡើងរួចហើយ','កម្មវិធីរុករកមិនទាន់បង្ហាញការដំឡើង','កម្មវិធីរុករកមិនបានបញ្ចប់ការដំឡើង']
 };
 const T=()=>labels[/^en/i.test(d.documentElement.lang)?'en':/^(km|kh)/i.test(d.documentElement.lang)?'km':'zh'];
 const standalone=()=>w.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 let pending=null,busy=false,installed=false,ui=null;
 w.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e;installed=false;render();});
 w.addEventListener('appinstalled',()=>{pending=null;installed=true;render();});
 function link(rel,path){
  if(d.querySelector('link[rel="'+rel+'"]'))return;
  const el=d.createElement('link');el.rel=rel;el.href=base+path;d.head.append(el);
 }
 link('manifest','manifest.webmanifest?v=20261220.relief1');link('apple-touch-icon','icons/p-relief-180.png');
 function render(){
  if(!ui)return;
  const done=installed||standalone();
  const label=T()[done?1:0];if(ui.text.textContent!==label)ui.text.textContent=label;
  ui.button.disabled=done||busy;
 }
 async function install(){
  if(busy||installed||standalone())return;
  const event=pending;
  ui.status.textContent='';
  if(!event&&typeof navigator.install!=='function'){ui.status.textContent=T()[2];return;}
  busy=true;
  if(event)pending=null;
  render();
  try{
   if(event){const result=await event.prompt();await (result&&result.outcome?result:event.userChoice);}
   else await navigator.install();
  }catch(e){if(e?.name!=='AbortError'&&ui)ui.status.textContent=T()[3];}
  finally{busy=false;render();}
 }
 function sync(){
  const host=d.querySelector('#vrtCosmic #psjHouseHome');
  if(!host||host.hidden){if(ui){ui.wrap.remove();ui=null;}return;}
  if(ui?.wrap.isConnected){render();return;}
  const wrap=d.createElement('div');
  wrap.dataset.psjAppInstall='1';wrap.dataset.vrtSurfaceIgnore='1';
  wrap.style.cssText='display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:6px;margin:6px 0;min-width:0';
  const button=d.createElement('button');
  button.type='button';
  button.style.cssText='display:inline-flex;align-items:center;min-height:38px;gap:7px;padding:3px 10px;border:1px solid #8a9da6;border-radius:9px;background:#f2f6f6;color:#142d36;font:650 13px system-ui;cursor:pointer;max-width:100%';
  const img=d.createElement('img');img.src=base+'icons/p-relief-192.png';img.alt='';img.width=25;img.height=25;img.style.borderRadius='5px';
  const text=d.createElement('span');button.append(img,text);
  const status=d.createElement('small');status.setAttribute('role','status');status.style.cssText='color:inherit;font:12px system-ui;overflow-wrap:anywhere';
  wrap.append(status,button);
  ui={wrap,button,text,status};
  button.addEventListener('click',e=>{e.stopPropagation();install();});
  host.before(wrap);render();
 }
 let scheduled=false;
 function queue(){if(scheduled)return;scheduled=true;w.requestAnimationFrame(()=>{scheduled=false;sync();});}
 const begin=()=>{new MutationObserver(queue).observe(d.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});new MutationObserver(queue).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});sync();};
 if(!d.body)d.addEventListener('DOMContentLoaded',begin,{once:true});else begin();
})();

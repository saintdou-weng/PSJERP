/* PSJERP's own install helper; the shared view does not install on PSJGAS or PSJHR. */
if(location.origin==='https://saintdou-weng.github.io'&&location.pathname.startsWith('/PSJERP/')&&window.top===window&&!document.getElementById('psjerp-app-install-src')){
 const s=document.createElement('script');
 s.id='psjerp-app-install-src';s.src='/PSJERP/app/install.js?v=20261220.relief1';document.head.append(s);
}
(()=>{'use strict';
if(window.VRTPsjHouse||!['psjhr','psjerp'].includes(location.pathname.toLowerCase().split('/')[1]))return;
window.VRTPsjHouse={mount(host,groups,open,platform,T){
const jp=platform==='psjhr',title=jp?T('日式茶庭','Tea garden','សួនតែ'):T('泳池 Villa','Pool villa','វីឡាអាងហែលទឹក');
const sh=host.shadowRoot||host.attachShadow({mode:'open'});
sh.innerHTML=`<style>
:host{display:block;min-width:0}
:host([hidden]){display:none!important}
*{box-sizing:border-box}
.shell{border:1px solid #9fae9f;border-radius:13px;overflow:hidden;background:#e5e8de;color:#2d413a;font:13px system-ui,sans-serif}
.bar,.links{display:flex;gap:5px;flex-wrap:wrap;align-items:center;padding:8px;background:#f5f4ec}
.bar strong{font-size:15px;margin-right:auto}
.bar button,.bar select,.links button{font:inherit;border:1px solid #aabbb2;border-radius:7px;padding:7px 9px;background:#fff;color:#304c43;cursor:pointer}
.bar button[aria-pressed=true],.links button[aria-pressed=true]{background:#35675d;color:white}
.view{position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#faf8ef,#c9d3c5)}
.view canvas{display:block;width:100%;height:clamp(330px,100vw,540px);touch-action:none}
.note{padding:6px 9px;font-size:11px;background:#f5f4ec}
.sub{border-top:1px solid #cbd0c6}
.sub[hidden]{display:none}
.shell{background:#132328;border:1px solid #485956;border-radius:16px}
.bar,.links,.note{background:#132328;color:#f2f1df}
.bar{gap:6px;padding:9px;justify-content:center}
.bar strong{flex:1;font-size:14px}
.bar button,.bar select,.links button{background:#20373c;border-color:#40565b;color:#f6f9f4;min-height:39px;font-weight:600;padding:6px 9px}
.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr))}
.groups{grid-template-columns:repeat(3,minmax(0,1fr))}
.links button{font-size:12px;overflow-wrap:anywhere;line-height:1.35}
.links button[aria-pressed=true],.bar button[aria-pressed=true]{background:#f3cf88;color:#1d2b2f}
.bar button:active,.links button:active{transform:translateY(1px)}
.note{color:#c3d5d7;padding-bottom:12px}
.view canvas{height:clamp(300px,min(94vw,54svh),590px)}
.view{background:#0e1924}
.zoom{display:flex;gap:5px;align-items:center}
.zoom span{width:46px;text-align:center;font-size:12px}
.sub{background:#1c3035;border:0}
.shell.wide{position:fixed;inset:0;z-index:2147483645;overflow:auto;border:0;border-radius:0;padding:env(safe-area-inset-top) 0 78px}
.wide canvas{height:65svh}
.shell{container-type:inline-size}
@container(max-width:510px){.bar strong{flex:1 1 78px}
.bar button,.bar select{font-size:12px}
.links button{padding:6px 2px}
.groups{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container(min-width:800px){.groups{grid-template-columns:repeat(6,minmax(0,1fr))}
}
.sub button{background:#ecf3ee;color:#172d30}
.bar button{min-width:36px}
.shell{--edge:#40565b;--accent:#f3cf88;--surface:#20373c;--base:#132328}
.shell.hr{--edge:#756156;--accent:#f0cdac;--surface:#483832;--base:#302621}
.shell.erp{--edge:#39647c;--accent:#80e0db;--surface:#173847;--base:#102530}
.shell,.shell .bar,.shell .links{background:var(--base);border-color:var(--edge)}
.bar{padding:6px 7px;gap:5px}.bar+.bar{padding-top:0}
.bar button,.bar select,.links button{border-color:var(--edge);background:var(--surface);padding:5px 6px;min-height:37px}
.bar button[aria-pressed=true]{background:var(--accent)}
.links{padding:7px;gap:5px}.links[hidden],.note{display:none}
.links button{font-size:13px;padding:5px 2px;min-height:40px;line-height:1.3}
.links button:hover,.bar button:hover{border-color:var(--accent)}
.shell .view canvas{height:100%;width:100%}
.view{height:30svh}
.shell.wide{padding:env(safe-area-inset-top) 0 0}
.sub{grid-template-columns:repeat(var(--cols,2),minmax(0,1fr))}
.sub button{color:#fff;font-size:12px;padding:5px}
.pager{grid-column:1/-1;display:flex;align-items:center;gap:6px;color:var(--accent);font-size:12px}
.pager strong{flex:1;text-align:center}
.pager button{min-width:35px;min-height:34px;color:var(--accent)}
.short .bar{padding:3px}.short .bar button,.short .bar select,.short .links button{min-height:31px;padding:3px}
.short .links{padding:4px;gap:3px}
.tiny .bar+.bar{display:none}
@container(max-width:350px){.bar strong{font-size:12px;flex:1 1 50px}.bar select,.bar button{padding:4px;min-width:31px}.links button{font-size:12px}}
.shell.row{display:grid;grid-template-columns:minmax(0,1fr) auto}@container(min-width:580px){.view,.links{grid-column:1/-1}.bar+.bar{padding-top:6px}.bar{min-width:0}}
.bar select[data-a=layout]{max-width:112px;width:99px;font-size:12px;color:var(--accent);padding:4px}
@container(max-width:370px){
 .bar+.bar{gap:3px;flex-wrap:nowrap;padding-inline:3px}
 .bar+.bar button{min-width:30px;padding:4px}
 .zoom{gap:3px}.zoom span{width:37px}
 .bar select[data-a=layout]{width:84px;min-width:53px;flex-shrink:1}
}
@container(max-width:308px){
 .bar+.bar button{min-width:26px;padding:3px}
 .bar select[data-a=layout]{width:77px}
 .zoom span{width:32px;font-size:10px}
}
.shell .view>.groups{position:absolute;inset:0;display:block;padding:0;border:0;pointer-events:none;background:transparent}
.shell .view>.groups[hidden]{display:none}
.shell .view>.groups button{
 position:absolute;left:0;top:0;border-radius:10px;pointer-events:auto;
 line-height:1.2;font-size:12px;min-height:33px;padding:4px 6px;white-space:normal;
 background:color-mix(in srgb,var(--base) 89%,transparent);border:1px solid #ffffffa8;
 color:white;box-shadow:0 2px 6px #0003;touch-action:manipulation;max-width:30%;
}
.shell .view>.groups button:is(:focus-visible,:hover){background:var(--surface);outline:2px solid var(--accent);z-index:3}
.shell .view>.groups button:active{background:var(--accent);color:var(--base)}
.view svg{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;overflow:hidden}
.view svg line,.view svg circle{stroke:var(--base);stroke-width:1.4;fill:var(--accent)}
.view svg line{stroke-opacity:.8}
.shell:not([data-place=pin]) .view svg{display:none}
@container(min-width:600px){.shell .view>.groups button{min-height:38px;font-size:14px;padding:5px 12px}}
@container(max-width:308px){.shell .view>.groups button{font-size:11px;padding:3px}}
.tiny.row .bar+.bar{display:flex}
@container(min-width:580px) and (max-width:700px){
 .bar select[data-a=layout]{width:82px}
 .bar strong{font-size:12px}
 .bar button,.bar select{font-size:12px;padding-inline:4px;min-width:30px}
 .zoom span{width:34px}
}
.tiny:not(.row) .bar+.bar{display:flex}
.tiny:not(.row) .bar:first-child strong,.tiny:not(.row) [data-a=direction],.tiny:not(.row) .zoom{display:none}

.shell{position:relative}
.shell.wide{position:fixed}
.bar button[data-a=speed]{color:var(--accent)}
.bar button[data-a=speed][aria-expanded=true]{color:var(--base);background:var(--accent)}
.pacePanel{position:absolute;z-index:8;top:46px;right:6px;width:min(322px,calc(100% - 12px));max-height:calc(100% - 51px);overflow:auto;overscroll-behavior:contain;border-radius:14px;padding:10px 12px;background:var(--base);color:#f7faf9;border:1px solid var(--edge);box-shadow:0 12px 32px #0005;touch-action:pan-y}
.pacePanel[hidden]{display:none}
.paceHead,.paceFoot,.paceBody label{display:flex;align-items:center;justify-content:space-between;gap:8px}
.paceHead strong{font-size:15px;color:var(--accent)}
.paceBody label{min-height:44px;font-size:13px;border-bottom:1px solid var(--edge)}
.paceBody label span{width:29%;overflow-wrap:anywhere}
.paceBody b{min-width:42px;text-align:right;color:var(--accent);font-variant-numeric:tabular-nums}
.paceBody input{width:35%;margin:0;flex:auto;min-width:55px;height:38px;cursor:pointer;accent-color:var(--accent);touch-action:none}
.pacePanel button{color:#fff;cursor:pointer;font:inherit;font-size:13px;border-radius:8px;background:var(--surface);border:1px solid var(--edge);padding:6px 10px;min-height:34px}
.pacePanel [data-a=paceClose]{font:21px/1 system-ui;min-width:36px;padding:4px}
.pacePanel [data-a=paceDone]{background:var(--accent);color:var(--base);font-weight:700;min-width:70px}
.paceFoot{padding-top:9px}
@container(max-width:400px){
 .bar:first-child{gap:4px;padding-inline:5px;flex-wrap:nowrap}
 .bar:first-child strong{font-size:12px;flex:1 1 55px;min-width:0;line-height:1.12}
 .bar:first-child button,.bar:first-child select{font-size:12px;padding:4px;min-width:30px}
}
@container(max-width:314px){
 .bar:first-child{gap:3px;padding-inline:3px}
 .bar:first-child button,.bar:first-child select{padding:3px;min-width:27px}
 .bar:first-child strong{font-size:11px}
}
@container(min-width:580px) and (max-width:735px){
 .row .bar:first-child{flex-wrap:nowrap;padding-inline:4px;gap:3px}
 .row .bar:first-child strong{min-width:0;line-height:1.1}
 .row .bar+.bar{padding-inline:3px;gap:3px}
 .row .bar button,.row .bar select{min-width:26px;padding-inline:4px}
}
@container(min-width:540px){
 .pacePanel{width:min(530px,calc(100% - 12px))}
 .paceBody{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
 .paceBody label{min-height:36px}
 .paceBody input{height:32px}
 .paceHead{height:30px}
 .paceFoot{padding-top:6px}
}
.tiny .pacePanel{top:3px;max-height:calc(100% - 6px)}
.timetable{min-height:40px;display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:13px;margin-top:3px}
.timetable select{background:var(--surface);border:1px solid var(--edge);border-radius:8px;color:white;padding:5px 8px;max-width:67%;min-height:35px;font:inherit}
.timetable option{background:#26383a;color:white}
.paceHint{font-size:11px;opacity:.82;margin-top:3px;line-height:1.3}
@container(min-width:540px){.timetable{min-height:32px}.timetable select{min-height:30px}.paceFoot{padding-top:4px}}
@container(max-width:349px){
 .pacePanel{top:4px;max-height:calc(100% - 8px);padding:7px 9px}
 .paceBody label{min-height:39px}
}
@container(min-width:540px){
 .tiny .pacePanel{padding:6px 10px;width:calc(100% - 12px)}
 .tiny .paceHead{height:28px}
 .tiny .paceHint{display:none}
 .tiny .paceFoot{position:absolute;right:10px;bottom:6px;padding:0}
 .tiny .paceBody label{min-height:34px}
 .tiny .timetable{max-width:50%}
}
@media(max-height:490px){.short .pacePanel{top:3px;max-height:calc(100% - 6px)}}
</style>

<div class="shell ${jp?"hr":"erp"}">
<div class="bar"><strong></strong><button data-a="garden"></button><select data-a="light"><option value="0"></option><option value="1"></option><option value="2"></option></select><button type="button" data-a="speed" aria-expanded="false"></button><button data-a="lamp">☀</button><button data-a="wide">⛶</button></div>
<div class="bar"><select data-a="layout"></select><button data-a="direction"></button><button data-a="motion"></button>
<div class="zoom"><button data-a="minus">−</button><span data-a="zoom">100%</span><button data-a="plus">＋</button><button data-a="reset">1:1</button></div></div>
<div class="view" data-noswipe="1"><canvas data-noswipe="1"></canvas></div>
<div class="links groups"></div>
<div class="links sub" hidden></div>
<div class="pacePanel" id="pacePanel" role="group" aria-labelledby="speedTitle" hidden data-noswipe="1">
<div class="paceHead"><strong id="speedTitle"></strong><button data-a="paceClose" type="button">×</button></div>
<div class="paceBody"></div>
<div class="paceFoot"><button type="button" data-a="paceReset"></button><button type="button" data-a="paceDone"></button></div>
</div>
<div class="note"></div></div>`;
const q=s=>sh.querySelector(s),ctrl=n=>q('[data-a="'+n+'"]');let C=q('canvas');q('strong').textContent=title;host.dataset.house=platform;C.setAttribute('aria-label',title);
[['日景','Day','ថ្ងៃ'],['夕陽','Dusk','ល្ងាច'],['夜景','Night','យប់']].forEach((v,i)=>ctrl('light').options[i].textContent=T(...v));
const key='psj_house_v1_'+platform;let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(_){}
let garden=false;let direction=saved.direction===-1?-1:1,lamps=saved.lamps!==false;let yaw=.48,pitch=.49,zoom=1,light=[0,1,2].includes(saved.light)?saved.light:0,motion=saved.motion!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches,dead=false,visible=true,raf=0,last=0,time=jp?.4:.12,W=1,H=1,scale=1,focus=-1,dirty=true,drag=new Map(),pinch=0;
// Each platform keeps the controls in its own house preference object.
const tea=platform==='psjhr',rail=platform==='psjgas'
const rates=[
 ['people',55,T(tea?'散步與輪替':'人物與輪替','People & turns','មនុស្ស និងវេន')],
 ['travel',45,rail?T('火車','Train','រថភ្លើង'):tea?T('機車','Motorbike','ម៉ូតូ'):T('汽車','Cars','រថយន្ត')],
 ...(tea?[['cycle',45,T('腳踏車','Bicycle','កង់')]]:[]),
 ['spin',45,T('房屋旋轉','Rotation','បង្វិលផ្ទះ')]
]
const pace={}
const speedButton=ctrl('speed'), speedBox=q('.pacePanel')
speedButton.textContent=T('速度','Speed','ល្បឿន')
speedButton.setAttribute('aria-controls','pacePanel')
function revealPace(on){
 speedButton.setAttribute('aria-expanded',String(on))
 speedBox.hidden=!on
 if(on){speedBox.scrollTop=0;speedBox.querySelector('input').focus({preventScroll:true})}
}
const speedTitle=q('.paceHead strong')
speedTitle.textContent=T('動態速度','Animation speed','ល្បឿនចលនា')
ctrl('paceClose').setAttribute('aria-label',T('關閉','Close','បិទ'))
ctrl('paceReset').textContent=T('恢復慢速預設','Slow defaults','លំនាំដើម')
ctrl('paceDone').textContent=T('完成','Done','រួចរាល់')
const speedInputs=rates.map(([name,base,caption])=>{
 const label=document.createElement('label'),title=document.createElement('span')
 const slider=document.createElement('input'),readout=document.createElement('b')
 title.textContent=caption
 Object.assign(slider,{type:'range',min:name==='spin'?0:20,max:100,step:5})
 slider.dataset.speed=name
 slider.setAttribute('aria-label',caption)
 function refresh(v){
  slider.value=String(v)
  pace[name]=Number(slider.value)
  readout.textContent=pace[name]===0?T('關閉','Off','បិទ'):slider.value+'%'
  slider.setAttribute('aria-valuetext',readout.textContent)
 }
 const prior=saved.pace?.[name]
 refresh(Number.isFinite(prior)&&prior>=Number(slider.min)&&prior<=100?prior:base)
 slider.oninput=()=>refresh(slider.value)
 slider.onchange=()=>{refresh(slider.value);saveHouse()}
 label.append(title,slider,readout)
 q('.paceBody').append(label)
 return ()=>refresh(base)
})
function saveHouse(){
 try{localStorage.setItem(key,JSON.stringify({motion,light,direction,lamps,layout,pace,interval}))}catch(_){}
}
function finishPace(){saveHouse();revealPace(false);speedButton.focus({preventScroll:true})}
speedButton.onclick=()=>speedBox.hidden?revealPace(true):finishPace()
ctrl('paceClose').onclick=ctrl('paceDone').onclick=finishPace
ctrl('paceReset').onclick=()=>{speedInputs.forEach(reset=>reset());freq.value='mix';freq.onchange()}
sh.addEventListener('keydown',e=>{if(e.key==='Escape'&&!speedBox.hidden){e.stopPropagation();finishPace()}})
sh.addEventListener('pointerdown',e=>{if(!speedBox.hidden&&!speedBox.contains(e.target)&&e.target!==speedButton){saveHouse();revealPace(false)}})
// Route phase is measured in laps. Only the first and last tenth are eased.
let activeSeconds=0,roundNo=0
const rand=(a,b)=>a+(b-a)*Math.random(), choose=xs=>xs[Math.floor(Math.random()*xs.length)]
const intervals=['mix','short','ten','hour','half','day']
let interval=intervals.includes(saved.interval)?saved.interval:'mix'
const hours={hour:1,half:12,day:24}
const journeys=[]
function plan(j){
 if(j.onFoot)return
 const n=interval==='short'?choose([3,4]):interval==='ten'?10:choose([3,4,4,5,6,7,8,9,10])
 j.goal=hours[interval]?Infinity:Math.max(n,Math.ceil(j.u+.001))
}
function journey(){
 const j={u:0,pos:0,goal:0,started:activeSeconds,arrived:false}
 journeys.push(j);plan(j);return j
}
function leave(j){
 j.u=j.pos=0;j.arrived=false;j.started=activeSeconds
 plan(j)
}
function move(j,dt){
 if(j.arrived)return
 if(!Number.isFinite(j.goal)&&activeSeconds-j.started>=hours[interval]*3600)j.goal=Math.ceil(j.u+.001)
 const a=.1
 j.u=Math.min(j.goal+a,j.u+dt)
 j.pos=j.u<a?j.u*j.u/(2*a):j.u>j.goal?j.goal-(j.goal+a-j.u)**2/(2*a):j.u-a*.5
 if(j.u>=j.goal+a){j.pos=j.goal;j.arrived=true}
}
function advance(dt){
 const step=dt*pace.people/100,travel=dt*pace.travel/100
 activeSeconds+=dt;time+=step
 if(!garden)yaw+=direction*dt*pace.spin/100*Math.PI*2/(rail?41.1:tea?60:54)
 if(rail)advanceGarden(step,travel)
 else if(tea)advanceTea(step,travel,dt*pace.cycle/100)
 else advanceVilla(step,travel)
}
const timetable=document.createElement('label'),freq=document.createElement('select')
timetable.className='timetable'
const caption=T('停靠間隔','Stops','ចន្លោះពេលឈប់')
timetable.append(caption,freq)
freq.setAttribute('aria-label',caption)
const values=[T('隨機 3–10 圈','Random 3–10 laps','ចៃដន្យ 3–10 ជុំ'),T('3–4 圈','3–4 laps','3–4 ជុំ'),T('10 圈','10 laps','10 ជុំ'),T('1 小時','1 hour','1 ម៉ោង'),T('半天','12 hours','12 ម៉ោង'),T('一天','24 hours','24 ម៉ោង')]
intervals.forEach((v,i)=>freq.add(new Option(values[i],v)))
freq.value=interval
freq.onchange=()=>{
 interval=freq.value
 for(const j of journeys)if(!j.arrived&&j.u<j.goal)plan(j)
 saveHouse()
}
q('.paceBody').after(timetable)
const hint=document.createElement('div')
hint.className='paceHint'
hint.textContent=T('按播放時間計算，到站後隨機休息或換人。','Counts playing time. Stops may include a rest or a change.','គិតតាមពេលចាក់។ ឈប់សម្រាក ឬប្ដូរវេន។')
timetable.after(hint)
const rgb=h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),minus=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
let mesh=[];function tri(a,b,c,k){mesh.push({a,b,c,n:unit(cross(minus(b,a),minus(c,a))),k:rgb(k)})}function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
function box(x,y,z,w,h,d,k){let p=[[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2],[w/2,-h/2,d/2],[-w/2,-h/2,d/2],[-w/2,h/2,-d/2],[w/2,h/2,-d/2],[w/2,h/2,d/2],[-w/2,h/2,d/2]].map(a=>[a[0]+x,a[1]+y,a[2]+z]);for(let f of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])quad(...f.map(i=>p[i]),k)}
function ell(x,y,z,rx,ry,rz,k,n=9,m=5){let p=(a,b)=>[x+rx*Math.sin(b)*Math.cos(a),y+ry*Math.cos(b),z+rz*Math.sin(b)*Math.sin(a)];for(let j=0;j<m;j++)for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,t=j*Math.PI/m,u=(j+1)*Math.PI/m;quad(p(a,t),p(b,t),p(b,u),p(a,u),k)}}
function cyl(x,y,z,r,h,k,r2=r,n=9){for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,p=[x+r*Math.cos(a),y-h/2,z+r*Math.sin(a)],q=[x+r*Math.cos(b),y-h/2,z+r*Math.sin(b)],u=[x+r2*Math.cos(a),y+h/2,z+r2*Math.sin(a)],v=[x+r2*Math.cos(b),y+h/2,z+r2*Math.sin(b)];quad(p,u,v,q,k);tri([x,y+h/2,z],v,u,k);tri([x,y-h/2,z],p,q,k)}}
let seed=138;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pi=Math.PI, tau=2*pi, wood='623929', ivory='ffebc4', iron='2a383b', glow='ffda74';
const pick=a=>a[Math.floor(rnd()*a.length)];
function beam(x,z,X,Z,y,w,h,color){
 const length=Math.hypot(X-x,Z-z),dx=(Z-z)/length*w/2,dz=(x-X)/length*w/2;
 const p=[[x+dx,y,z+dz],[X+dx,y,Z+dz],[X-dx,y,Z-dz],[x-dx,y,z-dz]];
 const top=p.map(([x,y,z])=>[x,y+h,z]);
 quad(...top,color);
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(p[i],p[j],top[j],top[i],color)}
}
function model(build){mesh=[];build();return mesh}
function stick(a,b,w,k){
 const v=unit(minus(b,a)),u=unit(cross(v,Math.abs(v[1])>.9?[1,0,0]:[0,1,0])),r=cross(u,v)
 const at=(p,s,t)=>p.map((x,i)=>x+w*(s*u[i]+t*r[i])*.5)
 const side=p=>[at(p,1,1),at(p,-1,1),at(p,-1,-1),at(p,1,-1)]
 const p=side(a),q=side(b)
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(p[i],p[j],q[j],q[i],k)}
 quad(...p,k);quad(...q,k)
}
const water='239fc1',paper='f4d7a2',slate='344450',sand='deceb3'
function clump(x,z,r=.42){
 ell(x,.23,z,r,.38,r*.96,pick(['416139','577f42','476b38']),7,4)
 for(let j=0;j<4;j++)ell(x+(rnd()-.5)*r,.46+rnd()*.1,z+(rnd()-.5)*r,.076,.077,.066,pick(['f9b6aa','fff1d1','d45c65']),5,3)
}
function footlamp(x,z,stone=false){
 box(x,.26,z,.112,.52,.112,stone?'7f8075':iron)
 box(x,.56,z,.184,.23,.184,glow)
 box(x,.7,z,.25,.065,.25,iron)
 if(stone){cyl(x,.83,z,.29,.22,'74736a',.04,5);ell(x,.99,z,.09,.095,.09,'585956')}
}
function estate(k){
 box(0,-.33,0,12.28,.53,12.28,'253336')
 box(0,-.098,0,12.3,.047,12.3,'be9461')
 box(0,-.037,0,12.26,.074,12.26,k)
}
function ceramic(x,y,z,c){
 cyl(x,y+.075,z,.072,.136,c,.093);cyl(x,y+.145,z,.074,.008,'624126')
}
function teaHouse(){
 estate('96a761')
 // Elevated timber frame with hand-set sliding lattices.
 const cedar='673c28',pine='b77846',black='343237'
 for(let i=0;i<38;i++)box(-4.44+.24*i,.26,-1.42,.231,.37,6.72,i%3?'c88b58':'b2784e')
 for(let j=0;j<3;j++)box(-.3,.085+j*.13,2.64-j*.28,2.02,.145,.31,pine)
 function shoji(x,y,z,w,h,side=0){
  function part(a,b,d,u,v,r,k){box(x+(side?d*side:a),y+b,z+(side?a:d),side?r:u,v,side?u:r,k)}
  part(0,0,0,w,h,.06,paper)
  for(let i=0;i<=6;i++)part((i/6-.5)*w,0,.052,i%3?.026:.069,h,.054,cedar)
  for(let i=0;i<=6;i++)part(0,(i/6-.5)*h,.05,w,.038,.042,cedar)
  part(0,-h*.397,.076,w,h*.206,.046,pine)
 }
 function roof(x,z,y,w,d,height){
  let ridge=(w-d)*.48
  function layer(t,sign,face){
   let v=d/2*t,u=ridge+(w/2-ridge)*t
   return [x+sign*u,y+(1-t)*height+.23*t*t*t+(t===1?.055:0),z+face*v]
  }
  for(let side of [-1,1]){
   for(let i=0;i<9;i++){
    let a=i/9,b=(i+1)/9
    quad(layer(a,-1,side),layer(a,1,side),layer(b,1,side),layer(b,-1,side),i%2?'394453':'435061')
    quad(layer(a,side,1),layer(a,side,-1),layer(b,side,-1),layer(b,side,1),'354452')
    for(let f of [-1,1])stick(layer(a,f,side),layer(b,f,side),.155,'59606b')
   }
   for(let j=0;j<=38;j++){
    let k=j/19-1
    for(let a of [0,.5,.83]){
     const b=a===0?.5:a===.5?.83:1
     stick(layer(a,k,side),layer(b,k,side),.048,'556271')
     if(j%2===0)stick(layer(a,side,k),layer(b,side,k),.048,'4d5a69')
    }
   }
   box(x,y+.177,z+side*d/2,w,.19,.105,black)
   box(x+side*w/2,y+.177,z,.105,.19,d,black)
   box(x,y+.041,z+side*d/2,w-.14,.075,.078,pine)
  }
  box(x,y+height+.06,z,2*ridge+.46,.19,.23,'4e5662')
 }
 function storey(x,z,w,d,y,h,n){
  box(x,y+h*.5,z,w,h,d,'dfc495')
  for(let j=0;j<n;j++){
   const X=x-w/2+w/n*(j+.5)
   if(n===5&&j===2)box(X,y+h/2,z+d/2+.03,w/n-.09,h-.11,.068,'241d1a')
   else shoji(X,y+h/2,z+d/2+.03,w/n-.1,h-.16)
   box(X,y+h/2,z-d/2-.03,w/n-.3,h*.64,.09,glow)
   for(let k=-2;k<=2;k++)box(X+k*.25,y+h/2,z-d/2-.1,.058,h*.68,.068,cedar)
  }
  for(let j=0;j<=n;j++)box(x-w/2+j*w/n,y+h/2,z+d/2+.14,.129,h,.131,cedar)
  for(let sign of [-1,1])for(let j=-1;j<=1;j++)shoji(x+sign*(w/2+.04),y+h/2,z+j*d/3,d/3-.08,h-.16,sign)
  box(x,y+h,z,w+.65,.19,d+.74,cedar)
 }
 storey(0,-1.99,7.86,4.48,.45,2.04,5)
 roof(0,-1.99,2.47,9.54,6.4,1.89)
 storey(-.75,-2.17,4.53,2.91,3.57,1.47,3)
 roof(-.75,-2.17,5.01,5.66,3.84,1.16)
 for(let x of [-4.05,-2.51,2.51,4.05]){
  box(x,1.53,1.07,.12,2.17,.13,cedar)
  box(x,2.47,1.06,.33,.23,.29,pine)
  box(x,.54,1.07,.2,.22,.2,'484441')
 }
 for(let x of [-3.29,3.29]){
  cyl(x,2.24,1.09,.025,.63,black)
  ell(x,1.89,1.09,.215,.307,.215,'c83d2a')
  for(let y of [1.603,2.175])cyl(x,y,1.09,.104,.065,black)
  cyl(x,1.87,1.09,.219,.065,glow)
 }
 for(let i=0;i<18;i++){
  let a=i*.36
  box(-.32+Math.sin(a)*.27,.048,2.87+i*.187,.92,.092,.171,pick(['b2af9e','a5a59b','90897a']))
 }
 for(let i=0;i<33;i++){
  const t=-5.62+i*.35
  for(let side of [-1,1])cyl(side*5.69,.49,t,.063,.89+rnd()*.26,'b78e4f')
  cyl(t,.53,-5.66,.067,1.08,'bc9154')
 }
 for(let sign of [-1,1])for(let h of [.34,.78])box(sign*5.67,h,0,.086,.072,11.55,wood)
 // Spring garden, mossy stones and ornamental pond.
 ell(-3.18,.033,3.63,1.93,.09,1.58,water,28,5)
 for(let i=0;i<25;i++){
  let a=i*tau/25,r=.18+rnd()*.23
  ell(-3.18+1.94*Math.cos(a),.157,3.63+1.58*Math.sin(a),r,r*.82,r,pick(['757776','8b897d','a19b8d']),7,4)
 }
 for(let j=-5;j<=5;j++){
  let x=-3.25+j*.26,y=.51-.01*j*j
  box(x,y,3.78,.25,.098,.85,'ab5537')
  for(let f of [3.38,4.18]){
   if(j%2===0)box(x,y+.19,f,.066,.41,.06,'8e2f21')
   if(j<5)stick([x,y+.4,f],[x+.26,.91-.01*(j+1)**2,f],.067,'b64324')
  }
 }
 function sakura(x,z,scale){
  const b='53362d'
  stick([x,0,z],[x-.23,scale*1.96,z],.215,b)
  for(let j=0;j<7;j++){
   let a=j*2.4,X=x+Math.sin(a)*scale,Z=z+Math.cos(a)*scale,h=(j%3*.35+2.4)*scale
   stick([x-.17,scale*1.51,z],[X,h,Z],.112,b)
   for(let i=0;i<7;i++){
    let v=.4+rnd()*.32
    ell(X+(rnd()-.5)*.91,h+rnd()*.6,Z+(rnd()-.5)*.91,v,.42,v,pick(['eda2af','ffc6d0','ef97aa','ffdde2']),7,4)
   }
  }
 }
 sakura(-4.55,1.59,1.05);sakura(4.56,-3.81,.94)
 for(let i=0;i<9;i++)clump(1.12+i*.39,5.23)
 for(let x of [-1.11,.65])footlamp(x,4.25,true)
 for(let i=0;i<18;i++)box(1.1+i*.212,.097,3.26,.203,.19,3.31,i%3?'b9915b':'c69f67')
 for(let x of [1.87,3.97])box(x,.235,3.16,.81,.099,.77,'993735')
 cyl(2.92,.4,3.16,.11,.43,cedar);cyl(2.92,.64,3.16,.712,.112,'85472a',.712,18)
 ell(2.92,.836,3.16,.159,.151,.172,'245a5b')
 cyl(2.92,.978,3.16,.09,.04,ivory)
 stick([2.8,.81,3.16],[2.66,.91,3.16],.066,'245a5b')
 ceramic(2.94,.7,3.56,ivory)
 // The east end of the veranda opens onto the dirt path.
 for(let i=0;i<4;i++)box(4.916+i*.193,.097,3.26,.185,.19,3.31,i%2?'b9915b':'c69f67')
 for(let z of [2.23,4.05])box(4.84,.233,z,.685,.095,.714,'4f8279')
 cyl(4.84,.408,3.15,.083,.428,cedar)
 cyl(4.84,.636,3.15,.42,.091,'794122',.42,16)
 ell(4.84,.794,3.15,.112,.11,.116,'587782')
 ceramic(4.64,.69,3.32,ivory)
 ceramic(5.03,.69,2.97,ivory)
 for(let i=0;i<5;i++)box(4.944,.084-i*.008,4.992+i*.211,.708,.063,.188,'b7a791')

}
function villa(){
 estate('658453')
 const shell='f7f3e8',trim='233339',oak='ae7344'
 for(let j=0;j<28;j++)box(-5.98+j*.44,.064,-1.93,.432,.126,6.77,sand)
 for(let i=0;i<9;i++)for(let j=0;j<6;j++)box(-5.76+i*.43,.052,1.72+j*.785,.421,.106,.773,pick(['bebfbe','d4d4d0','c4c6c7']))
 for(let j=0;j<9;j++)box(-1.54,.079,1.7+j*.496,.92,.155,.398,'d9d4c7')
 function glass(x,z,y,w,d,h){
  box(x,y+h/2,z,w,h,d,glow)
  for(let s of [-1,1]){
   for(let i=0;i<=6;i++)box(x+w*(i/6-.5),y+h/2,z+s*d/2,.062,h,.092,trim)
   for(let i=0;i<=4;i++)box(x+s*w/2,y+h/2,z+d*(i/4-.5),.093,h,.066,trim)
   box(x,y+.21,z+s*d/2,w,.099,.107,trim)
  }
  box(x,y+h-.09,z,w+.18,.13,d+.18,trim)
  box(x,y+h+.12,z,w+.99,.326,d+1.03,shell)
 }
 glass(1.25,-2.18,.124,6.61,4.95,2.37)
 // Recessed garage bay. The car passes through the opening as the slats retract.
 box(-3.75,2.612,-2.18,3.47,.33,5.986,shell)
 box(-3.75,2.433,-2.11,3.32,.086,5.46,trim)
 for(let x of [-5.335,-2.165]){
  box(x,1.27,-2.06,.158,2.34,5.43,trim)
  for(let k=0;k<18;k++)box(x-.084,1.284,-4.63+k*.292,.074,2.24,.101,oak)
 }
 box(-3.75,1.267,-4.62,3.26,2.36,.127,trim)
 box(-3.75,.135,-2.07,3.16,.018,5.42,'7d8382')
 box(-3.75,2.381,-1.2,1.138,.044,.178,glow)
 box(-3.75,2.387,.596,3.366,.161,.144,iron)
 for(let x of [-5.336,-2.167])box(x,1.933,.692,.064,.48,.048,glow)
 glass(-.93,-2.18,2.765,7.38,4.69,2.16)
 
 for(let i=0;i<15;i++)box(-4.6+i*.168,3.81,.277,.106,2.11,.275,oak)
 for(let i=0;i<9;i++)box(4.58,1.3,-4.42+i*.217,.26,2.34,.12,oak)
 box(-1.285,1.32,.48,1.39,2.37,.32,trim)
 box(-1.29,1.27,.662,1.03,2.19,.08,'1a272c')
 
 for(let i=0;i<8;i++)box(2.93+i*.237,2.66,-1.59,.113,5.07,.21,oak)
 box(4.22,3.94,-2.81,1.64,2.36,2.45,shell)
 for(let i=0;i<6;i++)box(5.05,3.91,-3.76+i*.353,.095,1.43,.226,glow)
 box(1.93,2.62,.875,6.78,.248,1.48,shell)
 // Balcony with a planter, chairs and slim horizontal railings.
 for(let i=0;i<=9;i++)box(-1.39+i*.726,3.095,1.58,.046,.78,.05,trim)
 for(let y of [2.94,3.17,3.43])box(1.88,y,1.58,6.62,.052,.046,trim)
 for(let x of [3.6,4.59]){
  box(x,2.944,.65,.66,.42,.7,'dcb89b');box(x,3.29,.36,.66,.38,.14,shell)
 }
 for(let x of [-1,1.65,4.72]){cyl(x,2.92,1.145,.141,.36,trim,.2);ell(x,3.223,1.145,.231,.231,.216,'52753f')}
 for(let i=0;i<5;i++)box(-4.96,.153+i*.053,-3.86,.17,.038,1.56,oak)
 for(let j=0;j<4;j++){
  box(-4.09+j*1.65,5.31,-2.21,1.54,.085,2.62,'354659')
  for(let v=-3;v<=3;v++)box(-4.09+j*1.65,5.36,-2.21+v*.35,1.51,.015,.031,'879ca3')
 }
 for(let j=0;j<26;j++)box(-.78+j*.253,.144,3.34,.249,.24,4.64,j%2?'ad7655':'bc8564')
 // Inlaid pool, coping and a ladder.
 box(1.33,.268,3.53,4.31,.055,3.85,'f2e6cf')
 box(1.33,.308,3.53,4.03,.035,3.56,water)
 for(let x of [-.12,.34]){cyl(x,.526,1.72,.036,.47,'eaeaea');beam(x,1.72,x,1.98,.728,.066,.05,'eaeaea');cyl(x,.528,1.98,.031,.45,'eaeaea')}
 for(let x of [3.99,4.99]){
  box(x,.428,3.58,.81,.228,2.35,shell)
  box(x,.593,2.701,.67,.19,.483,'93d1cf')
  for(let i=0;i<5;i++)box(x,.55,4.046+i*.122,.78,.023,.074,'339494')
 }
 cyl(4.58,1.514,2.08,.041,2.57,trim)
 for(let j=0;j<16;j++){
  const p=a=>[4.58+1.26*Math.cos(a),2.45,2.08+1.26*Math.sin(a)]
  tri([4.58,2.93,2.08],p((j+1)*pi/8),p(j*pi/8),j%2?'efe6d6':'d87847')
 }
 for(let i=0;i<9;i++)clump(-5.88,-4.09+i*.575,.287)
 for(let i=0;i<18;i++)clump(-5+i*.58,-5.52,.366)
 for(let x of [-2.21,5.59])for(let z of [2,5.49])footlamp(x,z)
 function palm(x,z,h){
  cyl(x,h/2,z,.141,h,'865635',.086)
  for(let j=0;j<11;j++){
   const a=j*2.4
   const pt=(r,d,y)=>[x+Math.sin(a)*r+Math.cos(a)*d,h+y,z+Math.cos(a)*r-Math.sin(a)*d]
   const b=j%2?.25:0
   let k=pick(['23684b','5d8740','428240','56863d'])
   for(let sign of [-1,1]){
    tri(pt(0,0,0),pt(.72,sign*.22,.23+b),pt(.72,0,.37+b),k)
    tri(pt(.72,sign*.22,.23+b),pt(.72,0,.37+b),pt(1.416,0,-.439+b),k)
   }
  }
 }
 palm(5.46,.06,3.73);palm(-5.48,-.28,3.046)
}
if(jp)teaHouse();else villa()
// Distance along four tangent straights and four quarter circles, starting at the front.
const half=4.79, lane=jp?7.07:7.29
function circuit(r){
 const bend=r-half, quarter=half*2+bend*pi/2, length=quarter*4
 function at(d){
  let s=((d+half)%length+length)%length,j=Math.floor(s/quarter)%4
  s%=quarter
  const a=Math.max(0,s-half*2)/bend
  let x=s<half*2?s-half:half+bend*Math.sin(a),z=half+bend*Math.cos(a)
  for(let k=0;k<j;k++) [x,z]=[z,-x]
  return [x,z,-pi/2*(j+1)-a]
 }
 return {at,length}
}
const ring=circuit(lane)
const sat=t=>Math.min(1,Math.max(0,t))
const ease=t=>(t=sat(t),t*t*(3-2*t))
// Constant travelling speed between matching acceleration and braking ramps.
function cruise(t,r=.1){
 t=sat(t)
 if(t<r)return t*t/(2*r*(1-r))
 if(t>1-r)return 1-cruise(1-t,r)
 return (t-r/2)/(1-r)
}
function grounds(){
 const edge=jp?8.62:8.68
 box(0,-.344,0,edge*2,.52,edge*2,'253336')
 box(0,-.097,0,edge*2+.016,.05,edge*2+.016,'ae9365')
 box(0,-.048,0,2*edge,.064,edge*2,jp?'91a35c':'668852')
 const count=192,portion=ring.length/count
 for(let i=0;i<count;i++){
  const [x,z,a]=ring.at(i*portion),[X,Z,A]=ring.at((i+1)*portion)
  function strip(offset,w,h,k,fill=1){
   const start=d=>[x-Math.cos(a)*d,.002+h,z-Math.sin(a)*d]
   const end=d=>[X-Math.cos(A)*d,.002+h,Z-Math.sin(A)*d]
   const far=d=>end(d).map((v,j)=>v*fill+start(d)[j]*(1-fill))
   const l=offset-w/2,r=offset+w/2
   const top=[start(l),start(r),far(r),far(l)]
   quad(...top,k)
   if(w>.1)for(let j of [1,3]){
    let p=top[j],q=top[(j+1)%4]
    quad(p,[p[0],-.02,p[2]],[q[0],-.02,q[2]],q,k)
   }
  }
  if(jp){
   strip(0,2.24+rnd()*.1,.039,pick(['bb8958','be8f60','bc8d60','bb8958']))
   for(let side of [-1,1]){
    strip(side*1.13,.08+rnd()*.14,.045,pick(['996a40','ac7d50','b38251']))
    for(let j=0;j<3;j++){
     const off=side*(j===0?1.06:rnd()*.94),v=rnd()*.061+.024
     box(x-Math.cos(a)*off,.053,z-Math.sin(a)*off,v,.017,v*.75,pick(['907054','cfaa79','d4ab73','ab774d']))
    }
   }
  }else{
   strip(0,2.16,.063,'414953')
   if(i%4===0&&!(x< -2.2&&x> -4.9&&z>6))strip(0,.046,.069,'e9daaa')
   for(let n of [1,-1]){
    if(n===-1&&x< -1.82&&x> -5.5&&z>5.97)continue
    strip(n*.933,.044,.072,'ebe6d6')
    strip(n*1.085,.121,.103,i%3?'adaeaa':'dedacf',.98)
   }
  }
 }
 for(let i=0;i<4;i++){
  const x=(i%2?1:-1)*(edge-.56),z=(i>1?1:-1)*(edge-.56)
  clump(x,z,.39)
  if(jp)ell(x*.923,.13,z,.29,.25,.29,'879b51',7,4)
  else footlamp(x*.914,z)
 }
 if(jp){
  for(let j=0;j<3;j++)box(-.3,.055,5.97+j*.19,.964,.092,.179,'a49a85')
 }else{
  box(-3.704,.053,5.94,3.88,.091,1.491,'9b9b94')
  for(let j=0;j<9;j++)box(-5.52+j*.45,.104,5.91,.43,.023,1.357,'bdbdb8')
 }
}
grounds()
const staticMesh=mesh
const detail=jp?[1.12,-.49,4.16]:[.62,-.71,4.03]
const palette=jp?
 [['883951','f3bb90','2c2023','edb058'],['36455e','d7a174','bcb0a3','a39c87'],['33716e','e5a57c','211e1d','edd5ae']]:
 [['226b80','c28560','2f211e','e8802c'],['ea6644','eeae83','763b26','f5dc9d'],['efe4cc','9e6249','211a1a','265978']]
palette.push(['e68b34','dc986a','4d2d24','543442'],['416ec1','edb883','231a2a','eff2eb'],['70ae52','986340','251f1d','333e39'])
if(jp)palette.push(['de6d89','ebb08e','422936','fff1c3'],['38a494','df9c71','231b1e','ffe291'])
palette.push(jp?['9267bb','dca380','242236','efd67e']:['a64b82','eec392','573937','433267'])
function head(id,h,z=0){
 const [shirt,skin,hair,trim]=palette[id]
 ell(0,h,z,.135,.163,.138,skin)
 ell(0,h+.086,z-.024,.145,.116,.14,hair)
 if(jp&&id===7){cyl(0,h+.116,z,.209,.035,'c89045');cyl(0,h+.168,z,.129,.079,'f2ce82',.104)}
 else if(jp&&id!==1)ell(0,h+.203,z-.069,.082,.083,.086,hair)
 if(!jp&&id===1&&z<0){cyl(0,h+.12,z,.223,.044,'e7c389');cyl(0,h+.172,z,.128,.076,'e0b264',.11)}
 if(!jp&&z>0)cyl(0,h+.078,z,.148,.106,shirt,.132)
 if(!jp&&id!==2)box(0,h+.023,z+.134,.215,.05,.022,iron)
 else for(let s of [-1,1])ell(s*.048,h+.006,z+.128,.014,.017,.016,'342d29',5,3)
}
function upright(id,frame,seated=false,gesture=''){
 const [shirt,skin,hair,belt]=palette[id],y=seated?.34:.69
 cyl(0,y,0,.151,.4,shirt,.174)
 cyl(0,y-.061,0,.168,.109,belt,.17)
 head(id,y+.343)
 if(jp){
  for(let s of [-1,1])stick([s*.09,y+.207,.115],[-s*.06,y+.008,.167],.033,ivory)
  cyl(0,y-.224,.034,.195,seated?.13:.295,shirt,.146)
 }
 for(let s of [-1,1]){
  let wave=Math.sin(frame*pi/4),v=gesture==='talk'||gesture==='photo'?0:s*wave
  if(seated){
   ell(s*.117,.117,.133,.112,.099,.236,shirt)
   let rise=(1+Math.sin(frame*pi/4))*.5,hand=[s*.079,.491+.105*rise,.34-.137*rise]
   stick([s*.153,y+.15,0],[s*.195,.358,.149],.133,shirt)
   stick([s*.195,.358,.149],hand,.067,skin)
   ell(...hand,.054,.055,.056,skin,6,4)
   if(s===1)ceramic(0,hand[1]-.01,hand[2],ivory)
  }else{
   stick([s*.071,.521,0],[s*.082,.081,v*.156],.119,jp?shirt:belt)
   box(s*.082,.052,v*.156+.033,.126,.088,.196,iron)
   if(gesture==='photo'||(gesture==='talk'&&s===1)){
    const photo=gesture==='photo',lift=photo?.977+.048*wave:.78+.105*wave
    const elbow=[s*.208,.697,.179]
    stick([s*.156,.817,0],elbow,.125,shirt)
    stick(elbow,[s*.12,lift,.29],.077,skin)
    if(photo&&s===1){
     box(0,lift,.304,.212,.122,.05,iron)
     box(0,lift,.343,.085,.085,.034,'677881')
    }
    continue
   }
   const elbow=[s*.191,.655,-v*.067]
   stick([s*.156,.817,0],elbow,jp?.132:.092,shirt)
   stick(elbow,[s*.18,.495,-v*.158],.072,skin)
  }
 }
}
function swimmer(p,id){
 const a=tau*p/8
 ell(0,.012,0,.182,.118,.406,palette[id][0])
 head(id,.065,.338)
 for(let s of [-1,1]){
  const h=a+(s>0?pi:0)
  const elbow=[s*.274,.067+.15*Math.cos(h),.147+.227*Math.sin(h)]
  stick([s*.134,.039,.17],elbow,.093,palette[id][1])
  stick(elbow,[s*.189,.046+.189*Math.cos(h),.155+.46*Math.sin(h)],.084,palette[id][1])
  stick([s*.079,0,-.245],[s*.083,.006+.067*Math.sin(h),-.67],.116,palette[id][1])
  for(let j=0;j<3;j++)ell(s*(.215+.076*j),.023+.026*Math.abs(Math.cos(h)),j*.18-.45,.052,.021,.082,'b4eff8',6,3)
 }
}
function relax(id){
 const [shirt,skin,hair,trim]=palette[id]
 head(id,.273,-.408)
 ell(0,.172,-.11,.187,.147,.317,shirt)
 for(let s of [-1,1]){
  stick([s*.098,.157,.073],[s*.094,.131,.654],.116,trim)
  stick([s*.18,.192,-.25],[s*.243,.091,.169],.083,skin)
  box(s*.103,.14,.693,.134,.135,.094,skin)
 }
}
function auto(){
 box(0,.264,0,1.21,.308,2.06,'adbcc4');box(0,.425,-.851,1.171,.083,.325,'dce5ea');box(0,.25,1.039,.518,.146,.052,iron);box(0,.468,-.082,1.051,.292,1.185,'294353')
 box(0,.633,-.079,1.079,.065,1.075,'e8e6df')
 box(0,.388,.806,1.197,.098,.475,'e0e1db')
 for(let side of [-1,1]){
  for(let z of [-.7,.703]){
   ell(side*.59,.186,z,.105,.188,.19,'222832')
   ell(side*.67,.186,z,.044,.104,.106,'c5ccd0')
  }
  box(side*.539,.53,-.02,.041,.225,.048,'b6c7cc')
  box(side*.661,.417,.503,.14,.09,.103,'d2d8dd')
  box(side*.412,.297,1.04,.258,.1,.033,glow)
  box(side*.408,.311,-1.04,.24,.108,.036,'d94f30')
 }
}
// Build only poses actually shown. Separate vehicles from their passengers.
const poseCache=new Map()
function pose(id,action,n=0){
 const key=id+'/'+action+'/'+n
 if(!poseCache.has(key)){
  // Discard stale meshes and their GPU buffers as groups change jobs.
  if(poseCache.size>=86){
   const first=poseCache.keys().next().value,old=poseCache.get(first)
   if(gl&&buffers.has(old)){gl.deleteBuffer(buffers.get(old).buf);buffers.delete(old)}
   poseCache.delete(first)
  }
  poseCache.set(key,model(()=>{
  if(action==='swim')swimmer(n,id)
  else if(action==='rest')relax(id)
  else if(action==='ride')riding(id,n)
  else if(action==='drive'){
   cyl(0,.647,0,.138,.319,palette[id][0],.157)
   head(id,.942)
   for(let s of [-1,1])stick([.15*s,.745,0],[.154*s,.624,.275],.078,palette[id][1])
  }else upright(id,n,action==='tea',action)
  }))
 }
 const current=poseCache.get(key)
 poseCache.delete(key);poseCache.set(key,current)
 return current
}
const petal=jp?model(()=>ell(0,0,0,.05,.024,.076,'ffe1e6',5,3)):null
const door=jp?model(()=>{box(0,1.015,0,1.459,1.98,.065,paper);for(let i=-2;i<=2;i++)box(i*.293,1.015,.048,.036,2,.036,wood)}):null
const koi=jp?model(()=>{ell(0,0,0,.067,.035,.171,'ec6c32');ell(0,.012,.052,.063,.035,.056,'fce3c2')}):null
// Waypoints use world x, z and foot elevation. Follow arc distance at a steady pace.
function along(path,u){
 const lengths=path.slice(1).map(([x,z],i)=>Math.hypot(x-path[i][0],z-path[i][1]))
 const distance=Math.min(1,Math.max(0,u))*lengths.reduce((a,b)=>a+b,0)
 let j=0,left=distance
 while(j+1<lengths.length&&left>lengths[j])left-=lengths[j++]
 const [x,z,y=0]=path[j],[X,Z,Y=0]=path[j+1],k=left/(lengths[j]||1)
 return [x+(X-x)*k,z+(Z-z)*k,y+(Y-y)*k,Math.atan2(x-X,Z-z),distance]
}
let pins=[]
function mark(n,x,z,y){pins[n]=[x,y,z]}

let daylight=light===2?0:1
function stroll(list,id,path,u){
 const [x,z,y,a,d]=along(path,u)
 list.push([pose(id,'walk',Math.floor(d*8/.85)%8),x,z,y,a])
 return [x,z]
}
function riding(id,frame){
 const motor=frame===12,a=motor?0:-frame*tau/12
 const [top,skin,,pants]=palette[id]
 stick([0,.826,-.17],[0,1.131,.01],.266,top)
 head(id,1.31,.068)
 ell(0,1.421,.048,.172,.121,.187,motor?'23354b':'f4e5c2')
 box(0,1.513,.067,.069,.047,.219,top)
 if(motor)box(0,1.339,.195,.265,.092,.044,'8bb3c8')
 for(let s of [-1,1]){
  const ankle=motor?[s*.158,.327,.028]:[s*.103,.31+s*Math.sin(a)*.132,s*Math.cos(a)*.132]
  const knee=motor?[s*.158,.565,.167]:[s*.108,.556+s*Math.sin(a)*.096,.155+s*Math.cos(a)*.09]
  stick([s*.084,.822,-.169],knee,.108,pants)
  stick(knee,ankle,.081,pants)
  if(!motor)stick([0,.31,0],ankle,.028,iron)
  box(ankle[0],ankle[1],ankle[2]+.048,.096,.077,.18,ivory)
  stick([s*.138,1.116,.009],[s*.209,.949,.099],.078,top)
  stick([s*.209,.949,.099],[s*.194,.854,.27],.067,skin)
 }
}
function scooter(){
 for(let z of [-.444,.444]){
  const tyre=(a,r)=>[0,.264+r*Math.sin(a),z+r*Math.cos(a)]
  for(let i=0;i<16;i++)stick(tyre(i*pi/8,.202),tyre((i+1)*pi/8,.202),.118,'252931')
  ell(0,.264,z,.063,.158,.158,'b2bdc4')
  stick([0,.264,z],[0,.538,z*.78],.073,iron)
 }
 ell(0,.53,-.265,.191,.213,.418,'147a80')
 box(0,.71,-.232,.248,.103,.495,'4e3028')
 box(0,.327,.031,.32,.092,.655,iron)
 stick([0,.383,.404],[0,.864,.264],.25,'15848c')
 stick([-.236,.858,.26],[.236,.858,.26],.048,iron)
 ell(0,.863,.38,.112,.108,.099,glow)
 box(0,.534,-.674,.141,.09,.068,'c94628')
 for(let s of [-1,1]){
  stick([.18*s,.84,.266],[.213*s,1.015,.314],.026,iron)
  ell(.213*s,1.015,.314,.067,.044,.029,'cbdad9')
 }
}
function bike(frame,rider){
 const tire='272c30',rim='dfdcd1',red='cb422b',a=frame*tau/12
 for(let z of [-.403,.403]){
  const pt=(angle,r)=>[0,.289+r*Math.sin(angle),z+r*Math.cos(angle)]
  for(let j=0;j<18;j++){
   let b=tau*j/18-a/4
   stick(pt(b,.264),pt(b+tau/18,.264),.047,tire)
   if(j%3===0)stick([0,.289,z],pt(b,.246),.015,rim)
  }
  stick([-.06,.289,z],[.06,.289,z],.049,iron)
 }
 const saddle=[0,.717,-.165],bar=[0,.716,.293],crank=[0,.31,0],rear=[0,.289,-.403]
 for(let pair of [[rear,saddle],[saddle,crank],[crank,bar],[crank,rear],[saddle,bar]])stick(...pair,.053,red)
 stick([0,.289,.403],[0,.846,.26],.047,iron)
 stick([-.22,.85,.26],[.22,.85,.26],.045,iron)
 box(0,.76,-.169,.153,.057,.216,tire)
 box(0,.67,-.427,.184,.051,.247,'874627')
 if(!rider){stick([0,.32,0],[.147,.014,.046],.034,iron);return}
}
const bikes=jp?Array.from({length:12},(_,i)=>model(()=>bike(i,true))):[]
const parked=jp?model(()=>bike(0,false)):null
const moto=jp?model(scooter):null
// Give people crossing the dirt track priority. Wait for a gap before leaving a seat.
function crossing(o){
 if(!gateUser||gateUser.swap>gateUser.span+3.12)return false
 return gateUser!==o&&(!o||o.k<gateUser.k)
}
function deltaOn(road,x,gate){
 return ((x-gate+1.5*road.length)%road.length)-road.length*.5
}
function companionDistance(i){
 const delay=party.length===2?i*2.05:0,u=chatTime-8-delay
 const wait=walkSpan*.58-delay,hold=sat((u-wait)/chatSpan)
 return gardenPath.length*cruise((u-hold*chatSpan)/walkSpan,.037)
}
function spaceAt(gate,low,high){
 for(const k of party){
  const delta=deltaOn(gardenPath,4.95+companionDistance(k-6),gate.start)
  if(delta>=low&&delta<=high)return false
 }
 for(const o of outings)if(o.k<gate.k){
  const delta=deltaOn(o.road,o.start+o.road.length*o.j.pos,gate.start)
  if(delta>=low&&delta<=high)return false
 }
 return true
}
function holdForCrossing(o){
 if(!crossing(o))return false
 const d=deltaOn(o.road,o.start+o.road.length*o.j.pos,gateUser.start)
 return d>=-1.88&&d<0
}
function waitOnPath(){
 if(!crossing(null))return false
 for(const k of party){
  const d=deltaOn(gardenPath,4.95+companionDistance(k-6),gateUser.start)
  if(d>=-1.85&&d<0)return true
 }
 return false
}
const gardenPath=circuit(6.15),inner=circuit(6.76),middle=circuit(7.38),outer=circuit(8)
const teaSeats=[[1.87,3.16,.297],[3.97,3.16,.297],[.15,.26,.445]]
const outings=jp?[inner,middle,outer].map((road,k)=>{
 const start=[-.31,1.16,-1.84][k],j=journey()
 const dock=[start,[6.76,7.38,8][k],.05]
 const route=[
  [dock,[-.31,5.653,.075],[-.32,4.04,.09],[1.3,3.93,.192],teaSeats[0]],
  [dock,[1.16,5.667,.06],[.19,5.63,.087],[.18,4.74,.095],[1.35,4.49,.19],[3.97,4.49,.19],teaSeats[1]],
  [dock,[-1.84,5.68,.055],[-.28,5.77,.1],[-.26,2.81,.096],[.15,1.91,.445],teaSeats[2]]
 ][k]
 if(!k){j.onFoot=true;j.goal=choose([1,2])}
 j.u=[.92,.25,.62][k];move(j,0)
 return {j,road,k,start,route,a:k,b:3+k,rest:0,swap:-1,span:[4.45,6.05,6.75][k],kept:false}
}):[]
let gateUser=null
// On the narrow porch, one person steps aside for the next visitor.
const aside=[[-1.032,5.66,.055],[1.882,5.663,.055],[-2.68,5.667,.055]]
function departTea(o){
 leave(o.j)
 if(!o.k)o.j.goal=choose([1,2,2,3])
 o.rest=0;o.swap=-1
}
function advanceTea(step,travel,cycleStep){
 advanceWalk(step)
 for(const o of outings){
  const {j,k,span}=o
  if(!j.arrived){
   if(!holdForCrossing(o))move(j,[step/38,cycleStep/20,travel/15][k])
   if(j.arrived)o.rest=rand(2,10)
  }else if(o.rest>0){
   o.rest-=step
   if(o.rest<=0&&!o.kept&&Math.random()<.27){o.kept=true;departTea(o)}
  }else if(o.swap>=0){
   o.swap+=step
   if(o.swap>=3+2*span){
    const old=o.a;o.a=o.b;o.b=old
    gateUser=null;o.kept=false;departTea(o);roundNo++
   }
  }else if(!gateUser&&spaceAt(o,-1.95,.86)){
   gateUser=o;o.swap=0
  }
 }
}
const sideSeats=[[4.84,4.05,.296],[4.84,2.23,.296]]
const walkPaths=sideSeats.map(spot=>[spot,[5.366,spot[1],.19],[5.366,4.745,.19],[4.95,5.014,.087],[4.95,5.89,.055],[4.95,6.15,.05]])
let chatTime=16,party=[6,7],walkSpan=46,chatSpan=6,restSpan=18,flowerTime=0,look=rand(6,20)
function advanceWalk(dt){
 if(!waitOnPath())chatTime+=dt
 if(chatTime>walkSpan+chatSpan+16+restSpan){
  chatTime=0
  party=choose([[6],[7],[6,7],[6,7]])
  walkSpan=rand(42,55);chatSpan=rand(3,10);restSpan=rand(10,28)
 }
 flowerTime+=dt
 if(flowerTime>=look+21){flowerTime=0;look=rand(9,30)}
}
function teaVisitors(list){
 // A pair slows down for conversation, or one goes out alone while the other drinks tea.
 for(let id of [6,7]){
  const i=id-6,path=walkPaths[i],pair=party.length===2
  const delay=pair?i*2.05:0,start=8+delay,back=start+walkSpan+chatSpan
  const u=chatTime-start,len=i?7:4.85
  if(!party.includes(id)||u< -len||chatTime>=back+len){
   list.push([pose(id,'tea',Math.floor(time*2+id)%8),...sideSeats[i],i?0:pi])
  }else if(u<0)stroll(list,id,path,1+u/len)
  else if(chatTime>=back)stroll(list,id,path.slice().reverse(),(chatTime-back)/len)
  else{
   const wait=walkSpan*.58-delay
   const d=companionDistance(i)
   const [x,z,a]=gardenPath.at(4.95+d)
   const stop=ease((u-wait+.65)/.65)*(1-ease((u-wait-chatSpan)/.65))
   const talk=pair?(i?-.19: .22)*(.6+Math.sin(time*1.41)*.4):0
   const turn=pair?(i?.05:pi):pi*.46
   list.push([pose(id,stop>.6?'talk':'walk',stop>.6?Math.floor(time*2+id*4)%8:waitOnPath()?0:Math.floor(d*8/.85)%8),x,z,.05,a+talk+turn*stop])
  }
 }
 // Admire the blossom canopy, take a photo and walk back along the pond.
 const flowerPath=[[-3.26,1.854,.05],[-2.304,1.985,.06],[-1.22,2.544,.066],[-1.27,3.78,.079],[-2.017,3.78,.29],[-3.21,3.78,.57]]
 const f=flowerTime-look
 if(f<0)list.push([pose(8,'photo',Math.floor(time*1.4)%8),-3.26,1.854,.05,1.76+.14*Math.sin(time)])
 else if(f<7||f>=14)stroll(list,8,f<7?flowerPath:flowerPath.slice().reverse(),(f<7?f:f-14)/7)
 else list.push([pose(8,'walk',0),-3.21,3.78,.57,.11*Math.sin(time)])
}
function teaTraffic(list){
 let doorOpen=false
 for(const o of outings){
  const {j,road,start,route,k,a,b,swap:s,span}=o
  const dist=j.pos*road.length,[x,z,yaw]=road.at(start+dist),f=Math.floor(dist*12/2.073)%12
  const stand=aside[k],exit=[route[0],[start,5.92,.064],stand]
  if(k)list.push([k===2?moto:s>=0&&s<span+2?parked:bikes[f],x,z,.05,yaw])
  if(s<0){
   list.push([pose(a,k?'ride':'walk',k===2?12:k?f:j.arrived||holdForCrossing(o)?0:Math.floor(dist*8/.85)%8),x,z,.05,yaw])
   if(k<2)list.push([pose(b,'tea',Math.floor(time*2+b)%8),...teaSeats[k],k?pi/2:-pi/2])
  }else{
   const visit=(id,path,progress)=>{
    const [X,Z]=stroll(list,id,path,progress)
    if(k===2&&Z<1.65)doorOpen=true
   }
   if(s<2)visit(a,exit,s/2)
   else if(s<span+3)list.push([pose(a,'walk',0),...stand,pi])
   else visit(a,[stand,...route.slice(1)],(s-span-3)/span)
   if(s<2){
    if(k<2)list.push([pose(b,'tea',Math.floor(time*2+b)%8),...teaSeats[k],k?pi/2:-pi/2])
   }else if(s<span+2)visit(b,route.slice().reverse(),(s-2)/span)
   else list.push([pose(b,k?'ride':'walk',k===2?12:0),x,z,.05,yaw])
  }
  mark(4+k,x,z,1.45)
 }
 return doorOpen
}
function teaScene(list){
 for(let i=0;i<16;i++){
  let u=(time*.193+i*.739)%1
  list.push([petal,-4.3+1.9*u+Math.sin(i*32+time)*.47,1.97+.88*Math.cos(i*2)+1.2*u,3.31*(1-u)+.19,i+time])
 }
 for(let i=0;i<3;i++){let a=time*.84+i*2.05;list.push([koi,-3.17+1.27*Math.sin(a),3.63+1.08*Math.cos(a),.116,a-pi/2])}
 pins=[[0,5.9,-2.1],[-3.22,.82,3.8],[3,1,3.16],[0,1.42,.45],[-.3,1,5.4],[.87,1.4,7],[-1.8,1.4,7.72]]
 let opening=false
 if(daylight>0){
  teaVisitors(list)
  opening=teaTraffic(list)
 }else list.push([moto,-1.84,8,.05,-pi/2],[parked,1.16,7.38,.05,-pi/2])
 list.push([door,opening?1.398:0,.431,.447,0])
}
// The open car and garage SUV share one lane. Dispatch them half a lap apart.
const compact=jp?null:model(()=>{
 box(0,.265,0,1.12,.323,1.914,'bb3b30')
 box(0,.444,.688,1.119,.093,.567,'e85538')
 box(0,.434,-.747,1.12,.091,.415,'df5037')
 box(0,.473,.414,1.06,.105,.06,iron)
 box(0,.635,.419,1.017,.213,.046,'7aa7b1')
 for(let s of [-1,1]){
  for(let z of [-.636,.622]){
   ell(s*.539,.174,z,.104,.17,.176,'242733')
   ell(s*.617,.174,z,.043,.097,.097,'bac7ce')
  }
  box(s*.527,.454,-.05,.055,.139,.944,'ed593c')
  box(s*.251,.567,-.318,.378,.357,.118,'633a2a')
  box(s*.36,.307,.969,.257,.114,.029,glow)
  box(s*.36,.307,-.969,.247,.079,.029,'ff7b55')
 }
 box(0,.259,.969,.362,.116,.029,iron)
})
const suv=jp?null:model(()=>{
 auto()
 box(0,.49,-.184,1.306,.29,1.83,'e6e4db')
 box(0,.745,-.197,1.199,.336,1.59,'314553')
 box(0,.932,-.196,1.246,.087,1.682,'faf6ec')
 for(let s of [-1,1]){
  for(let z of [-.928,-.223,.527])box(s*.602,.74,z,.039,.35,.064,'deddd9')
  box(s*.41,1.012,-.18,.058,.091,1.411,iron)
  box(s*.394,.309,-1.114,.26,.131,.048,'e64836')
 }
})
const shutter=jp?null:model(()=>box(0,0,0,3.064,.137,.062,'9a6039'))
const villaDoor=jp?null:model(()=>{box(0,1.27,0,1.03,2.19,.08,'a76f46');box(.36,1.21,.06,.045,.611,.049,'d6cfb7')})
const doorPanel=jp?null:model(()=>box(0,.424,-.372,.055,.259,.744,'d44c34'))
const suvPanel=jp?null:model(()=>{box(0,.449,-.382,.076,.441,.758,'dddcd5');box(0,.762,-.382,.071,.306,.758,'39505e')})
const turn=1.29,join=-3.75+turn,straight=lane-turn+1.68,approach=straight+turn*pi/2
function lanePose(d){
 if(d<straight)return [-3.75,-1.68+d,0]
 if(d>=approach)return ring.at(join+d-approach)
 const a=(d-straight)/turn
 return [join-turn*Math.cos(a),lane-turn+turn*Math.sin(a),-a]
}
// A guest owns one place at a time. A transfer reserves the path until the guest arrives.
const carTrip=jp?null:journey()
const villaGuests=jp?[]:palette.map((_,id)=>({
 id,place:['car0','car1','pool0','pool1','bed0','home','home'][id],
 phase:id===3?.73:.09,wait:rand(9,34),stroke:rand(8.4,11.1)
}))
const stop=-.99
const lobby=[-1.29,.69,.145],hall=[-1.29,1.362,.145],fork=[-1.34,5.91,.134]
const paths={
 home:[lobby,hall,fork],
 car0:[[-1.3,8.07,.077],[-2.72,8.07,.077],[-2.72,6.024,.121],fork],
 car1:[[-1.3,6.53,.077],fork],
 garage:[[-2.854,-1.624,.139],[-2.854,1.46,.132],[-2.71,5.41,.119],fork],
 pool0:[[.055,2.716,.34],[.1,1.594,.279],[-1.05,1.51,.18],fork],
 pool1:[[2.61,4.304,.34],[3.567,4.304,.27],[3.557,5.86,.145],fork],
 bed0:[[3.99,3.49,.556],[3.99,5.08,.243],[3.99,5.86,.132],fork],
 bed1:[[4.99,3.49,.556],[4.99,5.08,.243],[4.99,5.86,.132],fork]
}
let transfer=null,queue=[],parkTime=rand(3,7),sameCrew=false,shutterLevel=0
let suvState='idle',garageWait=4,mergeAt=0,suvProgress=0
const hasPlace=p=>villaGuests.find(u=>u.place===p)
const vacant=a=>a.filter(p=>!hasPlace(p))
const pools=['pool0','pool1'],beds=['bed0','bed1']
function transferGuest(who,to){
 const from=who.place
 let path=paths[from].concat(paths[to].slice(0,-1).reverse())
 if([from,to].includes('home')){
  const target=from==='home'?to:from
  if(['pool0','garage'].includes(target)){
   path=[lobby,hall,...paths[target].slice(0,-1).reverse()]
   if(to==='home')path.reverse()
  }
 }
 if(from==='pool1'&&beds.includes(to)||beds.includes(from)&&to==='pool1'){
  const chair=from==='pool1'?to:from
  path=[paths.pool1[0],[3.53,4.31,.272],[3.53,5.02,.268],paths[chair][1],paths[chair][0]]
  if(to==='pool1')path.reverse()
 }
 const length=path.slice(1).reduce((l,p,i)=>l+Math.hypot(path[i][0]-p[0],path[i][1]-p[1]),0)
 transfer={who,from,to,path,t:0,span:length/rand(1.12,1.36)+1.1}
 who.place='moving'
}
function destination(){
 return choose(['home','home',...vacant(pools),...vacant(beds)])
}
function advanceVilla(step,travel){
 const j=carTrip
 garageWait-=step
 // Exercise, sun and indoor breaks have their own durations.
 for(const u of villaGuests){
  u.wait-=step
  if(pools.includes(u.place)){
   u.phase+=step/u.stroke
   if(u.phase>=1){
    u.phase--
    if(!transfer&&u.wait<=0){
     if(suvState==='idle'&&garageWait<=0&&j.goal-j.pos>2){
      suvState='boarding';transferGuest(u,'garage')
     }else if(Math.random()<.29)u.wait=rand(7,28)
     else transferGuest(u,choose(['home',...vacant(beds),'home']))
    }
   }
  }
 }
 if(transfer){
  const m=transfer
  m.t+=step
  if(m.t>=m.span){
   m.who.place=m.to;m.who.phase=0;m.who.wait=rand(12,44)
   if(m.to==='garage'){suvState='ready';mergeAt=Math.ceil(j.pos)+.05}
   if(m.from==='garage'){suvState='idle';garageWait=rand(28,122)}
   transfer=null
  }
 }
 if(suvState==='ready'&&j.pos>=mergeAt&&j.goal-mergeAt>1.9)suvState='out'
 if(suvState==='out'){
  suvProgress=Math.min(1.84,j.pos-mergeAt)
  if(suvProgress>=1.84){suvProgress=0;suvState='back'}
 }
 if(suvState==='ready'&&(j.arrived||j.goal-mergeAt<=1.9))mergeAt=.05+(j.arrived?0:Math.ceil(j.pos))
 const openBay=suvState==='boarding'||suvState==='ready'||suvState==='out'||suvState==='back'||transfer?.from==='garage'
 shutterLevel=sat(shutterLevel+step*(openBay?1:-1)/1.6)
 if(!j.arrived&&parkTime<=0){
  // Never shorten a trip across an outstanding garage merge.
  if(suvState==='out')j.goal=Math.max(j.goal,Math.ceil(mergeAt+1.91))
  move(j,travel/17)
  if(j.arrived){
   roundNo++;parkTime=rand(4,23)
   const swap=sameCrew?choose([1,2]):choose([0,1,1,2,2])
   sameCrew=!swap
   const seats=swap===2?['car0','car1']:swap?[choose(['car0','car1'])]:[]
   queue=[...seats.map(from=>({from})),...seats.map(to=>({to}))]
  }
 }else{
  parkTime-=step
  if(j.arrived&&!queue.length&&parkTime<=0&&!transfer){
   leave(j);if(suvState==='ready')mergeAt=.05
  }
 }
 if(transfer)return
 if(suvState==='back'){transferGuest(hasPlace('garage'),'home');return}
 if(queue.length){
  const {from,to}=queue[0]
  if(from)transferGuest(hasPlace(from),destination())
  else{
   const indoor=villaGuests.filter(u=>u.place==='home').sort((a,b)=>a.wait-b.wait)
   const replacement=indoor[0]||hasPlace('bed1')||hasPlace('bed0')
   if(!replacement)return
   transferGuest(replacement,to)
  }
  queue.shift()
  return
 }
 const rested=villaGuests.find(u=>beds.includes(u.place)&&u.wait<=0)
 if(rested){transferGuest(rested,choose(['home',...vacant(pools)]));return}
 const free=vacant(pools),chairs=vacant(beds)
 const guest=villaGuests.find(u=>u.place==='home'&&u.wait<=0)
 if(guest&&(free.length||chairs.length))transferGuest(guest,choose(free.length?[...free,...free,...chairs]:chairs))
}
function villaScene(list){
 const [x,z,a]=ring.at(stop+ring.length*carTrip.pos),c=Math.cos(a),s=Math.sin(a)
 // Both vehicles use the same road speed, separated by almost half a lap.
 const u=suvProgress
 const d=u<.42?approach*cruise(u/.42,.18):u<1.42?approach+ring.length*(u-.42):approach*(1-cruise((u-1.42)/.42,.18))
 const [X,Z,A]=lanePose(d)
 const h=.071+.064*(1-ease((Z-5.95)/.82))*(1-ease((Math.abs(X+3.75)-1.57)/.99))*ease((Z+4)/1.4)
 list.push([compact,x,z,.073,a],[suv,X,Z,h,A])
 pins=[[1,5.33,-2],[-1.28,1.84,.75],[x,1.1,z],[X,1.25,Z],[.84,.51,3.57],[4.62,1.39,3.72],[3.73,3.7,.6]]
 for(let j=0;j<15;j++){
  const height=.217+.148*j+shutterLevel*2.193
  if(height<2.42)list.push([shutter,-3.75,.642,height,0])
 }
 let house=false
 if(daylight>0){
  const m=transfer
  const flap=p=>!m?0:m.from===p?1-ease((m.t-.51)/.52):m.to===p?1-ease((m.span-m.t-.51)/.52):0
  for(let i=0;i<2;i++){
   const sign=i?1:-1,off=sign*.25,seat='car'+i,rider=hasPlace(seat)
   list.push([doorPanel,x+c*sign*.56-s*.313,z+s*sign*.56+c*.313,.07,a+sign*1.03*flap(seat)])
   if(rider)list.push([pose(rider.id,'drive'),x+off*c+.068*s,z+off*s-.068*c,.073,a])
  }
  const swing=flap('garage')
  if(swing>0)list.push([suvPanel,-3.09,-1.05,.14,1.12*swing])
  for(const {place,id,phase} of villaGuests){
   if(beds.includes(place))list.push([pose(id,'rest'),...paths[place][0],0])
   if(pools.includes(place)){
    const theta=tau*phase,sign=place==='pool0'?1:-1
    const px=1.33-Math.cos(theta)*sign*1.28,pz=paths[place][0][1]+Math.sin(theta)*.343
    const yaw=Math.atan2(-Math.sin(theta)*sign*1.28,Math.cos(theta)*.343)
    list.push([pose(id,'swim',Math.floor(time*7+id)%8),px,pz,.342,yaw])
    mark(4,px,pz,.49)
   }
  }
  if(m){
   const [U,V]=stroll(list,m.who.id,m.path,sat((m.t-.55)/(m.span-1.1)))
   house=Math.abs(U+1.29)<.57&&V<1.64
  }
 }
 list.push([villaDoor,house?-.32:-1.29,.737,0,0])
}
function instances(){
 const list=[[staticMesh,0,0,0,0]]
 if(jp)teaScene(list);else villaScene(list)
 return list
}
// Vary the opening tableau without charging the time-based stop interval.
if(motion&&Math.random()<.65){
 const angle=yaw
 for(let n=Math.floor(rand(15,400));n>0;n--)advance(.2)
 yaw=angle;activeSeconds=0
 for(const j of journeys)j.started=0
}
let gl=null,ctx=null,prog=null,uniforms={},buffers=new Map();
try{gl=C.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});if(gl){const compile=(type,src)=>{let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};prog=gl.createProgram();gl.attachShader(prog,compile(gl.VERTEX_SHADER,'attribute vec3 p,n,k;uniform vec2 cam,fit,shift,rot;uniform vec3 target;uniform float elev,level;varying vec3 col,world,base;void main(){vec3 a=vec3(p.x*rot.x-p.z*rot.y,p.y,p.x*rot.y+p.z*rot.x)+vec3(shift.x,elev,shift.y);vec3 nn=vec3(n.x*rot.x-n.z*rot.y,n.y,n.x*rot.y+n.z*rot.x);world=a;a-=target;float u=a.x*cam.x-a.z*cam.y,v=a.x*cam.y+a.z*cam.x;float sy=(a.y-1.35)*cos(level)-v*sin(level);float depth=v*cos(level)+(a.y-1.35)*sin(level);gl_Position=vec4(u*fit.x,sy*fit.y,-depth/35.,1.);base=k;col=k*(.58+.45*max(0.,dot(nn,normalize(vec3(-.45,.85,.65))))); }'));gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,`precision highp float;
varying vec3 col,world,base;
uniform vec3 tint;
uniform float lit,clock,ryokan;
void main(){
 vec2 p=world.xz;
 float grain=fract(sin(dot(floor((p+world.y*vec2(.41,.88))*36.),vec2(12.9898,78.233)))*43758.54);
 vec3 c=col*tint*(.93+.11*grain);
 if(world.y<.27){
   vec2 d=abs(p-vec2(0.,-1.6))-vec2(4.35,2.65);
   c*=.68+.32*smoothstep(-.08,.86,max(d.x,d.y));
   vec2 lamps=ryokan>.5?vec2(abs(p.x+.23)-.88,p.y-4.25):vec2(abs(p.x-1.69)-3.90,abs(p.y-3.745)-1.745);
   c+=vec3(.69,.43,.19)*lit*(1.-smoothstep(0.,1.54,length(lamps)));
 }
 if(distance(base,vec3(1.,.855,.455))<.009){
   float band=sin(world.x*3.7+world.z*1.8+world.y*4.3)*.04;
   c=mix(vec3(.16,.32,.41)+.049*grain+band+.063*fract(world.y*.41),vec3(1.,.71,.31)+.12*grain+band,lit);
 }
 if(distance(base,vec3(.957,.843,.635))<.008)
   c=mix(c,vec3(1.,.65,.25)+.11*grain,lit);
 if(distance(base,vec3(.137,.624,.757))<.009){
   float wave=sin(p.x*8.+clock*1.7+2.*sin(4.*p.y+clock))+.73*sin(p.y*11.-clock*2.2+.8*sin(p.x*7.+clock*1.5));
   vec2 grid=fract(p*3.+.04*wave);
   float edge=step(.966,max(grid.x,grid.y));
   c=mix(vec3(.018,.41,.51),vec3(.19,.79,.86),.54+.19*wave)+.082*edge+.35*smoothstep(1.41,1.75,wave);
   c*=mix(tint,vec3(.5,.96,1.),.56*lit);
   if(ryokan>.5)c*=vec3(.58,.81,.69);
 }
 gl_FragColor=vec4(c,1.);
}`));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);for(let k of ['target','cam','fit','shift','rot','elev','level','tint','lit','clock','ryokan'])uniforms[k]=gl.getUniformLocation(prog,k);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)}}
catch(e){gl=null;let nc=C.cloneNode();C.replaceWith(nc);C=nc}
if(!gl)ctx=C.getContext('2d',{willReadFrequently:true});
function draw(){if(!W||!H)return;scale=(garden?Math.min(W/(jp?9.32:11.16),H/(jp?6.75:7.29)):Math.min(W/25.01,H/Math.max(13.5,24.7*Math.sin(pitch)+2.65*Math.cos(pitch))))*zoom;let tint=[[1,1,1],[1,.83,.64],[.42,.54,.73]][light],list=instances();
if(gl){gl.uniform3fv(uniforms.target,garden?detail:[0,0,0]);gl.viewport(0,0,C.width,C.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(uniforms.cam,Math.cos(yaw),Math.sin(yaw));gl.uniform2f(uniforms.fit,2*scale/W,2*scale/H);gl.uniform1f(uniforms.level,pitch);gl.uniform3fv(uniforms.tint,tint);gl.uniform1f(uniforms.clock,time);gl.uniform1f(uniforms.ryokan,jp?1:0);gl.uniform1f(uniforms.lit,light&&lamps?1:0);for(let [m,x,z,y,r] of list){let b=buffers.get(m);if(!b){let data=[];for(let f of m)for(let p of [f.a,f.b,f.c])data.push(...p,...f.n,...f.k);b={buf:gl.createBuffer(),n:data.length/9};gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);buffers.set(m,b)}gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);for(let [i,n] of ['p','n','k'].entries()){let loc=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,i*12)}gl.uniform2f(uniforms.shift,x,z);gl.uniform2f(uniforms.rot,Math.cos(r),Math.sin(r));gl.uniform1f(uniforms.elev,y);gl.drawArrays(gl.TRIANGLES,0,b.n)}}
// Keep full depth occlusion on phones where WebGL is unavailable.
// Rasterize directly into a capped colour/depth buffer instead of thousands of canvas paths.
else if(ctx){
 const w=C.width,h=C.height,d=w/W,sc=scale*d
 const pixels=ctx.createImageData(w,h)
 const rgba=new Uint32Array(pixels.data.buffer),depth=new Float32Array(w*h).fill(-Infinity)
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
 const sun=unit([-.45,.85,.65])
 for(let [m,x,z,y,r] of list){
  let c=Math.cos(r),s=Math.sin(r),a=c*cy-s*sy,b=s*cy+c*sy
  if(garden){x-=detail[0];z-=detail[2];y-=detail[1]}
  let u=x*cy-z*sy,v=x*sy+z*cy
  const cache=new Map()
  const pos=p=>{
   let hit=cache.get(p);if(hit)return hit
   let z0=v+b*p[0]+a*p[2],y0=y+p[1]-1.35
   let pt=[w*.5+sc*(u+a*p[0]-b*p[2]),h*.5-sc*(y0*cp-z0*sp),z0*cp+y0*sp]
   cache.set(p,pt);return pt
  }
  for(const f of m){
   const A=pos(f.a),B=pos(f.b),D=pos(f.c)
   let ax=A[0],ay=A[1],bx=B[0]-ax,by=B[1]-ay,dx=D[0]-ax,dy=D[1]-ay
   let det=bx*dy-by*dx
   if(Math.abs(det)<.01)continue
   let left=Math.max(0,Math.ceil(Math.min(ax,B[0],D[0]))),right=Math.min(w-1,Math.floor(Math.max(ax,B[0],D[0])))
   let top=Math.max(0,Math.ceil(Math.min(ay,B[1],D[1]))),bottom=Math.min(h-1,Math.floor(Math.max(ay,B[1],D[1])))
   if(left>right||top>bottom)continue
   let factor=255*(.58+.45*Math.max(0,dot(f.n,sun)))
   const k=f.k
   let color=k[0]===1&&Math.abs(k[1]-.855)<.002?(light&&lamps?0xff55c4ff:0xff624f39):
   (Math.min(255,k[0]*factor*tint[0])|Math.min(255,k[1]*factor*tint[1])<<8|Math.min(255,k[2]*factor*tint[2])<<16|0xff000000)
   for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
    let l=((i-ax)*dy-(j-ay)*dx)/det,t=(bx*(j-ay)-by*(i-ax))/det
    if(l<0||t<0||l+t>1)continue
    let index=j*w+i,near=A[2]+l*(B[2]-A[2])+t*(D[2]-A[2])
    if(near>depth[index]){depth[index]=near;rgba[index]=color}
   }
  }
 }
 ctx.putImageData(pixels,0,0)
}
locate();dirty=false}
function wake(){if(!dead&&visible&&!document.hidden&&!host.hidden&&host.isConnected&&!raf)raf=requestAnimationFrame(frame)}
function frame(t){raf=0;if(dead||!host.isConnected||host.hidden||document.hidden||!visible){last=0;return}let step=gl?33:140;if(!last||t-last>=step||dirty){let dt=last?Math.min(.22,(t-last)/1000):0;last=t;if(motion&&!drag.size){advance(dt);
 daylight=Math.max(0,Math.min(1,daylight+(light===2?-1:1)*dt/5))}draw()}if(motion&&!drag.size)wake()}
function resize(){let b=jp?{width:C.clientWidth,height:C.clientHeight}:C.getBoundingClientRect();if(!b.width||!b.height)return;W=b.width;H=b.height;let d=gl?Math.min(devicePixelRatio||1,1.5):Math.min(1.2,730/Math.max(W,H));C.width=Math.round(W*d);C.height=Math.round(H*d);dirty=true;wake()}
function sync(){
 if(!motion){daylight=light===2?0:1;}
 ctrl('garden').textContent=garden?T('全景','Home','ទិដ្ឋភាព'):jp?T('茶席','Tea','តែ'):T('泳池','Pool','អាង');
 ctrl('garden').setAttribute('aria-pressed',String(garden));
 ctrl('direction').disabled=garden;ctrl('direction').style.opacity=garden?'.42':'1';
 ctrl('direction').textContent=direction===1?'↻':'↺';
 ctrl('direction').title=T('反向旋轉','Reverse orbit','ប្ដូរទិស');
 ctrl('light').setAttribute('aria-label',T('時段','Time of day','ពេលវេលា'));ctrl('lamp').title=T('夜間燈光','Night lights','ភ្លើងពេលយប់');
 ctrl('lamp').setAttribute('aria-pressed',String(lamps&&light!==0));
 ctrl('wide').title=T('放大檢視','Expand view','ពង្រីក');
 for(let n of ['direction','lamp','wide'])ctrl(n).setAttribute('aria-label',ctrl(n).title);
 ctrl('motion').textContent=motion?T('暫停','Pause','ផ្អាក'):T('播放','Play','លេង');ctrl('motion').setAttribute('aria-pressed',String(motion));ctrl('light').value=String(light);ctrl('zoom').textContent=Math.round(zoom*100)+'%';q('.view').style.background=[jp?'radial-gradient(ellipse,#fff2df,#b5ad98)':'radial-gradient(ellipse,#e4f4f2,#85afbd)','radial-gradient(ellipse,#ecbc86,#55435a)','radial-gradient(ellipse,#253e53,#070d17)'][light];saveHouse();dirty=true;wake()}
// Use only the space between this site's header and bottom dock.
const shell=q('.shell'), menu=q('.groups'), sub=q('.sub'), view=q('.view');
let layout=['top','bottom','ring','pin'].includes(saved.layout)?saved.layout:'bottom'
const picker=ctrl('layout')
picker.setAttribute('aria-label',T('選單位置','Menu position','ទីតាំងម៉ឺនុយ'))
for(const [id,...names] of [
 ['bottom','選單下方','Below','ខាងក្រោម'],['top','選單上方','Above','ខាងលើ'],
 ['ring','房屋周圍','Around','ជុំវិញ'],['pin','屋與人物','On scene','លើឆាក']
])picker.add(new Option(T(...names),id))
picker.value=layout
picker.onchange=()=>{layout=picker.value;sync();fit()}
const ns='http://www.w3.org/2000/svg'
const points=document.createElementNS(ns,'svg')
points.setAttribute('aria-hidden','true')
view.append(points)
const guides=groups.map(()=>{
 let l=document.createElementNS(ns,'line'),p=document.createElementNS(ns,'circle')
 p.setAttribute('r',3.5)
 points.append(l,p)
 return [l,p]
})
let held=false
menu.addEventListener('pointerdown',()=>{held=true})
for(const e of ['pointerup','pointercancel','pointerleave'])menu.addEventListener(e,()=>{held=false})
function locate(){
 const mode=shell.dataset.place
 if(focus>=0||held||!['pin','ring'].includes(mode)||!W||!H)return
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
 const [ox,oy,oz]=garden?detail:[0,0,0]
 if(points.style.visibility==='hidden')points.style.visibility=''
 const buttons=[...menu.children],placed=[],pad=6
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 const sizes=buttons.map(b=>[b.offsetWidth,b.offsetHeight])
 const blocked=(x,y,w,h)=>placed.some(([a,b,c,d])=>x<a+c+4&&x+w+4>a&&y<b+d+4&&y+h+4>b)
 const rim=buttons.length===7?[[.5,0],[0,0],[1,0],[0,.54],[1,.54],[0,1],[1,1]]:[[0,0],[1,0],[0,.52],[1,.52],[0,1],[1,1]]
 for(let i=0;i<buttons.length;i++){
  const [w,h]=sizes[i],[a,b]=rim[i]||[.5,1]
  const [xx,yy,zz]=pins[i]||[0,2,0]
  const X=xx-ox,Z=zz-oz
  const px=W/2+scale*(X*cy-Z*sy),py=H/2+scale*((X*sy+Z*cy)*sp-(yy-oy-1.35)*cp)
  let x=pad+(W-2*pad-w)*a,y=pad+(H-2*pad-h)*b
  if(mode==='pin'){
   // Label the nearest free area, leaving a short leader to the projected 3D point.
   let best=Infinity
   const dx=px-W/2,dy=py-H/2
   const stretch=Math.min(1,Math.max(0,(W/H-1)*.45))
   const oxLabel=dx*.22+Math.tanh(dx/38)*(18+stretch*68)
   const oyLabel=(Math.tanh((dy+2)/23)*(h*.5+17)+dy*.24)*(1-stretch*.4)
   const centerX=clamp(px-w/2+oxLabel,pad,W-w-pad),centerY=clamp(py-h/2+oyLabel,pad,H-h-pad)
   function consider(u,v){
    u=clamp(u,pad,W-w-pad);v=clamp(v,pad,H-h-pad)
    const cost=(u-centerX)**2+(v-centerY)**2
    if(cost<best&&!blocked(u,v,w,h)){x=u;y=v;best=cost}
   }
   consider(centerX,centerY)
   if(best>0){
    for(const [l,t,bw,bh] of placed){
     consider(centerX,t-h-6);consider(centerX,t+bh+6)
     consider(l-w-6,centerY);consider(l+bw+6,centerY)
    }
    if(best===Infinity)for(let v=pad;v<=H-h;v+=6)for(let u=pad;u<=W-w;u+=10)consider(u,v)
    if(best===Infinity){
     // A short screen or long translation can exhaust the free points.
     buttons.forEach((el,j)=>{
      const [rw,rh]=sizes[j],[rx,ry]=rim[j]||[.5,1]
      const u=pad+(W-2*pad-rw)*rx,v=pad+(H-2*pad-rh)*ry
      el.style.transform='translate('+Math.round(u)+'px,'+Math.round(v)+'px)'
     })
     points.style.visibility='hidden'
     return
    }
   }
   const [line,dot]=guides[i]
   const sx=clamp(px,3,W-3),sz=clamp(py,3,H-3)
   line.setAttribute('x1',sx);line.setAttribute('y1',sz)
   line.setAttribute('x2',x+w/2);line.setAttribute('y2',y+h/2)
   dot.setAttribute('cx',sx);dot.setAttribute('cy',sz)
  }
  placed.push([x,y,w,h])
  buttons[i].style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
 }
}

const tabs=host.parentElement.querySelector('.psjCosmicBar')
const version=tabs?.querySelector('.psj-cosmic-version')
const oldDisplay=version?.style.display
if(version)version.style.display='none'
let layoutId=0, pageNo=0, pageSize=6;
const viewport=window.visualViewport
const dock=document.querySelector('.mobile-nav')
const header=document.querySelector('header.topbar,header.top')
// On the HR phone home, reserve one row each for page tools and mode switching.
// Keep the original controls in the DOM so search, permissions and cloud status stay live.
function teaHeader(){
 if(!jp||!header||!tabs)return ()=>{}
 const style=document.createElement('style')
 const more=document.createElement('button')
 more.type='button'
 more.id='teaToolsToggle'
 more.className='btn sm'
 more.setAttribute('aria-controls','vrt-page-motion vrtRRBtn cloudBadge gsearch')
 style.textContent=`
 header.top #teaToolsToggle{display:none!important}
 @media screen and (max-width:860px),screen and (orientation:landscape) and (max-height:599px) and (pointer:coarse){
  html body #page.teaPage{padding:7px 10px 10px!important}
  html body #page.teaPage #vrtCosmic .psjCosmicBar{
    display:flex!important;flex-wrap:nowrap!important;gap:5px!important;
    align-items:stretch!important;margin:0 0 7px!important;max-width:100%
  }
  html body #page.teaPage #vrtCosmic .psjCosmicBar button[data-mode]{
   flex:1 1 auto!important;min-width:0!important;white-space:nowrap!important;
   padding:5px clamp(2px,1vw,7px)!important;min-height:36px!important;
   font-size:clamp(11px,3.35vw,14px)!important;line-height:1.25!important
  }
  html body header.top.teaTools #teaToolsToggle{
   display:inline-flex!important;align-items:center;justify-content:center;
   flex:none;white-space:nowrap!important;min-height:36px!important;
   margin:0!important;padding:4px 7px!important;font-size:12px!important;order:3
  }
  html body header.top.teaTools:not(.teaOpen){
   flex-wrap:nowrap!important;justify-content:space-between!important;
   gap:4px!important;padding:6px 10px!important
  }
  html body header.top.teaTools:not(.teaOpen)>:is(.search,.cloud-badge,.user-chip,#vrtRRBtn,#vrt-page-motion){display:none!important}
  html body header.top.teaTools:not(.teaOpen) #langSw{flex:none;white-space:nowrap}
  html body header.top.teaTools:not(.teaOpen) #langSw button{
   font-size:12px!important;min-height:33px!important;min-width:30px!important;padding:3px 5px!important
  }
  html body header.top.teaTools:not(.teaOpen) :is(#menuBtn,#piiBtn){
   margin:0!important;padding:3px!important;font-size:13px!important
  }
 }
 @media screen and (max-width:359px),screen and (max-height:359px) and (orientation:landscape) and (pointer:coarse){
   html body header.top.teaTools:not(.teaOpen)>#piiBtn{display:none!important}
   html body header.top.teaTools:not(.teaOpen){padding-inline:6px!important}
   html body #page.teaPage{padding-inline:6px!important}
 }
 `
 // The platform rotates the body independently of the physical viewport.
 let rotated=document.documentElement.classList.contains('vr-up')
 const rotation=new MutationObserver(()=>{
  const current=document.documentElement.classList.contains('vr-up')
  if(current!==rotated){rotated=current;schedule()}
 })
 rotation.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 const page=host.closest('#page')
 function show(on){
  header.classList.toggle('teaOpen',on)
  more.setAttribute('aria-expanded',String(on))
  more.textContent=on?T('收起','Less','បិទ'):T('更多','More','បន្ថែម')
  schedule()
 }
 const close=e=>{
  if(!header.classList.contains('teaOpen'))return
  if(e.type==='keydown'){
   if(e.key!=='Escape')return
   more.focus({preventScroll:true})
  }else if(header.contains(e.target))return
  show(false)
 }
 more.onclick=()=>show(!header.classList.contains('teaOpen'))
 page?.classList.add('teaPage')
 header.classList.add('teaTools')
 document.head.append(style)
 header.append(more)
 show(false)
 document.addEventListener('click',close)
 document.addEventListener('keydown',close)
 return ()=>{
  rotation.disconnect()
  document.removeEventListener('click',close)
  document.removeEventListener('keydown',close)
  header.classList.remove('teaTools','teaOpen')
  page?.classList.remove('teaPage')
  more.remove();style.remove()
 }
}
const restoreHeading=teaHeader()
function fit(){
 layoutId=0
 if(dead||!host.isConnected||host.hidden||!host.offsetWidth)return
 const wide=shell.classList.contains('wide')
 const upright=jp&&document.documentElement.classList.contains('vr-up')
 const vh=upright?document.body.clientHeight:(viewport?.height||innerHeight)
 let end=(viewport?.offsetTop||0)+vh-10
 if(!wide&&dock?.offsetHeight&&getComputedStyle(dock).position==='fixed')end=Math.min(end,dock.getBoundingClientRect().top-8)
 const start=wide?0:upright?(header?.offsetHeight||0)+(tabs?.offsetHeight||0)+14:Math.max(host.getBoundingClientRect().top,(header?.getBoundingClientRect().bottom||0)+(tabs?.offsetHeight||0)+6)
 const room=Math.max(150,Math.floor(end-start))
 const width=shell.clientWidth
 shell.classList.toggle('row',width>=580)
 const short=room<390
 shell.classList.toggle('short',short)
 shell.classList.toggle('tiny',room<245)
 const cols=width>=820||short&&width>=600?groups.length:width>=530?4:3
 const twoRows=groups.length===7&&cols<=4
 menu.style.gridTemplateColumns='repeat('+(twoRows?12:cols)+',minmax(0,1fr))'
 Array.from(menu.children).forEach((el,i)=>el.style.gridColumn=twoRows?(i<3?'span 4':'span 3'):'')
 const subCols=width>=640?4:width>=480?3:2
 const newSize=subCols*(room>=490?4:room>=375?3:room>=285?2:1)
 if(pageSize!==newSize){pageNo=Math.floor(pageNo*pageSize/newSize);pageSize=newSize;if(focus>=0)renderItems()}
 sub.style.setProperty('--cols',subCols)
 const bars=[...sh.querySelectorAll('.bar')].map(b=>b.offsetHeight);const controls=width>=580?Math.max(...bars):bars[0]+bars[1]
 const floating=focus<0&&(layout==="ring"||layout==="pin")&&room-controls>(width>560?122:182)&&width>=260
 const mode=floating?layout:layout==="top"?"top":"bottom"
 shell.dataset.place=mode
 const parent=floating?view:shell
 if(!floating)for(const b of menu.children)b.style.removeProperty("transform")
 if(menu.parentElement!==parent||mode!==menu.dataset.last){
  if(floating)view.append(menu)
  else if(mode==='top')view.before(menu)
  else view.after(menu)
  menu.dataset.last=mode
 }
 const nav=floating?0:(focus<0?menu:sub).offsetHeight
 const available=room-controls-nav-3-Math.ceil(parseFloat(getComputedStyle(shell).paddingTop)||0)
 view.style.height=Math.max(0,Math.min(wide?room:Math.max(320,Math.min(width*1.02,590)),available))+'px'
 dirty=true;wake()
}
function schedule(){if(!dead&&!layoutId)layoutId=requestAnimationFrame(fit)}
const sizes=new ResizeObserver(schedule)
for(const e of [tabs,dock,header,menu,sub,...sh.querySelectorAll('.bar')])if(e)sizes.observe(e)
window.addEventListener('resize',schedule)
viewport?.addEventListener('resize',schedule)
const shortName=g=>g.name.replace(/^[◈👥🛡📋🏭📦⚙📊]\uFE0F?\s*/u,'')
function button(text,click){
 const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=click;return el
}
function renderItems(){
 const g=groups[focus],pages=Math.ceil(g.items.length/pageSize)
 sub.replaceChildren()
 const row=document.createElement('div');row.className='pager'
 const back=button('‹ '+T('分類','Back','ថយ'),()=>{focus=-1;sub.hidden=true;menu.hidden=false;fit()})
 const label=document.createElement('strong');label.textContent=shortName(g)
 row.append(back,label)
 if(pages>1){
  const change=inc=>{pageNo=(pageNo+pages+inc)%pages;renderItems();fit()}
  const prev=button('‹',()=>change(-1)),next=button('›',()=>change(1))
  prev.title=T('上一頁','Previous','មុន');next.title=T('下一頁','Next','បន្ទាប់')
  row.append(prev,(pageNo+1)+'/'+pages,next)
 }
 sub.append(row)
 for(const it of g.items.slice(pageNo*pageSize,(pageNo+1)*pageSize)){
  sub.append(button(it.name,()=>{expand(false);open(g.id,it.k)}))
 }
}
groups.forEach((g,i)=>menu.append(button(shortName(g),()=>{
 focus=i;pageNo=0;menu.hidden=true;sub.hidden=false;renderItems();fit()
})))
fit()
function expand(value){
 q('.shell').classList.toggle('wide',value);
 ctrl('wide').textContent=value?'×':'⛶';
 if(value&&host.requestFullscreen)host.requestFullscreen().catch(()=>{});
 if(!value&&document.fullscreenElement===host)document.exitFullscreen().catch(()=>{});
 requestAnimationFrame(()=>{if(!dead){fit();resize()}})
}
const exitWide=()=>{if(!document.fullscreenElement&&!dead)expand(false)};
document.addEventListener('fullscreenchange',exitWide);
ctrl('wide').onclick=()=>expand(!q('.shell').classList.contains('wide'));
ctrl('garden').onclick=()=>{garden=!garden;zoom=1;yaw=garden?(jp?.27:-.22):.48;pitch=garden?(jp?.4:.74):.49;sync()};
ctrl('direction').onclick=()=>{direction*=-1;sync()};
ctrl('lamp').onclick=()=>{lamps=!lamps;if(light===0){light=2;lamps=true}sync()};
ctrl('motion').onclick=()=>{motion=!motion;last=0;sync()};ctrl('light').onchange=e=>{light=+e.target.value;sync()};ctrl('minus').onclick=()=>{zoom=Math.max(.65,zoom-.1);sync()};ctrl('plus').onclick=()=>{zoom=Math.min(2.65,zoom+.1);sync()};ctrl('reset').onclick=()=>{garden=false;zoom=1;yaw=.48;pitch=.49;sync()};

C.addEventListener('pointerdown',e=>{drag.set(e.pointerId,[e.clientX,e.clientY]);try{C.setPointerCapture(e.pointerId)}catch(_){}if(drag.size===2){let [a,b]=[...drag.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}wake()});C.addEventListener('pointermove',e=>{if(!drag.has(e.pointerId))return;let a=drag.get(e.pointerId);drag.set(e.pointerId,[e.clientX,e.clientY]);if(drag.size===2){let [u,v]=[...drag.values()],n=Math.hypot(u[0]-v[0],u[1]-v[1]);zoom=Math.max(.65,Math.min(2.65,zoom*n/Math.max(1,pinch)));pinch=n}else{yaw+=(e.clientX-a[0])*.009;pitch=Math.max(.25,Math.min(1.15,pitch+(e.clientY-a[1])*.006))}sync()});for(let e of ['pointerup','pointercancel','lostpointercapture'])C.addEventListener(e,x=>{drag.delete(x.pointerId);pinch=0;dirty=true;wake()});C.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.65,Math.min(2.65,zoom*Math.exp(-e.deltaY*.002)));sync()},{passive:false});
const ro=new ResizeObserver(resize);ro.observe(C);const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){dirty=true;wake()}else{cancelAnimationFrame(raf);raf=0;last=0}});io.observe(host);const vis=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0}else{dirty=true;wake()}};document.addEventListener('visibilitychange',vis);q('.note').textContent=T('拖曳旋轉、雙指縮放；點分類再進入原分頁。','Drag to orbit, pinch to zoom; select a group and open a page.','អូសដើម្បីបង្វិល និងជ្រើសមុខងារ។');
sync();resize();
return {stop(){restoreHeading();if(version)version.style.display=oldDisplay;cancelAnimationFrame(layoutId);sizes.disconnect();window.removeEventListener('resize',schedule);viewport?.removeEventListener('resize',schedule);document.removeEventListener('fullscreenchange',exitWide);dead=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',vis);if(gl){for(let b of buffers.values())gl.deleteBuffer(b.buf);gl.deleteProgram(prog);gl.getExtension('WEBGL_lose_context')?.loseContext()}sh.replaceChildren()},resume(){last=0;dirty=true;fit();resize();wake()}};
}};
})();
(()=>{'use strict';const d=document,p=location.pathname.toLowerCase().split('/')[1],ga=p==='psjgas';if(!['psjgas','psjerp','psjhr'].includes(p)||window.VRTPsjAdminGraph)return;window.VRTPsjAdminGraph=true;const $=id=>d.getElementById(id),PREFKEY='psj_admin_cosmic_v2_'+p,get=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch(_){return f}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}},lang=()=>/^en/i.test(d.documentElement.lang)?'en':/^km/i.test(d.documentElement.lang)?'km':'zh',t=(z,e,k)=>lang()==='en'?e:lang()==='km'?(k||e):z,E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),nm=o=>o.name,pages=s=>s.items;
let SYS=[],status={},signature='',classic=!ga,root=null,host=null,queued=false,graphDirty=true;let houseMode=false,houseMount=null,houseSig='',houseLoad=null,houseTicket=0,housePending='',houseHost=null;const CAR=()=>SYS;
function groups(){let list=[],g;const nav=ga?d.querySelector('#ga-sidebar'):d.querySelector('#nav');if(!nav)return list;const icons=['◈','👥','🛡','📋','🏭','📦','⚙','📊'];for(const el of nav.querySelectorAll(ga?'.nav-caption,.nav-btn':'.nav-g,a[href^="#"]')){if(el.matches('.nav-caption,.nav-g')){g={id:'g'+list.length,name:el.textContent.trim(),icon:icons[list.length%icons.length],items:[]};list.push(g);continue}const k=ga?el.dataset.route:el.getAttribute('href')?.slice(1);if(!k||k==='dashboard'||k==='home'||(!ga&&k==='overview'))continue;if(!g){g={id:'g0',name:t('功能','Functions','មុខងារ'),icon:'◈',items:[]};list.push(g)}const label=(el.querySelector(ga?'span':'span:not(.ic):not(.ct):not(.bd)')||el).textContent.trim();if(label)g.items.push({k,name:label,ic:el.querySelector('.ic')?.textContent.trim()||'✦'});}return list.filter(x=>x.items.length)}
function open(id,k){if(!k)return;const nav=ga?d.querySelector('#ga-sidebar'):d.querySelector('#nav');const el=[...(nav?.querySelectorAll(ga?'[data-route]':'a[href^="#"]')||[])].find(x=>(ga?x.dataset.route:x.getAttribute('href')?.slice(1))===k);if(el){el.click();if(!ga&&location.hash==='#dashboard')location.hash=k;}else location.hash=k;}
function stopHouse(){houseTicket++;houseMount?.stop();houseMount=null;houseSig='';housePending='';houseHost=null;}
function loadHouse(){
 if(window.VRTPsjHouse)return Promise.resolve(window.VRTPsjHouse);
 if(!houseLoad)houseLoad=new Promise((resolve,reject)=>{let sc=d.createElement('script');sc.src='https://saintdou-weng.github.io/PSJERP/house-nav-v1.js?v=20261210.2';sc.onload=()=>window.VRTPsjHouse?resolve(window.VRTPsjHouse):reject(Error('House module unavailable'));sc.onerror=()=>{sc.remove();reject(Error('House module unavailable'))};d.head.append(sc)}).catch(e=>{houseLoad=null;throw e});
 return houseLoad;
}
function mountHouse(){
 const h=$('psjHouseHome');if(!h||h.hidden)return;
 let sig=signature+'|'+lang();
 if(houseHost===h&&((houseMount&&houseSig===sig)||housePending===sig))return;
 stopHouse();houseHost=h;housePending=sig;let ticket=houseTicket;h.textContent=t('載入房屋模型…','Loading house model…','កំពុងផ្ទុក');
 loadHouse().then(api=>{if(ticket!==houseTicket||!houseMode||!h.isConnected||h.hidden)return;h.textContent='';houseMount=api.mount(h,SYS,open,p,t);houseSig=sig;housePending='';}).catch(e=>{if(ticket!==houseTicket||!h.isConnected)return;housePending='';h.textContent=t('房屋載入失敗，請切換選單後重試。','House unavailable. Switch menus and try again.','មិនអាចផ្ទុកបាន');console.warn(e);});
}
function showCards(on,house=false){
 classic=on;houseMode=house;saveHome();if(!root?.isConnected)return;
 const graph=$('osGraphHome'),h=$('psjHouseHome');graph.hidden=on||house;h.hidden=!house;
 for(const button of root.querySelectorAll('[data-mode]'))button.setAttribute('aria-pressed',String(button.dataset.mode===(house?'house':on?'cards':'graph')));
 const content=$('ga-content');
 if(ga)content?.classList.remove('psjCosmicHidden');
 else for(const child of root.parentElement.children)if(child!==root)child.classList.toggle('psjCosmicHidden',!on);
 if(on||house)window.VRTMenuFullscreen?.exit();
 if(house){flowDispose?.();flowDispose=null;if(graph.childNodes.length){graph.replaceChildren();graphDirty=true;}mountHouse();}
 else{if(houseMount||housePending||houseHost)stopHouse();if(!on&&graphDirty){osGraphRender();graphDirty=false;}}
}
function homeRoute(hash){return !hash||hash===(ga?'#home':'#dashboard');}
/* 記住最後選的首頁選單（卡片／動態／3D 房屋），每個平台各記各的（Paul 2026-12-19） */
const HOMEKEY='psj_cosmic_home_v1_'+p;
function savedHome(){let v='';try{v=localStorage.getItem(HOMEKEY)||''}catch(_){}return v==='cards'?[true,false]:v==='graph'?[false,false]:v==='house'?[false,true]:[!ga,false]}
function saveHome(){try{localStorage.setItem(HOMEKEY,houseMode?'house':classic?'cards':'graph')}catch(_){}}
[classic,houseMode]=savedHome();
function resetMode(){[classic,houseMode]=savedHome();stopHouse();osSettingsOpen=false;}
function refresh(){
 if(!homeRoute(location.hash)){
  resetMode();
  d.querySelectorAll('.psjCosmicHidden').forEach(el=>el.classList.remove('psjCosmicHidden'));
  if(root?.isConnected){flowDispose?.();flowDispose=null;window.VRTMenuFullscreen?.exit();root.remove();}
  return;
 }
 const content=ga?$('ga-content'):$('page');if(!content)return;
 const list=groups();if(!list.length)return;
 const sig=JSON.stringify(list);
 if(sig!==signature){graphDirty=true;osGraphFocus='';SYS=list;signature=sig;}
 if(root&&!root.isConnected&&houseMode&&houseMount&&houseSig===signature+'|'+lang()&&!$('vrtCosmic')){
  if(ga)content.before(root);else content.prepend(root);
  houseMount.resume();
 }
 if(!root?.isConnected){
  stopHouse();root=d.createElement('div');root.id='vrtCosmic';root.dataset.version=p==='psjerp'?'PSJ-COSMIC-20261230.flow4':'PSJ-COSMIC-20261210.2';
  root.innerHTML='<div class="psjCosmicBar"><button type="button" data-mode="cards" aria-pressed="true"></button><button type="button" data-mode="graph" aria-pressed="false"></button><button type="button" data-mode="house" aria-pressed="false"></button><small class="psj-cosmic-version">v20261210.2</small></div><section id="osGraphHome" hidden></section><section id="psjHouseHome" hidden></section>';
  if(ga)content.before(root);else content.prepend(root);
  root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>showCards(b.dataset.mode==='cards',b.dataset.mode==='house'));
  graphDirty=true;osGraphFocus='';
 }
 if(root.lang!==lang()){
  root.lang=lang();if(p==='psjerp')root.querySelector('.psj-cosmic-version').textContent='v20261230.4';
  root.querySelector('[data-mode="cards"]').textContent='▦ '+t('卡片選單','Card menu','កាត');
  root.querySelector('[data-mode="graph"]').textContent='◈ '+(p==='psjerp'?t('3D 流程選單','3D workflow','លំហូរ 3D'):t('動態選單','Dynamic menu','បណ្តាញ'));root.querySelector('[data-mode="house"]').textContent='⌂ '+t('3D 房屋','3D House','ផ្ទះ 3D');
 }
 showCards(classic,houseMode);
}
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}

const style=d.createElement('style');style.textContent="#osGraphHome{color:#e5eaf0;background:radial-gradient(ellipse at 70% 40%,#191319 0%,#0c1016 48%,#080b10 100%);border:1px solid #34303a;border-radius:15px;padding:12px;overflow:hidden;touch-action:pan-y}\n#osGraphHome[hidden],#osClassicHome[hidden]{display:none!important}\n.osModeBar{display:flex;align-items:center;gap:6px;margin:0 0 12px;flex-wrap:wrap}\n.osModeBar button{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:7px 12px;font-weight:700;font-size:13px}\n.osModeBar button[aria-pressed=\"true\"]{color:#fff;background:#303b50;border-color:#303b50}\n.osModeBar small{color:var(--mut);margin-left:auto}\n.osGraphHeader{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;border-bottom:1px solid #34303a;padding:4px 2px 12px}\n.osGraphHeader b{font-size:16px;letter-spacing:.04em;color:#fff}.osGraphHeader small{display:block;color:#98a5b8;font-size:11px}\n.osGraphStats{display:flex;gap:8px;flex-wrap:wrap}.osGraphStats span{border:1px solid #40333a;padding:5px 9px;border-radius:5px;font-size:11px;color:#aeb8c6}.osGraphStats strong{display:block;color:#fff;font-size:20px;line-height:1.1}\n.osGraphBody{display:grid;grid-template-columns:minmax(125px,24%) minmax(0,1fr);gap:10px;margin-top:12px}\n.osGraphSide{border:1px solid #282e39;border-radius:8px;padding:8px;min-width:0}.osGraphSide h3{font-size:11px;color:#a6b0bf;letter-spacing:.06em;margin:2px 0 8px}.osGraphSide button{width:100%;display:flex;align-items:center;gap:7px;text-align:left;color:#e4e9f2;background:#141820;border:1px solid #2b3039;border-radius:5px;padding:9px 7px;margin:5px 0;font-size:12px;overflow-wrap:anywhere}.osGraphSide button[aria-pressed=true]{border-color:#e27c7c;background:#38202a}.osGraphSide .dot{flex:none}.osGraphSide small{color:#a5afbf;font-size:11px;display:block}\n.osGraphCanvas{min-width:0;position:relative;border:1px solid #292b34;border-radius:8px;background:radial-gradient(ellipse at center,#2a1a23 0%,transparent 65%),#090d13;overflow:hidden}\n.osGraphCanvas svg{display:block;width:100%;height:auto;max-height:68vh;min-height:240px;touch-action:pan-y}\n.osGraphCanvas .osEdge{stroke:#a7abb8;stroke-width:.65;opacity:.25;fill:none}.osGraphCanvas .osFlow{stroke:#f3a3a3;stroke-width:1.15;opacity:.7;fill:none;stroke-dasharray:3 50;animation:osNetFlow 6s linear infinite}.osGraphCanvas .osNode{cursor:pointer;outline:none}.osGraphCanvas .osNode rect,.osGraphCanvas .osNode polygon{stroke:#f0b2b2;stroke-width:1.1;fill:#3b1e29}.osGraphCanvas .osNode:hover rect,.osGraphCanvas .osNode:focus rect,.osGraphCanvas .osNode:hover polygon,.osGraphCanvas .osNode:focus polygon{stroke:#fff;stroke-width:2;fill:#7d3b46}.osGraphCanvas .osNode text{fill:#f2f5fb;paint-order:stroke;stroke:#0a0c12;stroke-width:3;stroke-linejoin:round;pointer-events:none;font-size:12px}.osGraphCanvas .osHub rect{fill:#39252e;stroke:#fff}.osGraphCanvas .osHub text{font-size:14px;font-weight:700}.osGraphCanvas .osParticle{fill:#ffc4bc;opacity:.42;animation:osNetPulse 4s ease-in-out infinite alternate;pointer-events:none}.osGraphCanvas .osWire{fill:none;stroke:#e5b2b4;stroke-width:.45;opacity:.22}\n@keyframes osNetFlow{to{stroke-dashoffset:-106}}@keyframes osNetPulse{to{opacity:.1}}\n#osGraphHome.osPaused .osFlow,#osGraphHome.osPaused .osParticle{animation-play-state:paused}\n.osGraphFoot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;color:#a5afbf;font-size:11px;margin-top:9px}\n.osGraphLinks{display:flex;gap:5px;flex-wrap:wrap;max-height:180px;overflow:auto;margin-top:10px}.osGraphLinks button{border:1px solid #40333a;background:#151922;color:#e2e8f0;border-radius:5px;font-size:12px;padding:6px 9px;text-align:left}\n@media(max-width:600px){.osGraphBody{grid-template-columns:1fr}.osGraphSide{display:flex;gap:5px;overflow-x:auto;align-items:center;padding:5px}.osGraphSide h3,.osGraphSide small{display:none}.osGraphSide button{width:auto;flex:none;margin:0;white-space:nowrap}.osGraphCanvas svg{max-height:none;min-height:0}.osModeBar small{display:none}}\n@media(prefers-reduced-motion:reduce){#osGraphHome .osFlow,#osGraphHome .osParticle{animation:none!important}}\n\n\n/* Nebula homepage 20261205.5 */\n#osGraphHome{--os-glow:#f7a5aa;--os-silk:#ffe4e4;--os-speed:34s;--os-direction:normal;--os-scale:1.333;padding:8px;background:radial-gradient(ellipse,#281b2b,#090c14 73%)}\n.osGraphHeader{padding:4px 4px 7px;gap:5px}.osGraphHeader b{font-size:13px}.osGraphHeader small{display:none}.osGraphStats{gap:5px}.osGraphStats span{padding:3px 6px;font-size:10px}.osGraphStats strong{font-size:14px;display:inline;margin-right:3px}\n.osGraphBody{display:flex;flex-direction:column;gap:6px;margin-top:6px}.osGraphSide{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;overflow:visible;padding:5px}.osGraphSide h3,.osGraphSide small{display:none}.osGraphSide button{width:100%;margin:0;min-width:0;font-size:12px;white-space:normal;padding:6px;min-height:32px}\n.osGraphCanvas{background:radial-gradient(ellipse,#251525,#0a0c15 72%);min-height:0;overflow:hidden}.osGraphCanvas svg{width:100%;height:clamp(400px,72svh,950px);max-height:none;min-height:0;display:block}\n.osGraphCanvas .osEdge{stroke:var(--os-silk);opacity:.21;stroke-width:.7}.osGraphCanvas .osFlow{stroke:var(--os-glow);opacity:.9}.osGraphCanvas .osParticle{fill:var(--os-glow)}.osGraphCanvas .osWire{stroke:var(--os-silk);opacity:.28}\n.osNebula{transform-origin:420px 350px;animation:osOrbit var(--os-speed) linear infinite;animation-direction:var(--os-direction);pointer-events:none}.osNebula path{stroke:var(--os-silk);fill:none;stroke-width:.7;opacity:.23}.osNebula circle{fill:var(--os-glow);animation:osNebulaPulse 5s ease-in-out infinite alternate}\n.osNode .osNodeVisual{transform-box:fill-box;transform-origin:center;animation:osNodeBreathe 6s ease-in-out infinite;animation-delay:var(--delay,0s)}.osNode:focus .osNodeVisual,.osNode:hover .osNodeVisual,.osNode.osSelected .osNodeVisual{animation:none;transform:scale(var(--os-scale));filter:brightness(1.65)}\n@keyframes osOrbit{to{transform:rotate(360deg)}}@keyframes osNebulaPulse{to{opacity:.14}}@keyframes osNodeBreathe{0%,100%{transform:scale(1)}45%{transform:scale(var(--os-scale))}70%{transform:scale(.9)}}\n#osGraphHome.osPaused .osNebula,#osGraphHome.osPaused .osNodeVisual,#osGraphHome.osPaused .osNebula circle{animation-play-state:paused}\n#osGraphHome[data-motion=\"off\"] .osNebula,#osGraphHome[data-motion=\"off\"] .osNodeVisual,#osGraphHome[data-motion=\"off\"] .osParticle,#osGraphHome[data-motion=\"off\"] .osFlow,#osGraphHome[data-motion=\"off\"] .osNebula circle{animation:none}\n.osGraphOpts{display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin:6px 0}.osGraphOpts select,.osModeBar select{font:600 11px system-ui!important;background:#1c2638!important;color:#eaf2ff!important;border:1px solid #657087!important;border-radius:6px!important;padding:5px 7px!important;min-height:30px;box-shadow:none!important}.osGraphOpts label{font-size:10px;color:#aeb8c8}\n#osClassicHome{margin-bottom:8px}.osGraphFoot{margin-top:4px}.osGraphFoot span{font-size:10px}\n@media(max-width:600px){.osGraphCanvas svg{height:clamp(410px,70svh,760px)}.osGraphCanvas .osNode text{font-size:15px}.osGraphCanvas .osHub text{font-size:17px}.osModeBar{margin-bottom:6px}.osGraphHeader b{font-size:12px}}\n@media(prefers-reduced-motion:reduce){#osGraphHome .osNebula,#osGraphHome .osNodeVisual,#osGraphHome .osNebula circle{animation:none!important}}\n\n\n/* 20261205.6 compact portrait network */\n#osGraphHome .osGraphSide{display:none!important}\n#osGraphHome .osGraphHeader{padding:2px 3px 4px;border:0;flex-wrap:nowrap}\n#osGraphHome .osGraphHeader>div:first-child{display:none}\n#osGraphHome .osGraphStats{font-size:10px;gap:4px}\n#osGraphHome .osGraphStats span{padding:2px 5px;border:0}\n#osGraphHome .osGraphBody{margin:0;gap:0}\n#osGraphHome .osGraphCanvas{border:0;background:radial-gradient(ellipse,#231624,#080b13 76%)}\n#osGraphHome .osGraphCanvas svg{width:100%!important;height:auto!important;max-height:78svh!important;min-height:0!important;aspect-ratio:auto}\n#osGraphHome .osNode{pointer-events:all;touch-action:manipulation;cursor:pointer}\n#osGraphHome .osNodeHit{fill:transparent;stroke:none;pointer-events:all}\n#osGraphHome .osNodeVisual{pointer-events:none}\n#osGraphHome .osNebula{transform-origin:340px 425px}\n#osGraphHome .osNode text{font-size:13px}\n#osGraphHome .osHub text{font-size:15px}\n#osGraphHome .osNodeVisual .osIcon{font-size:20px;stroke:none}\n#osGraphHome .osNodeVisual .osShape{stroke:var(--os-glow);stroke-width:1.4;fill:#35283e}\n#osGraphHome .osNodeVisual .osFacet{stroke:var(--os-silk);stroke-width:.6;fill:#745369}\n#osGraphHome .osGraphOpts{margin:3px 0}\n#osGraphHome .osGraphOpts[hidden]{display:none!important}\n.osModeBar{margin:2px 0 4px!important;gap:4px}\n.osModeBar button,.osModeBar select{padding:3px 7px!important;font-size:11px!important;min-height:26px!important}\n.osModeBar small{display:none!important}\n\n\n\n@media(max-width:600px){#osGraphHome{padding:5px!important}#osGraphHome .osGraphCanvas svg{max-height:77svh!important}#osGraphHome .osNode text{font-size:15px}#osGraphHome .osHub text{font-size:17px}}\n#osGraphHome .osGraphHeader{display:flex!important;justify-content:space-between}#osGraphHome .osGraphOpts{position:relative;z-index:2}#osGraphHome .osEdge{stroke-linecap:round}#osGraphHome .osTravel{pointer-events:none}#osGraphHome[data-motion=\"off\"] .osTravel{display:none}#osGraphHome .osGraphCanvas svg{max-height:76svh!important}#osGraphHome .osGraphLinks{max-height:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#osGraphHome .osGraphLinks button{min-height:36px}#osGraphHome .osNodeHit{r:30}#osGraphHome .osHub .osNodeHit{r:44}.osModeBar{overflow-x:auto;flex-wrap:nowrap!important}.osModeBar button{flex:none}#osGraphHome .osGraphFoot{white-space:normal}.osGraphCanvas{min-width:0;max-width:100%}\n\n.vrt-menu-fs-btn{display:inline-flex!important;align-items:center;justify-content:center;flex:none!important;width:32px!important;height:30px!important;min-width:32px!important;padding:3px!important;margin:0!important;border:1px solid #91a7bd!important;border-radius:7px!important;color:#eaf6ff!important;background:#203b55!important;cursor:pointer;position:relative!important;transform:none!important;box-shadow:none!important}\n.vrt-menu-fs-btn svg{width:19px!important;height:19px!important;max-height:none!important;display:block!important;pointer-events:none}\n.vrt-menu-fs-bar{display:flex;align-items:center;gap:4px;flex:none;margin-left:auto}\n.vrt-menu-mode{font:600 10px system-ui!important;max-width:88px;min-height:28px;color:#eaf6ff!important;background:#203b55!important;border:1px solid #91a7bd!important;border-radius:6px!important}\n.vfh .vfh-top{flex-wrap:wrap!important}.vfh .vfh-buttons{max-width:none!important;flex:0 1 auto;overflow:visible!important;flex-wrap:wrap!important}\n\n\n.vrt-menu-full .vfh-top,.vrt-menu-full .osGraphHeader{position:sticky!important;top:0;z-index:5;flex:none;background:#122437!important;padding:5px!important}\n.vrt-menu-full .vfh-curtain{flex:1;min-height:0;display:grid!important;grid-template-rows:1fr!important;opacity:1!important;pointer-events:auto!important}\n.vrt-menu-full .vfh-curtain-inner{height:100%;display:flex;flex-direction:column;justify-content:center;min-height:0}\n\n.vrt-menu-full .osGraphBody{flex:1;min-height:0;display:flex!important}\n.vrt-menu-full .osGraphCanvas{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}\n\n.vrt-menu-full .osGraphLinks{max-height:30dvh!important;overflow:auto!important;flex:none}\n.vrt-menu-full .osGraphFoot,.vrt-menu-full .vfh-note{flex:none}\n.vrt-menu-full .osGraphOpts{flex:none}\n.vfh .vrt-nebula-orbit{pointer-events:none;transform-box:view-box;transform-origin:center;animation:vrtMenuOrbit 48s linear infinite}\n.vfh .vrt-nebula-orbit:nth-of-type(2){animation-direction:reverse}\n.vfh[data-vfh-active=\"0\"] .vrt-nebula-orbit{animation-play-state:paused}\n.vfh[data-vrt-mode=\"nebula\"] .vfh-fiber{opacity:.26!important}\n.vfh[data-vrt-mode=\"nebula\"] .vfh-light{opacity:.6}\n@keyframes vrtMenuOrbit{to{transform:rotate(360deg)}}\n@media(prefers-reduced-motion:reduce){.vfh .vrt-nebula-orbit{animation:none!important}}\n\n\n#osGraphHome.vrt-menu-full .osGraphLinks,#osGraphHome.vrt-menu-full .osGraphFoot{display:none!important}\n#osGraphHome .osGraphHeader{flex-wrap:wrap!important;gap:4px!important}\n#osGraphHome .osGraphCanvas>svg{touch-action:none!important;user-select:none;-webkit-user-select:none}\n#osGraphHome .osNodeVisual{scale:var(--os-user-icon,1);transform-origin:center;transform-box:fill-box}\n#osGraphHome .osNode text:not(.osIcon){font-size:calc(14px * var(--os-user-icon,1))!important}\n#osGraphHome .osZoomBar{display:flex;gap:4px;align-items:center;flex-wrap:wrap;padding:4px 2px;flex:none}\n#osGraphHome .osZoomBar button,#osGraphHome .osZoomBar select,#osGraphHome .osBackMain{min-height:32px!important;padding:4px 8px!important;border:1px solid #8198ac!important;border-radius:7px;background:#20354c!important;color:#edf6ff!important;font:600 11px system-ui!important;flex:none!important;width:auto!important}\n#osGraphHome .osZoomBar output{color:#e7f1fb;font:600 11px system-ui;min-width:38px;text-align:center}\n#osGraphHome .osGraphOpts{flex-wrap:wrap}\n#osGraphHome .osGraphCanvas{overflow:hidden!important}\n\n\n#osGraphHome .osGraphCanvas{position:relative!important}\n#osGraphHome .osOrbitCanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}\n#osGraphHome .osGraphCanvas>svg{position:relative;z-index:1;touch-action:none!important}\n#osGraphHome[data-os-bio-canvas=\"1\"] .osGraphCanvas>svg :is(.osNebula,.osEdge,.osFlow,.osParticle,.osWire,.osTravel){visibility:hidden!important}\n#osGraphHome[data-os-view]:not([data-os-view=\"flat\"]) .osGraphCanvas>svg{cursor:grab}\n#osGraphHome[data-os-view]:not([data-os-view=\"flat\"]) .osGraphCanvas>svg:active{cursor:grabbing}\n#osGraphHome .osOrbitCanvas[hidden]{display:none!important}\n#osGraphHome .osViewHint{font:10px/1.4 system-ui;color:#b8cce0;flex:1;min-width:105px}\n#osGraphHome .osZoomBar .osViewMode{max-width:160px!important}\n\n\n#osGraphHome .osGraphHeader{position:relative;z-index:12;isolation:isolate}\n#osGraphHome .vrt-menu-fs-bar{position:relative;z-index:13;pointer-events:auto!important}\n#osGraphHome .vrt-menu-fs-bar button,#osGraphHome .osSettingsDone{min-height:34px!important;touch-action:manipulation!important;pointer-events:auto!important;white-space:nowrap}\n#osGraphHome .osSettingsDone{background:#294e6e!important;color:#fff!important;border:1px solid #87b4da!important;border-radius:7px!important;padding:5px 12px!important;font-weight:700}\n#osGraphHome .osGraphOpts[hidden]{display:none!important}#osGraphHome .osGraphOpts:not([hidden]){display:flex!important;max-height:36dvh;overflow:auto;align-content:flex-start}\n#osGraphHome .osGraphCanvas{isolation:isolate;z-index:0}\n#osGraphHome .osNode text:not(.osIcon){font-size:12px!important;stroke:#080b14!important;stroke-width:4px!important;fill:#fff!important;font-weight:650}\n#osGraphHome .osHub text:not(.osIcon){font-size:16px!important;font-weight:800}\n#osGraphHome .osGraphHeader .osBackMain{color:#fff!important}\n#osGraphHome[data-os-focused=\"1\"] .osBackMain{background:#315877!important;border-color:#a5d1f4!important}\n#osGraphHome.vrt-menu-full .osGraphLinks{display:none!important}\n\n#osGraphHome .osGraphOpts[hidden],#osClassicHome[hidden],#osGraphHome[hidden]{display:none!important}#osGraphHome .osGraphCanvas .osNodeVisual{scale:var(--os-user-icon,1)!important}#osGraphHome .osGraphCanvas .osHub .osNodeHit{r:calc(44px * var(--os-user-icon,1))}#osGraphHome .osGraphCanvas .osNodeHit{r:calc(30px * var(--os-user-icon,1))}\n#osGraphHome{margin:0 0 12px;color:#eef6ff;--line:#647da2;--card:#24334c;--mut:#b7c9df}#osGraphHome .osGraphCanvas{background:radial-gradient(ellipse at 25% 32%,#30285c99,transparent 50%),radial-gradient(ellipse at 80% 60%,#124a7199,transparent 55%),#070d20}#osGraphHome .osNodeVisual .osShape{fill:url(#psjCosmicStone);stroke:#c5ddf4}#osGraphHome .osNodeVisual .osFacet{fill:#385e92;opacity:.65}#osGraphHome .osGraphLinks{display:none!important}.psjCosmicBar{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.psjCosmicBar button{padding:6px 10px;border-radius:8px}.psjCosmicBar button[aria-pressed=true]{background:#28476b!important;color:#fff!important}.psjCosmicHidden{display:none!important}#vrtCosmic{margin:0}#vrtCosmic[hidden]{display:none!important}";style.textContent+="\n#vrtCosmic #osGraphHome,#vrtCosmic #osGraphHome .osGraphCanvas{background-color:#080d20!important;background-image:radial-gradient(ellipse at 24% 30%,#38316d88,transparent 50%),radial-gradient(ellipse at 79% 65%,#14568088,transparent 55%)!important;color:#e9f3ff!important}\n#vrtCosmic #osGraphHome .osNode,#vrtCosmic #osGraphHome .osNodeVisual,#vrtCosmic #osGraphHome .osNodeHit{background:none!important;background-image:none!important;box-shadow:none!important;border:0!important;text-shadow:none!important}\n#vrtCosmic #osGraphHome .osNode text{fill:#f3f7ff!important;stroke:#0a1022!important;text-shadow:none!important;filter:none!important}\n#vrtCosmic #osGraphHome .osNodeVisual .osIcon{stroke:none!important}\n#vrtCosmic #osGraphHome .osNodeHit{fill:transparent!important;stroke:none!important}\n#vrtCosmic #osGraphHome .osNodeVisual .osShape{fill:url(#psjCosmicStone)!important;stroke:#c5ddf4!important}\n#vrtCosmic #osGraphHome .osGraphHeader,#vrtCosmic #osGraphHome .osGraphOpts,#vrtCosmic #osGraphHome .osZoomBar{color:#eaf4ff!important;background:none!important;box-shadow:none!important}\n#vrtCosmic #osGraphHome :is(button,select),#vrtCosmic .psjCosmicBar button{color:#eaf4ff!important;background:#233955!important;background-image:linear-gradient(#466180,#1a2c45)!important;border:1px solid #8caac8!important;box-shadow:inset 0 1px 1px #ffffff60,0 2px 3px #0006!important;text-shadow:none!important}\n#vrtCosmic .psjCosmicBar button[aria-pressed=true]{background:#245b87!important}\n#vrtCosmic .psj-cosmic-version{font:10px system-ui;color:inherit;align-self:center;opacity:.65}\n";
style.textContent+="\n#vrtCosmic #osGraphHome[data-icon-depth=\"3d\"] .osNodeVisual{rotate:none;transform:perspective(180px) rotateX(var(--psj-rx,0deg)) rotateY(var(--psj-ry,0deg));animation:none!important;transform-origin:center;transform-box:fill-box}\n#vrtCosmic #osGraphHome[data-icon-depth=\"3d\"] .osNodeVisual .osShape{filter:drop-shadow(0px 3px 1px #091224) drop-shadow(0px 4px 3px #0008)}\n#vrtCosmic #osGraphHome[data-icon-depth=\"flat\"] .osNodeVisual .osShape{fill:#294567!important;filter:none}\n#vrtCosmic #osGraphHome .osCore .osNodeVisual .osShape{fill:url(#psjCosmicStone)!important;stroke:#c5ddf4}\n#vrtCosmic #osGraphHome[data-cosmic-mode=\"universe\"] .osGraphCanvas{background-image:radial-gradient(ellipse at 22% 22%,#182b4e88,transparent 52%),radial-gradient(ellipse at 82% 73%,#29265388,transparent 56%)!important}\n";d.head.append(style);
let osSettingsOpen=false,osGraphMode=true,osGraphFocus='',osGraphObserver=null,osCardTimer=0,osCardsOpen=false;let osPrefs={speed:'slow',palette:'ice',dir:'random',scale:'up',shape:'diamond',network:'nebula',density:'normal',lights:'normal',lightSize:'mixed',tentacle:'mixed',breath:'normal',drift:'normal',cloudColor:'random',iconDepth:p==='psjerp'?'3d':'flat',...get(PREFKEY,{})};
function osToggleSettings(force){const host=$('osGraphHome'),c=host?.querySelector('.osGraphOpts');osSettingsOpen=typeof force==='boolean'?force:!osSettingsOpen;if(c){c.hidden=!osSettingsOpen;c.style.setProperty('display',osSettingsOpen?'flex':'none','important');c.setAttribute('aria-hidden',String(!osSettingsOpen))}host?.querySelectorAll('[data-os-action="settings"]').forEach(b=>{b.setAttribute('aria-expanded',String(osSettingsOpen));b.textContent=osSettingsOpen?'✕ '+t('收合','Close','បិទ'):'⚙ '+t('設定','FX','កំណត់')});}
function osReturnMain(){osGraphFocus='';osToggleSettings(false);osGraphRender();}
if(!['nebula','universe','mixed'].includes(osPrefs.network))osPrefs.network='nebula';
/* PSJERP only — interactive 3D workflow navigation, 2026-12-30. */
let flowDispose=null;
function psjFlowRender(host,all){
 flowDispose?.();flowDispose=null;
 host.replaceChildren();host.dataset.osFocused='0';
 const mount=d.createElement('div');mount.className='psj-flow-host';mount.dataset.noswipe='1';host.dataset.noswipe='1';host.append(mount);
 const sh=mount.attachShadow({mode:'open'}), tr=t;
 const stages=[
  ['master','#407fd5','▤',tr('主檔建立','Master data','ទិន្នន័យមេ'),tr('款式・色號・SMV','Styles · SMV','ម៉ូត · SMV'),[['styles',tr('款式 SMV','Style & SMV','ម៉ូត SMV')]]],
  ['order','#477de6','▣',tr('接單','Order intake','ការបញ្ជាទិញ'),tr('PO・數量・交期','PO · Qty · Due date','PO · ចំនួន · កាលបរិច្ឆេទ'),[['ordercenter',tr('訂單中心','Order centre','មជ្ឈមណ្ឌលបញ្ជាទិញ')],['prodorders',tr('製單結案','Production orders','បញ្ជាផលិត')],['custrep',tr('客戶預估','Forecast','ការព្យាករណ៍')]]],
  ['bom','#538be7','▦',tr('BOM 用料','BOM materials','សម្ភារៈ BOM'),tr('主副料・損耗','Materials · Waste','សម្ភារៈ · កាកសំណល់'),[['bom','BOM']]],
  ['purchase','#16b3a3','▰',tr('採購','Purchasing','ទិញ'),tr('採購單・單價','PO · Unit price','បញ្ជាទិញ · តម្លៃ'),[['purchase',tr('採購','Purchase','ទិញ')],['pprice',tr('採購單價','Purchase prices','តម្លៃទិញ')]]],
  ['receive','#e6a331','▥',tr('進貨驗收','Receiving','ទទួលទំនិញ'),tr('驗收・退貨','Inspect · Returns','ត្រួតពិនិត្យ · ត្រឡប់'),[['receiving',tr('進貨驗收','Receiving','ទទួលទំនិញ')],['fabric',tr('布料／輔料','Fabric & accessories','ក្រណាត់')]]],
  ['stock','#e6a331','▤',tr('庫存領料','Stock & issue','ស្តុក និងបើកសម្ភារៈ'),tr('領料・調撥・盤點','Issue · Transfer','បើក · ផ្ទេរ'),[['materials',tr('材料庫存','Materials','សម្ភារៈ')],['issues',tr('領料','Material issue','បើកសម្ភារៈ')],['stockmove',tr('庫存異動','Stock movement','ចលនាស្តុក')]]],
  ['prod','#e45e64','▧',tr('生產','Production','ផលិតកម្ម'),tr('裁剪・車縫・品檢','Cut · Sew · QC','កាត់ · ដេរ · QC'),[['p-prodplan',tr('生產計劃','Production plan','ផែនការផលិត')],['p-sewing',tr('車縫生產','Sewing','ដេរ')],['p-qc',tr('品檢','Quality control','គុណភាព')]]],
  ['ship','#ee8250','▱',tr('入庫出貨','FG & shipping','ស្តុកសម្រេច · ដឹកជញ្ជូន'),tr('成品・裝櫃','FG · Container','ផលិតផល · កុងតឺន័រ'),[['finished-goods',tr('成品入庫','Finished goods','ផលិតផលសម្រេច')],['shipping',tr('出貨','Shipping','ដឹកជញ្ជូន')]]],
  ['cost','#a487ee','◈',tr('帳款成本','Finance & cost','គណនេយ្យ · ថ្លៃដើម'),tr('應收・應付・成本','AR · AP · Cost','AR · AP · ថ្លៃដើម'),[['invoices',tr('應收帳款','Receivables','ត្រូវទទួល')],['payables',tr('應付帳款','Payables','ត្រូវបង់')],['costing',tr('成本分析','Costing','ថ្លៃដើម')],['factory-cost',tr('製造費用','Factory costs','ថ្លៃរោងចក្រ')]]]
 ];
 const esc=E, getS=()=>{try{return JSON.parse(localStorage.getItem('psjerp_flow_3d_v1')||'{}')||{}}catch(_){return{}}};
 const pref=getS(), valid=new Set(stages.map(s=>s[0])), baseEdges=stages.slice(1).map((s,i)=>[stages[i][0],s[0]]);
 let edges=Array.isArray(pref.edges)?pref.edges.filter(e=>Array.isArray(e)&&e.length===2&&valid.has(e[0])&&valid.has(e[1])&&e[0]!==e[1]).slice(0,40):baseEdges;
 let layout=['snake','ring','grid','stream','octagon','custom'].includes(pref.layout)?pref.layout:'snake', custom=pref.custom&&typeof pref.custom==='object'?pref.custom:{}, fx=pref.fx!==false, rotate=pref.rotate===true, material=['metal','glass','ceramic'].includes(pref.material)?pref.material:'metal';
 let shape=['square','circle','hex','oct'].includes(pref.shape)?pref.shape:'square',size=Number.isFinite(pref.size)?Math.max(.65,Math.min(1.45,pref.size)):1,styles=pref.styles&&typeof pref.styles==='object'?pref.styles:{},sequence=Array.isArray(pref.sequence)&&pref.sequence.length===9&&new Set(pref.sequence).size===9&&pref.sequence.every(id=>valid.has(id))?pref.sequence:stages.map(s=>s[0]);
 let previewOpenedAt=0,orbitHoldUntil=0;
 let linkShape=['circle','square','hex','oct'].includes(pref.linkShape)?pref.linkShape:'circle',previewId=null;
 let segments=Array.isArray(pref.segments)?pref.segments.filter(v=>v&&v.a&&v.b).slice(0,100):null,joints=pref.joints&&typeof pref.joints==='object'?pref.joints:{},serial=Date.now(),activeSeg=-1,settings=false,lockedFit=0;
 let edit=false, connecting=false, picked=null, chosen=null,yaw=-.12,pitch=.23,zoom=1,panX=0,panY=0,dead=false,visible=true,raf=0,dirty=true,last=0,clock=0, W=0,H=0,DPR=1,positions={}, targets={}, presses={},mobile=false,drag=null,pointers=new Map(),tapped=false;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function save(){try{localStorage.setItem('psjerp_flow_3d_v1',JSON.stringify({layout,custom,edges,fx,rotate,material,shape,size,styles,sequence,segments,joints,linkShape}))}catch(_){}}
 sh.innerHTML=`<style>
 :host{display:block;min-width:0;color:#e8f4ff;font:14px/1.45 system-ui,-apple-system,sans-serif;color-scheme:dark}
 *{box-sizing:border-box}button,select{font:600 13px/1.3 system-ui,sans-serif;cursor:pointer;color:#e5f2ff;background:#14263c;border:1px solid #3d5b78;border-radius:8px;min-height:38px;padding:7px 10px}button:hover,select:hover{border-color:#80d6f9}button:active{transform:translateY(2px);box-shadow:inset 0 3px 6px #0007}button:focus-visible,select:focus-visible{outline:2px solid #a8efff;outline-offset:2px}button[aria-pressed=true]{background:#1c5c81;border-color:#7de5ff;color:#fff}button:disabled{opacity:.4;cursor:default}
 .work{overflow:hidden;border:1px solid #384b65;border-radius:12px;background:#091322;box-shadow:0 10px 30px #0003}
 .bar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:10px 12px;background:#111f34;border-bottom:1px solid #2b4057}.heading{flex:1 1 210px;min-width:0}.heading strong{font-size:16px;letter-spacing:.02em;color:#f0f7ff}.heading small{display:block;color:#9bb2cc;font-size:11px}.tools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:8px 12px;background:#0d1b2d;border-bottom:1px solid #2b4057}.tools output{font-variant-numeric:tabular-nums;min-width:39px;text-align:center;font-size:12px}
 .space{height:clamp(390px,42vw,590px);position:relative;background:#060e1f;overflow:hidden;touch-action:none;isolation:isolate}.space canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}.hits{position:absolute;inset:0;pointer-events:none}.hit{position:absolute;pointer-events:auto;touch-action:none;background:transparent!important;border:0!important;box-shadow:none!important;min-height:0;padding:0;border-radius:7px;transform:none!important;cursor:pointer}.hit:focus-visible{outline:2px solid #e8f8ff;outline-offset:1px}.hit span{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
 .tip{padding:8px 12px;color:#a8bfd6;background:#0d1a2c;font-size:12px;border-top:1px solid #2a4057}.detail{padding:11px 12px;background:#13253a;border-top:1px solid #3b526c}.detail[hidden],.hidden{display:none!important}.detailtop{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}.detailtop strong{flex:1;color:#fff}.detailtop small{color:#a4bad4}.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:6px}.links button{text-align:left;background:#223c56;overflow-wrap:anywhere;min-height:40px}.group{grid-column:1/-1;color:#b3cde5;font-size:12px;margin:6px 0 0}
 .editor{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:8px 12px;background:#1b3850;border-bottom:1px solid #3d5b78}.editor[hidden]{display:none!important}.editor select{max-width:100%;min-width:90px}.editor .status{flex:1 1 100%;font-size:12px;color:#c9f5ff}.editor label{font-size:12px;color:#d5e8fa}.editor input{width:90px;accent-color:#93dbff}.editor button[data-act=split]{border-color:#aa7777}.mode{background:#17334d!important}.bar button[data-act=browse]{border-color:#6fd5ff}.legend{display:flex;gap:12px;flex-wrap:wrap;padding:7px 12px;border-top:1px solid #203a53;color:#b9cadd;font-size:11px}.legend i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px}
 .compact button{flex:1;white-space:nowrap;padding:5px 6px}.quick button{flex:1;white-space:nowrap;padding:5px 6px}.quick{padding:5px 7px;gap:4px}.config{padding:7px}.handle{position:absolute;pointer-events:auto;touch-action:none;min-height:0;padding:0!important;width:27px;height:27px;margin:-13.5px 0 0 -13.5px;border:0;background:transparent!important;box-shadow:none!important;transform:none!important;z-index:5000}.handle:after{content:"";position:absolute;inset:8px;border:1.5px solid #c9f5ff;background:#1d607a;border-radius:50%;box-shadow:0 0 6px #58deff99}.handle[data-kind=joint]:after{inset:6px;background:#e9b64d;border-color:#fff3bb}.handle[data-kind=end]:after{inset:6px;background:#3fbcda;border:2px solid #d6ffff}.handle[data-kind=port]:after{inset:9px;background:#184c68}.handle:focus-visible{outline:2px solid white}.space .hits{z-index:2}.handle[data-shape=square]:after{border-radius:2px}.handle[data-shape=hex]:after{border-radius:0;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}.handle[data-shape=oct]:after{border-radius:0;clip-path:polygon(29% 0,71% 0,100% 29%,100% 71%,71% 100%,29% 100%,0 71%,0 29%)}.space .landmark{position:absolute;z-index:6000;display:block;pointer-events:none;min-height:0;padding:0!important;border:0!important;border-radius:0;background:transparent!important;box-shadow:none!important;transform:none!important;touch-action:manipulation;overflow:visible}.space .landmark[hidden]{display:none!important}.landmark .flow-character{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;transform-origin:50% 95%;filter:drop-shadow(0 3px 3px #0009) drop-shadow(0 0 6px #a5eaff80);animation:cartoon-pop .48s cubic-bezier(.18,.78,.28,1.12) both}.landmark:after{content:'';position:absolute;bottom:5%;left:24%;width:52%;height:7%;border-radius:50%;background:#94e7ff65;box-shadow:0 0 9px #75e7ffbd;z-index:-1;pointer-events:none}.landmark:focus-visible{outline:2px solid #baf5ff;outline-offset:3px}@keyframes cartoon-pop{0%{opacity:0;transform:translateY(27px) scale(.35)}68%{opacity:1;transform:translateY(-5px) scale(1.05)}100%{opacity:1;transform:translateY(0) scale(1)}}@media(prefers-reduced-motion:reduce){.landmark .flow-character{animation:none}}.wide{position:fixed;inset:0;z-index:2147483644;overflow:auto;border-radius:0}.wide .space{height:clamp(410px,66dvh,800px)}
 @media(max-width:670px){.space{height:clamp(500px,140vw,640px)}.bar,.tools{padding:7px;gap:5px}.heading{flex-basis:150px}.heading strong{font-size:14px}.bar button,.tools button,.tools select{padding:5px 7px;font-size:12px}.legend{gap:8px}.tip{font-size:11px}.wide .space{height:clamp(440px,65dvh,680px)}}
 </style><section class="work"><div class="bar"><div class="heading"><strong>${esc(tr('ERP 3D 作業流程','ERP 3D workflow','លំហូរការងារ ERP 3D'))}</strong><small>${esc(tr('9 階段 · '+all.reduce((n,g)=>n+g.items.length,0)+' 個現有功能入口','9 stages · '+all.reduce((n,g)=>n+g.items.length,0)+' current shortcuts','9 ដំណាក់កាល'))}</small></div><button data-act="all">${esc(tr('全部功能','All functions','មុខងារទាំងអស់'))}</button><button data-act="wide" aria-label="Fullscreen">⛶</button></div>
<div class="tools compact"><button data-act="browse">${esc(tr('進入分頁','Open pages','បើកទំព័រ'))}</button><button data-act="edit">${esc(tr('自由組裝','Build','ផ្គុំ'))}</button><button data-act="original">${esc(tr('還原原始','Restore','ស្តារឡើងវិញ'))}</button><button data-act="settings">${esc(tr('⚙ 設定','⚙ Settings','⚙ ការកំណត់'))}</button></div><div class="editor quick" hidden><button data-act="addpipe">${esc(tr('＋管節','+ Pipe','+ បំពង់'))}</button><button data-act="detach">${esc(tr('拆管','Detach','ដក'))}</button><button data-act="split">${esc(tr('全分離','Separate','ផ្តាច់'))}</button><button data-act="auto">${esc(tr('自動接','Auto','ស្វ័យប្រវត្តិ'))}</button></div><div class="editor config" hidden><select data-act="layout" aria-label="${esc(tr('流程排列','Flow layout','ប្លង់'))}"><option value="snake">${esc(tr('S 型流程','S-flow','រាង S'))}</option><option value="ring">${esc(tr('環形流程','Ring','រង្វង់'))}</option><option value="grid">${esc(tr('階梯流程','Grid','ក្រឡា'))}</option><option value="stream">${esc(tr('流線型','Streamline','រលក'))}</option><option value="octagon">${esc(tr('八角型','Octagon','ប្រាំបីជ្រុង'))}</option><option value="custom">${esc(tr('自訂排版','Custom','ផ្ទាល់ខ្លួន'))}</option></select><select data-act="material" aria-label="${esc(tr('模組材質','Module material','សម្ភារៈ'))}"><option value="metal">${esc(tr('金屬箱','Metal','លោហៈ'))}</option><option value="glass">${esc(tr('水晶箱','Glass','កញ្ចក់'))}</option><option value="ceramic">${esc(tr('陶瓷鍵','Ceramic','សេរ៉ាមិច'))}</option></select><select data-act="shape" aria-label="Shape"><option value="square">${esc(tr('方塊','Square','ការេ'))}</option><option value="circle">${esc(tr('圓形','Circle','រង្វង់'))}</option><option value="hex">${esc(tr('六角形','Hexagon','ប្រាំមួយជ្រុង'))}</option><option value="oct">${esc(tr('八角形','Octagon','ប្រាំបីជ្រុង'))}</option></select><label>${esc(tr('接頭造型','Connector shape','រាងតំណ'))} <select data-act="linkshape"><option value="circle">${esc(tr('圓形','Circle','រង្វង់'))}</option><option value="square">${esc(tr('方形','Square','ការេ'))}</option><option value="hex">${esc(tr('六角形','Hexagon','ប្រាំមួយជ្រុង'))}</option><option value="oct">${esc(tr('八角形','Octagon','ប្រាំបីជ្រុង'))}</option></select></label><select data-act="autotype" aria-label="Connection style"><option value="sequence">${esc(tr('依自訂順序','By custom order','តាមលំដាប់'))}</option><option value="near">${esc(tr('依位置接管','By proximity','តាមទីតាំង'))}</option><option value="shuffle">${esc(tr('隨機拼接','Shuffle connections','ចៃដន្យ'))}</option></select><button data-act="spin" aria-pressed="false">${esc(tr('自旋','Orbit','បង្វិល'))}</button><button data-act="fx" aria-pressed="true">FX</button><button data-act="minus" aria-label="Zoom out">−</button><output>100%</output><button data-act="plus" aria-label="Zoom in">+</button><button data-act="reset">${esc(tr('回正','Reset view','កំណត់ឡើងវិញ'))}</button><label>${esc(tr('模組大小','Block size','ទំហំប្លុក'))} <input type="range" data-act="size" min="65" max="145" value="100"></label><span data-size>100%</span><button data-act="deletepipe">${esc(tr('刪除選中管節','Delete pipe','លុបបំពង់'))}</button></div><div class="editor" data-editor="edit" hidden><select data-act="selected" aria-label="Module"></select><button data-act="earlier">← ${esc(tr('前移','Earlier','មុន'))}</button><button data-act="later">${esc(tr('後移','Later','ក្រោយ'))} →</button><select data-act="oneshape" aria-label="Selected shape"><option value="">${esc(tr('跟隨全體','Default shape','លំនាំដើម'))}</option><option value="square">${esc(tr('方塊','Square','ការេ'))}</option><option value="circle">${esc(tr('圓形','Circle','រង្វង់'))}</option><option value="hex">${esc(tr('六角形','Hexagon','ប្រាំមួយជ្រុង'))}</option><option value="oct">${esc(tr('八角形','Octagon','ប្រាំបីជ្រុង'))}</option></select><label>${esc(tr('個別尺寸','Block size','ទំហំ'))} <input type="range" data-act="onesize" min="65" max="145" value="100"></label><button data-act="clearstyle">${esc(tr('還原外型','Reset shape','កំណត់ឡើងវិញ'))}</button><span class="status" data-state="edit"></span></div>
 <div class="space" data-noswipe="1"><canvas aria-hidden="true"></canvas><div class="hits"></div><button type="button" class="landmark" hidden></button></div><div class="tip" role="status"></div><div class="legend"></div><section class="detail" hidden></section></section>`;
 const $q=s=>sh.querySelector(s), C=$q('canvas'), g=C.getContext('2d'), space=$q('.space'), hitLayer=$q('.hits'), detail=$q('.detail'), tip=$q('.tip'), work=$q('.work'), toolbar=$q('.tools');
 if(!g)throw Error('Canvas unavailable');
 const buttons={};for(const s of stages){let b=d.createElement('button');b.className='hit';b.type='button';b.dataset.node=s[0];b.setAttribute('aria-label',s[3]);let txt=d.createElement('span');txt.textContent=s[3];b.append(txt);hitLayer.append(b);buttons[s[0]]=b;b.addEventListener('click',e=>{e.stopPropagation();if(e.detail===0)activate(s[0])})}
 const legends=[['#477de6',tr('生管','Planning','ផែនការ')],['#16b3a3',tr('採購','Purchase','ទិញ')],['#e6a331',tr('倉庫','Warehouse','ឃ្លាំង')],['#e45e64',tr('生產','Production','ផលិត')],['#ee8250',tr('出貨','Shipping','ដឹកជញ្ជូន')],['#a487ee',tr('會計','Finance','គណនេយ្យ')]];
 $q('.legend').innerHTML=legends.map(([c,n])=>'<span><i style="background:'+c+'"></i>'+esc(n)+'</span>').join('');
 function setTip(v){tip.textContent=v|| (previewId?nameOf(previewId)+' · '+tr('再點同一按鈕進入分頁','Tap the same button again to open','ចុចម្តងទៀត'):edit?tr('拖箱子移位；拖藍色接頭接管、拉長或轉向；金色接頭可接下一節。','Drag blocks or blue sockets; gold joints connect segments.','អូសប្លុក និងបំពង់។'):tr('點模組預覽 · 再點進分頁 · 拖曳旋轉','Tap to preview · Tap again to open · Drag to orbit','ចុចមុខងារ · អូសបង្វិល · ពង្រីក'))}
 const navItems=all.flatMap(a=>a.items.map(it=>({...it,group:a.id})));
 function go(k){if(!k)return;if(work.classList.contains('wide'))wide(false);location.hash='#'+k;}
 function link(k,n){const b=d.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>go(k);return b}
 function panel(id){hidePreview();chosen=id;space.before(detail);detail.hidden=false;detail.replaceChildren();let hdr=d.createElement('div');hdr.className='detailtop';let title=d.createElement('strong');title.textContent=id==='all'?tr('現有功能入口','Current function shortcuts','មុខងារបច្ចុប្បន្ន'):stages.find(s=>s[0]===id)[3];let close=d.createElement('button');close.textContent='×';close.setAttribute('aria-label',tr('關閉','Close','បិទ'));close.onclick=()=>{chosen=null;detail.hidden=true;dirty=true;wake()};hdr.append(title,close);detail.append(hdr);let links=d.createElement('div');links.className='links';detail.append(links);if(id==='all'){for(const stage of stages){let h=d.createElement('div');h.className='group';h.textContent=stage[3];links.append(h);for(const [k,n] of stage[5])links.append(link(k,navItems.find(i=>i.k===k)?.name||n))}for(const a of all){let h=d.createElement('div');h.className='group';h.textContent=a.name;links.append(h);for(const it of a.items)links.append(link(it.k,it.ic+' '+it.name))}}else{for(let [k,n] of stages.find(s=>s[0]===id)[5])links.append(link(k,navItems.find(i=>i.k===k)?.name||n))}
 dirty=true;wake()
 }
 function nameOf(id){return stages.find(s=>s[0]===id)?.[3]||id}
 function selectNode(id){chosen=id;$q('[data-act=selected]').value=id;let a=styles[id]||{};$q('[data-act=oneshape]').value=a.shape||'';$q('[data-act=onesize]').value=Math.round((a.size||1)*100);$q('[data-state=edit]').textContent=nameOf(id)+' · '+tr('拖動移位 / 前後移換序','Drag / change order','អូស ឬប្តូរលំដាប់');dirty=true;wake()}
 function hidePreview(){previewId=null;let b=$q('.landmark');b.hidden=true;b.replaceChildren();setTip()}
 function paintGold(cv,id){const c=cv.getContext('2d'),W=cv.width,H=cv.height,ang=-.28+(reduced.matches?0:Math.max(0,performance.now()-previewOpenedAt-550)/2300),co=Math.cos(ang),si=Math.sin(ang),faces=[];c.clearRect(0,0,W,H);function p(v){let x=v[0]*co-v[2]*si,z=v[0]*si+v[2]*co;return [W/2+x*W/2.9,H*.94-v[1]*H/3.5+z*H*.075,z]}function mesh(x,y,z,w,h,d,n,col,top=1){let rings=[0,1].map(k=>Array.from({length:n},(_,i)=>{let a=(i+.5)*Math.PI*2/n;return [x+Math.cos(a)*w/2*(k?top:1),y+k*h,z+Math.sin(a)*d/2*(k?top:1)]}));function face(v,shade){let q=v.map(p),avg=q.reduce((a,b)=>a+b[2],0)/q.length;faces.push({q,avg,shade,col})}for(let i=0;i<n;i++){let j=(i+1)%n;face([rings[0][i],rings[0][j],rings[1][j],rings[1][i]],.54+.44*Math.max(0,Math.cos((i+1)*Math.PI*2/n+ang-.5)))}face(rings[1],1.16)}const v=Math.max(0,stages.findIndex(a=>a[0]===id)),gold=[[226,164,50],[237,191,78],[209,150,47]][v%3],pale=[255,220,115],dark=[89,57,24],skin=[230,171,128],steel=[47,57,69],gem=[[86,179,231],[198,68,55],[67,188,139]][v%3];for(let side of [-1,1]){let x=side*.27;mesh(x,.02,.06,.43,.21,.65,6,gold,.78);mesh(x,.23,0,.34,.76,.35,6,gold,1.12);mesh(x,.94,.03,.38,.24,.44,6,pale,.68);mesh(x,1.15,0,.43,.59,.44,6,gold,.94);mesh(side*.72,1.58,0,.33,.57,.37,6,gold,1.2);mesh(side*.73,1.41,.02,.29,.2,.3,6,skin,.85);mesh(side*.68,2.11,0,.45,.54,.46,6,dark,.88);mesh(side*.62,2.37,0,.83,.17,.69,10,dark,1.06);mesh(side*.62,2.54,0,.87,.17,.70,10,gold,.92);mesh(side*.64,2.71,0,.80,.15,.65,10,gold,.56);mesh(side*.66,2.86,0,.46,.15+.04*(v%3),.47,8,pale,.17);mesh(side*.73,1.72,.14,.34,.44,.22,8,pale,.73);mesh(x,.32,.14,.27,.55,.18,8,pale,.86);mesh(x,1.03,.19,.26,.20,.14,8,pale,.6)}mesh(0,1.66,0,.98,.27,.6,8,gold,.84);mesh(0,1.93,0,.69,.26,.51,8,steel,1.12);mesh(0,2.10,0,.74,.22,.49,12,gold,1.15);mesh(0,2.32,0,.96,.40,.63,12,gold,1.05);for(let side of [-1,1]){mesh(side*.24,2.35,.26,.38,.29,.18,8,pale,.72);mesh(side*.28,1.92,.18,.38,.19,.18,8,gold,1.10);mesh(side*.36,1.70,.05,.27,.39,.47,8,gold,1.27)}mesh(0,2.20,.30,.32,.35,.16,8,pale,.7);mesh(0,2.40,.40,.22,.20,.12,8,gem,.6);mesh(0,1.83,.29,.28,.17,.15,8,pale,.72);if(v%3===0){mesh(0,1.15,-.34,1.02,1.5,.12,4,[117,45,43],.70)}else if(v%3===1){mesh(-.92,1.30,.12,.47,.95,.24,8,gold,.83);mesh(-.92,1.62,.27,.29,.30,.10,6,gem,.65)}else{mesh(.94,1.02,0,.12,1.5,.13,6,pale,1);mesh(.94,2.52,0,.29,.46,.13,5,gold,.17)}mesh(0,2.7,0,.3,.2,.3,8,skin);mesh(0,2.86,0,.49,.35,.43,12,skin,.95);mesh(0,3.05,-.015,.58,.19,.56,12,gold,1.04);mesh(0,3.24,-.015,.61,.20,.58,12,gold,.63);mesh(0,3.44,0,.32,.12+.045*(v%3),.40,8,pale,.12);if(v%2===0)for(let h of [-1,1])mesh(h*.32,3.25,0,.19,.28,.29,5,gold,.10);for(let side of [-1,1])mesh(side*.29,3.04,0,.19,.35,.45,5,gold,.4);mesh(0,3.02,.24,.42,.08,.07,4,steel);mesh(0,2.91,.25,.10,.10,.09,5,skin,.65);mesh(0,2.85,.25,.18,.035,.07,4,[134,75,52]);faces.sort((a,b)=>a.avg-b.avg).forEach(({q,shade,col})=>{c.beginPath();q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath();let rgb=col.map(a=>Math.min(255,Math.round(a*shade)));let g=c.createLinearGradient(q[0][0],q[0][1],q[2][0]+.01,q[2][1]+.01);g.addColorStop(0,'rgb('+rgb.map(a=>Math.min(255,a+22)).join(',')+')');g.addColorStop(.20,'rgb('+rgb.map(a=>Math.min(255,a+40)).join(',')+')');g.addColorStop(.43,'rgb('+rgb.join(',')+')');g.addColorStop(.65,'rgb('+rgb.map(a=>Math.min(255,a+8)).join(',')+')');g.addColorStop(1,'rgb('+rgb.map(a=>Math.round(a*.74)).join(',')+')');c.fillStyle=g;c.fill();c.strokeStyle='rgba(57,36,14,.23)';c.lineWidth=.55;c.stroke()})}
 function positionCharacter(){if(!previewId)return;const b=$q('.landmark'),a=buttons[previewId],sprite=b.querySelector('canvas');if(!a||!sprite)return;const l=parseFloat(a.style.left),t=parseFloat(a.style.top),w=parseFloat(a.style.width),h=parseFloat(a.style.height);if(![l,t,w,h].every(Number.isFinite))return;
  const desired=clamp(h*2.0,mobile?118:140,mobile?170:220),anchor=t+Math.min(7,h*.10),height=Math.min(desired,Math.max(45,anchor-3)),aspect=Number(sprite.dataset.aspect)||.8,width=height*aspect;
  const x=clamp(l+w*.5-width*.5,4,Math.max(4,W-width-4)),y=clamp(anchor-height,4,Math.max(4,H-height-4));b.style.left=x+'px';b.style.top=y+'px';b.style.width=width+'px';b.style.height=height+'px';paintGold(sprite,previewId)}
 function showPreview(id){previewId=id;chosen=id;previewOpenedAt=performance.now();rotate=false;$q('[data-act=spin]').setAttribute('aria-pressed','false');detail.hidden=true;let stage=stages.find(s=>s[0]===id),b=$q('.landmark'),asset=true;b.replaceChildren();if(asset){let img=d.createElement('canvas');img.className='flow-character';img.width=220;img.height=290;img.dataset.aspect='.78';b.append(img);b.hidden=false;b.dataset.stage=id;b.setAttribute('aria-label',stage[3]+' · '+tr('再次點擊進入分頁','Tap again to enter','ចុចម្តងទៀត'));positionCharacter()}else b.hidden=true;setTip(stage[3]+' · '+tr('再點同一按鈕進入分頁','Tap the same button again to open','ចុចម្តងទៀត'));dirty=true;wake()}
 $q('.landmark').tabIndex=-1;$q('.landmark').setAttribute('aria-hidden','true');
 function activate(id){
  if(dead)return;presses[id]=performance.now();dirty=true;wake();
  if(edit){selectNode(id);return}
  if(previewId!==id){showPreview(id);return}if(performance.now()-previewOpenedAt<250)return;const route=stages.find(s=>s[0]===id)?.[5]?.[0]?.[0];hidePreview();setTimeout(()=>{if(!dead&&!edit&&!connecting)go(route)},120)
 }
 function buildOptions(){for(const k of ['selected']){let q=$q('[data-act='+k+']');q.replaceChildren(...sequence.map((id,i)=>new Option((i+1)+'. '+nameOf(id),id)));} selectNode(sequence[0]);chosen=null}
 function changeOrder(dir){let i=sequence.indexOf(chosen||$q('[data-act=selected]').value),j=i+dir;if(i<0||j<0||j>=sequence.length)return;let a=sequence[i],b=sequence[j];[sequence[i],sequence[j]]=[b,a];if(layout==='custom'){let q=custom[a]||positions[a],r=custom[b]||positions[b];custom[a]={...r};custom[b]={...q}}recalc();save();buildOptions();selectNode(a)}

 function defaults(mode){
  let p={};sequence.forEach((id,i)=>{let x,y,z=0;
   if(mode==='ring'||mode==='octagon'){let n=mode==='octagon'?8:9;if(i===8&&n===8){x=0;y=0;z=22}else{const a=-Math.PI/2+i*Math.PI*2/n;x=Math.cos(a)*(mobile?151:370);y=Math.sin(a)*(mobile?198:183);z=Math.sin(a)*12}}
   else if(mode==='stream'){if(mobile){x=Math.sin(i*1.65)*100;y=(i-4)*73;z=Math.cos(i*.8)*20}else{x=(i-4)*115;y=Math.sin(i*.88)*92;z=Math.cos(i*.8)*20}}
   else if(mode==='grid'||mobile){const r=Math.floor(i/3),c=i%3;x=((r%2?2-c:c)-1)*(mobile?105:260);y=(r-1)*(mobile?136:153);z=mode==='grid'?(r-1)*32:0}
   else{const r=i<5?0:1,c=i<5?i:9-i;x=(c-2)*188;y=r?104:-104;z=0}p[id]={x,y,z}});return p
 }

 function recalc(initial=false){let p=defaults(layout==='custom'?'snake':layout);if(layout==='custom'){for(const s of stages){const a=custom[s[0]];if(a&&[a.x,a.y,a.z].every(Number.isFinite))p[s[0]]={x:clamp(a.x,-740,740),y:clamp(a.y,-520,520),z:clamp(a.z,-80,80)}}}targets=p;if(initial||!Object.keys(positions).length)positions=structuredClone(targets);dirty=true;wake()}
 function chooseLayout(v){hidePreview();layout=v;if(v==='custom'&&!Object.keys(custom).length)custom=structuredClone(positions);lockedFit=0;recalc();save();sync()}
 function autoConnect(){let seq=sequence.slice(),type=$q('[data-act=autotype]').value;
  if(type==='shuffle'){for(let i=seq.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[seq[i],seq[j]]=[seq[j],seq[i]]}}
  if(type==='near'){let left=new Set(seq.slice(1)),q=[seq[0]];while(left.size){let a=positions[q.at(-1)],id=[...left].sort((u,v)=>Math.hypot(positions[u].x-a.x,positions[u].y-a.y)-Math.hypot(positions[v].x-a.x,positions[v].y-a.y))[0];q.push(id);left.delete(id)}seq=q}
  edges=seq.slice(1).map((id,i)=>[seq[i],id]);if(layout==='ring')edges.push([seq.at(-1),seq[0]]);if(layout==='octagon'&&type==='sequence'){edges=seq.slice(1,8).map((id,i)=>[seq[i],id]);edges.push([seq[7],seq[0]],[seq[0],seq[8]])}picked=null;segments=null;joints={};activeSeg=-1;save();sync();setTip(tr('已自動接管','Pipes reconnected','បានតភ្ជាប់ឡើងវិញ'))}
 function sync(){for(const [k,v] of [['browse',!edit],['edit',edit],['settings',settings],['spin',rotate],['fx',fx]])$q('[data-act='+k+']').setAttribute('aria-pressed',String(v));$q('.quick').hidden=!edit;$q('.config').hidden=!settings;$q('[data-editor=edit]').hidden=!(settings&&edit);$q('[data-act=layout]').value=layout;$q('[data-act=material]').value=material;$q('[data-act=shape]').value=shape;$q('[data-act=linkshape]').value=linkShape;if(edit)hidePreview();$q('[data-act=size]').value=Math.round(size*100);$q('[data-size]').textContent=Math.round(size*100)+'%';$q('output').textContent=Math.round(zoom*100)+'%';setTip();dirty=true;wake()}
 function restore(){layout='snake';sequence=stages.map(s=>s[0]);custom={};styles={};shape='square';linkShape='circle';hidePreview();size=1;material='metal';edges=structuredClone(baseEdges);segments=null;joints={};activeSeg=-1;lockedFit=0;yaw=-.12;pitch=.23;zoom=1;panX=panY=0;rotate=false;edit=connecting=false;settings=false;buildOptions();recalc(true);save();sync()}
 function changeZoom(v){zoom=clamp(v,.65,2.6);sync()}
 function wide(v){work.classList.toggle('wide',v);if(v&&mount.requestFullscreen)mount.requestFullscreen().catch(()=>{});if(!v&&d.fullscreenElement===mount)d.exitFullscreen().catch(()=>{});requestAnimationFrame(resize)}
 const fullChanged=()=>{if(!d.fullscreenElement&&work.classList.contains('wide')){work.classList.remove('wide');resize()}};d.addEventListener('fullscreenchange',fullChanged);
 sh.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a||a.tagName==='SELECT')return;switch(a.dataset.act){case 'all':panel('all');break;case 'wide':wide(!work.classList.contains('wide'));break;case 'browse':hidePreview();edit=connecting=false;lockedFit=0;picked=null;detail.hidden=true;break;case 'settings':settings=!settings;break;case 'original':restore();return;case 'edit':edit=!edit;connecting=false;lockedFit=0;picked=null;rotate=false;detail.hidden=true;if(edit){ensureSegments();selectNode(valid.has(chosen)?chosen:sequence[0])}break;case 'addpipe':ensureSegments();addLoose();break;case 'detach':ensureSegments();detachSelected();break;case 'deletepipe':ensureSegments();if(activeSeg>=0){segments.splice(activeSeg,1);activeSeg=-1}break;case 'split':ensureSegments();separateAll();break;case 'earlier':changeOrder(-1);return;case 'later':changeOrder(1);return;case 'clearstyle':delete styles[chosen];selectNode(chosen||sequence[0]);save();return;case 'auto2':case 'auto':autoConnect();return;case 'spin':hidePreview();rotate=!rotate;edit=connecting=false;lockedFit=0;picked=null;break;case 'fx':fx=!fx;break;case 'minus':changeZoom(zoom/1.15);return;case 'plus':changeZoom(zoom*1.15);return;case 'reset':lockedFit=0;yaw=-.12;pitch=.23;zoom=1;panX=panY=0;break}save();sync()});
 $q('[data-act=layout]').onchange=e=>chooseLayout(e.target.value);$q('[data-act=material]').onchange=e=>{material=e.target.value;save();sync()};$q('[data-act=shape]').onchange=e=>{shape=e.target.value;save();sync()};$q('[data-act=linkshape]').onchange=e=>{linkShape=e.target.value;save();sync()};$q('[data-act=size]').oninput=e=>{size=+e.target.value/100;save();sync()};$q('[data-act=selected]').onchange=e=>selectNode(e.target.value);$q('[data-act=oneshape]').onchange=e=>{let id=chosen||sequence[0];styles[id]={...styles[id],shape:e.target.value};save();dirty=true;wake()};$q('[data-act=onesize]').oninput=e=>{let id=chosen||sequence[0];styles[id]={...styles[id],size:+e.target.value/100};save();dirty=true;wake()};
 const stars=Array.from({length:145},(_,i)=>({x:((Math.sin(i*127.1+3)*43758.5453)%1+1)%1,y:((Math.sin(i*311.7+7)*7351.514)%1+1)%1,r:.35+(i%7===0?1.25:(i%5)*.12),a:.22+(i%6)*.1,depth:.2+(i%9)*.1}));
 let fit=1,cx=0,cy=0,boxW=145,boxH=80,bgClock=0;
 function project(x,y,z=0){const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);let X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*cb-Z*sb;Z=y*sb+Z*cb;const k=950/Math.max(430,950-Z),s=fit*zoom*k;return{x:cx+X*s,y:cy+Y*s,z:Z,k:s}}
 function poly(points,fill,stroke){g.beginPath();points.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=.8;g.stroke()}}
 function tint(c,m){return '#'+c.slice(1).match(/../g).map(v=>Math.round(clamp(parseInt(v,16)*m,0,255)).toString(16).padStart(2,'0')).join('')}
 function gradient(x1,y1,x2,y2,colors){let a=g.createLinearGradient(x1,y1,x2,y2);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
 function background(){let clock=fx?bgClock:0;g.fillStyle='#060c1b';g.fillRect(0,0,W,H);for(let j=0;j<4;j++){const a=clock*.025+j*2.2,x=W*(.5+Math.cos(a)*.34),y=H*(.49+Math.sin(a*.85)*.31),r=Math.max(W,H)*.61,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,['#26366b80','#4c236789','#06486665','#35245b70'][j]);gr.addColorStop(1,'transparent');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 g.save();g.translate(W*.5,H*.51);g.rotate(-.19+clock*.005);for(let j=0;j<5;j++){g.beginPath();g.ellipse(0,0,W*(.18+j*.095),H*(.09+j*.067),0,0,Math.PI*2);g.strokeStyle=['#85d8ff16','#bf9fff15','#7dd8ee12'][j%3];g.lineWidth=1;g.stroke()}g.restore();
 for(const s of stars){const x=((s.x+clock*.0016*s.depth)%1)*W,y=((s.y+clock*.0004*s.depth)%1)*H;g.globalAlpha=s.a*(.8+.2*Math.sin(clock*.9+s.x*80));g.fillStyle=s.depth>.7?'#c3edff':'#c0bde9';g.beginPath();g.arc(x,y,s.r,0,Math.PI*2);g.fill()}g.globalAlpha=1;
 if(fx&&!reduced.matches){let u=(bgClock*.047)%1,x=W*(.09+.83*u),y=H*(.19+.23*u);g.lineWidth=1.15;g.strokeStyle='#a9d9ff50';g.beginPath();g.moveTo(x-52,y-14);g.lineTo(x,y);g.stroke();g.beginPath();g.arc(x,y,1.6,0,Math.PI*2);g.fillStyle='#c7efff';g.fill()}
 }
 function node(id){return positions[id]}
 function dims(id){let a=styles[id]||{},k=size*(Number.isFinite(a.size)?clamp(a.size,.65,1.45):1),type=['square','circle','hex','oct'].includes(a.shape)?a.shape:shape;return {type,w:(type==='square'?boxW:Math.min(boxW,boxH*1.18))*k,h:boxH*k}}
 function outline(id){let {type,w,h}=dims(id);if(type==='square')return [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];let n=type==='circle'?36:type==='hex'?6:8,offset=type==='hex'?0:type==='oct'?Math.PI/8:0;return Array.from({length:n},(_,i)=>{let a=i*Math.PI*2/n+offset;return [Math.cos(a)*w/2,Math.sin(a)*h/2]})}
 function pipePath(a,b,aid,bid){const dx=b.x-a.x,dy=b.y-a.y,hor=Math.abs(dx)>Math.abs(dy)*.7,sx=dx>=0?1:-1,sy=dy>=0?1:-1,da=dims(aid),db=dims(bid);let A=hor?[a.x+sx*da.w/2,a.y,a.z-12]:[a.x,a.y+sy*da.h/2,a.z-12],B=hor?[b.x-sx*db.w/2,b.y,b.z-12]:[b.x,b.y-sy*db.h/2,b.z-12];
  if(layout==='stream'||layout==='ring'||layout==='octagon'){let c1=[A[0]+dx*.3-(dy*.12),A[1]+dy*.3+(dx*.12),A[2]],c2=[B[0]-dx*.3-(dy*.12),B[1]-dy*.3+(dx*.12),B[2]];return Array.from({length:17},(_,i)=>{let t=i/16,u=1-t;return project(...A.map((v,j)=>u*u*u*v+3*u*u*t*c1[j]+3*u*t*t*c2[j]+t*t*t*B[j]))})}
  let pts=hor?[A,[(A[0]+B[0])/2,A[1],A[2]],[(A[0]+B[0])/2,B[1],B[2]],B]:[A,[A[0],(A[1]+B[1])/2,A[2]],[B[0],(A[1]+B[1])/2,B[2]],B];return pts.map(p=>project(...p))
 }

 function trace(pts){g.beginPath();g.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length-1;i++){let a=pts[i-1],b=pts[i],c=pts[i+1],d1=Math.hypot(a.x-b.x,a.y-b.y),d2=Math.hypot(c.x-b.x,c.y-b.y),r=Math.min(12,d1/2,d2/2);if(r>.3){g.lineTo(b.x+(a.x-b.x)*r/d1,b.y+(a.y-b.y)*r/d1);g.quadraticCurveTo(b.x,b.y,b.x+(c.x-b.x)*r/d2,b.y+(c.y-b.y)*r/d2)}else g.lineTo(b.x,b.y)}g.lineTo(pts.at(-1).x,pts.at(-1).y)}
 function along(p,t){let lens=p.slice(1).map((b,i)=>Math.hypot(b.x-p[i].x,b.y-p[i].y)),L=lens.reduce((a,b)=>a+b,0),u=t*L;for(let i=0;i<lens.length;i++){if(u<=lens[i]||i===lens.length-1){const f=clamp(u/(lens[i]||1),0,1);return{x:p[i].x+(p[i+1].x-p[i].x)*f,y:p[i].y+(p[i+1].y-p[i].y)*f}}u-=lens[i]}return p[0]}
 function collar(x,y,r){g.beginPath();if(linkShape==='circle'){g.arc(x,y,r,0,Math.PI*2);return}let n=linkShape==='square'?4:linkShape==='hex'?6:8,off=linkShape==='square'||linkShape==='oct'?Math.PI/n:0;for(let j=0;j<n;j++){let a=j*Math.PI*2/n+off,u=x+Math.cos(a)*r,v=y+Math.sin(a)*r;j?g.lineTo(u,v):g.moveTo(u,v)}g.closePath()}
 function pipe(e,i){let a=node(e[0]),b=node(e[1]);if(!a||!b)return;let p=pipePath(a,b,e[0],e[1]),w=clamp(8*fit*zoom,3,11),c=stages.find(s=>s[0]===e[0])[1];g.lineCap='round';g.lineJoin='round';trace(p);g.strokeStyle='#020812';g.lineWidth=w+5;g.stroke();g.strokeStyle='#405c76';g.lineWidth=w+2;g.stroke();g.strokeStyle='#10283d';g.lineWidth=w;g.stroke();g.strokeStyle=tint(c,.85);g.lineWidth=w*.48;g.stroke();g.strokeStyle='#c4edff80';g.lineWidth=Math.max(.7,w*.13);g.stroke();
 for(let j of [0,p.length-1]){collar(p[j].x,p[j].y,w*.8);g.fillStyle='#183751';g.fill();g.lineWidth=1.5;g.strokeStyle='#91c7e9';g.stroke()}
 const q=along(p,fx?(clock*.25+i*.13)%1:.53);g.beginPath();g.arc(q.x,q.y,Math.max(2,w*.42),0,Math.PI*2);g.fillStyle='#e1f9ff';g.shadowBlur=fx?10:0;g.shadowColor=c;g.fill();g.shadowBlur=0;let mid=along(p,.64),after=along(p,.70);if(Math.hypot(after.x-mid.x,after.y-mid.y)>3){g.save();g.translate(mid.x,mid.y);g.rotate(Math.atan2(after.y-mid.y,after.x-mid.x));g.fillStyle='#e0f8ff';g.beginPath();g.moveTo(4,0);g.lineTo(-3,-3);g.lineTo(-3,3);g.closePath();g.fill();g.restore()}
 }
 function textFit(value,max,fs){let s=String(value);g.font='700 '+fs+'px system-ui,sans-serif';while(g.measureText(s).width>max&&s.length>2)s=s.slice(0,-2)+'…';return s}
 function box(s,i,now){const p=node(s[0]),c=s[1];let ago=now-(presses[s[0]]||-1e6),down=ago<280?Math.sin(Math.PI*clamp(ago/280,0,1))*14:0;let x=p.x,y=p.y,z=p.z-down,dep=28,ol=outline(s[0]),n=ol.length;let vertices=[...ol.map(v=>[...v,dep]),...ol.map(v=>[...v,-dep])].map(v=>project(x+v[0],y+v[1],z+v[2]));let rear=Math.cos(yaw)*Math.cos(pitch)<0,front=rear?vertices.slice(n):vertices.slice(0,n),center=project(x,y,z+(rear?-dep:dep)),faces=ol.map((_,i)=>[i,i+n,(i+1)%n+n,(i+1)%n]);
 faces.sort((a,b)=>a.reduce((n,j)=>n+vertices[j].z,0)-b.reduce((n,j)=>n+vertices[j].z,0));for(let f of faces)poly(f.map(j=>vertices[j]),tint(c,f===faces[faces.length-1]?.52:.32),'#b3d4e452');
 const xs=front.map(v=>v.x),ys=front.map(v=>v.y),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys),w=r-l,h=b-t;
 let grad=material==='glass'?gradient(l,t,r,b,[tint(c,1.6),tint(c,.64),tint(c,1.1)]):material==='ceramic'?gradient(l,t,l,b,[tint(c,1.65),tint(c,1.15),tint(c,.84)]):gradient(l,t,l,b,[tint(c,1.35),tint(c,.9),tint(c,.55)]);
 g.shadowColor='#0009';g.shadowBlur=12;g.shadowOffsetY=7;poly(front,grad);g.shadowBlur=g.shadowOffsetY=0;
 poly(front,grad,picked===s[0]?'#fff':chosen===s[0]?'#baf4ff':'#a7d0efaa');if(picked===s[0]||chosen===s[0]){g.strokeStyle='#c9faff';g.lineWidth=2;g.stroke()}
 // inset plate and corner studs give the block tangible thickness without hiding its label
 g.save();g.beginPath();front.forEach((v,j)=>j?g.lineTo(v.x,v.y):g.moveTo(v.x,v.y));g.closePath();g.clip();
 let sc=center.k*size*(styles[s[0]]?.size||1), fs=clamp((mobile?14:15)*sc,10,24), sub=clamp(10.5*sc,8,15), icon=clamp(15*sc,10,23);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='#0009';g.shadowBlur=2;
 g.font='600 '+icon+'px system-ui,sans-serif';g.fillText(String(sequence.indexOf(s[0])+1).padStart(2,'0')+'  '+s[2],center.x,center.y-h*.26);
 let name=textFit(s[3],w*.92,fs);g.fillText(name,center.x,center.y+h*.02);g.shadowBlur=0;
 if(h>34&&w>61){g.font='500 '+sub+'px system-ui,sans-serif';g.fillStyle='#f0f6ff';let msg=s[4];while(g.measureText(msg).width>w*.92&&msg.length>2)msg=msg.slice(0,-2)+'…';g.fillText(msg,center.x,center.y+h*.27)}
 g.restore();
 const btn=buttons[s[0]];btn.style.left=l+'px';btn.style.top=t+'px';btn.style.width=Math.max(44,w)+'px';btn.style.height=Math.max(44,h)+'px';btn.style.zIndex=String(Math.round(center.z+1000));btn.setAttribute('aria-pressed',String(picked===s[0]||chosen===s[0]));
 }
 function draw(now){if(!W||!H)return;g.setTransform(DPR,0,0,DPR,0,0);background();cx=W*.5+panX;const headroom=edit?0:Math.min(114,H*.22);cy=H*.5+panY+headroom*.5;boxW=mobile?84:145;boxH=mobile?77:82;let pts=Object.values(positions);const ca=Math.cos(yaw),sa=Math.sin(yaw),cb=Math.cos(pitch),sb=Math.sin(pitch);let mx=100,my=130;for(const id of Object.keys(positions))for(const p of [positions[id]])for(const dx of [-dims(id).w/2,dims(id).w/2])for(const dy of [-dims(id).h/2,dims(id).h/2])for(const dz of [-28,28]){let x=p.x+dx,y=p.y+dy,z=p.z+dz,X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*cb-Z*sb;Z=y*sb+Z*cb;let k=950/Math.max(430,950-Z);mx=Math.max(mx,Math.abs(X*k));my=Math.max(my,Math.abs(Y*k))}fit=lockedFit||Math.min((W-32)/(2*mx),(H-35-headroom)/(2*my));if(edit&&!lockedFit)lockedFit=fit;if(segments!==null){segments.forEach(drawSegment)}else for(let i=0;i<edges.length;i++)pipe(edges[i],i);
 let order=stages.map((s,i)=>({s,i,p:node(s[0])})).sort((a,b)=>project(a.p.x,a.p.y,a.p.z).z-project(b.p.x,b.p.y,b.p.z).z);for(const a of order)box(a.s,a.i,now);drawHandles();positionCharacter()
 }
 function tick(now){raf=0;if(dead||!mount.isConnected){dispose();return}if(!visible||host.hidden||d.hidden){last=0;return}let dt=last?Math.min(.06,(now-last)/1000):0;last=now;let moving=false;for(const id of Object.keys(targets)){if(!positions[id])positions[id]={...targets[id]};let p=positions[id],q=targets[id];for(const k of ['x','y','z']){let delta=q[k]-p[k];if(Math.abs(delta)>.04){if(!pointers.size&&!previewId)p[k]+=delta*Math.min(1,dt*9||.15);moving=true}else if(!pointers.size&&!previewId)p[k]=q[k]}}
 if((fx||rotate)&&!reduced.matches)clock+=dt;if(fx&&!reduced.matches)bgClock+=dt;if(rotate&&!edit&&!connecting&&!drag&&!pointers.size&&!previewId&&now>orbitHoldUntil&&!reduced.matches){yaw+=dt*.32;pitch=.26+Math.sin(clock*.18)*.12}
 let pressing=Object.values(presses).some(v=>now-v<300);if(dirty||moving||pressing||previewId&&!reduced.matches||fx&&!reduced.matches||rotate)draw(now);dirty=false;if(moving||pressing||previewId&&!reduced.matches||fx&&!reduced.matches||rotate&&!reduced.matches)wake()
 }
 function wake(){if(!dead&&!raf&&visible&&!d.hidden&&!host.hidden)raf=requestAnimationFrame(tick)}
 function resize(){let r=space.getBoundingClientRect();if(!r.width||!r.height)return;W=r.width;H=r.height;DPR=Math.min(devicePixelRatio||1,1.7);C.width=Math.round(W*DPR);C.height=Math.round(H*DPR);let m=W<670;if(m!==mobile||!Object.keys(positions).length){mobile=m;recalc(true)}dirty=true;wake()}
 function pair(){let [a,b]=[...pointers.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
 let pinch=null;
 const handles=new Map();
 function joint(p){let id='j'+(++serial);joints[id]={x:p.x,y:p.y,z:p.z||0};return {j:id}}
 function port(id,side){let p=node(id),q=dims(id),v=[[q.w/2+9,0],[0,q.h/2+9],[-q.w/2-9,0],[0,-q.h/2-9]][side];return {x:p.x+v[0],y:p.y+v[1],z:p.z+22}}
 function point(e){if(e.n&&valid.has(e.n)&&node(e.n))return port(e.n,e.s||0);return joints[e.j]||{x:0,y:0,z:0}}
 function screen(p){return project(p.x,p.y,p.z)}
 function sideFor(a,b){let x=b.x-a.x,y=b.y-a.y;return Math.abs(x)>Math.abs(y)?(x>0?0:2):(y>0?1:3)}
 function ensureSegments(){if(segments!==null)return;segments=edges.map(([a,b])=>({a:{n:a,s:sideFor(node(a),node(b))},b:{n:b,s:sideFor(node(b),node(a))}}));joints={}}
 function cleanJoints(){let used=new Set(segments.flatMap(s=>[s.a.j,s.b.j]));for(let k of Object.keys(joints))if(!used.has(k))delete joints[k];edges=segments.filter(s=>s.a.n&&s.b.n).map(s=>[s.a.n,s.b.n])}
 function addLoose(){if(segments.length>=100)return;let y=0;let i=segments.filter(s=>!s.a.n&&!s.b.n).length;y=(i%5-2)*39;let center=unproject(W*.5,H*.5+ y,0);segments.push({a:joint({x:center.x-45,y:center.y,z:0}),b:joint({x:center.x+45,y:center.y,z:0})});activeSeg=segments.length-1;cleanJoints()}
 function separateOne(s){let a=point(s.a),b=point(s.b);const mix=(t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t});return {a:joint(mix(.25)),b:joint(mix(.75))}}
 function separateAll(){segments=segments.map(separateOne);activeSeg=-1;cleanJoints()}
 function detachSelected(){if(activeSeg<0||!segments[activeSeg]){setTip(tr('先點一下要拆的管節','Tap a pipe first','ជ្រើសបំពង់'));return}segments[activeSeg]=separateOne(segments[activeSeg]);cleanJoints()}
 // Convert screen coords back to the same 3D plane, keeping the dragged point under the finger.
 function unproject(x,y,z=0){let a={x:(x-cx)/(fit*zoom||1),y:(y-cy)/(fit*zoom||1),z};for(let i=0;i<7;i++){let q=screen(a),u=project(a.x+1,a.y,z),v=project(a.x,a.y+1,z),A=u.x-q.x,B=v.x-q.x,C=u.y-q.y,D=v.y-q.y,det=A*D-B*C;if(Math.abs(det)<1e-7)break;let dx=x-q.x,dy=y-q.y;a.x+= (dx*D-dy*B)/det;a.y+=(dy*A-dx*C)/det}a.x=clamp(a.x,-740,740);a.y=clamp(a.y,-520,520);return a}
 function drawSegment(s,i){let a=screen(point(s.a)),b=screen(point(s.b)),w=clamp(13*fit*zoom,6,15);let p=[a,b];g.lineCap='round';trace(p);g.strokeStyle=i===activeSeg?'#ffdb87':'#071018';g.lineWidth=w+5;g.stroke();g.strokeStyle='#7898b4';g.lineWidth=w+2;g.stroke();g.strokeStyle='#193a53';g.lineWidth=w;g.stroke();g.strokeStyle='#63b5d9';g.lineWidth=w*.49;g.stroke();g.strokeStyle='#e5faff';g.lineWidth=1;g.stroke();let q=along(p,fx?(clock*.4+i*.13)%1:.5);g.beginPath();g.arc(q.x,q.y,w*.25,0,Math.PI*2);g.fillStyle='#c9faff';g.fill();for(let k of [a,b]){collar(k.x,k.y,w*.74);g.fillStyle='#26526d';g.fill();g.strokeStyle='#a3d9e8';g.lineWidth=1.4;g.stroke()}}
 function handle(key,kind,p,attrs,seen){seen.add(key);let h=handles.get(key);if(!h){h=d.createElement('button');h.type='button';h.className='handle';h.dataset.kind=kind;h.setAttribute('aria-label',kind==='port'?'Pipe socket':kind==='joint'?'Pipe joint':'Pipe end');hitLayer.append(h);handles.set(key,h)}Object.assign(h.dataset,attrs);h.dataset.shape=linkShape;let q=screen(p);h.style.left=q.x+'px';h.style.top=q.y+'px';h.style.display='';}
 function drawHandles(){let seen=new Set();if(edit){ensureSegments();let count={};segments.forEach(s=>[s.a,s.b].forEach(e=>{if(e.j)count[e.j]=(count[e.j]||0)+1}));for(let id of sequence)for(let side=0;side<4;side++){if(!segments.some(s=>[s.a,s.b].some(e=>e.n===id&&e.s===side)))handle('p'+id+side,'port',port(id,side),{port:id,side:String(side)},seen)}
 segments.forEach((s,i)=>{for(let end of ['a','b']){let e=s[end];if(e.j&&count[e.j]>1){handle(e.j,'joint',point(e),{joint:e.j},seen)}else handle('e'+i+end,'end',point(e),{seg:String(i),end},seen)}})}
 for(let [key,h] of handles)if(!seen.has(key)){if(drag?.handle===h&&drag.move){h.style.display='none'}else{h.remove();handles.delete(key)}}}
 function snapAt(x,y,ignoreIndex,ignoreEnd){let best=null,dist=24;for(let id of sequence)for(let side=0;side<4;side++){let q=screen(port(id,side)),r=Math.hypot(x-q.x,y-q.y);if(r<dist){dist=r;best={n:id,s:side}}}segments.forEach((s,i)=>{if(i===ignoreIndex)return;for(let e of [s.a,s.b]){if(!e.j)continue;let q=screen(point(e)),r=Math.hypot(x-q.x,y-q.y);if(r<dist){dist=r;best={j:e.j}}}});return best}
 function segmentAt(x,y){let best=-1,dist=15;segments.forEach((s,i)=>{let a=screen(point(s.a)),b=screen(point(s.b)),dx=b.x-a.x,dy=b.y-a.y,t=clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),r=Math.hypot(x-a.x-t*dx,y-a.y-t*dy);if(r<dist){dist=r;best=i}});return best}
 function relative(e){let r=space.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
 function moveBlock(id,p){if(layout!=='custom'){layout='custom';custom=structuredClone(positions);targets=structuredClone(positions);$q('[data-act=layout]').value=layout}positions[id]={...p};targets[id]={...p};custom[id]={...p}}
 space.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!pointers.size)orbitHoldUntil=performance.now()+700},{passive:true});
 space.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;orbitHoldUntil=performance.now()+1400;let path=e.composedPath(),hit=path.find(x=>x?.dataset?.kind),id=path.find(x=>x?.dataset?.node)?.dataset.node||null,q=relative(e);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{space.setPointerCapture(e.pointerId)}catch(_){}if(pointers.size>1){pinch=pair();drag=null;tapped=false;return}let ds=hit?.dataset,seg=edit&&!hit&&!id?segmentAt(q.x,q.y):-1;drag={id,handle:hit,kind:ds?.kind||(id?'block':seg>=0?'segment':'empty'),seg:ds?.seg!==undefined?+ds.seg:seg,end:ds?.end,port:ds?.port,side:+ds?.side,joint:ds?.joint,px:e.clientX,py:e.clientY,sx:e.clientX,sy:e.clientY,move:false};if(id)drag.start={...node(id)};if(edit){if(drag.seg>=0)activeSeg=drag.seg;if(hit||id||seg>=0){try{space.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}}tapped=true;dirty=true;wake()});
 space.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){let a=pair();if(pinch){zoom=clamp(zoom*a.d/Math.max(1,pinch.d),.65,2.6);panX+=a.x-pinch.x;panY+=a.y-pinch.y;$q('output').textContent=Math.round(zoom*100)+'%'}pinch=a;dirty=true;wake();return}if(!drag)return;let dx=e.clientX-drag.px,dy=e.clientY-drag.py;drag.px=e.clientX;drag.py=e.clientY;let first=!drag.move&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>4;if(first){drag.move=true;tapped=false;if(!edit&&previewId)hidePreview()}if(!drag.move)return;try{space.setPointerCapture(e.pointerId)}catch(_){}let q=relative(e);
 if(edit){let a=drag;if(first){if(a.kind==='port'&&segments.length<100){segments.push({a:{n:a.port,s:a.side},b:joint(port(a.port,a.side))});a.seg=segments.length-1;a.end='b';a.kind='end';activeSeg=a.seg}else if(a.kind==='end'){let s=segments[a.seg];if(s){s[a.end]=joint(point(s[a.end]));activeSeg=a.seg}}else if(a.kind==='segment'){let s=segments[a.seg];if(s){if(!s.a.n&&!s.b.n){a.startA={...point(s.a)};a.startB={...point(s.b)}}else if(segments.length<100){let k=joint(unproject(q.x,q.y,0));segments.splice(a.seg,1,{a:s.a,b:k},{a:k,b:s.b});a.kind='joint';a.joint=k.j}}}else if(a.kind==='block'){selectNode(a.id);let p=screen(a.start);a.offset={x:p.x-(q.x-(e.clientX-a.sx)),y:p.y-(q.y-(e.clientY-a.sy))}}}
 if(a.kind==='block'&&a.id){moveBlock(a.id,unproject(q.x+a.offset.x,q.y+a.offset.y,a.start.z))}
 else if(a.kind==='end'&&segments[a.seg]){let s=segments[a.seg],v=s[a.end];if(v.j)joints[v.j]=unproject(q.x,q.y,point(v).z)}
 else if(a.kind==='joint'&&joints[a.joint])joints[a.joint]=unproject(q.x,q.y,joints[a.joint].z);
 else if(a.kind==='segment'&&a.startA){let s=segments[a.seg],u=screen(a.startA),v=screen(a.startB),X=e.clientX-a.sx,Y=e.clientY-a.sy;joints[s.a.j]=unproject(u.x+X,u.y+Y,a.startA.z);joints[s.b.j]=unproject(v.x+X,v.y+Y,a.startB.z)}
 else if(a.kind==='empty'){panX+=dx;panY+=dy}
 }else{rotate=false;if(e.shiftKey){panX+=dx;panY+=dy}else{yaw+=dx*.012;pitch=clamp(pitch+dy*.008,-.85,.85)}$q('[data-act=spin]').setAttribute('aria-pressed','false')}dirty=true;wake()});
 function end(e){if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);let a=drag;if(a&&e.type==='pointerup'){orbitHoldUntil=performance.now()+1400;if(a.move&&edit){if(a.kind==='end'&&segments[a.seg]){let q=relative(e),s=segments[a.seg],v=snapAt(q.x,q.y,a.seg,a.end),other=s[a.end==='a'?'b':'a'];if(v&&!(v.n&&v.n===other.n)&&!(v.j&&v.j===other.j))s[a.end]=v}cleanJoints();save()}else if(tapped&&!a.move&&Math.hypot(e.clientX-a.sx,e.clientY-a.sy)<=8){if(a.id)activate(a.id);else if(edit&&a.seg>=0){activeSeg=a.seg;setTip(tr('已選管節，可拖動兩端或拆管','Pipe selected; drag ends or detach','បានជ្រើសបំពង់'))}}}else if(a?.move&&edit){cleanJoints();save()}if(!pointers.size){drag=null;pinch=null;tapped=false}dirty=true;wake()}
 for(let k of ['pointerup','pointercancel','lostpointercapture'])space.addEventListener(k,end);space.addEventListener('click',e=>{if(e.detail!==0){e.preventDefault();e.stopPropagation()}},true);space.addEventListener('wheel',e=>{e.preventDefault();if(previewId)hidePreview();changeZoom(zoom*Math.exp(-e.deltaY*.0015))},{passive:false});
 let ro=new ResizeObserver(resize);ro.observe(space);let io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){dirty=true;wake()}else{cancelAnimationFrame(raf);raf=0;last=0}});io.observe(mount);const visibility=()=>{if(d.hidden){cancelAnimationFrame(raf);raf=0;last=0}else{dirty=true;wake()}};d.addEventListener('visibilitychange',visibility);
 function dispose(){if(dead)return;dead=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();d.removeEventListener('visibilitychange',visibility);d.removeEventListener('fullscreenchange',fullChanged);if(d.fullscreenElement===mount)d.exitFullscreen().catch(()=>{});mount.remove()}
 flowDispose=dispose;buildOptions();sync();resize();return dispose
}

function osGraphRender(){
 const host=$('osGraphHome');if(!host||host.hidden)return;
 if(p==='psjerp'){try{psjFlowRender(host,CAR());return}catch(e){console.warn('PSJERP flow fallback',e);flowDispose?.();flowDispose=null}}
 const all=CAR(),pick=all.find(x=>x.id===osGraphFocus),shown=pick?[pick]:all;host.dataset.osFocused=pick?'1':'0';host.dataset.iconDepth=osPrefs.iconDepth;host.dataset.cosmicMode=osPrefs.network;
 const available=s=>pages(s);
 const count=all.reduce((n,s)=>n+available(s).length,0),ok=0;
 let wires='',flows='',nodes='',particles='',nebula='';const density=({low:.45,normal:1,high:2.1})[osPrefs.density]||1,lightRate=({low:.35,normal:1,high:2})[osPrefs.lights]||1,lightScale=({small:.65,normal:1,mixed:1,large:1.65})[osPrefs.lightSize]||1;const dotSize=(i)=>osPrefs.lightSize==='mixed'?[1.1,2.2,3.5][i%3]:2.2*lightScale;
 const colors=['#ff526a','#ff9b42','#ffe052','#69e8a0','#54e5f5','#729dff','#cc83ff'];const tint=i=>osPrefs.palette==='rainbow'?colors[i%7]:'var(--os-silk)';const seed=Math.floor(Math.random()*997);const cloudTint=i=>osPrefs.cloudColor==='random'?colors[(Math.floor(i/7)*13+seed)%7]:tint(i);const edge=(x,y,a,b,i,secondary=false)=>{const dx=a-x,dy=b-y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,base=osPrefs.network==='universe'?5:3,count=Math.max(1,Math.round(base*density*(secondary?.23:pick?.72:1)));for(let j=0;j<count;j++){const k=j-(count-1)/2,off=k*3/Math.max(1,density),sw=[.45,.8,1.5][j%3],d='M'+x+' '+y+' C'+(x+dx*.31+nx*off*3)+' '+(y+dy*.31+ny*off*3)+' '+(x+dx*.69-nx*off*3)+' '+(y+dy*.69-ny*off*3)+' '+a+' '+b;wires+='<path class="osEdge" style="stroke:'+tint(i+j)+';stroke-width:'+sw+';opacity:'+(.25+(j%3)*.14)+'" d="'+d+'"/>';}if(!secondary){const dots=osPrefs.lights==='low'?1:osPrefs.lights==='high'?4:2;for(let j=0;j<dots;j++){const off=(j-(dots-1)/2)*8,d='M'+x+' '+y+' C'+(x+dx*.31+nx*off)+' '+(y+dy*.31+ny*off)+' '+(x+dx*.69-nx*off)+' '+(y+dy*.69-ny*off)+' '+a+' '+b;flows+='<path class="osFlow" style="stroke:'+tint(i+j)+';stroke-width:.8;animation-delay:-'+(i+j)%7+'s" d="'+d+'"/><circle r="'+dotSize(i+j)+'" fill="'+tint(i+j)+'" class="osTravel"><animateMotion dur="'+(5+(i+j)%7)+'s" begin="-'+((i+j)%6)+'s" repeatCount="indefinite" path="'+d+'"/></circle>'}}};
 const point=(x,y,i)=>{particles+='<circle class="osParticle" cx="'+x+'" cy="'+y+'" r="'+dotSize(i)+'" style="animation-delay:-'+(i%5)+'s"/>'};
 const centerX=340,centerY=425;
 for(let i=0;i<Math.round((osPrefs.network==='universe'?48:osPrefs.network==='mixed'?135:205)*density);i++){let a=i*2.399963,b=a+Math.PI*(.65+(i%13)/12),rx=(osPrefs.network==='universe'?145:90)+(i%29)*7,ry=(osPrefs.network==='universe'?145:95)+(i%31)*8,x=340+Math.cos(a)*rx,y=425+Math.sin(a)*ry,ex=340+Math.cos(b)*rx,ey=425+Math.sin(b)*ry,c1x=340+Math.cos(a+1.3)*(rx+60),c1y=425+Math.sin(a+1.3)*(ry+55),c2x=340+Math.cos(b-1.2)*(rx+55),c2y=425+Math.sin(b-1.2)*(ry+50),sw=[.36,.7,1.35][i%3];nebula+='<path style="stroke:'+cloudTint(i)+';stroke-width:'+sw+';opacity:'+(.19+(i%5)*.06)+'" d="M'+x.toFixed(1)+' '+y.toFixed(1)+' C'+c1x.toFixed(1)+' '+c1y.toFixed(1)+' '+c2x.toFixed(1)+' '+c2y.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'"/>';}
 if(true){let stars=Math.round((osPrefs.network==='universe'?145:osPrefs.network==='mixed'?100:72)*lightRate);for(let i=0;i<stars;i++){let a=i*2.399963,rx=90+(i%29)*7,ry=95+(i%31)*8,x=340+Math.cos(a)*rx,y=425+Math.sin(a)*ry;nebula+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+dotSize(i)+'" opacity="'+(.45+(i%5)*.1)+'" style="fill:'+cloudTint(i)+';animation-delay:-'+(i%11)+'s"/>'}}


 if(false){const bundleCount=({low:1,normal:3,high:10})[osPrefs.density]||3;for(let b=0;b<bundleCount;b++){const a=b*2.399963,rx=78+b*18,ry=110+b*22;for(let j=0;j<(osPrefs.density==='high'?28:18);j++){const u=a+j*.047,off=(j-13.5)*2.4,px=340+Math.cos(u)*rx,py=425+Math.sin(u)*ry,ex=340+Math.cos(u+2.1)*rx,ey=425+Math.sin(u+2.1)*ry;nebula+='<path style="stroke:'+tint(b+j)+';stroke-width:'+([.35,.65,1.3][j%3])+';opacity:.24" d="M'+px+' '+py+' C'+(340+Math.cos(u+1)*ry+off)+' '+(425+Math.sin(u+1)*ry*1.6)+' '+(340+Math.cos(u+2.7)*ry-off)+' '+(425+Math.sin(u+2.7)*ry*1.5)+' '+ex+' '+ey+'"/>'}}}
 const shape=(r)=>{const k=osPrefs.shape;let poly=k==='diamond'?'0,-'+r+' '+r+',0 0,'+r+' -'+r+',0':k==='bagua'?Array.from({length:8},(_,i)=>[Math.cos((i+.5)*Math.PI/4)*r,Math.sin((i+.5)*Math.PI/4)*r].join(',')).join(' '):null;if(k==='square')return '<rect class="osShape" x="'+(-r)+'" y="'+(-r)+'" width="'+(2*r)+'" height="'+(2*r)+'" rx="7"/><path class="osFacet" d="M'+(-r)+' '+(-r)+' L'+(-r+5)+' '+(-r-5)+' H'+(r+5)+' V'+(r-5)+' L'+r+' '+r+' V'+(-r)+' Z"/>';if(poly)return '<polygon class="osShape" points="'+poly+'"/><path class="osFacet" d="M0 '+(-r)+' L'+(r*.35)+' 0 L0 '+r+' L'+(-r*.35)+' 0 Z"/>';return '<ellipse class="osShape" rx="'+r+'" ry="'+r+'"/><ellipse fill="none" stroke="var(--os-silk)" opacity=".4" rx="'+(r-3)+'" ry="'+(r-3)+'"/>'};
 const label=(v,max=15)=>Array.from(String(v||'')).length>max?Array.from(String(v||'')).slice(0,max).join('')+'…':String(v||'');
 shown.forEach((sys,i)=>{
  const pos=all.map((_,j)=>[Math.round(340+220*Math.cos(-Math.PI/2+j*2*Math.PI/all.length)),Math.round(425+310*Math.sin(-Math.PI/2+j*2*Math.PI/all.length))]),tree=osPrefs.shape==='tree';const cx=pick?340:tree?(i%2?185:495):pos[i][0],cy=pick?425:tree?120+i*145:pos[i][1];
  const items=available(sys), sample=pick?items:[], hubLabel=label(nm(sys),15);
  if(!pick)edge(centerX,centerY,cx,cy,i);
  const positions=[];
  sample.forEach((p,j)=>{
   const ring=pick&&j>=16?1:0, n=pick?(ring?Math.max(1,sample.length-16):Math.min(16,sample.length)):sample.length, idx=ring?j-16:j;
   const a=-Math.PI/2+idx*2*Math.PI/Math.max(n,1)+i*.4+(ring?.18:0),radius=pick?(ring?258:171):(72+(j%3)*19);
   const x=Math.round(cx+Math.cos(a)*radius),y=Math.round(cy+Math.sin(a)*radius);
   positions.push([x,y]);edge(cx,cy,x,y,j+i);if(j>0)edge(positions[j-1][0],positions[j-1][1],x,y,j+1,true);
   for(let k=0;k<Math.round(3*lightRate);k++){const px=Math.round(x+Math.cos(a+k*2.1)*(12+k*7)),py=Math.round(y+Math.sin(a+k*2.1)*(12+k*7));point(px,py,j+k);wires+='<path class="osWire" d="M'+x+' '+y+' L'+px+' '+py+'"/>';}
   const name=nm(p);
   const href='#'+sys.id+'/'+encodeURI(p.k);
   nodes+='<a class="osNode" href="'+E(href)+'" tabindex="0" aria-label="'+E(name)+'" data-open="'+E(sys.id)+'" data-k="'+E(p.k)+'" transform="translate('+x+' '+y+')"><title>'+E(name)+'</title><g class="osNodeVisual" style="--delay:-'+(j%7)+'s">'+shape(15)+'<text class="osIcon" text-anchor="middle" y="6">'+E(p.ic||'•')+'</text></g><circle class="osNodeHit" r="24"/>'+(pick||j%3===0?'<text text-anchor="middle" y="29">'+E(label(name,pick?10:10))+'</text>':'')+'</a>';
  });
  const first=items[0],hubHref='#home';
  nodes+='<a class="osNode osHub" href="'+E(hubHref)+'" tabindex="0" aria-label="'+E(nm(sys))+'" '+'data-focus="'+E(sys.id)+'"'+' transform="translate('+cx+' '+cy+')"><title>'+E(nm(sys))+'</title><g class="osNodeVisual">'+shape(27)+'<text class="osIcon" text-anchor="middle" y="7">'+E(sys.icon||'◆')+'</text></g><circle class="osNodeHit" r="34"/><text text-anchor="middle" y="46">'+E(hubLabel)+'</text></a>';
 });
 if(!pick)nodes+='<g transform="translate(340 425)" class="osCore"><g class="osNodeVisual">'+shape(31)+'<text text-anchor="middle" y="5" fill="#fff" font-size="14" font-weight="bold">VRT</text></g></g>';
 host.innerHTML='<div class="osGraphHeader"><div><b>VRT / '+E(t('動態管理網絡','LIVE ADMIN NETWORK','បណ្តាញគ្រប់គ្រង'))+'</b><small>'+E(t('節點為真實功能入口，選擇系統查看全部功能','Nodes link to real functions; select a system to explore','ជ្រើសប្រព័ន្ធដើម្បីមើលមុខងារ'))+'</small></div><div class="osGraphStats"><span><strong>'+all.length+'</strong>'+E(t('系統','SYSTEMS','ប្រព័ន្ធ'))+'</span><span><strong>'+count+'</strong>'+E(t('功能','FUNCTIONS','មុខងារ'))+'</span></div></div><div class="osGraphBody"><aside class="osGraphSide"><h3>'+E(t('系統分類','SYSTEMS','ប្រព័ន្ធ'))+'</h3><button data-focus="" aria-pressed="'+(!pick)+'">◎ '+E(t('全部網絡','All networks','ទាំងអស់'))+'</button>'+all.map(x=>'<button data-focus="'+E(x.id)+'" aria-pressed="'+(osGraphFocus===x.id)+'">'+E(x.icon||'◆')+' '+E(nm(x))+(x.gas?'<span class="dot '+E((status[x.id]||{}).state||'')+'" data-dot="'+E(x.id)+'"></span>':'')+'</button>').join('')+'</aside><div class="osGraphCanvas"><svg viewBox="0 0 680 850" aria-label="'+E(t('管理功能關聯網','Management navigation network','បណ្តាញមុខងារ'))+'">'+ '<g class="osNebula">'+nebula+'</g>'+wires+flows+particles+nodes+'</svg></div></div><div class="osGraphFoot"><span>'+E(t('點擊系統展開細節 · 點擊節點進入功能','Select a system · Tap a node to open','ជ្រើសប្រព័ន្ធ ឬមុខងារ'))+'</span><span>'+E(t('向左滑 → 原本卡片選單','Swipe left → Classic cards','អូសទៅឆ្វេង → កាត'))+'</span></div>'+(pick?'<div class="osGraphLinks">'+(pick.id!=='admin'?'<button data-open="'+E(pick.id)+'" data-k="">'+E(t('進入系統','Open system','បើកប្រព័ន្ធ'))+' →</button>':'')+available(pick).map(p=>'<button data-open="'+E(pick.id)+'" data-k="'+E(p.k)+'">'+E(p.ic||'•')+' '+E(nm(p))+'</button>').join('')+'</div>':'');

 function applyPrefs(){const colors={ruby:['#ff969c','#ffd9d9'],ice:['#8feaff','#d4f7ff'],silver:['#fff','#dfe8f5'],jade:['#79ffc7','#ccffe9'],violet:['#ce9dff','#edd8ff'],gold:['#ffcf80','#fff1c3']};let c=colors[osPrefs.palette]||colors.ruby;host.style.setProperty('--os-glow',c[0]);host.style.setProperty('--os-silk',c[1]);host.style.setProperty('--os-speed',({slow:'54s',medium:'32s',fast:'16s'})[osPrefs.speed]||'54s');host.style.setProperty('--os-direction',osPrefs.dir==='left'?'reverse':osPrefs.dir==='right'?'normal':(Math.random()<.5?'normal':'reverse'));host.style.setProperty('--os-scale',osPrefs.scale==='down'?'.667':'1.333');host.dataset.motion=osPrefs.speed==='off'?'off':'on';const v=host.querySelector('svg');if(v){if(osPrefs.speed==='off'||document.hidden)v.pauseAnimations?.();else v.unpauseAnimations?.()}}
 const controls=document.createElement('div');controls.className='osGraphOpts';const opt=(k,values)=>{let x=document.createElement('select');x.setAttribute('aria-label',k);values.forEach(([v,label])=>{let o=document.createElement('option');o.value=v;o.textContent=label;x.append(o)});x.value=osPrefs[k];x.onchange=()=>{osPrefs[k]=x.value;put(PREFKEY,osPrefs);if(['shape','network','palette','density','lights','lightSize','tentacle','breath','drift','cloudColor','iconDepth'].includes(k))osGraphRender();else applyPrefs()};controls.append(x)};
 opt('speed',[['slow',t('慢速','Slow','យឺត')],['medium',t('中速','Medium','មធ្យម')],['fast',t('快速','Fast','លឿន')],['off',t('靜態','Static','ឈប់')]]);opt('palette',[['ruby',t("紅色","Red","ក្រហម")],['ice',t("冰藍","Ice blue","ខៀវទឹកកក")],['silver',t("銀色","Silver","ប្រាក់")],['jade',t("翠綠","Jade","បៃតង")],['violet',t("紫色","Violet","ស្វាយ")],['gold',t("金色","Gold","មាស")],['rainbow',t("七彩","Rainbow","ឥន្ទធនូ")]]);opt('network',[['universe',t('宇宙','Universe','ចក្រវាល')],['nebula',t('星雲','Nebula','ពពកតារា')],['mixed',t('宇宙＋星雲','Universe + nebula','ចម្រុះ')]]);opt('cloudColor',[['random',t('星雲隨機色','Random nebula colours','ពណ៌ចៃដន្យ')],['theme',t('星雲跟隨主色','Match theme','ពណ៌តាមស្បែក')]]);opt('iconDepth',[['3d',t('立體圖示','3D icons','រូបតំណាង 3D')],['flat',t('平面圖示','Flat icons','រូបតំណាងរាប')]]);opt('density',[['low',t("星雲少","Sparse clusters","ចង្កោមតិច")],['normal',t("星雲正常","Normal clusters","ចង្កោមធម្មតា")],['high',t("星雲非常多","Dense clusters","ចង្កោមក្រាស់")]]);opt('lights',[['low',t("光點少","Few lights","ពន្លឺតិច")],['normal',t("光點正常","Normal lights","ពន្លឺធម្មតា")],['high',t("光點多","Many lights","ពន្លឺច្រើន")]]);opt('lightSize',[['small',t("光點小","Small lights","ពន្លឺតូច")],['normal',t("光點正常","Normal lights","ពន្លឺធម្មតា")],['mixed',t("光點大小混合","Mixed light sizes","ទំហំចម្រុះ")],['large',t("光點大","Large lights","ពន្លឺធំ")]]);opt('tentacle',[['short',t("觸手短","Short tendrils","សរសៃខ្លី")],['normal',t("觸手正常","Normal tendrils","សរសៃធម្មតា")],['long',t("觸手長","Long tendrils","សរសៃវែង")],['mixed',t("觸手長短混合","Mixed tendrils","សរសៃចម្រុះ")]]);opt('breath',[['off',t("呼吸關閉","Breathing off","បិទចលនាដកដង្ហើម")],['soft',t("呼吸柔和","Soft breathing","ដកដង្ហើមស្រាល")],['normal',t("呼吸正常","Normal breathing","ដកដង្ហើមធម្មតា")],['strong',t("呼吸強烈","Strong breathing","ដកដង្ហើមខ្លាំង")]]);opt('drift',[['off',t("浮動關閉","Drift off","បិទចលនា")],['soft',t("浮動小","Soft drift","ចលនាស្រាល")],['normal',t("浮動正常","Normal drift","ចលនាធម្មតា")],['strong',t("浮動大","Strong drift","ចលនាខ្លាំង")]]);opt('dir',[['random',t('隨機方向','Random','ចៃដន្យ')],['left',t('向左','Left','ឆ្វេង')],['right',t('向右','Right','ស្តាំ')]]);opt('scale',[['up','+ ⅓'],['down','− ⅓']]);opt('shape',[['circle',t("圓形","Circle","រង្វង់")],['square',t("方形","Square","ការ៉េ")],['diamond',t("菱形","Diamond","ពេជ្រ")],['bagua',t("八角形","Octagon","ប្រាំបីជ្រុង")],['tree',t("樹狀","Tree","ដើមឈើ")]]);const done=document.createElement('button');done.type='button';done.className='osSettingsDone';done.dataset.osAction='close';done.textContent=t('完成／收合 ▲','Done / Close ▲','រួចរាល់ ▲');controls.append(done);host.querySelector('.osGraphHeader').after(controls);osToggleSettings(osSettingsOpen);applyPrefs();window.VRTMenuFullscreen?.scan();

 host.querySelectorAll('[data-focus]').forEach(b=>{b.onclick=e=>{e?.preventDefault();if(osGraphFocus===b.dataset.focus||!b.dataset.focus){osReturnMain();return}osGraphFocus=b.dataset.focus;osToggleSettings(false);osGraphRender()};if(['g','a'].includes(b.tagName.toLowerCase()))b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}}});
 host.querySelectorAll('[data-open]').forEach(b=>{b.onclick=e=>{e?.preventDefault();b.classList.add('osSelected');window.VRTMenuFullscreen?.exit();open(b.dataset.open,b.dataset.k)};if(['g','a'].includes(b.tagName.toLowerCase()))b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.onclick()}}});
 try{window.VRTAdminZoom?.mount(host)}catch(e){console.warn('VRT orbit fallback',e);delete host.dataset.osBioCanvas;host.querySelector('.osOrbitCanvas')?.remove()}
}


window.VRTAdminNav={toggle:()=>osToggleSettings(),close:()=>osToggleSettings(false),main:osReturnMain,prefs:()=>osPrefs,focus:()=>osGraphFocus,lang,translate:t};
const originalRender=osGraphRender;osGraphRender=function(){originalRender();const v=$('osGraphHome')?.querySelector('.osGraphCanvas>svg');if(v&&!v.querySelector('#psjCosmicStone')){const defs=d.createElementNS('http://www.w3.org/2000/svg','defs');defs.innerHTML='<radialGradient id="psjCosmicStone" cx="32%" cy="22%" r="80%"><stop stop-color="#f2faff"/><stop offset=".26" stop-color="#89b8e6"/><stop offset=".62" stop-color="#426da6"/><stop offset="1" stop-color="#142744"/></radialGradient>';v.prepend(defs)}};
new MutationObserver(rs=>{if(rs.some(r=>!r.target.closest?.('#vrtCosmic')))queue()}).observe(d.body,{childList:true,subtree:true});
window.addEventListener('hashchange',event=>{if(!homeRoute(new URL(event.newURL).hash))resetMode();queue();});
queue();
})();

(function(){'use strict';if(window.VRTMenuFullscreen)return;const d=document,H=d.documentElement,NS='http://www.w3.org/2000/svg';let panel=null,native=false,scrollY=0,queued=false;const admin=()=>!!d.querySelector('#osGraphHome'),lang=()=>H.lang?.startsWith('en')?'en':H.lang?.startsWith('km')?'km':'zh',tr=(z,e,k)=>lang()==='en'?e:lang()==='km'?k:z;const icons={in:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',out:'M9 3v6H3 M21 9h-6V3 M15 21v-6h6 M3 15h6v6'};
function btnText(b,on){b.innerHTML='<svg xmlns="'+NS+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[on?'out':'in']+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';b.title=tr(on?'正常尺寸':'全螢幕',on?'Exit fullscreen':'Fullscreen',on?'ទំហំធម្មតា':'ពេញអេក្រង់');b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on))}
function reset(){if(!panel)return;let p=panel;panel=null;native=false;p.classList.remove('vrt-menu-full');delete H.dataset.vrtMenuFull;p.querySelectorAll('.vrt-menu-expand').forEach(b=>btnText(b,false));window.scrollTo(0,scrollY);d.dispatchEvent(new Event('pointerdown',{bubbles:true}));}
function exit(){if(!panel)return;const n=native||d.fullscreenElement===panel;reset();if(n&&d.fullscreenElement)d.exitFullscreen?.().catch(()=>{});}
function enter(p){if(panel===p){exit();return}if(panel)exit();if(p.dataset.vfhCollapsed==='1')p.querySelector('[aria-controls="vfh-curtain-body"]')?.click();scrollY=window.scrollY;panel=p;H.dataset.vrtMenuFull='1';p.classList.add('vrt-menu-full');p.querySelectorAll('.vrt-menu-expand').forEach(b=>btnText(b,true));d.dispatchEvent(new Event('pointerdown',{bubbles:true}));if(p.requestFullscreen){try{Promise.resolve(p.requestFullscreen()).then(()=>{if(panel===p)native=d.fullscreenElement===p;else if(d.fullscreenElement===p)d.exitFullscreen?.().catch(()=>{})}).catch(()=>{})}catch(e){}}}
d.addEventListener('fullscreenchange',()=>{if(panel&&d.fullscreenElement===panel)native=true;else if(native&&!d.fullscreenElement)reset()});d.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel)exit()});window.addEventListener('pagehide',exit);window.addEventListener('click',e=>{if(panel&&e.composedPath().some(x=>x instanceof Element&&x.localName==='a'&&x.closest('.vfh')))exit()},true);
const k='vrt_home_network_mode_'+(H.dataset.fiberHome||location.pathname);let mode='silk';try{let m=localStorage.getItem(k);if(['silk','nebula'].includes(m))mode=m}catch(e){}
function paintNebula(p){p.dataset.vrtMode=mode;let v=p.querySelector('.vfh-curtain-inner>svg')||p.querySelector('svg:not(.vrt-menu-fs-btn svg)');if(!v)return;let old=v.querySelector('.vrt-nebula-orbit');if(mode==='silk'){old?.remove();return}if(old)return;let vb=v.viewBox.baseVal;if(!vb.width||!vb.height)return;let cx=vb.x+vb.width/2,cy=vb.y+vb.height/2,r=Math.min(vb.width,vb.height)*.34,g=d.createElementNS(NS,'g');g.setAttribute('class','vrt-nebula-orbit');g.setAttribute('aria-hidden','true');let pal=['#a7d9ff','#e4f2ff','#b7a6ff','#89f5d5'];function add(tag,attrs){let e=d.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));g.append(e)}for(let i=0;i<100;i++){let a=i*2.399963,b=a+2.1+i%7*.13,rr=r*(.35+(i%17)/20),x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr,ex=cx+Math.cos(b)*rr,ey=cy+Math.sin(b)*rr;add('path',{d:'M'+x+' '+y+' Q'+(cx+Math.cos(a+1.2)*rr*1.7)+' '+(cy+Math.sin(a+1.2)*rr*1.7)+' '+ex+' '+ey,fill:'none',stroke:pal[i%4],opacity:.18+(i%3)*.06,'stroke-width':[.35,.65,1.25][i%3]});if(i%2===0)add('circle',{cx:x,cy:y,r:[.8,1.5,2.8][i%3],fill:pal[i%4],opacity:.65})}let defs=v.querySelector('defs');if(defs)defs.after(g);else v.prepend(g)}
function scan(){if(panel&&(!panel.isConnected||panel.hidden||getComputedStyle(panel).display==='none'))exit();for(const p of d.querySelectorAll('#osGraphHome')){let row=p.querySelector('.vfh-top,.osGraphHeader');if(!row)continue;let bar=row.querySelector('.vrt-menu-fs-bar');if(!bar){bar=d.createElement('div');bar.className='vrt-menu-fs-bar';if(p.id==='osGraphHome'){let back=d.createElement('button');back.type='button';back.className='vrt-menu-fs-btn';back.textContent='↶ '+tr('大項','Main','ត្រឡប់');back.classList.add('osBackMain');back.title=tr('返回五大項','Back to main categories','ត្រឡប់');back.dataset.osAction='main';back.onclick=()=>window.VRTAdminNav?.main();let fx=d.createElement('button');fx.type='button';fx.className='vrt-menu-fs-btn';fx.textContent='⚙';fx.title=tr('特效設定','Effects','FX');fx.dataset.osAction='settings';fx.onclick=()=>window.VRTAdminNav?.toggle();bar.append(back,fx);fx.setAttribute('aria-expanded',String(!p.querySelector('.osGraphOpts')?.hidden));back.setAttribute('aria-label',back.title);fx.setAttribute('aria-label',fx.title)}else{let sel=d.createElement('select');sel.className='vrt-menu-mode';sel.setAttribute('aria-label',tr('網絡樣式','Network style','រចនាប័ទ្ម'));for(let [v,label] of [['silk',tr('蠶絲','Silk','សូត្រ')],['nebula',tr('星雲','Nebula','ផ្កាយ')]]){let o=d.createElement('option');o.value=v;o.textContent=label;sel.append(o)}sel.value=mode;sel.onchange=()=>{mode=sel.value;try{localStorage.setItem(k,mode)}catch(e){}paintNebula(p)};bar.append(sel)}let b=d.createElement('button');b.type='button';b.className='vrt-menu-fs-btn vrt-menu-expand';btnText(b,panel===p);b.onclick=()=>enter(p);bar.append(b);row.append(bar)}if(p.classList.contains('vfh'))paintNebula(p)}}
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan()})}window.VRTMenuFullscreen={scan,exit};new MutationObserver(rs=>{if(rs.some(r=>r.type==='childList'))queue()}).observe(d.body,{childList:true,subtree:true});scan();d.addEventListener('DOMContentLoaded',scan,{once:true});
})();


(function(){'use strict';
const d=document,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),modes=['flat','auto','free','mixed'],seen=new WeakSet();
let mode='mixed',icon=1;try{const v=localStorage.getItem('psj_cosmic_view_v9_'+location.pathname);if(modes.includes(v))mode=v;icon=+localStorage.getItem('psj_cosmic_icon_v8_'+location.pathname)||1}catch(_){}icon=clamp(icon,.8,1.6);
let current=null;
const t=(z,e,k)=>window.VRTAdminNav?.translate(z,e,k)||z;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function depth(x,y,cx,cy){return 92*Math.sin((x-cx)*.009)*Math.cos((y-cy)*.008)+52*Math.sin((y-cy)*.012)}
function projection(x,y,z,cx,cy,ax,ay,az){
 let X=x-cx,Y=y-cy,Z=z,c=Math.cos(ay),sn=Math.sin(ay),u=X*c+Z*sn,v=-X*sn+Z*c;X=u;Z=v;c=Math.cos(ax);sn=Math.sin(ax);u=Y*c-Z*sn;v=Y*sn+Z*c;Y=u;Z=v;c=Math.cos(az);sn=Math.sin(az);u=X*c-Y*sn;Y=X*sn+Y*c;X=u;const k=950/Math.max(390,950-Z);return{x:cx+X*k,y:cy+Y*k,z:Z,k};
}
/* Biomimetic endpoints share the same world transform as their connected strands. */
function bioOffset(n,cx,cy,time,pr,moving){
 const dx=n.x-cx,dy=n.y-cy,len=Math.hypot(dx,dy);if(len<1)return{x:0,y:0,z:0,scale:1};
 const phase=n.i*2.399963,kind=pr.tentacle||'mixed',baseline=kind==='short'?.78:kind==='long'?1.20:kind==='mixed'?[.78,1,1.20][n.i%3]:1;
 const amp=({off:0,soft:.055,normal:.115,strong:.19})[pr.breath||'normal']??.115;
 const drift=({off:0,soft:5,normal:11,strong:21})[pr.drift||'normal']??11;
 const t=moving?time:0,wave=moving?Math.sin(t*(.55+(n.i%5)*.11)+phase)*.75+Math.sin(t*.27+phase*1.4)*.25:0;
 const stretch=baseline+amp*wave,side=moving?drift*Math.sin(t*.63+phase):0;
 return{x:dx*(stretch-1)-dy/len*side,y:dy*(stretch-1)+dx/len*side,z:moving?drift*.8*Math.cos(t*.52+phase):0,scale:1+amp*.65*wave};
}
function mount(p){
 if(!p)return;const svg=p.querySelector('.osGraphCanvas>svg');if(!svg||seen.has(svg))return;if(current)current.stop();seen.add(svg);
 const v=svg.viewBox.baseVal,base={x:v.x,y:v.y,w:v.width,h:v.height},cx=base.x+base.w/2,cy=base.y+base.h/2;
 const host=svg.parentElement,canvas=d.createElement('canvas');canvas.className='osOrbitCanvas';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;host.prepend(canvas);const g=canvas.getContext('2d');
 const bar=d.createElement('div');bar.className='osZoomBar';bar.dataset.noswipe='1';const out=d.createElement('output');
 let z=1,x=base.x,y=base.y,ax=.22,ay=.18,az=0,raf=0,last=0,clock=0,visible=true,dead=false,suppress=0,dragged=false,gesture=false,pinch=null,autoWait=0;
 const psjIdle=['psjerp','psjhr','psjgas'].includes(location.pathname.toLowerCase().split('/')[1]),idleKey='psj_idle_effects_v1_'+location.pathname.toLowerCase().split('/')[1];
 const pauseDefault=/^(psjhr|psjgas)$/.test(location.pathname.toLowerCase().split('/')[1]);let effects=!pauseDefault;try{if(pauseDefault&&!localStorage.getItem(idleKey+'_pause_20261209')){localStorage.setItem(idleKey,'off');localStorage.setItem(idleKey+'_pause_20261209','1')}const v=localStorage.getItem(idleKey);effects=v===null?!pauseDefault:v==='on'}catch(_){}
 let idleStart=performance.now(),idleDelay=30000+Math.random()*10000,idleTime=0,idlePulse=0,idleSide=0,idleActive=false,cosmicTime=0,cosmicLast=0,cosmicRun=false;
 function activity(){if(!psjIdle)return;idleStart=performance.now();idleDelay=30000+Math.random()*10000;idleTime=0;idleActive=false;dirty=true;wake()}
 function idleState(now,pr,run){if(!psjIdle)return;const dt=cosmicLast?Math.min(.12,Math.max(0,(now-cosmicLast)/1000)):0;cosmicLast=now;idleTime=Math.max(0,(now-idleStart-idleDelay)/1000);idleActive=run&&idleTime>0&&!pointers.size;cosmicRun=run&&pr.network==='universe';if(cosmicRun)cosmicTime+=dt*({slow:.65,medium:1,fast:1.5}[pr.speed]||1);let cycle=Math.floor(cosmicTime/8),u=(cosmicTime%8)/8;
 const sign=cycle%2?-1:1;idlePulse=cosmicRun&&!pointers.size?sign*Math.pow(Math.sin(Math.PI*u),2)*(idleActive?1:.78):0;
 idleSide=pr.dir==='left'?-1:pr.dir==='right'?1:[0,-1,1][cycle%3];p.dataset.psjIdle=idleActive?'active':'waiting';}
 const pointers=new Map();let ordered='',W=0,H=0,DPR=1,dirty=true,lastMotion='',tapNode=null;const sprites=new Map();
 const nodeData=[...svg.children].filter(e=>e.localName==='a'||(e.localName==='g'&&/^translate/.test(e.getAttribute('transform')||''))).map((e,i)=>{const tr=e.getAttribute('transform')||'',a=tr.match(/translate\(\s*([-\d.]+)[ ,]+([-\d.]+)/);if(!a)return null;let X=+a[1],Y=+a[2];return{e,tr,x:X,y:Y,z:depth(X,Y,cx,cy),i}}).filter(Boolean);
 const palette=['#ff526a','#ff9b42','#ffe052','#69e8a0','#54e5f5','#729dff','#cc83ff'];
 const color=(el,i)=>{let s=el.style.stroke||el.getAttribute('stroke')||el.style.fill||el.getAttribute('fill')||'var(--os-silk)';if(s.includes('var(')){let key=s.includes('glow')?'--os-glow':'--os-silk';s=getComputedStyle(p).getPropertyValue(key).trim()||'#d4ebff'}return s};
 function parse(el,i,neb){const a=(el.getAttribute('d')||'').match(/[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g)?.map(Number);if(!a||a.length<4)return null;const pts=[];for(let j=0;j+1<a.length;j+=2){let X=a[j],Y=a[j+1],Z=depth(X,Y,cx,cy);if(neb)Z+=145*Math.sin(i*.73+j*.8);else if(j>0&&j<a.length-2)Z+=42*Math.sin(i*.62+j);pts.push({x:X,y:Y,z:Z})}
 return{pts,c:color(el,i),w:parseFloat(el.style.strokeWidth||el.getAttribute('stroke-width'))||.65,o:parseFloat(el.style.opacity||el.getAttribute('opacity'))||.35,neb,i}}
 const lines=[...svg.querySelectorAll('.osEdge,.osWire,.osNebula path')].map((el,i)=>parse(el,i,!!el.closest('.osNebula'))).filter(Boolean);
 const cloudLines=lines.filter(l=>l.neb);const flow=[...svg.querySelectorAll('.osFlow')].map((el,i)=>parse(el,i,false)).filter(Boolean);
 const stars=[...svg.querySelectorAll('.osNebula circle,.osParticle')].map((el,i)=>{let X=+el.getAttribute('cx'),Y=+el.getAttribute('cy');return{x:X,y:Y,z:depth(X,Y,cx,cy)+75*Math.sin(i*1.73),r:+el.getAttribute('r')||1.5,c:color(el,i),i}});
 let spin=0,offsets=new Map();const key=(x,y)=>Math.round(x)+','+Math.round(y);
 const nodeByPos=new Map(nodeData.map(n=>[key(n.x,n.y),n]));
 function endpoint(a){return nodeByPos.get(key(a.x,a.y))||null}
 function nearest(a){let best=null,dist=70;for(const n of nodeData){const q=Math.hypot(n.x-a.x,n.y-a.y);if(q<dist){dist=q;best=n}}return best}
 for(const l of [...lines,...flow]){if(!l.neb){l.start=endpoint(l.pts[0])||nearest(l.pts[0]);l.end=endpoint(l.pts[l.pts.length-1])||nearest(l.pts[l.pts.length-1])}}
 for(const a of stars)a.anchor=nearest(a);
 function world(a){const xx=a.x-cx,yy=a.y-cy,c=Math.cos(spin),sn=Math.sin(spin);return{x:cx+xx*c-yy*sn,y:cy+xx*sn+yy*c,z:a.z}}
 function project(a){const q=world(a);return mode==='flat'?{...q,k:1}:projection(q.x,q.y,q.z,cx,cy,ax,ay,az)}
 function offset(n){return offsets.get(n)||{x:0,y:0,z:0,scale:1}}
 function deform(l,u,pr,moving){const a=curveAt(l.pts,u);if(l.neb){const g=1+(moving?.035*Math.sin(clock*.65+l.i*.08):0);return{x:cx+(a.x-cx)*g,y:cy+(a.y-cy)*g,z:a.z*g}}
 const A=offset(l.start),B=offset(l.end),w=Math.sin(Math.PI*u),d=({off:0,soft:4,normal:9,strong:16})[pr.drift||'normal']??9;
 const phase=(l.start?.i||0)*2.399+(l.end?.i||0)*.77,sw=moving?w*d*Math.sin(clock*.71-u*5+phase):0;
 return{x:a.x+A.x*(1-u)+B.x*u+sw*.55,y:a.y+A.y*(1-u)+B.y*u+sw,z:a.z+A.z*(1-u)+B.z*u+sw*.75};
 }
 function getPrefs(){return window.VRTAdminNav?.prefs()||{}}
 function button(label,title,fn){const b=d.createElement('button');b.type='button';b.textContent=label;b.title=title;b.setAttribute('aria-label',title);b.onclick=fn;bar.append(b);return b}
 function adjust(){let ww=base.w/z,hh=base.h/z;if(z<1){x=base.x+(base.w-ww)/2;y=base.y+(base.h-hh)/2}else{x=clamp(x,base.x-base.w*.12,base.x+base.w-ww+base.w*.12);y=clamp(y,base.y-base.h*.12,base.y+base.h-hh+base.h*.12)}svg.setAttribute('viewBox',[x,y,ww,hh].join(' '));out.textContent=Math.round(z*100)+'%';p.style.setProperty('--os-user-icon',icon);if(z>1.001)p.dataset.zoomed='1';else delete p.dataset.zoomed;dirty=true;wake()}
 function point(a,b){const m=svg.getScreenCTM();if(!m)return{x:x+base.w/z/2,y:y+base.h/z/2};try{const q=svg.createSVGPoint();q.x=a;q.y=b;return q.matrixTransform(m.inverse())}catch(_){return{x:x+base.w/z/2,y:y+base.h/z/2}}}
 function zoom(next,a,b){let q=point(a,b),old=z;z=clamp(next,.7,3);x=q.x-(q.x-x)*old/z;y=q.y-(q.y-y)*old/z;adjust()}
 function pan(a,b){let q=point(a.x,a.y),r=point(b.x,b.y);x+=q.x-r.x;y+=q.y-r.y;adjust()}
 function middle(){const r=svg.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
 function reset(){z=1;x=base.x;y=base.y;ax=.22;ay=.18;az=0;spin=0;adjust()}
 const sel=d.createElement('select');sel.className='osViewMode';sel.setAttribute('aria-label','視角模式 / View mode');for(const [v,l] of [['flat',t('平面','2D','ប្លង់រាប')],['auto',t('3D 自動','3D Auto','3D ស្វ័យប្រវត្តិ')],['free',t('3D 自由','3D Free','3D សេរី')],['mixed',t('3D 混合','3D Mixed','3D ចម្រុះ')]]){let o=d.createElement('option');o.value=v;o.textContent=l;sel.append(o)}sel.value=mode;bar.append(sel);
 button('−','縮小 / Zoom out',()=>zoom(z/1.2,...middle()));bar.append(out);button('+','放大 / Zoom in',()=>zoom(z*1.2,...middle()));button('1:1','還原尺寸及視角 / Reset view',reset);
 const size=d.createElement('select');size.setAttribute('aria-label','圖示大小 / Icon size');for(const n of [.8,1,1.2,1.4,1.6]){let o=d.createElement('option');o.value=n;o.textContent=t('圖示','Icons','រូបតំណាង')+' '+Math.round(n*100)+'%';size.append(o)}size.value=icon;size.onchange=()=>{icon=+size.value;try{localStorage.setItem('psj_cosmic_icon_v8_'+location.pathname,icon)}catch(_){}adjust()};bar.append(size);
 const hint=d.createElement('span');hint.className='osViewHint';bar.append(hint);p.querySelector('.osGraphHeader').after(bar);
 if(psjIdle){const toggle=button('','特效 / Effects',()=>{effects=!effects;try{localStorage.setItem(idleKey,effects?'on':'off')}catch(_){}syncEffects();activity()});toggle.className='psjIdleToggle';function syncEffects(){toggle.textContent=effects?'特效開 / Effects ON':'特效關 / Effects OFF';toggle.setAttribute('aria-pressed',String(effects));p.dataset.psjEffects=effects?'on':'off'}syncEffects();hint.title='宇宙持續吸入與放射；待機 30–40 秒後加強，星雲開始旋轉 / Continuous universe flow; stronger after 30–40 s idle; nebula rotation';
 const css=d.getElementById('psj-idle-style-v1')||d.createElement('style');css.id='psj-idle-style-v1';css.textContent='#osGraphHome[data-psj-effects="off"] *{animation-play-state:paused!important} #osGraphHome .psjIdleToggle[aria-pressed="true"]{border-color:#a5e4ff;color:#d7f6ff} #osGraphHome .psjIdleToggle{white-space:normal;min-height:36px}';if(!css.isConnected)d.head.append(css);
 for(const event of ['pointerdown','pointermove','keydown','wheel','touchstart'])d.addEventListener(event,activity,{passive:true,capture:true});}
 function setMode(m){mode=modes.includes(m)?m:'flat';if(!g)mode='flat';sel.value=mode;p.dataset.osView=mode;canvas.hidden=!g;p.dataset.osBioCanvas=g?'1':'0';hint.textContent=mode==='flat'?'雙指／滾輪縮放':mode==='auto'?'自動旋轉 · 雙指縮放移動':'拖曳旋轉 · 雙指縮放移動';try{localStorage.setItem('psj_cosmic_view_v9_'+location.pathname,mode)}catch(_){}if(g)svg.pauseAnimations?.();else{for(const n of nodeData)n.e.setAttribute('transform',n.tr);svg.unpauseAnimations?.()}dirty=true;last=0;wake()}
 sel.onchange=()=>setMode(sel.value);
 function resize(){let r=host.getBoundingClientRect(),dd=Math.min(devicePixelRatio||1,2);let nw=Math.round(r.width*dd),nh=Math.round(r.height*dd);if(!nw||!nh)return;if(nw!==canvas.width||nh!==canvas.height){canvas.width=nw;canvas.height=nh}W=r.width;H=r.height;DPR=dd;dirty=true;wake()}
 function curveAt(pts,u){let q=1-u;if(pts.length===4){let a=pts[0],b=pts[1],c=pts[2],e=pts[3];return{x:q*q*q*a.x+3*q*q*u*b.x+3*q*u*u*c.x+u*u*u*e.x,y:q*q*q*a.y+3*q*q*u*b.y+3*q*u*u*c.y+u*u*u*e.y,z:q*q*q*a.z+3*q*q*u*b.z+3*q*u*u*c.z+u*u*u*e.z}}if(pts.length===3){let a=pts[0],b=pts[1],c=pts[2];return{x:q*q*a.x+2*q*u*b.x+u*u*c.x,y:q*q*a.y+2*q*u*b.y+u*u*c.y,z:q*q*a.z+2*q*u*b.z+u*u*c.z}}let a=pts[0],b=pts[pts.length-1];return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:a.z+(b.z-a.z)*u}}
 function glowSprite(c){if(sprites.has(c))return sprites.get(c);const cv=d.createElement('canvas');cv.width=cv.height=128;const cc=cv.getContext('2d'),gr=cc.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,c);cc.fillStyle=gr;gr.addColorStop(.3,c);gr.addColorStop(1,'transparent');cc.fillRect(0,0,128,128);cc.globalCompositeOperation='destination-in';const mask=cc.createRadialGradient(64,64,0,64,64,64);mask.addColorStop(0,'rgba(0,0,0,0.75)');mask.addColorStop(.45,'rgba(0,0,0,0.25)');mask.addColorStop(1,'rgba(0,0,0,0)');cc.fillStyle=mask;cc.fillRect(0,0,128,128);sprites.set(c,cv);return cv}
 let galaxyCache=null;
 function galaxy(){if(galaxyCache)return galaxyCache;const cv=d.createElement('canvas');cv.width=cv.height=640;const c=cv.getContext('2d'),im=c.createImageData(640,640),p=im.data;
 // Deterministic multi-scale noise creates broad clouds, dust lanes and luminous spiral arms.
 const hash=(x,y)=>{let z=Math.sin(x*127.1+y*311.7)*43758.5453;return z-Math.floor(z)};
 const noise=(x,y)=>{let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v};
 const fb=(x,y)=>noise(x,y)*.54+noise(x*2.13+6,y*2.13)*.27+noise(x*4.4,y*4.4+3)*.13+noise(x*9.2,y*9.2)*.06;
 for(let y=0;y<640;y++)for(let x=0;x<640;x++){let X=(x-320)/320,Y=(y-320)/320,r=Math.hypot(X,Y),a=Math.atan2(Y,X),n=fb(X*5+11,Y*5+19),fine=fb(X*22+3,Y*22+5),tw=a-2.65*Math.log(r+.10)+n*1.4;
 let arm=Math.pow(.5+.5*Math.cos(tw*2),3.1),cloud=Math.pow(Math.max(0,n-.22)*1.55,1.45),rim=Math.exp(-Math.pow((r-.19)/.09,2)),hole=Math.min(1,Math.pow(r/.14,6));
 let lum=(arm*.70+.17)*cloud*(.38+fine*.75)*Math.exp(-r*.65)+rim*(.50+.40*Math.cos(a-1.2))*hole;
 let h=(a*.75+Math.log(r+.2)*.7+n*2.4+10)%(Math.PI*2),R=.50+.48*Math.cos(h),G=.50+.48*Math.cos(h-2.1),B=.50+.48*Math.cos(h+2.1),white=Math.pow(Math.max(0,lum-.18),1.3)*.75;
 const i=(y*640+x)*4,star=hash(x,y)>.9989&&r>.2?120:0;
 p[i]=Math.min(255,3+hole*(lum*(80+R*220)+white*250)+star);p[i+1]=Math.min(255,5+hole*(lum*(70+G*210)+white*235)+star);p[i+2]=Math.min(255,14+hole*(lum*(100+B*230)+white*190)+star);p[i+3]=255;}
 c.putImageData(im,0,0);galaxyCache=cv;return cv;
 }
 function render(){if(!g||!W||!H)return;const vb=svg.viewBox.baseVal,sr=svg.getBoundingClientRect(),hr=host.getBoundingClientRect(),sc=Math.min(sr.width/vb.width,sr.height/vb.height);if(!sc||!isFinite(sc))return;
 g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);g.translate(sr.left-hr.left+(sr.width-vb.width*sc)/2,sr.top-hr.top+(sr.height-vb.height*sc)/2);g.scale(sc,sc);g.translate(-vb.x,-vb.y);
 const pref=getPrefs(),moving=pref.speed!=='off'&&!reduced.matches&&(!psjIdle||effects);offsets=new Map(nodeData.map(n=>{const o=bioOffset(n,cx,cy,clock,pref,moving);if(psjIdle&&idlePulse){const dx=n.x-cx,dy=n.y-cy;o.x+=-dx*.22*idlePulse+idleSide*27*idlePulse;o.y+=-dy*.22*idlePulse;o.z-=110*idlePulse;o.scale*=1-.13*idlePulse}return[n,o]}));
 if(psjIdle&&pref.network==='universe'){
 const phase=idlePulse,dx=idleSide*phase*65,zoom=1+phase*.23;
 g.save();g.translate(cx+dx,cy);g.scale(zoom,zoom);g.rotate(phase*.18+(cosmicRun?cosmicTime*.045:0));g.drawImage(galaxy(),-530,-530,1060,1060);g.restore();
 // A few luminous anchor ribbons only; keep the galaxy open, not a web of silk.
 g.save();g.globalCompositeOperation='screen';
 for(const n of nodeData){const o=offset(n),q=project({x:n.x+o.x,y:n.y+o.y,z:n.z+o.z}),vx=q.x-cx,vy=q.y-cy,r=Math.hypot(vx,vy);if(r<45)continue;const core=nodeData.find(a=>a.e.classList.contains('osCore')||a.e.classList.contains('osHub')&&Math.hypot(a.x-cx,a.y-cy)<5),co=offset(core),cp=core?project({x:core.x+co.x,y:core.y+co.y,z:core.z+co.z}):project({x:cx,y:cy,z:0}),ex=cp.x,ey=cp.y,c=palette[n.i%7];
 const grad=g.createLinearGradient(q.x,q.y,ex,ey);grad.addColorStop(0,c);grad.addColorStop(.5,c+'80');grad.addColorStop(1,c+'dc');g.strokeStyle=grad;g.lineCap='round';
 for(let b=0;b<3;b++){g.beginPath();g.moveTo(q.x,q.y);g.bezierCurveTo(q.x-vx*.28-vy*.14+b*3,q.y-vy*.28+vx*.14,ex+vx*.22+vy*.14,ey+vy*.22-vx*.14,ex,ey);g.globalAlpha=b===0?.18:.6;g.lineWidth=b===0?9:b===1?2.2:.7;g.stroke()}
 }g.restore();g.globalAlpha=1;
 // Visible tunnel motion: colored particles travel in depth toward the hole and reverse on outward phases.
 if(cosmicRun){g.save();g.globalCompositeOperation='screen';const t=cosmicTime,inward=Math.floor(t/8)%2===0,progress=t%8/8,env=(.38+.62*Math.pow(Math.sin(Math.PI*progress),2))*(idleActive?1:.83),travel=-.25*(inward?progress*8:8-progress*8);
 for(let j=0;j<115;j++){let u=(j*.137+travel+10)%1;if(u<0)u+=1;let angle=j*2.399963+u*2.8+t*.16,r=35+u*u*470,xx=cx+dx+Math.cos(angle)*r,yy=cy+Math.sin(angle)*r*.86,tail=14+env*54*u,c=palette[j%7];g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+Math.cos(angle)*tail,yy+Math.sin(angle)*tail*.86);g.strokeStyle=c;g.globalAlpha=env*(.15+.65*u);g.lineWidth=.7+2.5*u;g.stroke()}
 g.restore();g.globalAlpha=1}
 }
 if(pref.network!=='universe'){g.globalCompositeOperation='screen';for(let i=0;i<(pref.density==='high'?54:pref.density==='low'?12:27);i++){let a=i*2.399963,rr=38+(i%13)*15,q=project({x:cx+Math.cos(a)*rr,y:cy+Math.sin(a)*rr*1.3,z:100*Math.sin(a*1.4)}),rad=(60+(i%6)*15)*q.k;let c=pref.cloudColor==='random'?(cloudLines[Math.floor(i/3)*7%Math.max(1,cloudLines.length)]?.c||palette[i%7]):pref.palette==='rainbow'?palette[i%7]:color(svg,i);g.globalAlpha=.28+(i%3)*.045;g.drawImage(glowSprite(c),q.x-rad,q.y-rad,rad*2,rad*2)}g.globalCompositeOperation='source-over';g.globalAlpha=1}
 for(const l of lines){if(psjIdle&&pref.network==='universe')continue;g.beginPath();let samples=l.neb?12:8;for(let j=0;j<=samples;j++){const q=project(deform(l,j/samples,pref,moving));if(j===0)g.moveTo(q.x,q.y);else g.lineTo(q.x,q.y)}g.strokeStyle=l.c;if(pref.density==='high'){g.lineCap='round';g.lineJoin='round';if(l.neb||l.i%4===0){g.globalAlpha=.095;g.lineWidth=l.w*5+1.6;g.stroke()}g.globalAlpha=clamp(l.o*1.65,.15,.85);g.lineWidth=l.w*1.55;g.stroke()}else{g.globalAlpha=clamp(l.o,.09,.95);g.lineWidth=l.w;g.stroke()}}
 for(const a of stars){if(psjIdle&&pref.network==='universe'&&a.i%4!==0)continue;const o=offset(a.anchor),phase=a.i*2.399963,dr=moving?clock*(.28+(a.i%7)*.04):0,q=project({x:a.x+o.x+(moving?19*Math.sin(dr+phase):0),y:a.y+o.y+(moving?22*Math.cos(dr*.8+phase):0),z:a.z+o.z+(moving?27*Math.sin(dr*.7+phase):0)});g.beginPath();g.arc(q.x,q.y,Math.max(.45,a.r*q.k),0,Math.PI*2);g.fillStyle=a.c;g.globalAlpha=.55+.3*Math.sin(a.i+(moving?clock:0));g.fill()}
 for(const l of flow){if(psjIdle&&pref.network==='universe')continue;let u=moving?((clock/(4+l.i%7)+l.i*.137)%1+1)%1:.6;const q=project(deform(l,u,pref,moving));g.beginPath();let ls=pref.lightSize,r=ls==='small'?1.1:ls==='large'?3.5:ls==='normal'?2:[1.1,2.2,3.5][l.i%3];g.arc(q.x,q.y,r*q.k,0,Math.PI*2);g.fillStyle=l.c;g.globalAlpha=.9;g.fill()}g.globalAlpha=1;
 const order=nodeData.map(n=>{const o=offset(n);return{n,o,p:project({x:n.x+o.x,y:n.y+o.y,z:n.z+o.z})}}).sort((a,b)=>a.p.z-b.p.z);
 const orderKey=order.map(o=>o.n.i).join(',');if(!pointers.size||dragged||gesture){for(const {n,o,p:q} of order){n.e.setAttribute('transform','translate('+q.x.toFixed(2)+' '+q.y.toFixed(2)+') scale('+clamp(q.k*o.scale,.65,1.6).toFixed(3)+')');const v=n.e.querySelector('.osNodeVisual');if(v){const active=pref.iconDepth==='3d'&&mode!=='flat';v.style.setProperty('--psj-rx',(active?clamp(Math.sin(ax)*18,-18,18):0).toFixed(1)+'deg');v.style.setProperty('--psj-ry',(active?clamp(Math.sin(ay)*18,-18,18):0).toFixed(1)+'deg')}}if(orderKey!==ordered&&!pointers.size&&performance.now()>autoWait){ordered=orderKey;for(const {n} of order)svg.append(n.e)}}

 }
 function frame(now){raf=0;if(dead||!svg.isConnected||!visible||d.hidden||!g){last=0;return}let pr=getPrefs(),run=pr.speed!=='off'&&!reduced.matches&&(!psjIdle||effects);idleState(now,pr,run);let auto=run&&(mode==='auto'||mode==='mixed')&&!pointers.size&&now>autoWait&&(!psjIdle||idleActive&&pr.network!=='universe');
 if(!last)last=now-50;if(now-last>=50||dirty){let dt=clamp((now-last)/1000,0,.12);last=now;if(run&&!pointers.size&&now>autoWait){clock+=dt*({slow:.5,medium:1,fast:1.7}[pr.speed]||.5);let sign=pr.dir==='left'?-1:pr.dir==='right'?1:(Math.floor(clock/35)%2?-1:1);if(!psjIdle||idleActive&&pr.network!=='universe')spin+=sign*dt*({slow:.018,medium:.035,fast:.065}[pr.speed]||.018)}if(auto){let sign=pr.dir==='left'?-1:pr.dir==='right'?1:(Math.floor(clock/35)%2?-1:1);ay+=sign*dt*({slow:.06,medium:.12,fast:.24}[pr.speed]||.06);ax+=Math.sin(clock*.27)*dt*.028;az+=Math.sin(clock*.15)*dt*.013}render();dirty=false}if(run||pointers.size)wake()
 }
 function wake(){if(!dead&&g&&visible&&!d.hidden&&!raf)raf=requestAnimationFrame(frame)}
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;ro?.observe(host);const io=typeof IntersectionObserver==='function'?new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible){dirty=true;wake()}else if(raf){cancelAnimationFrame(raf);raf=0;last=0}}):null;io?.observe(host);
 const visibility=()=>{if(psjIdle)activity();if(d.hidden){if(raf)cancelAnimationFrame(raf);raf=0;last=0}else{dirty=true;wake()}};d.addEventListener('visibilitychange',visibility);
 const motionChange=()=>{dirty=true;wake()};reduced.addEventListener?.('change',motionChange);
 const mo=new MutationObserver(()=>{let m=p.dataset.motion+'|'+getPrefs().dir;if(m!==lastMotion){lastMotion=m;dirty=true;wake()}});mo.observe(p,{attributes:true,attributeFilter:['data-motion','style']});
 function mark(){p.dataset.zoomGesture='1';suppress=Date.now()+500;gesture=true;autoWait=performance.now()+1800}
 function pair(){let [a,b]=[...pointers.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
 svg.setAttribute('data-noswipe','1');svg.addEventListener('wheel',e=>{e.preventDefault();zoom(z*Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});
 svg.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;if(!pointers.size){dragged=false;gesture=false;pinch=null;tapNode=e.target.closest?.('a.osNode')||null;autoWait=performance.now()+1800}pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});if(pointers.size===2){tapNode=null;pinch=pair();mark();for(const id of pointers.keys())try{svg.setPointerCapture(id)}catch(_){}}});
 svg.addEventListener('pointermove',e=>{let a=pointers.get(e.pointerId);if(!a)return;let b={x:e.clientX,y:e.clientY,sx:a.sx,sy:a.sy};pointers.set(e.pointerId,b);if(pointers.size>=2){const q=pair();if(pinch){zoom(z*q.d/Math.max(pinch.d,1),q.x,q.y);pan(pinch,q)}pinch=q;mark();return}if(gesture)return;let dx=b.x-a.x,dy=b.y-a.y;if(!dragged&&Math.hypot(b.x-b.sx,b.y-b.sy)<7)return;if(mode==='flat'&&z<=1)return;dragged=true;tapNode=null;mark();gesture=false;try{svg.setPointerCapture(e.pointerId)}catch(_){}if(mode==='flat'||e.shiftKey)pan(a,b);else if(mode!=='auto'){ay+=dx*.009;ax+=dy*.009;az+=dx*dy*.000045;dirty=true;wake()}});
 function end(e){if(!pointers.has(e.pointerId))return;const a=pointers.get(e.pointerId),tap=e.type==='pointerup'&&pointers.size===1&&!dragged&&!gesture&&Math.hypot(e.clientX-a.sx,e.clientY-a.sy)<7?tapNode:null;pointers.delete(e.pointerId);tapNode=null;if(tap&&tap.isConnected){e.preventDefault();suppress=Date.now()+600;setTimeout(()=>{if(tap.isConnected)tap.onclick?.({preventDefault(){}})},0);}if(gesture||dragged){mark();setTimeout(()=>{if(!pointers.size)delete p.dataset.zoomGesture},520)}if(!pointers.size){pinch=null;gesture=false;dragged=false}autoWait=performance.now()+1800;wake()}
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);svg.addEventListener('lostpointercapture',end);
 svg.addEventListener('click',e=>{if(Date.now()<suppress&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}},true);
 current={stop(){dead=true;if(raf)cancelAnimationFrame(raf);ro?.disconnect();io?.disconnect();mo.disconnect();reduced.removeEventListener?.('change',motionChange);d.removeEventListener('visibilitychange',visibility);if(psjIdle)for(const event of ['pointerdown','pointermove','keydown','wheel','touchstart'])d.removeEventListener(event,activity,true);canvas.remove();delete p.dataset.osBioCanvas;delete p.dataset.zoomGesture}};
 adjust();setMode(mode);resize()
}
window.VRTAdminZoom={mount};try{mount(d.getElementById('osGraphHome'))}catch(e){console.error('VRT orbit init',e)}
})();


document.addEventListener('click',function(e){const b=e.target.closest?.('#osGraphHome [data-os-action]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(b.dataset.osAction==='main')window.VRTAdminNav?.main();else if(b.dataset.osAction==='close')window.VRTAdminNav?.close();else window.VRTAdminNav?.toggle()},true);

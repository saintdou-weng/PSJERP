/* VRT AC 平台列表＋圖表外觀 v1.0（2026-12-10）
   Paul：「SEC、GASCheck、GA-EXP 的列表格式也照生產的，動態圖表也是。」
   做法（只改外觀，不改資料、不改按鈕與連結）：
   1. 列表：載入共用的「第一欄固定」(vrt-sticky-col-v1.js)；表頭在捲動框內固定在上方；
      數字欄等寬字；滑過／點到的列淡色標示；列與列之間細線（跟 PROD 生產頁一樣好對行）。
   2. 動態圖表（Chart.js）：第一次畫出來時像 PROD 一樣一塊塊長出來——長條由下往上、由左到右依序出現，
      折線由左到右畫出；之後資料同步重畫不再重播（不會一直閃）。系統設定「減少動態」時不播。
   3. 頁面上自己畫的長條（寬度用 % 的 <i>）第一次出現時由左往右長出。
   表格加 class="no-vrt-list" 可略過本檔的列表樣式。 */
(function(w,d){'use strict';
if(w.VRTAcLook)return;
var RM=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 1. 第一欄固定 */
try{if(!w.VRTStickyCol&&!d.querySelector('script[data-vsc]')){var s=d.createElement('script');s.src='https://saintdou-weng.github.io/PSJERP/vrt-sticky-col-v1.js?v=20261210.5';s.defer=true;s.setAttribute('data-vsc','1');(d.head||d.documentElement).appendChild(s)}}catch(e){}
/* 列表樣式 */
var CSS=
'table:not(.no-vrt-list) td,table:not(.no-vrt-list) th{font-variant-numeric:tabular-nums}'+
'table:not(.no-vrt-list)>tbody>tr{transition:background-color .15s}'+
'table:not(.no-vrt-list)>tbody>tr:hover>td{background-image:linear-gradient(rgba(21,101,192,.07),rgba(21,101,192,.07))}'+
'table:not(.no-vrt-list)>tbody>tr.vrt-row-on>td{background-image:linear-gradient(rgba(21,101,192,.13),rgba(21,101,192,.13))}'+
'.vrt-thead-stick>thead>tr>th{position:sticky;top:0;z-index:3;background:var(--vsc-bg,var(--card,#fff))}'+
'.vrt-thead-stick>thead>tr>th.vsc-c{z-index:5}'+
'.vrt-bar-grow{animation:vrtBarGrow .9s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--vrt-bd,0s);transform-origin:left center}'+
'@keyframes vrtBarGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}'+
'@media (prefers-reduced-motion: reduce){.vrt-bar-grow{animation:none}}';
function css(){if(d.getElementById('vrtAcLookCss'))return;var x=d.createElement('style');x.id='vrtAcLookCss';x.textContent=CSS;(d.head||d.documentElement).appendChild(x)}
/* 表頭固定：只在表格自己的捲動框有限高（可上下捲）時才加，避免影響整頁 */
function heads(){d.querySelectorAll('table').forEach(function(t){if(t.__vrtH||t.classList.contains('no-vrt-list')||!t.tHead)return;
 for(var e=t.parentElement,i=0;e&&i<4&&e!==d.body;e=e.parentElement,i++){var cs=getComputedStyle(e);if((cs.overflowY==='auto'||cs.overflowY==='scroll')&&e.clientHeight>0&&e.scrollHeight>e.clientHeight+4){t.classList.add('vrt-thead-stick');t.__vrtH=1;return}}})}
/* 點列時淡色標示（不攔截原本的點擊） */
d.addEventListener('click',function(e){var tr=e.target.closest&&e.target.closest('table:not(.no-vrt-list)>tbody>tr');if(!tr)return;var tb=tr.parentElement;var on=tb.querySelector('tr.vrt-row-on');if(on&&on!==tr)on.classList.remove('vrt-row-on');tr.classList.add('vrt-row-on')},true);
/* 3. 自己畫的 % 長條：第一次出現長出來 */
function bars(){if(RM)return;var n=0;d.querySelectorAll('i[style*="width"],span[style*="width"]').forEach(function(b){if(b.__vrtB)return;b.__vrtB=1;var st=b.getAttribute('style')||'';if(!/width\s*:\s*[\d.]+%/.test(st))return;var p=b.parentElement;if(!p||p.offsetHeight>24||p.offsetWidth<30)return;if(b.closest('.vsp,.no-vrt-anim'))return;
 b.style.setProperty('--vrt-bd',Math.min(n++,24)*0.04+'s');b.classList.add('vrt-bar-grow');setTimeout(function(){b.classList.remove('vrt-bar-grow')},2200)})}
/* 2. Chart.js：第一次畫圖依序長出，之後不重播 */
function chart(){var C=w.Chart;if(!C||C.__vrtLook)return !!C;C.__vrtLook=1;if(RM)return true;
 try{C.register({id:'vrtStagger',beforeInit:function(ch){ch.__vrtFirst=true},afterRender:function(ch){if(ch.__vrtFirst&&!ch.__vrtT){ch.__vrtT=setTimeout(function(){ch.__vrtFirst=false},2500)}}});
  var A=C.defaults.animation||{};var dur=A.duration||900;
  C.defaults.animation=Object.assign({},A,{duration:Math.max(dur,900),easing:'easeOutCubic',
   delay:function(ctx){var ch=ctx.chart;if(!ch||!ch.__vrtFirst||ctx.type!=='data'||ctx.mode!=='default')return 0;return Math.min(ctx.dataIndex,40)*55+ctx.datasetIndex*140}});
  /* 資料同步重畫（chart.update()）時：短動畫、不重播長條 */
  C.defaults.transitions=C.defaults.transitions||{};C.defaults.transitions.active=Object.assign({},C.defaults.transitions.active||{},{animation:{duration:200}});
 }catch(e){}return true}
var tries=0;function waitChart(){if(chart()||tries++>40)return;setTimeout(waitChart,500)}
var q=0;function scan(){q=0;try{css();heads();bars()}catch(e){}}
function queue(){if(q)return;q=1;setTimeout(scan,200)}
function start(){css();waitChart();scan();try{new MutationObserver(function(rs){for(var i=0;i<rs.length;i++)if(rs[i].addedNodes.length){queue();return}}).observe(d.body,{childList:true,subtree:true})}catch(e){}
 w.addEventListener('resize',queue,{passive:true});setTimeout(queue,1500)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
w.VRTAcLook={version:'1.0',scan:queue};
})(window,document);

/* Shared VRT display-only fold control; independent of motion preferences. */
(function(){if(!/^\/(?:ac-hra-pay|ac-hra-portal|ac-gascheck|ac-gas-sec|ac-ga-exp|ac-audit)\//i.test(location.pathname)||window.VRTSectionFold||document.querySelector('script[src*="vrt-section-fold-v1.js"]'))return;if(new URLSearchParams(location.search).has('qr'))return;const s=document.createElement('script');s.src='https://saintdou-weng.github.io/ac-admin/shared/vrt-section-fold-v1.js?v=20261212.2';s.defer=true;(document.head||document.documentElement).appendChild(s)})();

/* Shared one-time page entry; existing chart replay and platform preferences stay unchanged. */
(function(w,d){if(w.VRTPageEntrance||d.querySelector('script[data-vrt-page-entrance]'))return;var s=d.createElement('script');s.src='https://saintdou-weng.github.io/ac-admin/shared/vrt-page-entrance-v1.js?v=20261214.1';s.defer=true;s.setAttribute('data-vrt-page-entrance','1');(d.head||d.documentElement).appendChild(s)})(window,document);

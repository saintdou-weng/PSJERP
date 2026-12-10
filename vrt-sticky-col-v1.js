/* VRT 表格第一欄固定 v1.0（2026-12-10）
   Paul：「把組別固定好，拉向右邊時一樣可以看到是哪些組，但這固定的欄位不能佔空間，以免旁邊的數據看不到；
          PSJERP、PSJHR、PSJGAS 的分頁有這種移動後看不到第一欄的列表都調整跟固定，要舒適易懂、容易拉動，不影響原有功能及連結。」
   做法（自動、只讀版面，不改資料也不改任何點擊／連結）：
   - 只處理「真的需要左右拉」的表格（外層可橫向捲動、而且表格比外框寬）。
   - 第一欄 position:sticky 固定在左邊，背景用表格所在卡片的顏色（不透明），右邊一條細陰影，往右拉時才出現。
   - 第一欄最寬 min(34vw,150px)，手機最寬 30vw；太長的字自動換行（不截斷資料），滑鼠停留可看全名（title），原本的連結照樣可點。
   - 表頭第一格同時固定上方與左方；跨欄（colspan）的格子、已經固定過的表格（例如 PROD 熱圖）不動。
   - 頁面重畫、切分頁、改視窗大小時自動重新判斷；可在表格加 class="no-sticky-col" 關掉。 */
(function(w,d){'use strict';
if(w.VRTStickyCol)return;
var CSS=
'table.vsc-on>thead>tr>th.vsc-c,table.vsc-on>tbody>tr>th.vsc-c,table.vsc-on>tbody>tr>td.vsc-c,table.vsc-on>tfoot>tr>td.vsc-c,table.vsc-on>tfoot>tr>th.vsc-c,table.vsc-on>tr>td.vsc-c,table.vsc-on>tr>th.vsc-c'+
'{position:sticky!important;left:0;z-index:2;background:var(--vsc-bg,#fff)!important;background-clip:padding-box}'+
'table.vsc-on.vsc-wide .vsc-c{width:var(--vsc-max,min(34vw,150px));min-width:0;max-width:var(--vsc-max,min(34vw,150px));white-space:normal!important;overflow-wrap:anywhere;line-height:1.25}'+
'table.vsc-on>thead>tr>th.vsc-c{z-index:4}'+
'.vsc-scrolled>table.vsc-on .vsc-c,.vsc-scrolled table.vsc-on .vsc-c{box-shadow:6px 0 8px -6px rgba(0,0,0,.45)}'+
'@media(max-width:640px){table.vsc-on .vsc-c{--vsc-max:30vw}}'+
'table.vsc-fit{min-width:100%!important}';
function css(){if(d.getElementById('vscCss'))return;var s=d.createElement('style');s.id='vscCss';s.textContent=CSS;(d.head||d.documentElement).appendChild(s)}
function scrollerOf(t){for(var e=t.parentElement,i=0;e&&i<6&&e!==d.body;e=e.parentElement,i++){var s=getComputedStyle(e).overflowX;if(s==='auto'||s==='scroll')return e}
 var ts=getComputedStyle(t);if((ts.overflowX==='auto'||ts.overflowX==='scroll')&&ts.display==='block')return t;return null}
function opaqueBg(e){for(;e&&e!==d.documentElement;e=e.parentElement){var c=getComputedStyle(e).backgroundColor;if(c&&c!=='transparent'&&!/rgba\([^)]*,\s*0\s*\)$/.test(c)){var m=c.match(/rgba?\(([^)]+)\)/);if(m){var p=m[1].split(',').map(Number);if(p.length<4||p[3]>=.85)return c;return 'rgb('+p[0]+','+p[1]+','+p[2]+')'}return c}}
 var b=getComputedStyle(d.body).backgroundColor;return(b&&b!=='transparent'&&!/,\s*0\)$/.test(b))?b:'#fff'}
function firstCells(t){var out=[];var rows=t.rows;for(var i=0;i<rows.length;i++){var c=rows[i].cells[0];if(!c||c.colSpan>1)continue;if(rows[i].closest('table')!==t)continue;out.push(c)}return out}
/* 已經固定在左邊才跳過；只是表頭固定在上方（sticky top）的不算 */
function already(t){var r=(t.tBodies[0]&&t.tBodies[0].rows[0])||t.rows[1]||t.rows[0];var c=r&&r.cells[0];if(!c)return true;if(c.classList.contains('vsc-c'))return false;var cs=getComputedStyle(c);return cs.position==='sticky'&&cs.left!=='auto'}
function apply(t){if(t.classList.contains('no-sticky-col')||t.closest('.no-sticky-col'))return;if(!t.rows||t.rows.length<2)return;
 var sc=scrollerOf(t);var need=sc&&sc.scrollWidth>sc.clientWidth+6;
 /* v1.1 手機：表格被 CSS 寫死最小寬度（例如 PSJHR 列表 min-width:560px），只有 4 欄也被撐開、一個畫面只看到期間＋一欄；
    拿掉寫死的最小寬度，欄位照內容自然寬度排，排得下就不用拉，排不下才固定第一欄。 */
 if(need&&!t.classList.contains('vsc-fit')){var mw=parseFloat(getComputedStyle(t).minWidth)||0;if(mw>sc.clientWidth+6){t.classList.add('vsc-fit');need=sc.scrollWidth>sc.clientWidth+6}}
 if(!need){if(t.classList.contains('vsc-on')){t.classList.remove('vsc-on');t.querySelectorAll('.vsc-c').forEach(function(c){c.classList.remove('vsc-c')})}return}
 if(!t.classList.contains('vsc-on')&&already(t))return;
 if(t.rows[0].cells.length<3)return;
 t.classList.add('vsc-on');t.style.setProperty('--vsc-bg',opaqueBg(t));
 firstCells(t).forEach(function(c){if(!c.classList.contains('vsc-c')){c.classList.add('vsc-c');if(!c.title){var tx=(c.innerText||c.textContent||'').trim();if(tx&&tx.length>8)c.title=tx.slice(0,200)}}});
 var cap=Math.min(w.innerWidth*(w.innerWidth<=640?.30:.34),150),fc=t.rows[0].cells[0];if(fc&&fc.offsetWidth>cap+8)t.classList.add('vsc-wide');
 if(!sc.__vsc){sc.__vsc=1;var f=function(){sc.classList.toggle('vsc-scrolled',sc.scrollLeft>2)};sc.addEventListener('scroll',f,{passive:true});f()}}
/* 分頁裡內嵌的其他平台頁面（同網域 iframe，例如 PSJGA 裡的 GASCheck／SEC／GA-EXP，PSJERP 裡的 PROD）也自動套用 */
var SRC='https://saintdou-weng.github.io/PSJERP/vrt-sticky-col-v1.js?v=20261210.5';
function frames(){try{d.querySelectorAll('iframe').forEach(function(f){try{var cw=f.contentWindow,cd=f.contentDocument;if(!f.__vscL){f.__vscL=1;f.addEventListener('load',function(){setTimeout(frames,300)})}
 if(!cd||!cd.head||cw.VRTStickyCol||cd.querySelector('script[data-vsc]'))return;var x=cd.createElement('script');x.src=SRC;x.setAttribute('data-vsc','1');cd.head.appendChild(x)}catch(_){}})}catch(_){}}
var q=0;function scan(){q=0;try{css();d.querySelectorAll('table').forEach(apply);frames()}catch(e){}}
/* v1.1.1 只用 setTimeout（requestIdleCallback 在某些內嵌頁不會回呼，旗標卡住後就再也不重掃） */
function queue(){if(q&&Date.now()-q<1500)return;q=Date.now();setTimeout(scan,150)}
function start(){scan();try{new MutationObserver(function(rs){for(var i=0;i<rs.length;i++){var r=rs[i];for(var j=0;j<r.addedNodes.length;j++){var n=r.addedNodes[j];if(n.nodeType===1&&(n.tagName==='TABLE'||n.tagName==='TR'||n.querySelector&&n.querySelector('table,tr'))){queue();return}}}}).observe(d.body,{childList:true,subtree:true})}catch(e){}
 w.addEventListener('resize',queue,{passive:true});d.addEventListener('click',function(){setTimeout(queue,250)},true);setTimeout(queue,1500);setTimeout(queue,4000)}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',start);else start();
w.VRTStickyCol={version:'1.1.1',scan:queue};
})(window,document);

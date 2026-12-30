/* Original ERP miniature landmarks; lightweight projected 3D geometry, no external assets. */
(()=>{'use strict';
const palettes={master:['#407fd5','#d9eaf5'],order:['#477de6','#ebe3d1'],bom:['#538be7','#c3d9df'],purchase:['#16b3a3','#d0e7d9'],receive:['#e6a331','#f3e1be'],stock:['#d6a133','#dacbb0'],prod:['#e45e64','#e2e3df'],ship:['#ee8250','#c9d7de'],cost:['#a487ee','#e3d9f0']};
function render(cv,id){const ctx=cv.getContext('2d');if(!ctx)return;let W=560,H=300;cv.width=W;cv.height=H;const [accent,wall]=palettes[id]||palettes.master;let jobs=[],theta=-.72,ct=Math.cos(theta),st=Math.sin(theta),sc=68;
const proj=([x,y,z])=>[W/2+(x*ct-z*st)*sc,H*.67+(x*st+z*ct)*sc*.48-y*sc];
const depth=([x,y,z])=>x*st+z*ct+y*.32;
function shade(c,f){let n=parseInt(c.slice(1),16);return 'rgb('+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(Math.min(255,v*f))).join(',')+')'}
function face(points,c){jobs.push({d:points.reduce((a,p)=>a+depth(p),0)/points.length,draw(){let ps=points.map(proj);ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#13283c22';ctx.lineWidth=.6;ctx.stroke()}})}
function box(x,y,z,w,h,d,c){let a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2,g=y+h;face([[a,y,e],[b,y,e],[b,g,e],[a,g,e]],shade(c,.62));face([[b,y,e],[b,y,f],[b,g,f],[b,g,e]],shade(c,.78));face([[a,y,f],[a,y,e],[a,g,e],[a,g,f]],shade(c,.81));face([[b,y,f],[a,y,f],[a,g,f],[b,g,f]],shade(c,.91));face([[a,g,e],[b,g,e],[b,g,f],[a,g,f]],shade(c,1.15))}
function ball(x,y,z,rx,ry,c){let p=proj([x,y,z]);jobs.push({d:depth([x,y,z]),draw(){let g=ctx.createRadialGradient(p[0]-rx*sc*.28,p[1]-ry*sc*.4,1,p[0],p[1],Math.max(rx,ry)*sc);g.addColorStop(0,shade(c,1.28));g.addColorStop(.6,c);g.addColorStop(1,shade(c,.59));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p[0],p[1],rx*sc,ry*sc,0,0,Math.PI*2);ctx.fill()}})}
function tube(a,b,r,c){let p=proj(a),q=proj(b);jobs.push({d:(depth(a)+depth(b))/2,draw(){ctx.lineCap='round';ctx.strokeStyle=shade(c,.7);ctx.lineWidth=r*sc*2;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=r*sc*1.45;ctx.stroke()}})}
function person(x,z,c,skin='#e3b08c',pose='stand'){let seated=pose==='sit',h=seated?.59:.92;ball(x,.015,z,.23,.045,'#536773');for(let k of [-1,1]){tube([x+k*.09,.12,z+.03],[x+k*.09,h*.53,z],.075,'#344459');ball(x+k*.09,.09,z+.08,.092,.045,'#243447')}ball(x,h*.66,z,.20,.23,c);tube([x-.16,h*.75,z],[x-.25,h*.48,z+.07],.052,c);tube([x+.16,h*.75,z],[x+.27,h*.61,z+.16],.052,skin);ball(x+.27,h*.61,z+.16,.064,.069,skin);ball(x,h+.02,z,.157,.19,skin);ball(x,h+.135,z-.015,.168,.107,'#34323c');ball(x-.05,h+.04,z+.14,.019,.02,'#30303a');ball(x+.06,h+.04,z+.14,.019,.02,'#30303a');ball(x,h-.04,z+.15,.036,.008,'#a66355')}
function desk(x,z){box(x,.37,z,1.15,.075,.62,'#ac815c');for(let a of [-1,1])for(let b of [-1,1])box(x+a*.46,0,z+b*.22,.07,.37,.07,'#59616a')}
function laptop(x,z){box(x,.45,z,.43,.035,.31,'#637a8a');box(x,.48,z-.13,.43,.28,.05,'#344b65');box(x,.50,z-.10,.37,.22,.015,'#74c8e6')}
function crate(x,z,c='#b58d5d',y=0){box(x,y,z,.48,.36,.44,c);box(x,y+.36,z,.49,.018,.45,'#dfbd86')}
function shelf(x,z){for(let a of [-1,1])box(x+a*.57,0,z,.07,1.28,.48,'#58728b');for(let y of [.08,.48,.88,1.26])box(x,y,z,1.2,.055,.53,'#728ca0');for(let y of [.14,.54,.94])for(let a of [-.3,.28])crate(x+a,z,'#b58d5d',y)}
function building(x,z,w,d,h,c){box(x,0,z,w,h,d,c);box(x,h,z,w+.12,.11,d+.12,'#45627b');for(let i=0;i<3;i++)for(let j=0;j<2;j++)box(x+(i-1)*w*.27,.17+j*.44,z+d/2+.015,w*.19,.28,.035,'#69b5d2');box(x,0,z+d/2+.03,.32,.57,.07,'#355774')}
function truck(x,z,c){box(x,.13,z,1.62,.19,.65,'#43516a');box(x-.56,.28,z,.54,.47,.60,'#e9edf0');box(x-.78,.47,z,.04,.22,.48,'#78c8dd');box(x+.27,.31,z,1.03,.65,.65,c);for(let a of [-.52,.51])for(let b of [-.34,.34])ball(x+a,.15,z+b,.16,.16,'#29333c')}
function plant(x,z){box(x,0,z,.23,.25,.23,'#b27d59');ball(x,.44,z,.17,.23,'#4c946e');ball(x-.12,.37,z,.15,.13,'#76ae72')}
function sewing(x,z){desk(x,z);box(x,.45,z,.40,.09,.23,'#e2e8e5');box(x+.12,.52,z,.13,.22,.20,'#e2e8e5');box(x-.01,.71,z,.38,.09,.20,'#e2e8e5');box(x-.15,.45,z+.08,.35,.015,.31,'#5a83a7')}
function roll(x,z,c,y=.08){tube([x-.26,y+.11,z],[x+.26,y+.11,z],.115,c);ball(x+.26,y+.11,z,.11,.11,'#f0ddbd')}
const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#132f4c');bg.addColorStop(.65,'#0a1b31');bg.addColorStop(1,'#0b1827');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
for(let i=0;i<48;i++){let x=(i*103+17)%W,y=(i*37+13)%H;ctx.fillStyle=i%5===0?'#a7dafa99':'#8cc4f338';ctx.beginPath();ctx.arc(x,y,i%5===0?1.2:.65,0,7);ctx.fill()}
let glow=ctx.createRadialGradient(W/2,H*.65,8,W/2,H*.65,220);glow.addColorStop(0,accent+'60');glow.addColorStop(1,accent+'00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
box(0,-.22,0,5.35,.20,3.42,'#38566d');box(0,-.02,0,5.22,.045,3.29,wall);
for(let i=-2;i<=2;i++)box(i,.026,0,.015,.006,3.15,'#c4cdd0');
if(id==='master'){building(-1.12,-.48,2,1.13,1.5,wall);desk(.85,.65);laptop(.85,.65);person(1.5,.95,accent);plant(2,-.75);box(.2,.05,.98,.55,.10,.38,'#c59658')}
if(id==='order'){building(-1.22,-.6,1.95,1.05,1.35,wall);desk(.8,.45);laptop(.9,.45);for(let i=0;i<3;i++)box(.48,.45+i*.035,.55,.3,.03,.23,'#e9e5cd');person(.9,1.05,accent);person(-.25,.8,'#d19062')}
if(id==='bom'){desk(-.65,.28);for(let i=0;i<3;i++)roll(-.78,.06+i*.22,['#ce8d72','#5879ac','#80aaa0'][i],.46);shelf(1.55,-.7);person(.45,.9,accent);roll(-1.8,.8,'#d4bb75');roll(-1.28,.9,'#81a7bc')}
if(id==='purchase'){building(-1.2,-.6,1.9,1.2,1.3,wall);desk(.8,.5);laptop(.8,.5);person(.1,.9,'#5c90a0');person(1.6,.88,accent);crate(1.85,-.25);crate(1.35,-.32)}
if(id==='receive'){building(-1.2,-.65,2.12,1.1,1.35,wall);box(-1.2,0,-.06,.9,.95,.04,'#365268');truck(.72,.15,'#d9aa47');crate(-1.05,.80);crate(-1.6,.90);person(-.15,1.1,accent)}
if(id==='stock'){shelf(-1.25,-.52);shelf(.25,-.52);crate(-1.68,.65);crate(-1.18,.7);crate(1.72,.88);box(1.3,.16,.25,.7,.27,.56,'#e5b744');box(1.5,.38,.25,.09,.77,.49,'#45576b');box(1.85,.08,.12,.54,.09,.07,'#536474');box(1.85,.08,.38,.54,.09,.07,'#536474');for(let a of [-.23,.23])ball(1.3+a,.12,.56,.13,.13,'#293842');person(.45,1.0,'#558d9b')}
if(id==='prod'){box(0,0,-1.42,4.7,1.26,.12,'#c6d6dc');for(let i=-1;i<=1;i++){box(i*1.4,.65,-1.34,.94,.43,.04,'#79b6cc');sewing(i*1.45,.0);person(i*1.45,.65,i===0?accent:'#62929b','#d6a17c','sit')}roll(-1.8,1.1,'#5782a5');crate(1.6,1.05)}
if(id==='ship'){truck(.45,.68,'#d97c51');for(let i=0;i<2;i++){box(-1.13,i*.67,-.65,1.85,.65,.82,i?'#5f8eac':'#d07b5b');for(let j=0;j<10;j++)box(-1.94+j*.18,i*.67+.045,-.218,.035,.55,.02,'#9d665b')}person(1.55,-.6,accent);crate(-1.8,.65)}
if(id==='cost'){building(-1.2,-.5,1.85,1.15,1.5,wall);desk(.78,.65);laptop(.78,.65);person(1.45,1.05,accent);for(let i=0;i<4;i++)box(.15+i*.30,0,-.55,.23,.25+i*.17,.34,['#70c4c8','#68a8df','#b1a5e9','#c7b36c'][i]);plant(2,-.8)}
jobs.sort((a,b)=>a.d-b.d).forEach(j=>j.draw());
}
window.VRTErpLandmark=render;
})();

// احتفالات الفوز: 10 مشاهد × 7 مجموعات ألوان، بالدور عشان مايتكررش مشهد ورا بعضه.
{
const PAL=[['#ffe14a','#ff3fb4','#2fe3ff','#3df0c0'],['#ff7a3c','#ffd35c','#ff3b5f','#fff'],['#b9a0ff','#2fe3ff','#fff','#ff7ac8'],['#3df0c0','#ffe14a','#fff','#2fe3ff'],['#ff3b5f','#ff7ac8','#ffe14a','#fff'],['#ffd35c','#fff3c4','#ff9d5c','#fff'],['#2fe3ff','#8df3ff','#ff3fb4','#ffe14a']];
const SKY=[['#2a0a55','#6a1be0'],['#3b0a2a','#b3174f'],['#071a45','#1d5fd0'],['#06303a','#0b8a7d'],['#3a0838','#c0229a'],['#33180a','#b0601a'],['#12063a','#4c2bd0']];
const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const SH={
 bit(c,s){c.fillRect(-s,-s*.45,s*2,s*.9)},dot(c,s){c.beginPath();c.arc(0,0,s,0,TAU);c.fill()},
 star(c,s){c.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.45:s,a=i*TAU/10-TAU/4;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()},
 heart(c,s){c.beginPath();c.moveTo(0,s*.9);c.bezierCurveTo(-s*1.7,-s*.2,-s*.8,-s*1.2,0,-s*.35);c.bezierCurveTo(s*.8,-s*1.2,s*1.7,-s*.2,0,s*.9);c.fill()},
 petal(c,s){c.beginPath();c.ellipse(0,0,s*1.1,s*.55,0,0,TAU);c.fill()},
 coin(c,s,p){const w=Math.abs(Math.cos(p.a*2))*s+1;c.fillStyle='#b8720c';c.beginPath();c.ellipse(2,1,w,s,0,0,TAU);c.fill();c.fillStyle='#ffd35c';c.beginPath();c.ellipse(0,0,w,s,0,0,TAU);c.fill();c.fillStyle='#fff3c4';c.beginPath();c.ellipse(-w*.2,-s*.2,w*.35,s*.45,0,0,TAU);c.fill()},
 balloon(c,s){c.strokeStyle='#ffffff90';c.lineWidth=1.5;c.beginPath();c.moveTo(0,s*1.2);c.quadraticCurveTo(s*.4,s*2,0,s*3);c.stroke();c.beginPath();c.ellipse(0,0,s*.95,s*1.2,0,0,TAU);c.fill();c.beginPath();c.moveTo(-s*.2,s*1.35);c.lineTo(s*.2,s*1.35);c.lineTo(0,s*1.1);c.fill();c.fillStyle='#ffffff70';c.beginPath();c.ellipse(-s*.35,-s*.45,s*.18,s*.35,.5,0,TAU);c.fill()}};
function rays(c,W,H,t,col,n=14,al=.2){c.save();c.translate(W/2,H*.55);c.rotate(t*.25);c.globalAlpha=al;c.fillStyle=col;const R=Math.hypot(W,H);for(let i=0;i<n;i++){const a=i*TAU/n;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*R,Math.sin(a)*R);c.lineTo(Math.cos(a+TAU/n/2)*R,Math.sin(a+TAU/n/2)*R);c.fill()}c.restore()}
function step(c,P,dt,H){
  for(let i=P.length;i--;){const p=P[i];p.age=(p.age||0)+dt;if(p.age>p.l||p.y>H+140||p.y<-160){P.splice(i,1);continue}p.vx*=p.d;p.vy=p.vy*p.d+p.g*dt;p.x+=p.vx*dt+(p.sw?Math.sin(p.age*p.sw*2)*.7:0);p.y+=p.vy*dt;p.a=(p.a||0)+(p.v||0)*dt;const k=p.age/p.l;
   c.save();c.globalAlpha=p.tw?Math.sin(k*Math.PI):Math.min(1,(1-k)*3);c.fillStyle=p.c;if(p.st)c.fillRect(p.x,p.y-p.vy*.05,p.s,p.vy*.05);else{if(p.tr){c.strokeStyle=p.c;c.lineWidth=p.s*.8;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.07,p.y-p.vy*.07);c.stroke()}c.translate(p.x,p.y);if(!p.fl)c.rotate(p.a);const q=p.gr?.4+k*1.6:1;SH[p.sh](c,p.s*q,p)}c.restore()}}
const CROWN='<svg class="crown" viewBox="0 0 120 80"><path d="M10 70L4 18l28 22L60 4l28 36 28-22-6 52z" fill="#ffd35c" stroke="#b8720c" stroke-width="4" stroke-linejoin="round"/><path d="M10 62h100v14H10z" fill="#ff9d1c"/><circle cx="60" cy="50" r="7" fill="#ff3b5f"/><circle cx="30" cy="54" r="5" fill="#2fe3ff"/><circle cx="90" cy="54" r="5" fill="#2fe3ff"/></svg>';
const CUP='<svg class="cup" viewBox="0 0 120 130"><path d="M30 8h60v42q0 32-30 34-30-2-30-34z" fill="#ffd35c"/><path d="M30 18H10q0 34 26 38M90 18h20q0 34-26 38" fill="none" stroke="#ffd35c" stroke-width="8"/><path d="M53 82h14v20h18v14H35v-14h18z" fill="#e09a1c"/><path d="M42 16v28q0 16 8 24" stroke="#fff3c4" stroke-width="6" fill="none" stroke-linecap="round"/></svg>';
const ROCKET='<svg class="rocket" viewBox="0 0 120 150"><path d="M36 118l-8 30 18-14 14 16 14-16 18 14-8-30z" fill="#ff9d1c"/><path d="M46 118l14 28 14-28z" fill="#ffe14a"/><path d="M10 112q0-40 26-52v58zM110 112q0-40-26-52v58z" fill="#d1123f"/><path d="M28 120V52Q34 14 60 2q26 12 32 50v68z" fill="#f4f1ff"/><path d="M60 2q26 12 32 50v68H74V52Q72 20 60 2z" fill="#c9bfe8"/></svg>';
// كل مشهد: كلام، حركة الشخصية، خلفية، وجسيمات
const SC=[
{w:['نار يا','!'],m:'pop',add(P,t,W,H,C,z){if(t>z.n){z.n=t+rnd(.25,.5);const x=rnd(.12,.88)*W,y=rnd(.08,.45)*H,k=C[z.i++%4],q=z.i%3;for(let i=0;i<70;i++){const a=i*TAU/70,v=(q===1?(i%2?240:130):q===2?200+90*Math.sin(a*5):rnd(60,270));P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:90,d:.985,l:1.5,s:3,c:k,sh:'dot',tr:1})}}}},
{w:['مبروك يا','!'],m:'jump',add(P,t,W,H,C,z){if(t<3.6)for(let i=0;i<5;i++)for(const s of[0,1])P.push({x:s?W+5:-5,y:H*.85,vx:(s?-1:1)*rnd(120,W*1.1),vy:-rnd(.6,1.35)*H,g:H*1.1,d:.992,l:4,s:rnd(4,8),c:C[Math.random()*4|0],sh:'bit',v:rnd(-9,9)})}},
{w:['التاج لـ','!'],m:'crowned',x:CROWN,bg(c,W,H,t,C){rays(c,W,H,t,C[0],16,.28)},add(P,t,W,H,C){if(Math.random()<.5)P.push({x:rnd(0,W),y:rnd(0,H*.8),vx:0,vy:-15,g:0,d:1,l:1.1,s:rnd(4,11),c:C[Math.random()*4|0],sh:'star',v:2,tw:1})}},
{w:['','في الفضا!'],m:'fly',x:ROCKET,add(P,t,W,H,C){for(let i=0;i<3;i++)P.push({x:rnd(0,W),y:-10,vx:0,vy:rnd(500,1300),g:0,d:1,l:2,s:rnd(1,3),c:'#fff',sh:'dot',st:1});for(let i=0;i<3;i++)P.push({x:W/2+rnd(-18,18),y:H*.83,vx:rnd(-60,60),vy:rnd(150,360),g:0,d:.98,l:.8,s:rnd(5,13),c:C[Math.random()*2|0],sh:'dot'})}},
{w:['طاير من الفرحة يا','!'],f:['طايرة من الفرحة يا','!'],m:'float',add(P,t,W,H,C,z){if(t>z.n){z.n=t+.14;P.push({x:rnd(0,W),y:H+60,vx:rnd(-12,12),vy:-rnd(130,300),g:0,d:1,l:8,s:rnd(17,38),c:C[Math.random()*4|0],sh:'balloon',sw:rnd(1,3)})}}},
{w:['ديسكو','!'],m:'dance',bg(c,W,H,t,C){for(let i=0;i<6;i++){const a=Math.sin(t*1.7+i*1.1)*.55;c.save();c.translate(W*(i+.5)/6,-10);c.rotate(a);c.globalAlpha=.28;c.fillStyle=C[(i+(t*3|0))%4];c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.lineTo(W*.17,H*1.2);c.lineTo(-W*.17,H*1.2);c.fill();c.restore()}const n=8,s=W/n;c.globalAlpha=.75;for(let y=0;y<3;y++)for(let x=0;x<n;x++){c.fillStyle=(x*7+y*3+(t*4|0))%3?'#1a0833':C[(x+y+(t*4|0))%4];c.fillRect(x*s+2,H*.84+y*s*.55+2,s-4,s*.55-4)}c.globalAlpha=1},add(P,t,W,H,C){if(Math.random()<.35)P.push({x:rnd(0,W),y:rnd(0,H*.7),vx:0,vy:0,g:0,d:1,l:.7,s:rnd(5,13),c:'#fff',sh:'star',tw:1})}},
{w:['الكاس لـ','!'],m:'lift',x:CUP,add(P,t,W,H,C){if(Math.random()<.75)P.push({x:rnd(0,W),y:-20,vx:rnd(-20,20),vy:rnd(100,260),g:330,d:1,l:4,s:rnd(9,17),c:'',sh:'coin',v:rnd(2,5),fl:1})}},
{w:['قلوبنا مع','!'],m:'beat',add(P,t,W,H,C,z){for(let i=0;i<2;i++){z.a=(z.a||0)+.33;const v=210;P.push({x:W/2,y:H*.55,vx:Math.cos(z.a)*v,vy:Math.sin(z.a)*v,g:-10,d:1.004,l:3,s:rnd(8,18),c:C[z.i++%4],sh:'heart',v:0,gr:1})}}},
{w:['بووووم!','اكتسح!'],f:['بووووم!','اكتسحت!'],m:'slam',bg(c,W,H,t,C){const k=1+Math.sin(t*9)*.035;c.save();c.translate(W/2,H*.55);c.rotate(Math.sin(t*2)*.05);for(const[R,co]of[[.62,C[1]],[.5,C[0]],[.38,'#fff']]){c.fillStyle=co;c.beginPath();for(let i=0;i<32;i++){const r=(i%2?.72:1)*R*Math.min(W*1.25,H)*k,a=i*TAU/32;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()}c.restore();c.fillStyle='#ffffff26';for(let y=0;y<H;y+=22)for(let x=(y/22%2)*11;x<W;x+=22){const r=5*(1-y/H);if(r>0){c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}}},add(P,t,W,H,C,z){if(t>z.n){z.n=t+.9;for(let i=0;i<26;i++){const a=i*TAU/26;P.push({x:W/2,y:H*.55,vx:Math.cos(a)*480,vy:Math.sin(a)*480,g:0,d:.97,l:1.1,s:9,c:C[i%4],sh:'star',v:6})}}}},
{w:['ورد لـ','!'],m:'sway',x:'<img class="run" src="cat.webp" alt="">',bg(c,W,H,t,C){rays(c,W,H,-t,'#fff',10,.09)},add(P,t,W,H,C){for(let i=0;i<2;i++)P.push({x:rnd(-W*.2,W),y:-15,vx:rnd(20,90),vy:rnd(70,170),g:8,d:1,l:7,s:rnd(6,12),c:C[Math.random()*4|0],sh:'petal',v:rnd(-3,3),sw:rnd(1,3)})}}];
const css=document.createElement('style');css.textContent=`
#cel{position:fixed;inset:0;z-index:50;overflow:hidden;display:grid;place-items:center;border:0;padding:0;border-radius:0;color:#fff;font:400 20px/1.2 Lalezar,Tahoma,sans-serif;animation:celin .35s both}#cel.out{opacity:0;transition:opacity .35s}
#cel canvas{position:absolute;inset:0;width:100%;height:100%}
#cel h2{z-index:2;position:absolute;top:7%;inset-inline:16px;text-align:center;font-size:clamp(42px,13vw,84px);line-height:1.1;text-shadow:0 4px 0 #0006;overflow-wrap:anywhere}#cel h2 span{display:inline-block;margin-inline:.12em;animation:word .7s cubic-bezier(.2,1.7,.4,1) both}#cel h2 span:nth-child(2){animation-delay:.18s;color:#ffe14a}#cel h2 span:nth-child(3){animation-delay:.36s}
#cel .hero{position:absolute;top:29%;height:56%;aspect-ratio:64/76;display:flex;justify-content:center}#cel .hero.two{width:94%;aspect-ratio:auto;height:46%;top:36%}#cel .hero>img.me{height:100%;filter:drop-shadow(0 10px 0 #0004)}#cel .two>img.me{height:auto;width:50%;object-fit:contain}
#cel p{position:absolute;bottom:3%;font:600 15px 'Readex Pro',Tahoma,sans-serif;margin:0;background:#0006;padding:8px 16px;border-radius:20px}
.crown,.cup,.rocket,.run{position:absolute}.crown{width:44%;top:-13%;left:28%;animation:drop 1.1s .7s cubic-bezier(.3,1.6,.5,1) both}.two .crown{width:26%;left:37%;top:-4%}.cup{width:42%;left:29%;bottom:-3%;animation:rise 1s .6s cubic-bezier(.2,1.6,.4,1) both}.rocket{height:46%;left:0;right:0;margin:auto;top:72%;z-index:1}.run{height:42%;bottom:-10%;animation:run 6s linear both}
.pop{animation:pop .8s cubic-bezier(.2,1.7,.4,1) both}.jump{animation:jump .75s ease-in-out infinite}.crowned{animation:pop .7s both}.fly{animation:fly 1.6s cubic-bezier(.2,.9,.3,1) both,shake .12s 1.6s infinite}.float{animation:float 2.6s ease-in-out infinite}.dance{animation:dance .9s ease-in-out infinite}.lift{animation:pop .7s both}.beat{animation:beat .8s ease-in-out infinite}.slam{animation:slam .6s cubic-bezier(.3,1.5,.5,1) both,shake .1s .5s 5}.sway{animation:sway 2s ease-in-out infinite}
@keyframes celin{from{opacity:0}}@keyframes word{from{transform:scale(0) rotate(-14deg)}}@keyframes drop{from{transform:translateY(-90vh) rotate(-50deg)}}@keyframes rise{from{transform:translateY(80vh)}}@keyframes run{from{transform:translateX(90vw)}to{transform:translateX(-90vw)}}
@keyframes pop{from{transform:scale(0)}}@keyframes jump{0%,100%{transform:scale(1.06,.94)}50%{transform:translateY(-13%) scale(.96,1.05)}}@keyframes fly{from{transform:translateY(100vh)}}@keyframes shake{25%{translate:3px -2px}75%{translate:-3px 2px}}@keyframes float{0%,100%{transform:translateY(5%) rotate(-5deg)}50%{transform:translateY(-7%) rotate(5deg)}}
@keyframes dance{0%,100%{transform:rotate(-9deg) translateX(-7%)}25%,75%{transform:translateY(-6%)}50%{transform:rotate(9deg) translateX(7%)}}@keyframes beat{0%,100%{transform:scale(.96)}30%{transform:scale(1.08)}}@keyframes slam{from{transform:scale(6);opacity:0}}@keyframes sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
@media(prefers-reduced-motion:reduce){#cel *{animation:none!important}.run{display:none}}`;document.head.append(css);
let stop=null;
// o: {n رقم الاحتفال، av [شخصيات]، name، pics}
window.celebrate=o=>{stop?.(1);const n=Math.abs(o.n|0),s=SC[n%SC.length],C=PAL[n%7],B=SKY[n%7],two=o.av.length>1,fem=!two&&o.av[0]===1;
 const el=document.createElement('button');el.id='cel';el.dataset.scene=n%SC.length;el.setAttribute('aria-label','احتفال الفوز، دوس للتخطي');el.style.background=`linear-gradient(${B[0]},${B[1]})`;
 el.innerHTML=`<canvas></canvas><h2></h2><div class="hero ${two?'two':''} ${s.m}">${o.av.map(a=>`<img class="me" src="${o.pics[a===1?1:0]}" alt="">`).join('')}${s.x||''}</div><p>دوس للتخطي</p>`;
 const ws=o.tie?['تعادل!','نار!']:fem&&s.f||s.w,words=[ws[0].endsWith('لـ')?ws[0].slice(0,-2):ws[0],(ws[0].endsWith('لـ')?'لـ':'')+o.name,ws[1]].filter(Boolean);
 if(words.at(-1)==='!'){words.pop();words[words.length-1]+='!'}
 for(const w of words){const x=document.createElement('span');x.textContent=w;el.querySelector('h2').append(x,' ')}
 document.body.append(el);
 const cv=el.querySelector('canvas'),c=cv.getContext('2d'),r=Math.min(devicePixelRatio||1,2),W=el.clientWidth,H=el.clientHeight;cv.width=W*r;cv.height=H*r;c.scale(r,r);
 const P=[],z={n:0,i:0},t0=performance.now();let pt=t0,raf,dead=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function frame(now){const t=(now-t0)/1000,dt=Math.min(.04,(now-pt)/1000);pt=now;c.clearRect(0,0,W,H);s.bg?.(c,W,H,t,C);c.globalAlpha=1;if(t<6.2)s.add(P,t,W,H,C,z);if(o.tie)bolt(c,W/2,H*.3,H*.88,t);if(P.length>900)P.splice(0,P.length-900);
  step(c,P,dt,H);
  raf=requestAnimationFrame(frame)}
 if(!calm)raf=requestAnimationFrame(frame);
 const end=stop=now=>{if(dead)return;dead=1;clearTimeout(to);const kill=()=>{cancelAnimationFrame(raf);el.remove()};if(now===1)kill();else{el.classList.add('out');setTimeout(kill,350)}stop=null},to=setTimeout(end,calm?3000:7500);
 setTimeout(()=>el.addEventListener('click',end),500)};

// ---------- حركة سريعة بعد كل سؤال: 12 حركة للي جاوب صح، و5 للتعادل. مابتوقفش اللعب ----------
function bolt(c,x,y0,y1,t){const k=t*14|0;c.save();c.globalAlpha=.55+.45*Math.sin(t*40);for(const[w,co]of[[14,'#2fe3ff'],[5,'#fff']]){c.strokeStyle=co;c.lineWidth=w;c.lineJoin='round';c.beginPath();for(let i=0;i<=9;i++){const q=Math.sin((i+1)*(k%97+3)*12.9)*43758.5,d=(q-Math.floor(q)-.5)*70;c.lineTo(x+(i%9?d:0),y0+(y1-y0)*i/9)}c.stroke()}c.restore()}
const ring=(P,x,y,n,v,C,sh,s,o={})=>{for(let i=0;i<n;i++){const a=i*TAU/n;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:0,d:.97,l:1.1,s,c:C[i%C.length],sh,v:4,...o})}};
const one=C=>C[Math.random()*C.length|0];
// w: الكلام، m: الحركة، at: لحظة الانفجار، go: الجسيمات
const B1=[
{w:'صح يا',m:'b-up',at:.35,go(P,W,H,C){for(let i=0;i<70;i++)P.push({x:W/2,y:H*.8,vx:rnd(-260,260),vy:-rnd(300,900),g:900,d:.99,l:2,s:rnd(4,8),c:one(C),sh:'bit',v:rnd(-9,9)})}},
{w:'صاروخ يا',m:'b-dash',at:.05,go(P,W,H){for(let i=0;i<45;i++)P.push({x:rnd(0,W*1.6),y:rnd(H*.45,H*.95),vx:-rnd(700,1500),vy:0,g:0,d:.99,l:.9,s:rnd(2,4),c:'#fff',sh:'dot',tr:1})}},
{w:'لفّة ليك يا',f:'لفّة ليكي يا',m:'b-spin',at:.5,go(P,W,H,C){ring(P,W/2,H*.66,18,330,C,'star',11);ring(P,W/2,H*.66,12,190,C,'star',7)}},
{w:'كنز يا',m:'b-flip',at:.3,go(P,W){for(let i=0;i<32;i++)P.push({x:rnd(0,W),y:rnd(-300,-10),vx:0,vy:rnd(200,420),g:420,d:1,l:3,s:rnd(9,15),c:'',sh:'coin',v:rnd(2,5),fl:1})}},
{w:'هبطت يا',f:'هبطتي يا',m:'b-drop',at:.42,go(P,W,H,C){for(let i=0;i<50;i++){const d=i%2?1:-1;P.push({x:W/2,y:H*.93,vx:d*rnd(80,480),vy:-rnd(20,200),g:160,d:.96,l:1.3,s:rnd(5,14),c:one(C),sh:'dot'})}}},
{w:'ختم الجودة يا',m:'b-stamp',at:.3,go(P,W,H,C){for(let k=1;k<4;k++)ring(P,W/2,H*.66,30,k*170,[C[k%4]],'dot',5)}},
{w:'يا سلام يا',m:'b-swing',at:.25,go(P,W,H,C){for(let i=0;i<26;i++)P.push({x:rnd(0,W),y:H+rnd(0,120),vx:0,vy:-rnd(200,430),g:0,d:1,l:2.4,s:rnd(8,18),c:one(C),sh:'heart',sw:rnd(1,3)})}},
{w:'بيتدحرج عالنقط:',f:'بتتدحرج عالنقط:',m:'b-roll',at:.1,go(P,W,H,C){for(let i=0;i<45;i++)P.push({x:rnd(-W,W),y:rnd(H*.3,H*.9),vx:rnd(200,460),vy:rnd(-40,40),g:20,d:1,l:2.2,s:rnd(6,11),c:one(C),sh:'petal',v:rnd(-5,5)})}},
{w:'بص مين هنا؟',m:'b-peek',at:.4,go(P,W,H,C){for(let i=0;i<14;i++)P.push({x:rnd(0,W),y:H+rnd(20,130),vx:0,vy:-rnd(260,460),g:0,d:1,l:3,s:rnd(14,26),c:one(C),sh:'balloon',sw:2})}},
{w:'نط يا',m:'b-hop',at:.2,go(P,W,H,C){[.2,.5,.8].forEach((x,i)=>ring(P,W*x,H*(.3+i%2*.12),30,230,[C[i]],'dot',3,{tr:1,g:90}))}},
{w:'سحر يا',m:'b-magic',at:.35,go(P,W,H,C){for(let i=0;i<48;i++){const a=i*.42,r=20+i*4;P.push({x:W/2+Math.cos(a)*r,y:H*.66+Math.sin(a)*r,vx:-Math.sin(a)*120,vy:Math.cos(a)*120,g:0,d:.99,l:rnd(.7,1.7),s:rnd(5,12),c:one(C),sh:'star',v:3,tw:1})}}},
{w:'ارقص يا',f:'ارقصي يا',m:'b-dance',at:.1,go(P,W,H,C){for(let i=0;i<60;i++)P.push({x:rnd(0,W),y:-rnd(5,350),vx:rnd(-20,20),vy:rnd(220,420),g:0,d:1,l:2.6,s:rnd(4,7),c:one(C),sh:'bit',v:rnd(-8,8),sw:3})}}];
const B2=[
{w:'تعادل! مين هيكسر؟',m:'t-clash',at:.42,go(P,W,H,C){for(let i=0;i<80;i++){const a=rnd(0,TAU),v=rnd(100,620);P.push({x:W/2,y:H*.66,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:200,d:.97,l:1.4,s:rnd(2,5),c:one(C),sh:'dot',tr:1})}}},
{w:'راس براس!',m:'t-push',at:.3,go(P,W,H,C){for(let i=0;i<50;i++)P.push({x:W/2+rnd(-14,14),y:H*.92,vx:rnd(-60,60),vy:-rnd(200,620),g:0,d:.985,l:1.3,s:rnd(5,14),c:one(['#ff7a3c','#ffd35c','#ff3b5f']),sh:'dot'})}},
{w:'محدش سايب التاني!',m:'t-orbit',at:.3,go(P,W,H,C){ring(P,W/2,H*.66,24,360,C,'star',10);ring(P,W/2,H*.66,16,200,C,'star',7)}},
{w:'كفّك! الاتنين صح',m:'t-jump',at:.45,go(P,W,H,C){for(let i=0;i<70;i++){const d=i%2?1:-1;P.push({x:d>0?-5:W+5,y:H*.9,vx:d*rnd(80,420),vy:-rnd(400,900),g:850,d:.99,l:2,s:rnd(4,8),c:one(C),sh:'bit',v:rnd(-9,9)})}}},
{w:'الحماس ولّع!',m:'t-shake',at:.2,go(P,W,H,C){[.2,.5,.8].forEach((x,i)=>ring(P,W*x,H*.35,34,260,[C[i]],'dot',3,{tr:1,g:80}))}}];
const bc=document.createElement('style');bc.textContent=`
#bst{position:fixed;inset:0;z-index:40;overflow:hidden;pointer-events:none;color:#fff;animation:bfade 2.5s both}#bst.tie{animation-duration:3s}
#bst canvas{position:absolute;inset:0;width:100%;height:100%}
#bst b{position:absolute;inset-inline:12px;bottom:calc(min(42vh,340px) + 14px);text-align:center;font:400 clamp(34px,10.5vw,62px)/1.15 Lalezar,Tahoma,sans-serif;text-shadow:0 4px 0 #1a0833,0 0 18px #1a0833;animation:pop .5s .12s cubic-bezier(.2,1.8,.4,1) both}#bst b i{font-style:normal;color:#ffe14a}
#bst img{position:absolute;bottom:0;left:0;right:0;margin:auto;height:min(42vh,340px)}#bst.tie img{height:auto;width:min(46%,260px);margin:0;left:auto;right:auto}#bst.tie .p0{right:3%}#bst.tie .p1{left:3%}
@keyframes bfade{0%{background:#1a083300}12%,80%{background:#1a0833b8;opacity:1}100%{background:#1a083300;opacity:0}}
.b-up{animation:b-up .7s cubic-bezier(.2,1.7,.4,1) both}.b-dash{animation:b-dash 2.4s both}.b-spin{animation:b-spin .8s cubic-bezier(.2,1.3,.4,1) both}.b-flip{animation:b-flip 1s both}.b-drop{animation:b-drop 1s both;transform-origin:bottom}.b-stamp{animation:slam .4s cubic-bezier(.3,1.5,.5,1) both,shake .1s .35s 5}.b-swing{animation:b-swing 2.4s both;transform-origin:50% -60vh}.b-roll{animation:b-roll 2.4s linear both}.b-peek{animation:b-peek 2.4s both}.b-hop{animation:b-hop 2.4s linear both}.b-magic{animation:b-magic .9s both}.b-dance{animation:dance .6s ease-in-out infinite}
@keyframes b-up{from{transform:translateY(110%)}}@keyframes b-dash{0%{transform:translateX(120vw) skewX(18deg)}22%{transform:translateX(-8vw) skewX(-14deg)}32%,78%{transform:none}100%{transform:translateX(-120vw) skewX(18deg)}}@keyframes b-spin{from{transform:rotate(-720deg) scale(0)}}@keyframes b-flip{0%{transform:perspective(700px) rotateY(-540deg) scale(.3)}70%{transform:perspective(700px) rotateY(20deg) scale(1.08)}100%{transform:perspective(700px)}}
@keyframes b-drop{0%{transform:translateY(-110vh)}40%{transform:scale(1.25,.7)}60%{transform:translateY(-16%) scale(.94,1.08)}80%{transform:scale(1.08,.92)}100%{transform:none}}@keyframes b-swing{0%{transform:rotate(-70deg)}25%{transform:rotate(16deg)}45%{transform:rotate(-10deg)}65%{transform:rotate(5deg)}80%,100%{transform:none}}@keyframes b-roll{0%{transform:translateX(-110vw) rotate(-720deg)}40%,60%{transform:none}100%{transform:translateX(110vw) rotate(720deg)}}
@keyframes b-peek{0%{transform:translateX(100vw) rotate(-25deg)}20%,42%{transform:translateX(42vw) rotate(-22deg)}58%,100%{transform:none}}@keyframes b-hop{0%{transform:translateX(-90vw)}12%{transform:translate(-60vw,-30%)}25%{transform:translateX(-32vw) scale(1.1,.9)}38%{transform:translate(-16vw,-34%)}50%{transform:scale(1.14,.86)}62%{transform:translateY(-22%)}74%{transform:scale(1.06,.94)}84%,100%{transform:none}}@keyframes b-magic{0%{transform:scale(.1) rotate(40deg);filter:brightness(6)}60%{transform:scale(1.15) rotate(-6deg);filter:brightness(2)}100%{transform:none;filter:none}}
.p0{--d:1}.p1{--d:-1}.t-clash{animation:t-clash 3s both}.t-push{animation:t-push 3s both}.t-orbit{animation:t-orbit 3s both}.t-jump{animation:t-jump 3s both}.t-shake{animation:t-in .4s both,shake .09s .4s 26}
@keyframes t-in{from{transform:translateX(calc(var(--d)*70vw))}}@keyframes t-clash{0%{transform:translateX(calc(var(--d)*80vw))}14%{transform:translateX(calc(var(--d)*-7vw)) rotate(calc(var(--d)*-12deg))}24%{transform:translateX(calc(var(--d)*9vw)) rotate(calc(var(--d)*10deg))}38%{transform:translateX(calc(var(--d)*-6vw))}48%,100%{transform:none}}
@keyframes t-push{0%{transform:translateX(calc(var(--d)*70vw))}14%{transform:translateX(calc(var(--d)*-4vw))}30%{transform:translateX(calc(var(--d)*-4vw - 9vw)) rotate(-5deg)}46%{transform:translateX(calc(var(--d)*-4vw + 9vw)) rotate(5deg)}62%{transform:translateX(calc(var(--d)*-4vw - 7vw)) rotate(-4deg)}78%,100%{transform:none}}
@keyframes t-orbit{0%{transform:scale(0)}15%{transform:none}35%{transform:translateX(calc(var(--d)*-24vw)) scale(calc(1 + var(--d)*.25))}55%{transform:translateX(calc(var(--d)*-48vw))}75%{transform:translateX(calc(var(--d)*-24vw)) scale(calc(1 - var(--d)*.25))}95%,100%{transform:none}}
@keyframes t-jump{0%{transform:translateY(110%)}14%{transform:translate(calc(var(--d)*-3vw),-32%) rotate(calc(var(--d)*-10deg))}28%{transform:scale(1.06,.94)}42%{transform:translate(calc(var(--d)*-3vw),-26%) rotate(calc(var(--d)*-8deg))}56%{transform:scale(1.04,.96)}70%{transform:translateY(-14%)}84%,100%{transform:none}}
@media(prefers-reduced-motion:reduce){#bst b,#bst img{animation:none!important}}`;document.head.append(bc);
let bstop=null;
window.burst=o=>{bstop?.();const n=Math.abs(o.n|0),tie=o.av.length>1,L=tie?B2:B1,k=n%L.length,b=L[k],C=PAL[n%7],el=document.createElement('div');el.id='bst';el.className=tie?'tie':'';el.dataset.scene=k;el.setAttribute('aria-hidden','true');
 el.innerHTML=`<canvas></canvas>${o.av.map((a,i)=>`<img class="${tie?'p'+i+' ':''}${b.m}" src="${o.pics[a===1?1:0]}" alt="">`).join('')}<b></b>`;
 const h=el.querySelector('b');h.append(o.w||!tie&&o.av[0]===1&&b.f||b.w);if(!tie){const i=document.createElement('i');i.textContent=' '+o.name+'!';h.append(i)}document.body.append(el);
 const cv=el.querySelector('canvas'),c=cv.getContext('2d'),r=Math.min(devicePixelRatio||1,2),W=el.clientWidth,H=el.clientHeight;cv.width=W*r;cv.height=H*r;c.scale(r,r);
 const P=[],t0=performance.now();let pt=t0,raf,hit=0;
 const f=now=>{const t=(now-t0)/1000,dt=Math.min(.04,Math.max(0,(now-pt)/1000));pt=now;c.clearRect(0,0,W,H);if(!hit&&t>b.at){hit=1;b.go(P,W,H,C)}if(tie&&t>b.at&&t<2.5)bolt(c,W/2,H*.05,H*.95,t);step(c,P,dt,H);raf=requestAnimationFrame(f)};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)raf=requestAnimationFrame(f);
 const to=setTimeout(()=>bstop?.(),tie?3000:2500);bstop=()=>{clearTimeout(to);cancelAnimationFrame(raf);el.remove();bstop=null}};
window.burstStop=()=>bstop?.();
}

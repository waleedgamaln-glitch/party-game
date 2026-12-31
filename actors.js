// حركات الشخصيات على البار: تفكير، دقة جرس، فرحة، زعل، وتفاعل الحَكَم. الرسم والصوت هنا بس، والحكم على الإجابات في اللعبة نفسها.
{
const F=['waleed','maryouma'],PO=['press','cheer','sad','think'],TG=['pull','drag'],CP=['shout','shock','palm','laugh'],Z=184,CZ=196;
for(const n of[...F.flatMap(f=>[...PO,...TG].map(p=>f+'-'+p)),...CP.map(p=>'cat-'+p)])new Image().src=n+'.webp';
// أطقم اللبس: الأصلي، والخطوبة (a)، والعيد (b). نفس الطقم للاتنين، وبيتغيّر مع كل لعبة
window.fit='';window.fitOf=(n,home)=>{window.fit=['','-a','-b'][(Math.abs(n|0))%3];window.fitHi=home&&window.fit?'-hi':''};
addEventListener('load',()=>setTimeout(()=>{for(const f of F)for(const s of['-a','-b'])for(const p of['',...PO.map(p=>'-'+p),'-face'])new Image().src=f+s+p+'.webp'},2500));
const css=document.createElement('style');css.textContent=`
#scene{position:relative}#scene.small svg{height:clamp(178px,46vw,300px)}
.ch image,.kt image{opacity:0}.ch>g,.kt>g{transform-box:view-box}
.ch[data-p=idle] .i-idle,.ch[data-p=press] .i-press,.ch[data-p=cheer] .i-cheer,.ch[data-p=sad] .i-sad,.ch[data-p=think] .i-think,.ch[data-p=pull] .i-pull,.ch[data-p=drag] .i-drag,.kt[data-p=idle] .i-idle,.kt[data-p=shout] .i-shout,.kt[data-p=shock] .i-shock,.kt[data-p=palm] .i-palm,.kt[data-p=laugh] .i-laugh{opacity:1}
.ch>g,.kt>g{transform-origin:var(--o)}
.ch[data-p=idle]>g{animation:a-br 3.2s ease-in-out infinite}.ch[data-p=think]>g{animation:a-in .3s ease-out,a-th 3.6s .3s ease-in-out infinite}
.ch[data-p=press]>g{animation:a-pr .62s cubic-bezier(.3,1.5,.5,1) both}
.ch[data-p=cheer]>g{animation:a-in .25s ease-out,a-ch .62s .25s ease-in-out infinite}.ch.f[data-p=cheer]>g{animation:a-in .25s ease-out,a-cf 1.1s .25s ease-in-out infinite}
.ch[data-p=sad]>g{animation:a-sd .9s ease-out both,a-sb 3.4s .9s ease-in-out infinite}
.ch{transition:transform .25s ease-out}.ch[data-p=pull]>g{animation:a-in .25s ease-out,a-pl .42s .25s ease-in-out infinite}.ch[data-p=drag]>g{animation:a-in .25s ease-out,a-dr .3s .25s ease-in-out infinite}.ch.l[data-p=pull]>g{animation-name:a-in,a-plL}.ch.l[data-p=drag]>g{animation-name:a-in,a-drL}
@keyframes a-pl{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg) translateX(3px)}}@keyframes a-plL{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg) translateX(-3px)}}@keyframes a-dr{0%,100%{transform:translateX(0)}50%{transform:translateX(-3px) rotate(-2.500deg)}}@keyframes a-drL{0%,100%{transform:translateX(0)}50%{transform:translateX(3px) rotate(2.500deg)}}
#tugr{opacity:0;transition:transform .25s ease-out}.tugging #tugr{opacity:1}.tugging .bell{opacity:0}.tugging .dust path{animation:f-dst .5s linear infinite}.dust path{opacity:0}@keyframes f-dst{0%{opacity:.8;transform:translate(0,0)}100%{opacity:0;transform:translate(0,-12px)}}
.ch.hurry[data-p=think]>g{animation:a-hu .16s linear infinite}
.kt[data-p=idle]>g{animation:a-br 2.8s ease-in-out infinite}.kt[data-p=shout]>g{animation:a-in .25s ease-out,a-sh .5s .25s ease-in-out infinite}.kt[data-p=laugh]>g{animation:a-in .25s ease-out,a-la .26s .25s ease-in-out infinite}.kt[data-p=palm]>g{animation:a-in .25s ease-out,a-pm 1.5s .25s ease-in-out infinite}.kt[data-p=shock]>g{animation:a-in .2s ease-out,a-hu .2s .2s linear 3}
@keyframes a-br{50%{transform:scale(1.012,1.022)}}
@keyframes a-in{0%{transform:scale(.9,.84)}60%{transform:scale(.97,1.06)}100%{transform:none}}
@keyframes a-th{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(2.2deg) translateY(-1px)}}
@keyframes a-pr{0%{transform:translateY(-16px) scale(.96,1.08)}38%{transform:translateY(9px) scale(1.08,.9)}62%{transform:translateY(2px) scale(.99,1.02)}100%{transform:translateY(4px)}}
@keyframes a-ch{0%,100%{transform:scale(1.05,.93)}45%{transform:translateY(-17px) scale(.97,1.05) rotate(-3deg)}55%{transform:translateY(-17px) scale(.97,1.05) rotate(3deg)}}
@keyframes a-cf{0%,100%{transform:translateY(0) rotate(-4deg)}25%{transform:translateY(-8px)}50%{transform:rotate(4deg)}75%{transform:translateY(-8px)}}
@keyframes a-sd{0%{transform:translateY(-6px)}45%{transform:translateY(11px) scale(1.03,.94)}100%{transform:translateY(7px)}}
@keyframes a-sb{0%,100%{transform:translateY(7px) rotate(-1.5deg)}50%{transform:translateY(9px) rotate(1.5deg)}}
@keyframes a-hu{0%,100%{transform:translateX(-1.3px)}50%{transform:translateX(1.3px)}}
@keyframes a-sh{50%{transform:translateY(-7px) rotate(2deg)}}@keyframes a-la{50%{transform:translateY(3px) scale(1.02,.97)}}@keyframes a-pm{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.bell .dm{transform-box:fill-box;transform-origin:50% 100%}.bell .rg{opacity:0;transform-box:fill-box;transform-origin:50% 100%}
.bell.hit .dm{animation:b-d .5s ease-out}.bell.hit .rg{animation:b-r .75s ease-out}.bell.hit .rg+.rg{animation-delay:.14s}
@keyframes b-d{0%{transform:none}30%{transform:scale(1.14,.6)}55%{transform:scale(.94,1.12) rotate(-4deg)}75%{transform:rotate(3deg)}100%{transform:none}}@keyframes b-r{0%{opacity:.95;transform:scale(.5)}100%{opacity:0;transform:scale(1.7)}}
.fx{opacity:0}.ch[data-p=cheer]~.fx.w,.ch[data-p=sad]~.fx.l,.fst .fx.b{opacity:1}
.fx.w path{transform-box:fill-box;transform-origin:center;animation:f-s .9s ease-in-out infinite}.fx.w path:nth-child(2n){animation-delay:.3s}.fx.w path:nth-child(3n){animation-delay:.55s}@keyframes f-s{0%,100%{transform:scale(.2) rotate(0);opacity:.2}50%{transform:scale(1.15) rotate(70deg);opacity:1}}
.fx.l .cl{animation:f-c 3s ease-in-out infinite}.fx.l path.dr{animation:f-d .8s linear infinite}.fx.l path.dr:nth-of-type(2n){animation-delay:.27s}.fx.l path.dr:nth-of-type(3n){animation-delay:.5s}@keyframes f-c{50%{transform:translateX(5px)}}@keyframes f-d{0%{transform:translateY(0);opacity:0}25%{opacity:1}100%{transform:translateY(24px);opacity:0}}
.fst .fx.b{animation:f-b .45s cubic-bezier(.3,1.8,.5,1);transform-box:fill-box;transform-origin:center}@keyframes f-b{0%{transform:scale(0)}}
#snd{position:absolute;top:10px;left:10px;z-index:3;width:44px;height:44px;min-height:0;padding:0;border-radius:50%;background:#1a0833b0;color:#fff;display:grid;place-items:center}#snd svg{width:22px;height:22px}
@media(prefers-reduced-motion:reduce){.ch>g,.kt>g,.fx *,.bell *{animation:none!important}}`;document.head.append(css);
// ---------- الرسم اللي المسرح بيستعمله ----------
const st='l2.600 6.400 6.400 2.600-6.400 2.600-2.600 6.400-2.600-6.400-6.400-2.600 6.400-2.600z';
window.actor=(av,sm,left)=>{const o=sm?'x="-20" y="-20" width="104" height="124"':'x="-29" y="-42" width="122" height="145"';
 return`<g class="ch ${av?'f':''} ${left?'l':''}" data-av="${av}" data-p="idle" style="--o:32px 104px"><g><image class="i-idle" href="${F[av]}${window.fit}${window.fitHi||''}.webp" ${o}/>${PO.map(p=>`<image class="i-${p}" href="${F[av]}${window.fit}-${p}.webp" ${(z=>`x="${32-z/2}" y="${(p==='sad'?116:p==='press'?103:110)-z}" width="${z}" height="${z}"`)(p==='sad'?158:p==='think'?164:Z)}/>`).join('')}<g ${left?'transform="translate(64 0) scale(-1 1)"':''}>${TG.map(p=>`<image class="i-${p}" href="${F[av]}-${p}.webp" x="-46" y="-46" width="156" height="156"/>`).join('')}</g></g></g>`};
window.tugRope=()=>`<g id="tugr"><path id="tugl" d="M112 141H288" stroke="#8a5a22" stroke-width="9" stroke-linecap="round"/><path id="tugm" d="M112 141H288" stroke="#e8b768" stroke-width="5" stroke-dasharray="7 4"/><path d="M193 134h14l-3 7 5 22-9-6-9 6 5-22z" fill="#ff3b5f" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>`;
window.actorFx=()=>`<g class="fx w" fill="#ffe14a"><path d="M-22 14${st}"/><path d="M84 6${st}" fill="#2fe3ff"/><path d="M-26 54${st}" fill="#ff7ac8"/><path d="M90 48${st}"/><path d="M32-54${st}" fill="#3df0c0"/></g><g class="fx l" transform="translate(0 -14)"><g class="cl"><path d="M8-36a11 11 0 0 1 11-13 15 15 0 0 1 27-1 11 11 0 0 1 12 14 8 8 0 0 1-5 14H11a8 8 0 0 1-3-14z" fill="#8f86b8"/><path d="M11-22h42a8 8 0 0 0 7-6H5a8 8 0 0 0 6 6z" fill="#6c6396"/></g><g stroke="#7fd4ff" stroke-width="3" stroke-linecap="round"><path class="dr" d="M14-16v6"/><path class="dr" d="M26-16v6"/><path class="dr" d="M38-16v6"/><path class="dr" d="M50-16v6"/></g></g>`;
window.bell=()=>`<g class="bell"><g fill="none" stroke="#ffe14a" stroke-width="3" stroke-linecap="round"><path class="rg" d="M4 90a28 28 0 0 1 56 0"/><path class="rg" d="M-4 90a36 36 0 0 1 72 0"/></g><g class="dm"><circle cx="32" cy="80" r="4" fill="#fff3c4" stroke="#b8720c" stroke-width="1.500"/><path d="M13 99q0-17 19-17t19 17z" fill="#ffc933"/><path d="M19 96q1-10 11-11" stroke="#fff6d2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M38 83q12 3 13 16h-9q1-11-4-16z" fill="#e09a1c"/></g><rect x="8" y="98" width="48" height="6" rx="3" fill="#5a2a08"/><rect x="8" y="98" width="48" height="2.500" rx="1.200" fill="#a35d1c"/></g><g class="fx b"><rect x="-6" y="48" width="76" height="24" rx="12" fill="#ffe14a" stroke="#22093f" stroke-width="2"/><text x="32" y="65.500" text-anchor="middle" font-family="Lalezar,Tahoma" font-size="17" fill="#22093f">الأسرع!</text></g>`;
window.catActor=sm=>`<g class="kt" data-p="idle" style="--o:200px 208px"><g><image class="i-idle" href="cat.webp" ${sm?'x="119" y="48" width="162" height="162"':'x="96" y="4" width="208" height="208"'}/>${CP.map(p=>`<image class="i-${p}" href="cat-${p}.webp" x="${200-CZ/2}" y="${212-CZ}" width="${CZ}" height="${CZ}"/>`).join('')}</g></g>`;
// ---------- الأصوات: متولدة في المتصفح، ومقفولة وقت المكالمة عشان الصدى ----------
let ax=null,off=false;try{off=localStorage.getItem('party-mute')==='1'}catch{}
addEventListener('pointerdown',()=>{try{ax||=new(window.AudioContext||window.webkitAudioContext)();if(ax.state!=='running')ax.resume()}catch{}},{capture:true});
const tone=(f,at,d,g,type='sine',to)=>{if(off||window.inCall||!ax||ax.state!=='running')return;const t=ax.currentTime+at,o=ax.createOscillator(),v=ax.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.008);v.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(v).connect(ax.destination);o.start(t);o.stop(t+d+.02)};
const S={tick(l){tone(l?1400:900,0,.05,l?.09:.04,'square')},bad(){tone(160,0,.45,.2,'sawtooth',90)},boom(){tone(90,0,1.4,.35,'sawtooth',25);tone(60,.05,1.2,.3,'square',20);this.crowd(2.4)},crowd(g){if(off||window.inCall||!ax||ax.state!=='running')return;const n=ax.sampleRate*1.8|0,b=ax.createBuffer(1,n,ax.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=ax.createBufferSource(),f=ax.createBiquadFilter(),v=ax.createGain(),t=ax.currentTime;s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.16*g,t+.25);v.gain.exponentialRampToValueAtTime(.001,t+1.8);s.connect(f).connect(v).connect(ax.destination);s.start()},tock(){tone(420,0,.09,.2,'triangle',170);tone(1500,0,.03,.06)},ding(){tone(2093,0,1.1,.16);tone(4186,0,.5,.07);tone(5588,0,.3,.04)},win(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.34,.12,'triangle'))},lose(){[392,370,349].forEach((f,i)=>tone(f,i*.24,.26,.07,'sawtooth'));tone(330,.72,.75,.07,'sawtooth',262)},tie(){[659,784,988,1319].forEach((f,i)=>tone(f,i*.08,.4,.1,'triangle'))}};
window.sfx=S;const sb=document.createElement('button');sb.id='snd';sb.type='button';const sbp=()=>{sb.setAttribute('aria-label',off?'شغّل الصوت':'اكتم الصوت');sb.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>${off?'<path d="M17 9l5 6m0-6l-5 6"/>':'<path d="M17 8.500q3 3.500 0 7M19.500 6q5 6 0 12"/>'}</svg>`};sbp();sb.onclick=()=>{off=!off;try{localStorage.setItem('party-mute',off?'1':'0')}catch{}sbp();if(!off)S.ding()};document.body.append(sb);
// ---------- المخرج: بياخد حالة الجولة ويقرر كل واحد يعمل إيه ----------
let k='',t0=0,had={},busy={},rev='',cur=null,tm=[];
let evId='',pull=0;
const ch=av=>document.querySelector(`#scene .ch[data-av="${av}"]`),set=(e,p)=>{if(e&&e.dataset.p!==p)e.dataset.p=p};
window.stageMs=()=>Math.round(performance.now()-t0);
function hit(av){if(document.querySelector('#scene.tb')){S.tock();return navigator.vibrate?.(20)}const s=ch(av)?.parentNode,b=s?.querySelector('.bell');if(!b)return;b.classList.remove('hit');b.getBoundingClientRect();b.classList.add('hit');S.ding();navigator.vibrate?.(25)}
// حركة سريعة وسط اللعبة، زي كارتين طلعوا زي بعض
function flash(av,p){busy[av]=1;const e=ch(av);set(e,p);if(p==='cheer')S.ding();else tone(196,0,.3,.08,'triangle',130);tm.push(setTimeout(()=>{busy[av]=0;draw()},1000))}
window.tugPull=(d,av)=>{const x=Math.max(-16,Math.min(16,d*1.6));if(Math.abs(x-pull)<.4)return;pull=x;tugMe=av;tugPos()};let tugMe=0;
function tugPos(){const on=cur?.tug&&!cur.done,R=ch(tugMe),L=ch(1-tugMe);for(const e of[R,L])if(e)e.style.transform=on?`translateX(${pull}px)`:'';const r=document.getElementById('tugr');if(!r)return;r.closest('svg').classList.toggle('tugging',!!on);if(!on)return;r.style.transform=`translateX(${pull}px)`;
 const a=pull<-3?'pull':pull>3?'drag':'pull',b=pull>3?'pull':pull<-3?'drag':'pull';if(!busy[1-tugMe])set(L,a);if(!busy[tugMe])set(R,b);const y=p=>p==='pull'?141:150,s=`M112 ${y(a)}L288 ${y(b)}`;for(const i of['tugl','tugm'])document.getElementById(i).setAttribute('d',s)}
function buzz(av){busy[av]=1;const e=ch(av);set(e,'press');tm.push(setTimeout(()=>hit(av),document.querySelector('#scene.tb')?640:200),setTimeout(()=>{busy[av]=0;draw()},950))}
// s: {k, end, on لعبة فيها إجابات, P:[{av,in,ms}], done, win:[شخصيات], solo}
window.stage=s=>{cur=s;if(!s){if(k){k='';clear()}return draw()}
 if(s.k!==k){const first=!k;k=s.k;clear();t0=performance.now();evId=first&&s.ev?s.ev.id:'';pull=0;if(first)for(const p of s.P)had[p.av]=p.in}
 if((s.ev?.id||'')!==evId){evId=s.ev?.id||'';if(s.ev)s.ev.t==='press'?buzz(s.ev.av):flash(s.ev.av,s.ev.t)}
 if(s.on)for(const p of s.P)if(p.in&&!had[p.av]){had[p.av]=1;buzz(p.av)}
 draw()};
function clear(){tm.forEach(clearTimeout);tm=[];had={};busy={};rev=''}
function draw(){const s=cur,cat=document.querySelector('#scene .kt');if(!s){for(const a of[0,1])set(ch(a),'idle');return set(cat,'idle')}
 const wait=busy[0]||busy[1],done=s.done&&!wait;if(s.tug&&!s.done){tugMe=s.P[0].av;tugPos();return set(cat,'shout')}tugPos();
 for(const p of s.P){const e=ch(p.av);if(!e||busy[p.av])continue;set(e,done?s.win.includes(p.av)?'cheer':s.calm?'idle':'sad':s.turn===p.av||s.on&&!p.in?'think':'idle');
  const q=s.P.find(x=>x!==p);e.parentNode.classList.toggle('fst',!!(done&&!s.end&&s.on&&!s.solo&&s.win.includes(p.av)&&p.ms>0&&q.ms>0&&p.ms<q.ms))}
 if(done){set(cat,s.win.length===2?'laugh':s.win.length?'shout':s.calm?'idle':'palm');if(rev!==k){rev=k;if(!s.quiet)S[s.win.length===2?'tie':s.win.length?'win':'lose']()}}
 else set(cat,s.hot||s.on&&+document.getElementById('sec')?.textContent<=4&&document.getElementById('sec')?.textContent?'shock':'idle')}
setInterval(()=>{const s=cur;if(!s||!s.on||s.done)return;const e=document.getElementById('sec'),h=!!e?.textContent&&+e.textContent<=4;for(const p of s.P)ch(p.av)?.classList.toggle('hurry',h&&!p.in);draw()},400);
window.stageState=()=>({k,rev,p:[0,1].map(a=>ch(a)?.dataset.p),cat:document.querySelector('#scene .kt')?.dataset.p,first:[0,1].map(a=>!!ch(a)?.parentNode.classList.contains('fst'))});
}

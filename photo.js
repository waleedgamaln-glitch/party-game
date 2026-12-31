// صورنا: ملف واحد متشفّر (AES-GCM). الملف ممكن يبقى على الموقع، والكود اللي بيفتحه على الموبايلين بس.
{
const AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789',MG='ALBM1',te=new TextEncoder,td=new TextDecoder;
const clean=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,''),pretty=s=>clean(s).replace(/(.{4})(?=.)/g,'$1-');
const newCode=()=>{let s='';while(s.length<16){const b=crypto.getRandomValues(new Uint8Array(24));for(const x of b)if(x<248&&s.length<16)s+=AL[x%31]}return s};
const kf=async(code,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:200000},await crypto.subtle.importKey('raw',te.encode(clean(code)),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
// الشكل: ALBM1 + salt16 + iv12 + المتشفّر. وجواه: طول القايمة (4) + القايمة JSON + الصور ورا بعض
async function lock(list,code){const meta=te.encode(JSON.stringify(list.map(({t,d,b})=>({t,d,n:b.length})))),L=new Uint8Array(4+meta.length+list.reduce((a,x)=>a+x.b.length,0));new DataView(L.buffer).setUint32(0,meta.length);L.set(meta,4);let o=4+meta.length;for(const x of list){L.set(x.b,o);o+=x.b.length}
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await kf(code,salt),L)),out=new Uint8Array(33+c.length);out.set(te.encode(MG));out.set(salt,5);out.set(iv,21);out.set(c,33);return out}
const isPack=u=>u.length>60&&td.decode(u.subarray(0,5))===MG;
async function open(u,code){if(!isPack(u))throw'file';let p;try{p=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(21,33)},await kf(code,u.subarray(5,21)),u.subarray(33)))}catch{throw'code'}
 const n=new DataView(p.buffer).getUint32(0),M=JSON.parse(td.decode(p.subarray(4,4+n)));let o=4+n;return M.slice(0,120).map((m,i)=>{const b=p.slice(o,o+=m.n);return{t:String(m.t).slice(0,60),d:/^\d{4}-\d\d-\d\d$/.test(m.d)?m.d:'',b,k:`${String(m.t).slice(0,60)}، ${m.d} (${i+1})`}}).filter(x=>x.d&&x.b[0]===0xFF&&x.b[1]===0xD8)}
window.ALBUM={lock,open,newCode,pretty,clean,isPack};
if(window.GXH){
const{R,GX}=window.GXH,CK='party-photo-code';let P=[],msg='',busy=0,bin=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),by=k=>P.find(x=>x.k===k),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const MO=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],dat=d=>{const[y,m,q]=d.split('-');return`${+q} ${MO[m-1]} ${y}`};
const get=()=>{try{return localStorage.getItem(CK)||''}catch{return''}},put=v=>{try{v?localStorage.setItem(CK,v):localStorage.removeItem(CK)}catch{}},re=()=>window.render?.();
const box=()=>caches.open('our-photos');
async function load(){busy=1;re();const u=[];try{const r=await fetch('photos.bin',{cache:'no-cache'});if(r.ok){const b=new Uint8Array(await r.arrayBuffer());if(isPack(b))u.push(b)}}catch{}try{const r=await(await box()).match('photos.bin');if(r)u.push(new Uint8Array(await r.arrayBuffer()))}catch{}
 bin=u[0]||null;let ok=0;if(get())for(const b of u)try{set(await open(b,get()));ok=1;break}catch{}if(u.length&&get()&&!ok)msg='الكود ده مش كود الصور. راجعه واكتبه تاني.';busy=0;re()}
function set(L){for(const x of P)URL.revokeObjectURL(x.u);P=L.map(x=>({t:x.t,d:x.d,k:x.k,u:URL.createObjectURL(new Blob([x.b],{type:'image/jpeg'}))}));msg=''}
const D=document;
D.addEventListener('change',async e=>{if(e.target.id!=='phf'||!e.target.files[0])return;const f=e.target.files[0];if(f.size>6e7){msg='الملف ده كبير زيادة.';return re()}const u=new Uint8Array(await f.arrayBuffer());if(!isPack(u)){msg='ده مش ملف الصور بتاعنا.';return re()}bin=u;msg='';try{await(await box()).put('photos.bin',new Response(u))}catch{}if(get())try{set(await open(u,get()))}catch{msg='الملف وصل. اكتب الكود بتاعه.'}re()});
D.addEventListener('click',async e=>{const b=e.target.closest?.('[data-ph]');if(!b)return;const a=b.dataset.ph;
 if(a==='go'){const c=clean(D.getElementById('phc')?.value);if(c.length!==16){msg='الكود 16 حرف ورقم.';return re()}if(!bin){msg='ملف الصور لسه مش موجود.';return re()}busy=1;re();try{set(await open(bin,c));put(c)}catch{msg='الكود مش مظبوط. راجعه حرف حرف.'}busy=0;re()}
 if(a==='rm'){if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent='متأكد؟ دوس تاني';return}for(const x of P)URL.revokeObjectURL(x.u);P=[];put('');try{await(await box()).delete('photos.bin')}catch{}msg='اتقفلت على الموبايل ده.';re()}});
const ask=()=>busy?'<p role="status">بنفتح الصور…</p>':`${msg?`<p role="alert"><b>${msg}</b></p>`:''}${bin?`<label>كود الصور<input id="phc" dir="ltr" maxlength="19" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX"></label><button class="go" data-ph="go">افتح صورنا</button>`:`<p>${'جهّزوا ملف الصور من الكمبيوتر، وبعدها افتحوه هنا.'}</p>`}<label class="phl">${bin?'أو افتح ملف تاني':'افتح ملف الصور'}<input type="file" id="phf"></label>`;
window.photoCard=()=>P.length?`<div class="card phk"><h2>صورنا</h2><div class="phs">${mixDay().map(x=>`<img src="${x.u}" alt="${esc(x.t)}">`).join('')}</div><p>${P.length} صورة من ${new Set(P.map(x=>x.d+x.t)).size} ذكرى، مفتوحة على الموبايل ده.</p>${msg?`<p>${msg}</p>`:''}<button class="line" data-ph="rm">اقفل الصور على الموبايل ده</button></div>`:`<div class="card phk"><h2>العبوا بصوركم</h2>${ask()}<p class="muted"><a href="photos.html" target="_blank" rel="noopener" style="color:inherit">تجهيز الصور من الكمبيوتر</a></p></div>`;
const mixDay=()=>{const n=Math.floor(Date.now()/864e5),s=P.length;return s<5?P.slice(0,4):R(4).map(i=>P[(n*7+i*Math.floor(s/4))%s])};
const css=D.createElement('style');css.textContent=`.phs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.phs img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}.phl{display:block}.phl input{width:100%;padding:10px;margin-top:6px}
.pcx{position:relative;border-radius:16px;overflow:hidden;background:#0d0418;direction:ltr}.pcx img{display:block;width:100%;height:min(33vh,340px);object-fit:contain}.pcx .cv{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(5,1fr)}.pcx .cv i{background:linear-gradient(135deg,#7a3ff2,#4a1ba8);border:1px solid #ffffff30;transition:opacity .3s,transform .3s}.pcx .cv i.o{opacity:0;transform:scale(.4)}.pcw{display:flex;justify-content:space-between;font-weight:700}
.pog{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.pog button{position:relative;padding:0;overflow:hidden;border-radius:14px;min-height:0;aspect-ratio:1}.pog button:last-child:nth-child(odd){grid-column:1/-1;aspect-ratio:2}.pog img,.pol2 img,.pmg img{width:100%;height:100%;object-fit:cover;display:block}.pog b{position:absolute;top:8px;right:8px;width:42px;height:42px;border-radius:50%;background:#ffe14a;color:#22093f;display:grid;place-items:center;font-size:24px}.pog .sel{outline:5px solid #ffe14a;outline-offset:-5px}
.pol2{list-style:none;margin:0;padding:0;display:grid;gap:8px}.pol2 li{display:flex;gap:12px;align-items:center;background:#1a0833;border-radius:14px;padding:8px}.pol2 img{width:72px;height:72px;border-radius:10px;flex:none}.pol2 small{display:block;opacity:.85}
.pmg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr}.pmg button{padding:0;min-height:0;aspect-ratio:1;border-radius:14px;overflow:hidden;font-size:34px;background:linear-gradient(135deg,#ff5fa8,#b01e6d);opacity:1}.pmg .p0{box-shadow:inset 0 0 0 4px #2fe3ff}.pmg .p1{box-shadow:inset 0 0 0 4px #ff9ad2}.pmg .p0 img,.pmg .p1 img{padding:4px;border-radius:14px}`;D.head.append(css);
const av=c=>c.p.map(p=>p.av===1?1:0),rec=(c,f)=>{const r=['',''];[0,1].forEach(i=>r[av(c)[i]]=String(f(i)));return r},ot=c=>1-c.i;
const W8=(c,m,f)=>{const O=c.p[ot(c)];return c.local?c.wait(`سلّم الموبايل لـ${c.nm(O)}.`):c.wait(`مستنيين ${c.nm(O)} ${c.w(O,m,f)}.`)};
const need=(c,K,n=1)=>K.length>=n&&K.every(by)?'':P.length&&!K.length?'<p class="say">اخرجوا من اللعبة وابدأوها تاني عشان الصور تظهر. ولو الرسالة رجعت، يبقى محتاجين مناسبات أكتر في ملف الصور.</p>':`<p class="say">الصور مش مفتوحة على الموبايل ده.</p>${ask()}`;
// ---------- الصورة المستخبية ----------
const uniq=()=>[...new Set(P.map(x=>x.t))],hash=s=>{let h=7;for(const x of s)h=(h*31+x.charCodeAt(0))>>>0;return h},sh=(L,s)=>{let h=hash(s);return L.map(x=>{h=(h*1664525+1013904223)>>>0;return[h,x]}).sort((a,b)=>a[0]-b[0]).map(x=>x[1])};
const opened=c=>{const u=c.ui,k=c.key+c.i;if(u.pic?.k!==k)u.pic={k,t:Date.now()};return Math.min(20,Math.floor((Date.now()-u.pic.t)/1000)+1)},ptP=o=>Math.max(1,5-Math.floor((o-1)/4)),ptT=n=>n===1?'نقطة':n===2?'نقطتين':n+' نقط';
const opts=c=>{const x=by(c.q);return x?sh([x.t,...sh(uniq().filter(t=>t!==x.t),c.q+c.key).slice(0,3)],c.key):[]};
const pic={n:'الصورة المستخبية',d:'صورة ليكم بتتكشف حتة حتة. دي كانت فين؟',c:'#ffd0ec',fresh:1,on:true,get qs(){return P.map(x=>x.k)},init:()=>({}),
 done(c){const[a,b]=c.A;return a&&b?{w:a.p===b.p?-1:a.p>b.p?0:1,pts:[a.p,b.p]}:null},
 act(c,v){if(c.A[c.i]||!by(c.q))return;const O=opts(c),o=opened(c);v=+v;if(v!==-1&&!O[v])return;const ok=v>=0&&O[v]===by(c.q).t;return{give:{a:v<0?'الوقت خلص':O[v],p:ok?ptP(o):0}}},rec:c=>rec(c,i=>c.A[i].a),ev:()=>null,
 say:(c,d)=>d?'يا سلام على الذكريات!':'اللي يعرفها بدري ياخد نقط أكتر.',
 view(c,d){const N=need(c,c.q?[c.q]:[]);if(N)return N;const x=by(c.q),a=c.A[c.i],im=`<img src="${x.u}" alt="">`;
  if(d)return`<div class="pcx">${im}</div><p class="big say">${esc(x.t)}</p><p>${dat(x.d)}</p>${[0,1].map(i=>`<p>${c.nm(c.p[i])}: ${esc(c.A[i].a)}${c.A[i].p?`، صح! +${ptT(c.A[i].p)}`:''}</p>`).join('')}`;
  if(a)return`<div class="pcx">${im}</div><h2>${esc(a.a)}</h2>${W8(c,'يجاوب','تجاوب')}`;
  return`<h2>دي كانت فين؟</h2><div class="pcx">${im}<div class="cv" id="pcv">${'<i></i>'.repeat(20)}</div></div><div class="pcw"><span id="pcp"></span><span id="pcs"></span></div><div class="opts">${opts(c).map((t,i)=>c.btn('gx',esc(t),'',i)).join('')}</div>`}};
// ---------- رتّب حكايتنا ----------
const ord={n:'رتّب حكايتنا',d:'صور من أيامكم ملخبطة، رتّبوها من الأقدم للأحدث',c:'#c9f0b8',fresh:1,on:true,
 init(){const m=new Map;for(const x of mix(P))if(!m.has(x.d))m.set(x.d,x.k);const k=mix([...m.values()]).slice(0,5);return{p:k.length<3?[]:k}},
 done(c){const[a,b]=c.A;if(!a||!b)return null;const w=a.n!==b.n?(a.n>b.n?0:1):a.n&&a.s!==b.s?(a.s<b.s?0:1):-1;return{w,pts:w<0?[a.n?1:0,b.n?1:0]:[+(w===0),+(w===1)]}},
 act(c,v){const u=c.ui,k=c.key+c.i;if(c.A[c.i])return;if(u.ord?.k!==k)u.ord={k,L:[],t:Date.now()};const L=u.ord.L;if(v==='ok'){if(L.length!==c.z.p.length)return;const T=[...c.z.p].sort((a,b)=>by(a).d<by(b).d?-1:1);return{give:{o:[...L],n:T.filter((x,i)=>c.z.p[L[i]]===x).length,s:Math.round((Date.now()-u.ord.t)/100)/10}}}
  v=+v;if(!c.z.p[v])return;const i=L.indexOf(v);i<0?L.push(v):L.splice(i,1);return{}},ev:()=>null,
 say:(c,d)=>d?'شوفوا مشيتوا قد إيه سوا!':'لو اتساويتوا، الأسرع يكسب.',
 view(c,d){const K=c.z.p,N=need(c,K,3);if(N)return N;const a=c.A[c.i],k=c.key+c.i;if(!a&&!d&&c.ui.ord?.k!==k)c.ui.ord={k,L:[],t:Date.now()};
  if(d)return`<ol class="pol2">${[...K].map(by).sort((x,y)=>x.d<y.d?-1:1).map(x=>`<li><img src="${x.u}" alt=""><span><b>${esc(x.t)}</b><small>${dat(x.d)}</small></span></li>`).join('')}</ol>${[0,1].map(i=>`<p>${c.nm(c.p[i])}: ${c.A[i].n} من ${K.length} في مكانهم، في ${c.A[i].s} ثانية</p>`).join('')}`;
  if(a)return`<h2>ترتيبك اتبعت</h2>${W8(c,'يخلص ترتيبه','تخلص ترتيبها')}`;const L=c.ui.ord.L;
  return`<h2>إيه حصل الأول؟</h2><p class="muted">${c.w(c.p[c.i],'دوس','دوسي')} على الصور من الأقدم للأحدث. دوسة تانية تشيل الرقم.</p><div class="pog">${K.map((q,i)=>`<button data-a="gx" data-v="${i}" class="${L.includes(i)?'sel':''}" aria-label="صورة ${i+1}${L.includes(i)?`، ترتيبها ${L.indexOf(i)+1}`:''}"><img src="${by(q).u}" alt="">${L.includes(i)?`<b>${L.indexOf(i)+1}</b>`:''}</button>`).join('')}</div>${L.length===K.length?c.btn('gx','ده ترتيبي','go','ok'):''}`}};
// ---------- ذاكرة صورنا ----------
const pmem={n:'ذاكرة صورنا',d:'اقلبوا كارتين، ولو نفس الصورة تاخدوها وتلعبوا تاني',c:'#bfe3ff',fresh:1,
 init(r){const k=mix(P).slice(0,6).map(x=>x.k);return{c:k.length<4?[]:mix([...k,...k]),o:[],m:{},t:(r||0)%2,n:0}},turn:c=>c.z.t,
 done(c){const z=c.z,L=z.c.length;if(!L||Object.keys(z.m).length!==L)return null;const s=[0,1].map(i=>Object.values(z.m).filter(v=>v===i).length/2);return{w:s[0]===s[1]?-1:s[0]>s[1]?0:1,pts:s[0]===s[1]?[1,1]:[+(s[0]>s[1]),+(s[1]>s[0])]}},
 act(c,v){const z=JSON.parse(JSON.stringify(c.z));v=+v;if(z.t!==c.i||!z.c[v]||z.m[v]!=null)return;if(z.o.length===2)z.o=[];if(z.o.includes(v))return;z.o.push(v);z.n++;if(z.o.length===2){const[a,b]=z.o;if(z.c[a]===z.c[b]){z.m[a]=z.m[b]=z.t;z.o=[]}else z.t=1-z.t}return{z}},
 ev(c){return c.z.n?{id:'pm'+c.z.n,i:c.z.t,t:''}:null},say:(c,d)=>d?'ذاكرة من حديد!':'ركّز في الأماكن.',
 view(c,d){const z=c.z,N=need(c,z.c,8);if(N)return N;const s=[0,1].map(i=>Object.values(z.m).filter(v=>v===i).length/2),I=z.t===c.i;
  return`${d?'':`<h2>${I?'دورك':`دور ${c.nm(c.p[z.t])}`}</h2>`}<p>${c.nm(c.p[c.i])} ${s[c.i]}، ${c.nm(c.p[ot(c)])} ${s[ot(c)]}</p><div class="pmg">${z.c.map((k,i)=>{const o=z.m[i]!=null||z.o.includes(i);return`<button data-a="gx" data-v="${i}" class="${z.m[i]!=null?'p'+av(c)[z.m[i]]:''}" ${!I||z.m[i]!=null||z.o.length===1&&z.o[0]===i?'disabled':''} aria-label="كارت ${i+1}${o?'، '+esc(by(k).t):''}">${o?`<img src="${by(k).u}" alt="">`:'♥'}</button>`}).join('')}</div>${!I&&!d&&c.local?W8(c):''}`}};
const tick=()=>{const v=D.getElementById('pcv');if(!v)return;const n=window.gxNow?.();if(n?.k!=='ppic')return;const c=n.c;if(c.A[c.i])return;const o=opened(c),L=sh(R(20),c.key);[...v.children].forEach((e,i)=>e.classList.toggle('o',L.indexOf(i)<o));const s=Math.max(0,Math.ceil(30-(Date.now()-c.ui.pic.t)/1000)),a=D.getElementById('pcp'),b=D.getElementById('pcs'),A=`دلوقتي بـ${ptT(ptP(o))}`;if(a.textContent!==A)a.textContent=A;if(b.textContent!==s+' ثانية')b.textContent=s+' ثانية';if(!s)window.gxAct('-1')};
setInterval(tick,150);new MutationObserver(tick).observe(D.body,{childList:true,subtree:true});
const hr=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-4-6-20-4-16 8-13 16 0 24 0 24S13 16 16 8C20-4 4-6 0 6z" fill="${f}"/>`,fr=(x,y,r,f)=>`<g transform="rotate(${r} ${x+22} ${y+26})"><rect x="${x}" y="${y}" width="44" height="52" rx="4" fill="#fff" stroke="#2a0f52" stroke-width="2.5"/><rect x="${x+5}" y="${y+5}" width="34" height="32" fill="${f}"/>${hr(x+22,y+11,.8,'#fff')}</g>`;
pic.art=`<rect x="48" y="4" width="74" height="76" rx="8" fill="#fff" stroke="#2a0f52" stroke-width="3"/><rect x="54" y="10" width="62" height="64" fill="#ff5fa8"/>${hr(85,28,1.4,'#fff')}<g fill="#6a35d9" stroke="#fff" stroke-width="1.5"><path d="M54 10h20v21H54zM95 10h21v21H95zM54 53h20v21H54zM74 53h21v21H74z"/></g>`;
ord.art=fr(8,16,-8,'#ff8ab8')+fr(63,14,3,'#7a5cff')+fr(118,16,9,'#2fb8a0')+['1','2','3'].map((t,i)=>`<circle cx="${22+i*56}" cy="14" r="11" fill="#ffe14a" stroke="#2a0f52" stroke-width="2"/><text x="${22+i*56}" y="19" text-anchor="middle" font-family="Tahoma" font-weight="700" font-size="14" fill="#2a0f52">${t}</text>`).join('');
pmem.art=fr(34,16,-7,'#ff5fa8')+fr(92,16,7,'#ff5fa8');
const all={ppic:pic,pord:ord,pmem,...GX};for(const k in GX)delete GX[k];for(const k in all)GX[k]=all[k];
window.albumCount=()=>P.length;addEventListener('load',load);
}}

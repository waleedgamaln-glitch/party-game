// يربط الموبايلين مباشرة (WebRTC). كود الغرفة في آخر اللينك بعد علامة #.
{
const store='boat-room';
// كود الغرفة 10 أرقام سهل يتكتب. الأكواد القديمة الطويلة بتتحول لنفس الرقم عند الاتنين
const short=c=>{if(!c||/^\d{10}$/.test(c))return c;const h=s=>{for(const x of c)s=Math.imul(s^x.charCodeAt(0),16777619)>>>0;return String(s%1e5).padStart(5,'0')};return h(2166136261)+h(40389)};
// لينك الدعوة: كود الغرفة وبعده شخصية اللي هيفتحه، فيدخل على طول
// لينك الصور: الكود بيتحفظ ويتشال من العنوان قبل ما نقرا كود الغرفة
{const m=location.hash.match(/^#ph=([A-Za-z0-9-]{16,24})$/);if(m){try{localStorage.setItem('party-photo-code',m[1].toUpperCase().replace(/[^A-Z0-9]/g,''))}catch{}history.replaceState(null,'',location.pathname+location.search)}}
const inv=location.hash.slice(1).match(/^([a-z0-9]{10,40})(?:-([01]))?$/);let code=inv?inv[1]:'',had='';
try{had=short(localStorage.getItem(store)||'')}catch{}
try{code||=localStorage.getItem(store)||''}catch{}
code=short(code)||[...crypto.getRandomValues(new Uint32Array(10))].map(b=>b%10).join('');
if(inv?.[2])window.inviteAs={av:+inv[2],fresh:had!==code};
try{localStorage.setItem(store,code)}catch{}
history.replaceState(null,'','#'+code);
addEventListener('hashchange',()=>location.reload());
window.inviteLink=()=>location.href.split(/[?#]/)[0]+'#'+code+(role===null?'':'-'+(1-role));
const mine={},P=[],C=[];let peer=null,role=null,remote=null,seen=0,conns=new Set(),up=false,timer,missAt=0;
// قناة الشات والمكالمة: المباشر الأول، ولو مش موجود الطريق الاحتياطي
window.linkRole=()=>role;window.linkUp=()=>!!remote;window.linkSend=(x,fast)=>{const l=[...conns].filter(c=>c.open),c=l.find(c=>!c.relay)||l[0];if(!c)return false;try{c.send({x},fast);return true}catch{return false}};
const why=t=>{if(window.linkWhy!==t){window.linkWhy=t;tellC()}};
const id=r=>'wmparty-'+code+'-'+(r?'m':'w');
const tellP=()=>P.forEach(f=>f({peers:[{peer:'me',kind:'viewer',sameTab:true,presence:mine},...(remote?[{peer:'other',kind:'viewer',sameTab:false,presence:remote}]:[])]}));
const tellC=()=>C.forEach(f=>f(up));
const msg=t=>{if(window.linkMsg!==t){window.linkMsg=t;tellC()}};
// على الطريق الاحتياطي بنبعت الحالة لما تتغير، وفي النص نبضة صغيرة بس
const send=()=>{const s=JSON.stringify(mine);for(const c of conns)if(c.open)try{if(c.relay&&c.sent===s&&(c.hb=(c.hb||0)+1)%4)c.send({hb:1});else{c.sent=s;c.send(mine)}}catch{}};
let rl=null;const relayOff=()=>{rl?.close();rl=null},relayOn=()=>{if(rl||role===null||!window.relay)return;rl=window.relay('room|'+code,code,'r'+role,c=>{if([...conns].some(x=>x.open&&!x.relay))return;wire(c)})};
function wire(c){conns.add(c);c.t0=Date.now();const gone=()=>{conns.delete(c)};
 c.on('open',()=>{conns.add(c);why('');try{c.send(mine);c.send({arc:window.partyArchive?.()||[]})}catch{}});
 c.on('data',d=>{if(d&&d.hb){if(remote)seen=Date.now();return}if(d&&d.x){if(remote)seen=Date.now();window.onLink?.(d.x);return}if(d&&d.arc){window.onPartyArchive?.(d.arc);return}if(!d||typeof d!=='object'||!d.p||typeof d.p.pid!=='string')return;seen=Date.now();const s=JSON.stringify(d);if(!remote||s!==JSON.stringify(remote)){remote=d;tellP()}});
 c.on('close',gone);c.on('error',gone)}
function join(){if(peer)peer.destroy();for(const c of conns)if(!c.relay){conns.delete(c);c.close()}
 const p=peer=new Peer(id(role),window.PEER_OPTS||{});
 p.on('open',()=>{if(p!==peer)return;up=true;msg('');tellC();dial()});
 p.on('connection',c=>{if(p===peer)wire(c)});
 p.on('disconnected',()=>{if(p===peer&&!p.destroyed){up=false;tellC()}});
 p.on('error',e=>{if(p!==peer)return;
  if(e.type==='unavailable-id'){up=false;msg('الشخصية دي مفتوحة على موبايل تاني. لو ده غلط، اختاروا شخصيتين مختلفتين أو استنوا ثواني.')}
  else if(e.type==='peer-unavailable'){missAt=Date.now();for(const c of conns)if(!c.open)conns.delete(c);if(!remote)why('away')}
  else{up=false;msg('فيه مشكلة في الاتصال، بنحاول تاني. اتأكد من الإنترنت.')}})}
function dial(){if(peer?.open&&![...conns].some(c=>!c.relay||c.open))wire(peer.connect(id(1-role),{reliable:true}))}
// ---------- كود الـ4 أرقام: للتعارف مرة واحدة بس. صاحب الكود بيوافق، وساعتها بس بيتبعت رقم الغرفة السري ----------
let pr=null,pp=null,pc='',asker=null,joiner=null;const four=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]%1e4).padStart(4,'0');
window.roomCode=()=>pc;window.pairAsk=()=>!!asker;
const setRoom=c=>{try{localStorage.setItem(store,c)}catch{}history.replaceState(null,'','#'+c);location.reload()};
const pmsg=t=>{window.pairMsg=t;tellC()};
function pairOff(){pr?.close();pr=null;pp?.destroy();pp=null;asker=null}
function pairOn(){if(role===null||remote||pp&&!pp.destroyed&&!pp.disconnected)return;pp?.destroy();asker=null;pc||=four();tellC();const p=pp=new Peer('wmpair-'+pc,window.PEER_OPTS||{});
 p.on('error',e=>{if(p===pp&&e.type==='unavailable-id'){pc='';pairOff();pairOn()}});
 const serve=c=>{c.on('data',d=>{if(p!==pp||!d||d.ask===undefined)return;if((d.ask===1?1:0)===role)return c.send({no:'same'});if(asker)return c.send({no:'busy'});asker=c;tellC()});const bye=()=>{if(asker===c){asker=null;tellC()}};c.on('close',bye);c.on('error',bye)};p.on('connection',serve);pr?.close();pr=window.relay?.('pair|'+pc,pc,'S',serve)}
window.pairAnswer=y=>{const c=asker;asker=null;if(!c)return;if(y)c.send({room:code});else{c.send({no:'no'});pc='';setTimeout(()=>{pairOff();pairOn()},600)}tellC()};
window.joinRoom=v=>{const c=String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(c.length!==4)return pmsg('الكود 4 أرقام.');if(c===pc)return pmsg('ده الكود بتاع موبايلك انت. اكتب الكود اللي على الموبايل التاني.');
 joiner?.destroy();const q=joiner=new Peer(window.PEER_OPTS||{});let done=false,open=false,rj=null;const end=t=>{if(done||q!==joiner)return;done=true;clearTimeout(to);pmsg(t);setTimeout(()=>{q.destroy();rj?.close()},200)};
 const to=setTimeout(()=>end(open?'محدش وافق على الموبايل التاني. جرّبوا تاني.':'الشبكة مانعة الربط. جرّبوا انتوا الاتنين واي فاي، أو باقة الموبايل عند واحد فيكم.'),45000);pmsg('بنوصّل…');
 q.on('error',e=>{if(open)return;const t=(e.type==='peer-unavailable'?'الكود ده مش مفتوح دلوقتي. اتأكدوا إن اللعبة مفتوحة على الموبايل التاني والكود صح.':'فيه مشكلة في الاتصال. اتأكد من الإنترنت وجرّب تاني.');setTimeout(()=>{if(!open)end(t)},2500)});
 const ask=k=>{k.on('open',()=>{if(open)return;open=true;k.send({ask:role});pmsg('وصلنا! وافقوا من الموبايل التاني.')});k.on('data',d=>{if(d&&/^\d{10}$/.test(d.room)){done=true;clearTimeout(to);setRoom(d.room)}else if(d?.no)end(d.no==='same'?'انتوا الاتنين مختارين نفس الشخصية. واحد فيكم يدوس بدّل الشخصية.':'الموبايل التاني ماوافقش. جرّبوا بالكود الجديد.')})};
 q.on('open',()=>ask(q.connect('wmpair-'+c,{reliable:true})));rj=window.relay?.('pair|'+c,c,'C',ask)};
let n=0;function tick(){n++;if(role===null)return;
 if(remote){if(pp)pairOff();if([...conns].some(c=>c.open&&!c.relay))relayOff()}else{pairOn();relayOn()}
 if(remote&&Date.now()-seen>12000){remote=null;for(const c of conns)c.close();conns.clear();tellP()}
 if(peer.destroyed||!peer.open){if(n%2===0){if(!peer.destroyed&&peer.disconnected&&peer.id)peer.reconnect();else join()}}
 else{send();if(n%2===0){for(const c of conns)if(!c.open&&Date.now()-c.t0>15000){conns.delete(c);c.close();if(!remote&&Date.now()-missAt>15000)why('net')}dial()}}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
window.claude={use:async k=>k!=='room'?null:{
 async presence(o){Object.assign(mine,JSON.parse(JSON.stringify(o)));const r=mine.p?.av===1?1:0;if(mine.p&&r!==role){role=r;const was=remote;remote=null;relayOff();for(const c of conns)c.close();conns.clear();join();pairOff();pairOn();if(was)setTimeout(tellP,0);timer||=setInterval(tick,3000)}send()},
 onPeers(f){P.push(f)},onConnection(f){C.push(f);setTimeout(()=>f(up),0)}}};
// التثبيت كتطبيق. الآيفون بيحفظ اللينك الحالي بكود الغرفة لما مايكونش فيه manifest.
if(/iPhone|iPad|iPod/.test(navigator.userAgent))document.querySelector('link[rel=manifest]')?.remove();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.installEvt=e;tellC()});
addEventListener('appinstalled',()=>{window.installEvt=null;tellC()});
// أي تحديث ينزل لوحده أول ما اللعبة تتفتح أو ترجع للشاشة، من غير ما يقطع لعبة شغالة
if(navigator.serviceWorker){const had=!!navigator.serviceWorker.controller;let fresh=false;const go=()=>{if(fresh&&!window.inCall&&!document.querySelector('.bar,#chat'))location.reload()};
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden){r.update().catch(()=>{});go()}})).catch(()=>{});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){fresh=true;go()}})}
}

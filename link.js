// يربط الموبايلين مباشرة (WebRTC). كود الغرفة في آخر اللينك بعد علامة #.
{
const store='boat-room';
// كود الغرفة 10 أرقام سهل يتكتب. الأكواد القديمة الطويلة بتتحول لنفس الرقم عند الاتنين
const short=c=>{if(!c||/^\d{10}$/.test(c))return c;const h=s=>{for(const x of c)s=Math.imul(s^x.charCodeAt(0),16777619)>>>0;return String(s%1e5).padStart(5,'0')};return h(2166136261)+h(40389)};
let code=/^[a-z0-9]{10,40}$/.test(location.hash.slice(1))?location.hash.slice(1):'';
try{code||=localStorage.getItem(store)||''}catch{}
code=short(code)||[...crypto.getRandomValues(new Uint32Array(10))].map(b=>b%10).join('');
try{localStorage.setItem(store,code)}catch{}
history.replaceState(null,'','#'+code);
addEventListener('hashchange',()=>location.reload());
window.roomCode=()=>code;window.joinRoom=v=>{const c=String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(c.length!==10)return false;if(c===code)return true;try{localStorage.setItem(store,c)}catch{}history.replaceState(null,'','#'+c);location.reload();return true};
window.inviteLink=()=>location.href.split('#')[0]+'#'+code;
const mine={},P=[],C=[];let peer=null,role=null,remote=null,seen=0,conns=new Set(),up=false,timer,missAt=0;
const why=t=>{if(window.linkWhy!==t){window.linkWhy=t;tellC()}};
const id=r=>'wmparty-'+code+'-'+(r?'m':'w');
const tellP=()=>P.forEach(f=>f({peers:[{peer:'me',kind:'viewer',sameTab:true,presence:mine},...(remote?[{peer:'other',kind:'viewer',sameTab:false,presence:remote}]:[])]}));
const tellC=()=>C.forEach(f=>f(up));
const msg=t=>{if(window.linkMsg!==t){window.linkMsg=t;tellC()}};
const send=()=>{for(const c of conns)if(c.open)try{c.send(mine)}catch{}};
function wire(c){conns.add(c);c.t0=Date.now();const gone=()=>{conns.delete(c)};
 c.on('open',()=>{conns.add(c);why('');try{c.send(mine);c.send({arc:window.partyArchive?.()||[]})}catch{}});
 c.on('data',d=>{if(d&&d.arc){window.onPartyArchive?.(d.arc);return}if(!d||typeof d!=='object'||!d.p||typeof d.p.pid!=='string')return;seen=Date.now();const s=JSON.stringify(d);if(!remote||s!==JSON.stringify(remote)){remote=d;tellP()}});
 c.on('close',gone);c.on('error',gone)}
function join(){if(peer)peer.destroy();for(const c of conns)c.close();conns.clear();
 const p=peer=new Peer(id(role),window.PEER_OPTS||{});
 p.on('open',()=>{if(p!==peer)return;up=true;msg('');tellC();dial()});
 p.on('connection',c=>{if(p===peer)wire(c)});
 p.on('disconnected',()=>{if(p===peer&&!p.destroyed){up=false;tellC()}});
 p.on('error',e=>{if(p!==peer)return;
  if(e.type==='unavailable-id'){up=false;msg('الشخصية دي مفتوحة على موبايل تاني. لو ده غلط، اختاروا شخصيتين مختلفتين أو استنوا ثواني.')}
  else if(e.type==='peer-unavailable'){missAt=Date.now();for(const c of conns)if(!c.open)conns.delete(c);if(!remote)why('away')}
  else{up=false;msg('فيه مشكلة في الاتصال، بنحاول تاني. اتأكد من الإنترنت.')}})}
function dial(){if(peer?.open&&!conns.size)wire(peer.connect(id(1-role),{reliable:true}))}
let n=0;function tick(){n++;if(role===null)return;
 if(remote&&Date.now()-seen>12000){remote=null;for(const c of conns)c.close();conns.clear();tellP()}
 if(peer.destroyed||!peer.open){if(n%2===0){if(!peer.destroyed&&peer.disconnected&&peer.id)peer.reconnect();else join()}}
 else{send();if(n%2===0){for(const c of conns)if(!c.open&&Date.now()-c.t0>15000){conns.delete(c);c.close();if(!remote&&Date.now()-missAt>15000)why('net')}dial()}}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
window.claude={use:async k=>k!=='room'?null:{
 async presence(o){Object.assign(mine,JSON.parse(JSON.stringify(o)));const r=mine.p?.av===1?1:0;if(mine.p&&r!==role){role=r;remote=null;join();timer||=setInterval(tick,3000)}send()},
 onPeers(f){P.push(f)},onConnection(f){C.push(f);setTimeout(()=>f(up),0)}}};
// التثبيت كتطبيق. الآيفون بيحفظ اللينك الحالي بكود الغرفة لما مايكونش فيه manifest.
if(/iPhone|iPad|iPod/.test(navigator.userAgent))document.querySelector('link[rel=manifest]')?.remove();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.installEvt=e;tellC()});
addEventListener('appinstalled',()=>{window.installEvt=null;tellC()});
// أي تحديث ينزل لوحده أول ما اللعبة تتفتح أو ترجع للشاشة، من غير ما يقطع لعبة شغالة
if(navigator.serviceWorker){const had=!!navigator.serviceWorker.controller;let fresh=false;const go=()=>{if(fresh&&!document.querySelector('.bar'))location.reload()};
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden){r.update().catch(()=>{});go()}})).catch(()=>{});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){fresh=true;go()}})}
}

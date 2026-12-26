// طريق احتياطي لما الشبكة تمنع الربط المباشر: سيرفرات MQTT عامة بتنقل رسايل متشفرة من موبايل لموبايل.
// المفتاح بيتولد على الموبايلين كل مرة (ECDH + كود الغرفة)، فالسيرفر مايقدرش يقرا المحتوى.
{
const URLS=window.RELAYS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const enc=new TextEncoder,dec=new TextDecoder,S=crypto.subtle,rand=n=>crypto.getRandomValues(new Uint8Array(n));
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),hex=u=>[...u].map(b=>b.toString(16).padStart(2,'0')).join('');
// ---- عميل MQTT 3.1.1 صغير على WebSocket ----
const topics=new Map,socks=[];let on=false;
const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(t,body)=>{let n=body.length;const l=[];do{let b=n%128;n=n>>7;l.push(n?b|128:b)}while(n);const o=new Uint8Array(1+l.length+body.length);o.set([t,...l]);o.set(body,1+l.length);return o};
const sub=(k,t)=>k.ws.send(pkt(0x82,[0,1,...str(t),0]));
function open(k){if(!on||k.ws&&k.ws.readyState<2)return;let ws;try{ws=new WebSocket(k.url,'mqtt')}catch{return}
 k.ws=ws;k.ok=false;k.at=Date.now();ws.binaryType='arraybuffer';let buf=new Uint8Array(0);
 ws.onopen=()=>ws.send(pkt(0x10,[...str('MQTT'),4,2,0,40,...str('q'+hex(rand(10)))]));
 ws.onmessage=e=>{const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
  for(;;){if(buf.length<2)return;let n=0,m=1,i=1,b;do{if(i>=buf.length)return;b=buf[i++];n+=(b&127)*m;m*=128}while(b&128);if(buf.length<i+n)return;const t=buf[0]>>4,p=buf.slice(i,i+n);buf=buf.slice(i+n);
   if(t===2){if(p[1]!==0)return ws.close();k.ok=true;for(const x of topics.keys())sub(k,x);for(const f of topics.values())f.up()}
   else if(t===3){const l=p[0]<<8|p[1],name=dec.decode(p.subarray(2,2+l));let o;try{o=JSON.parse(dec.decode(p.subarray(2+l)))}catch{continue}topics.get(name)?.msg(o,k)}}};
 ws.onclose=()=>{k.ok=false}}
function wake(){on=true;if(!socks.length)for(const url of URLS)socks.push({url});for(const k of socks){if(k.ws&&k.ws.readyState===0&&Date.now()-k.at>10000)k.ws.close();open(k)}}
setInterval(()=>{if(!on)return;if(!topics.size){on=false;for(const k of socks)k.ws?.close();return}wake();for(const k of socks)if(k.ok&&k.ws.readyState===1)k.ws.send(new Uint8Array([0xc0,0]))},15000);
const pub=(t,o,via)=>{const p=pkt(0x30,[...str(t),...enc.encode(JSON.stringify(o))]);for(const k of via?.ok&&via.ws.readyState===1?[via]:socks)if(k.ok&&k.ws.readyState===1)k.ws.send(p)};
window.relayUp=()=>socks.some(k=>k.ok);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&on)wake()});
// ---- قناة بين طرفين مختلفين (tag) على نفس الاسم ----
window.relay=(name,secret,tag,onconn)=>{const sid=hex(rand(8)),peers=new Map;let topic=null,dead=false,pubKey,priv,sayT;
 const hello=to=>{if(topic&&!dead)pub(topic,{h:pubKey,s:sid,g:tag,to})};
 async function msg(o,k){if(dead||!o||typeof o.s!=='string'||o.s===sid)return;let p=peers.get(o.s);
  if(o.h){if(o.g===tag||o.to&&o.to!==sid)return;if(!p){if(peers.size>20)peers.clear();p={seen:new Set,parts:new Map,out:0};peers.set(o.s,p);
    p.key=(async()=>{const k=await S.importKey('raw',un(o.h),{name:'ECDH',namedCurve:'P-256'},false,[]),bits=await S.deriveBits({name:'ECDH',public:k},priv,256),h=await S.importKey('raw',bits,'HKDF',false,['deriveKey']);
     return S.deriveKey({name:'HKDF',hash:'SHA-256',salt:enc.encode(secret),info:enc.encode([sid,o.s].sort().join())},h,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})();p.key.catch(()=>peers.delete(o.s))}
   if(!o.to)hello(o.s);await push(p,o.s,{ok:1});return}
  if(!p||o.to!==sid||!Number.isInteger(o.i)||typeof o.d!=='string'||!(o.n>0&&o.n<=400)||p.seen.has(o.i))return;
  let q=p.parts.get(o.i);if(!q){if(p.parts.size>30)p.parts.delete(p.parts.keys().next().value);p.parts.set(o.i,q=[])}q[o.k]=o.d;if(Object.keys(q).length<o.n)return;p.parts.delete(o.i);p.seen.add(o.i);
  let d;try{const u=un(q.join(''));d=JSON.parse(dec.decode(await S.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},await p.key,u.subarray(12))))}catch{return}
  if(dead)return;p.via=k;if(!p.conn||p.conn.closed)start(p,o.s);
  if(d.bye){p.conn.drop();return}
  if('m'in d){if(!d.m?.arc&&!d.m?.x){if(o.i<(p.last||0))return;p.last=o.i}p.conn.emit('data',d.m)}}
 async function push(p,to,o,fast){const i=++p.out;try{const iv=rand(12),c=new Uint8Array(await S.encrypt({name:'AES-GCM',iv},await p.key,enc.encode(JSON.stringify(o)))),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);const s=b64(u),n=Math.ceil(s.length/16000);for(let k=0;k<n;k++)if(topic)pub(topic,{s:sid,to,i,k,n,d:s.slice(k*16000,k*16000+16000)},fast&&p.via)}catch{}}
 function start(p,to){const H={},c=p.conn={relay:true,open:true,closed:false,on(e,f){(H[e]||=[]).push(f)},emit(e,x){H[e]?.forEach(f=>f(x))},send(m,fast){if(!c.closed)push(p,to,{m},fast)},drop(){if(c.closed)return;c.open=false;c.closed=true;c.emit('close')},close(){if(!c.closed){push(p,to,{bye:1});c.drop()}}};push(p,to,{ok:1});onconn(c);c.emit('open')}
 (async()=>{const k=await S.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);priv=k.privateKey;pubKey=b64(new Uint8Array(await S.exportKey('raw',k.publicKey)));const t='alaqalb/'+hex(new Uint8Array(await S.digest('SHA-256',enc.encode('v1|'+name)))).slice(0,40);if(dead)return;
  topic=t;topics.set(t,{msg,up:()=>hello()});wake();for(const x of socks)if(x.ok){sub(x,t)}setTimeout(hello,60);sayT=setInterval(()=>{if(![...peers.values()].some(p=>p.conn&&!p.conn.closed))hello()},2500)})();
 return{close(){for(const p of peers.values())p.conn?.close();setTimeout(()=>{dead=true;if(topic)topics.delete(topic)},400);clearInterval(sayT)}}};
}

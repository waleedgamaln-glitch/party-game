// الشبكة أولًا عشان التحديثات توصل، والنسخة المحفوظة لو مفيش نت.
const C='party-24',F=['./','link.js','talk.js','actors.js','waleed-press.webp','waleed-cheer.webp','waleed-sad.webp','waleed-think.webp','maryouma-press.webp','maryouma-cheer.webp','maryouma-sad.webp','maryouma-think.webp','cat-shout.webp','cat-shock.webp','cat-palm.webp','cat-laugh.webp','decks.js','relay.js','celebrate.js','peerjs.min.js','pink-192.png','cat.webp','cat-face.webp','waleed.webp','maryouma.webp','waleed-face.webp','maryouma-face.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('party-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!(u.origin===location.origin&&u.href.startsWith(self.registration.scope)||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith(fetch(e.request,u.origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});

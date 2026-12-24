const CACHE='heft-ae4850b496';
const ASSETS=['./','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','fonts/anybody-latin.woff2','fonts/fraunces-latin.woff2','fonts/newsreader-latin.woff2','fonts/newsreader-italic-latin.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('heft-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true});
    if(hit)return hit;
    const res=await fetch(r);
    if(res.ok&&r.url.endsWith('.woff2'))c.put(r,res.clone());
    return res;
  }));
});

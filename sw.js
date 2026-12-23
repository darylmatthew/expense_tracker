const scope = self.registration.scope;
const PREFIX = 'pocket-ledger-'+scope+'-';
const CACHE = PREFIX+'2b09fa481cc9c779';
const shell = new URL('index.html', scope).href;
const urlList = ["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable.png","./assets/index-FKpUsXLx.css","./assets/index-DvdPmjZ-.js"].map(p=>new URL(p,scope).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urlList.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(scope))return;
  if(r.mode==='navigate'){
    e.respondWith(caches.open(CACHE).then(c=>c.match(shell,{ignoreVary:true})).then(cached=>cached||fetch(r)));
  }else if(urlList.includes(r.url)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r.url,{ignoreVary:true})).then(cached=>cached||fetch(r)));
  }
});
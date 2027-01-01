const C='gl-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(/dictionaryapi|openlibrary|gutendex|wikipedia|wiktionary|gutenberg|googleapis|accounts\.google/.test(u.host))return;
const save=x=>{const cp=x.clone();caches.open(C).then(c=>c.put(r,cp));return x};
if(u.origin===location.origin)e.respondWith(fetch(r).then(save).catch(()=>caches.match(r)));
else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)))});
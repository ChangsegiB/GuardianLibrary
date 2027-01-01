// Guardian's Library service worker v3: laging sinusubukan muna ang bagong file mula sa GitHub.
const C='gl-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/dictionaryapi|openlibrary|gutendex|wikipedia|wiktionary|gutenberg|googleapis|accounts\.google|groq|openrouter|openai|perplexity|archive\.org|translate/.test(u.host))return;
 const save=x=>{if(x&&x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x};
 if(u.origin===location.origin)e.respondWith(fetch(r,{cache:'no-cache'}).then(save).catch(()=>caches.match(r)));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)))});

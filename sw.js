self.addEventListener('install',e=>e.waitUntil(caches.open('sj').then(c=>c.addAll(['./','manifest.json','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('sj').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});

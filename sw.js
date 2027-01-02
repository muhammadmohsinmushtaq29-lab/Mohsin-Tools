const C="school-v12";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./index.html","./manifest.webmanifest","./badge-192.png","./privacy.html"]))));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))))});

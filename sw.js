// version 1796488663 : réseau d'abord (toujours la dernière version en ligne), cache si hors ligne
const C="stand";const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.location.origin))return;e.respondWith(fetch(r).then(n=>{if(n.status===200){const c=n.clone();caches.open(C).then(x=>x.put(r,c)).catch(()=>{})}return n}).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))))});

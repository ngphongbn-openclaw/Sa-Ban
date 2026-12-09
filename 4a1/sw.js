const P='saban-4a1-',C=P+'v1';
const A=["./", "./index.html", "./manifest.json", "../icons/icon-192.png", "../icons/icon-512.png", "../icons/apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(P)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const put=res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(u.origin===location.origin){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)))}
});

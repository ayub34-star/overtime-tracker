// Service worker v42: HTML selalu ambil dari jaringan dulu (network-first)
// supaya update tampilan langsung sampai; cache hanya cadangan offline.
// Data lembur tetap dari server (POST tidak pernah disimpan).
const V='ot-v43',SHELL=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.hostname.endsWith('script.google.com')||u.hostname.endsWith('googleusercontent.com'))return;
const isHTML=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
if(isHTML){e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>hit);return hit||net}))});

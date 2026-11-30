const C='minhas-notas-v3',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>0)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);
const hit=(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?((await c.match('./index.html'))||(await c.match('./'))):null);
const net=fetch(r).then(x=>{if(x&&x.ok)c.put(r,x.clone());return x}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}
const x=await net;return x||new Response('Sem internet e o app ainda não foi guardado neste aparelho. Abra uma vez com internet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})})())});

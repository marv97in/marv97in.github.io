// LaserHaus offline cache. Bump VERSION when you replace index.html.
const VERSION="laserhaus-v2",CORE=["./","index.html","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!="GET")return;
  const u=new URL(e.request.url);
  // Never touch live-sync traffic (database calls / streaming): only app files and CDN libraries/fonts are cached.
  if(u.origin!==location.origin&&!/(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname))return;
  if((e.request.headers.get("accept")||"").includes("text/event-stream"))return;
  const same=new URL(e.request.url).origin==location.origin;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type=="opaque")){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return same?(hit||net):(hit||net); // cache first, refresh in background for next time
  }));
});

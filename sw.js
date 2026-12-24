const CACHE_PREFIX='saha-next-';
const CACHE='saha-next-v310-study2';
const DOCS=["./DISCLAIMER.md", "./CONTENT_SOURCES.md", "./LICENSE", "./NOTICE", "./THIRD_PARTY_NOTICES.md"];
const CORE=[...DOCS,'./','./index.html','./saha-design.css?v=3.1.0','./cases-data.js?v=0.59.10','./app-core.js?v=3.1.0','./manifest.webmanifest?v=3.1.0','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const NETWORK_FIRST_DESTINATIONS=new Set(['style','script','manifest']);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;

  if(DOCS.some(path=>new URL(path,self.registration.scope).href===url.href)){
    event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(request)||fetch(request)));
    return;
  }
  if(request.mode==='navigate'){
    event.respondWith(
      fetch(request).then(response=>{
        if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
        return response;
      }).catch(()=>caches.match('./index.html'))
    );
    return;
  }

  if(NETWORK_FIRST_DESTINATIONS.has(request.destination)){
    event.respondWith(
      fetch(request).then(response=>{
        if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
        return response;
      }).catch(()=>caches.match(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached=>{
      const network=fetch(request).then(response=>{
        if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
        return response;
      });
      return cached||network;
    })
  );
});

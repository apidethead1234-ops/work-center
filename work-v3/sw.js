const C='work-v3-icon-v4';
const A=['./','./index.html','./apple-touch-icon.png','./apple-touch-icon-precomposed.png','./icon-152.png','./icon-167.png','./icon-192.png','./icon-512.png','./icon-32.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const entries=await Promise.all(A.map(async path=>{
    const key=new URL(path,self.registration.scope);
    const fresh=new URL(key);fresh.searchParams.set('ka-release',C);
    const response=await fetch(fresh,{cache:'no-store'});
    if(!response.ok)throw Error('Incomplete launcher '+path);
    if((path==='./'||path==='./index.html')&&!(await response.clone().text()).includes('offline-route-v4'))throw Error('Stale launcher');
    return [key.href,response];
  }));
  const cache=await caches.open(C);
  await Promise.all(entries.map(([key,response])=>cache.put(key,response)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('work-v3-icon-')&&k!==C).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),scope=new URL(self.registration.scope);
  if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
  const key=new URL(u);key.search='';key.hash='';
  if(!A.some(path=>new URL(path,scope).href===key.href))return;
  e.respondWith((async()=>{
    const cache=await caches.open(C);
    const cached=await cache.match(key.href);
    if(cached)return cached;
    try{return await fetch(e.request);}
    catch{return e.request.mode==='navigate'?(await cache.match(scope.href)||Response.error()):Response.error();}
  })());
});

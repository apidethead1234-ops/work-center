const CACHE='work-center-launch-v11';
const ASSETS=['./','./index.html','./offline.html','./style.css','./app.js','./manifest.webmanifest','./offline.webmanifest','./online-180.png','./online-192.png','./online-512.png','./offline-180.png','./offline-192.png','./offline-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const entries=await Promise.all(ASSETS.map(async path=>{
    const url=new URL(path,self.registration.scope);
    url.searchParams.set('ka-release',CACHE);
    const response=await fetch(url,{cache:'no-store'});
    if(!response.ok)throw Error('Incomplete cache: '+path);
    if((path==='./'||path.endsWith('.html'))&&!(await response.clone().text()).includes('Festival motion 1.2'))throw Error('Stale HTML');
    if(path==='./app.js'&&!(await response.clone().text()).includes('เปิดทางเข้าสำรองออฟไลน์'))throw Error('Stale launcher');
    return [new URL(path,self.registration.scope).href,response];
  }));
  const cache=await caches.open(CACHE);
  await Promise.all(entries.map(([url,res])=>cache.put(url,res)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('work-center-launch-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const u=new URL(e.request.url),scope=new URL(self.registration.scope);if(!u.pathname.startsWith(scope.pathname))return;e.respondWith(caches.open(CACHE).then(cache=>cache.match(e.request)).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match(u.pathname.endsWith('/offline.html')?new URL('offline.html',scope).href:scope.href):Response.error())))});

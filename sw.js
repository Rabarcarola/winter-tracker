const prefix='winter-2027:'+self.registration.scope+':';
const version=prefix+'2.0.0';
const root=self.registration.scope;
const page=new URL('index.html',root).href;
const assets=['index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('message',e=>{if(e.data==='activate')e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 url.search='';url.hash='';
 const id=url.href===root?page:url.href;
 if(!assets.includes(id))return;
 e.respondWith((async()=>{
  const cache=await caches.open(version);
  return (await cache.match(id))||fetch(e.request)
 })())
});

const CACHE='sehyol-v1';
const FILES=[
'./Home.html',
'./Shop.html',
'./Sehyolgame.html',
'./Tic.html',
'./Profile.html',
'./icon.png',
'./manifest.json'
];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
 self.skipWaiting();
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!=CACHE).map(k=>caches.delete(k)))));
});
self.addEventListener('fetch',e=>{
 e.respondWith(
  fetch(e.request).then(r=>{
   let copy=r.clone();
   caches.open(CACHE).then(c=>c.put(e.request,copy));
   return r;
  }).catch(()=>caches.match(e.request))
 );
});

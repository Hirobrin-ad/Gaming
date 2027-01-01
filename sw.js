const CACHE='game-v2.1-business-quantity';
const ASSETS=['./','./index.html','./styles.css?v=2.0.2','./game-icons.svg?v=2.0.1','./navigation.js?v=2.1-business','./core.js?v=2.1-vip','./clicker.js?v=2.0','./engine.js?v=2.0','./calculator.js?v=2.0','./sphere.js?v=2.0','./nebula.js?v=2.0','./saves.js?v=2.0','./parkour.js?v=2.0','./racing.js?v=2.0','./metro.js?v=2.1','./aviation.js?v=2.1-arcade','./cosmos.js?v=2.1','./stopwatch.js?v=2.1','./vip.js?v=2.1','./miner.js?v=2.1-pick','./business.js?v=2.1-quantity','./app.js?v=2.0','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('game-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  if(req.mode==='navigate'){event.respondWith(fetch(req).then(response=>{if(response.ok){const clone=response.clone();caches.open(CACHE).then(c=>c.put('./index.html',clone));}return response;}).catch(()=>caches.match('./index.html')));return;}
  event.respondWith(caches.match(req).then(found=>found||fetch(req)));
});


// Ademsessie: bewaart de app op je toestel zodat hij offline werkt.
const CACHE='ademsessie-v1';
const FILES=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "voice/bin.mp3", "voice/bout.mp3", "voice/count.mp3", "voice/end.mp3", "voice/five.mp3", "voice/half.mp3", "voice/hold.mp3", "voice/intro.mp3", "voice/last.mp3", "voice/r1.mp3", "voice/r2.mp3", "voice/r3.mp3", "voice/r4.mp3", "voice/r5.mp3", "voice/r6.mp3", "voice/recin.mp3", "voice/recout.mp3", "voice/t120.mp3", "voice/t150.mp3", "voice/t180.mp3", "voice/t210.mp3", "voice/t240.mp3", "voice/t270.mp3", "voice/t30.mp3", "voice/t300.mp3", "voice/t60.mp3", "voice/t90.mp3", "voice/test.mp3", "voice/welcome.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});

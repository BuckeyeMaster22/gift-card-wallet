const C='gcw-v3';
const FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
const OK_HOSTS=[location.host,'www.gstatic.com','www.google.com','commons.wikimedia.org','upload.wikimedia.org','thumb.wikimedia.org'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  // only the app's own files, the Firebase library and store logos; never the sync connection itself
  if(e.request.method!=='GET'||!(OK_HOSTS.includes(u.host)||/^t\d\.gstatic\.com$/.test(u.host)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:u.host===location.host})));
});

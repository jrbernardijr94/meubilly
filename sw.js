// Billy: service worker mínimo. Sempre busca a versão mais nova na rede;
// só usa a cópia guardada se o celular estiver sem internet.
const CACHE='billy-shell-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin||r.mode!=='navigate')return;
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('/',c));return res})
    .catch(()=>caches.match('/')));
});

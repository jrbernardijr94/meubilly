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

// Lembretes de vencimento
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:'Billy',body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Billy',{body:d.body||'',icon:'/icon-192.png',badge:'/badge-96.png',tag:'billy-vencimentos',renotify:true,data:{url:d.url||'/'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=(e.notification.data&&e.notification.data.url)||'/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w)return w.focus()}return clients.openWindow(u)}));
});

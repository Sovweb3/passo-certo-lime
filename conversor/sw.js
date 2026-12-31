// Passo Certo Conversor: guarda a tela para abrir sem internet e busca a versão nova quando tem rede.
const CACHE='passo-certo-conversor-v1-20261231b';
const ARQUIVOS=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./conversor-celular.png", "./conversor-desktop.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('passo-certo-conversor-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===self.location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}
    return r;
  }).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});

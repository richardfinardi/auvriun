const CACHE='auvriun-custos-v5.2.43-auv3';
const SCOPE=new URL('./',self.location.href);
const localFiles=['./','./index.html','./api-config.js','./api-config.js?v=5.2.43-auv3','./manifest.json','./manifest.json?v=5.2.43-auv3','./icon.svg','../APLICACAO%20FUNDO%20ESCURO.png','../APLICACAO%20FUNDO%20CLARO.png','../minimalista%20fudo%20escuro.png'];
const externalFiles=['https://cdn.tailwindcss.com','https://cdn.jsdelivr.net/npm/chart.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js','https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap'];
const allowed=new Set(['https://cdn.tailwindcss.com','https://cdn.jsdelivr.net','https://fonts.googleapis.com','https://fonts.gstatic.com']);
const canStore=r=>r && (r.ok||r.type==='opaque');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.add(new URL('./',SCOPE).href);
 await Promise.allSettled(localFiles.slice(1).map(p=>c.add(new URL(p,SCOPE).href)));
 await Promise.allSettled(externalFiles.map(async p=>{const r=await fetch(p,{mode:'no-cors',cache:'reload'});if(canStore(r))await c.put(p,r);}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('auvriun-custos-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET')return;
 const local=u.origin===self.location.origin&&(u.pathname.startsWith(SCOPE.pathname)||localFiles.some(p=>new URL(p,SCOPE).pathname===u.pathname));
 const external=allowed.has(u.origin)&&['script','style','font'].includes(req.destination);
 if(!local&&!external)return; // nunca armazena chamadas da API de dados
 const nav=req.mode==='navigate'&&u.pathname.startsWith(SCOPE.pathname);
 const key=nav?new URL('./',SCOPE).href:req;
 const cachePromise=caches.open(CACHE);
 const fresh=cachePromise.then(async c=>{const r=await fetch(req);if(canStore(r))await c.put(key,r.clone());return r;});
 e.waitUntil(fresh.then(()=>{},()=>{}));
 e.respondWith(cachePromise.then(async c=>{
   const hit=await c.match(key);
   if(hit)return hit;
   try{return await fresh;}catch(e){return Response.error();}
 }));
});
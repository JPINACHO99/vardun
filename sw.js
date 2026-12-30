/* al cambiar modelos o texturas hay que subir VERSION */
const VERSION='vardun-24';
const BASE=['./','index.html','juego.js','app.js','manifest.webmanifest','lib/three.module.min.js','lib/addons/loaders/GLTFLoader.js','lib/addons/utils/SkeletonUtils.js','lib/addons/utils/BufferGeometryUtils.js','iconos/icono-192.png',...["lib/fuentes/alegreya-sans-latin-500-normal.woff2", "lib/fuentes/alegreya-sans-latin-700-normal.woff2", "lib/fuentes/alegreya-sans-latin-800-normal.woff2", "lib/fuentes/grenze-gotisch-latin-600-normal.woff2", "lib/fuentes/grenze-gotisch-latin-800-normal.woff2"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('vardun-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const guardar=r=>{if(r.ok&&r.status===200){const c=r.clone();e.waitUntil(caches.open(VERSION).then(k=>k.put(e.request,c)))}return r};
 // página y código: primero la red, para recibir las mejoras; sin conexión, lo guardado
 if(e.request.mode==='navigate'||/\/(juego|app)\.js$/.test(u.pathname))e.respondWith(fetch(e.request,{cache:'no-cache'}).then(guardar).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||await caches.match('index.html')||Response.error()));
 else e.respondWith(caches.open(VERSION).then(c=>c.match(e.request)).then(r=>r||fetch(e.request).then(guardar)));
});

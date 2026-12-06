// Після оновлення моделі збільш номер, щоб телефони завантажили нову.
const C='zhaby-11',SHELL=['./','style.css','app.js','engine.js','species.js','frog-art.js','frog-side.js','diary.js','seasons.js','regions.js','map-data.js','manifest.webmanifest','model/model.json','fonts/onest-cyrillic-400-normal.woff2','fonts/onest-cyrillic-600-normal.woff2','fonts/onest-latin-400-normal.woff2','fonts/onest-latin-600-normal.woff2','fonts/unbounded-cyrillic-600-normal.woff2','fonts/unbounded-latin-600-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zhaby-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const put=r=>{if(r.status===200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{}))}return r};
 const big=/\/vendor\/|\/fonts\/|\.tflite$/.test(u.pathname);
 e.respondWith(big?caches.match(e.request).then(r=>r||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});

// Власні фото живуть лише в браузері телефона (IndexedDB).
// Фото перекодовується, тож GPS-мітки з файлу зникають.
export let photos=[];
const db=new Promise((ok,no)=>{try{const r=indexedDB.open('zhaby',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});
db.catch(()=>{});
const run=async(mode,fn)=>{const d=await db;return new Promise((ok,no)=>{const t=d.transaction('photos',mode),q=fn(t.objectStore('photos'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
const url=p=>({...p,url:URL.createObjectURL(new Blob([p.buf],{type:'image/jpeg'}))});
const plain=({url,...p})=>p;
export async function load(){try{photos=(await run('readonly',s=>s.getAll())).sort((a,b)=>b.t-a.t).map(url)}catch{}}
export async function add(file,sp){
 const u=URL.createObjectURL(file),im=new Image();im.src=u;
 try{await im.decode()}finally{URL.revokeObjectURL(u)}
 const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));if(!b)throw Error('encode');
 const p={id:Date.now()+'-'+Math.random().toString(36).slice(2,7),sp,t:file.lastModified||Date.now(),buf:await b.arrayBuffer()};
 await run('readwrite',s=>s.put(p));navigator.storage?.persist?.().catch(()=>{});
 const q=url(p);photos.unshift(q);photos.sort((a,b)=>b.t-a.t);return q}
export async function assign(id,sp){const p=photos.find(x=>x.id===id);await run('readwrite',s=>s.put({...plain(p),sp}));p.sp=sp}
export async function remove(id){await run('readwrite',s=>s.delete(id));const p=photos.find(x=>x.id===id);if(p)URL.revokeObjectURL(p.url);photos=photos.filter(x=>x.id!==id)}

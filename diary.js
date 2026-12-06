// Щоденник зустрічей. Один запис видно і в Журналі, і в картці виду.
// {id, t, sp:'' або латинська назва, heard, note, photos:[ArrayBuffer JPEG], wav:ArrayBuffer|null}
// Усе живе лише в браузері телефона (IndexedDB).
import {SPECIES} from './species.js';
export let entries=[];
export const newId=()=>Date.now()+'-'+Math.random().toString(36).slice(2,8);
export const blank=o=>({id:newId(),t:Date.now(),sp:'',heard:false,note:'',photos:[],wav:null,...o});
let memory=false;export const allowMemory=()=>{memory=true};
const db=new Promise((ok,no)=>{try{const r=indexedDB.open('zhaby',2);r.onupgradeneeded=()=>{for(const s of ['photos','entries'])if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s,{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>no(r.error)}catch(e){no(e)}});
db.catch(()=>{});
const run=async(store,mode,fn)=>{const d=await db;return new Promise((ok,no)=>{const t=d.transaction(store,mode),q=fn(t.objectStore(store));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})};
const plain=({urls,snd,src,fresh,...e})=>e;
const drop=e=>{e.urls?.forEach(u=>URL.revokeObjectURL(u));if(e.snd)URL.revokeObjectURL(e.snd)};
// посилання оновлюємо лише коли змінилися файли, щоб не обірвати програвання
const dress=e=>{const n=[...e.photos,e.wav];if(e.src&&e.src.length===n.length&&n.every((x,i)=>x===e.src[i]))return e;drop(e);e.src=n;e.urls=e.photos.map(b=>URL.createObjectURL(new Blob([b],{type:'image/jpeg'})));e.snd=e.wav?URL.createObjectURL(new Blob([e.wav],{type:'audio/wav'})):'';return e};
const sort=()=>entries.sort((a,b)=>b.t-a.t);
export async function load(){try{
 const old=await run('photos','readonly',s=>s.getAll());
 for(const p of old){await run('entries','readwrite',s=>s.put(blank({id:'p'+p.id,t:p.t,sp:p.sp,photos:[p.buf]})));await run('photos','readwrite',s=>s.delete(p.id))}
 let log=[];try{log=JSON.parse(localStorage.getItem('zhaby')||'[]')}catch{}
 for(const l of log)if(SPECIES[l.id])await run('entries','readwrite',s=>s.put(blank({t:l.t,sp:l.id,heard:true})));
 if(log.length)localStorage.removeItem('zhaby');
 entries=(await run('entries','readonly',s=>s.getAll())).map(dress);sort()}catch(e){console.warn(e)}}
export async function save(e){
 try{await run('entries','readwrite',s=>s.put(plain(e)))}catch(err){if(!memory)throw err}
 dress(e);if(!entries.some(x=>x.id===e.id))entries.push(e);sort();navigator.storage?.persist?.().catch(()=>{})}
export async function remove(id){try{await run('entries','readwrite',s=>s.delete(id))}catch(err){if(!memory)throw err}
 const e=entries.find(x=>x.id===id);if(e)drop(e);entries=entries.filter(x=>x.id!==id)}
// Дата зйомки з EXIF (JPEG)
export function exifDate(buf){try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return 0;
 for(let p=2;p<v.byteLength-4;){const mk=v.getUint16(p),len=v.getUint16(p+2);if(mk===0xFFDA)return 0;
  if(mk===0xFFE1&&v.getUint32(p+4)===0x45786966){const b=p+10,le=v.getUint16(b)===0x4949,u2=o=>v.getUint16(b+o,le),u4=o=>v.getUint32(b+o,le);
   const find=(ifd,tag)=>{for(let i=0,n=u2(ifd);i<n;i++)if(u2(ifd+2+i*12)===tag)return u4(ifd+2+i*12+8)};
   const x=find(u4(4),0x8769),o=x&&find(x,0x9003);if(!o)return 0;
   let s='';for(let i=0;i<19;i++)s+=String.fromCharCode(v.getUint8(b+o+i));
   const m=s.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)$/);return m?+new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6])||0:0}
  p+=2+len}}catch{}return 0}
// Стискає фото. Перекодування прибирає GPS-мітки; дату зчитуємо до нього.
export async function shrink(file){const t=exifDate(await file.slice(0,262144).arrayBuffer())||file.lastModified||Date.now();
 const u=URL.createObjectURL(file),im=new Image();im.src=u;try{await im.decode()}finally{URL.revokeObjectURL(u)}
 const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));if(!b)throw Error('encode');return {buf:await b.arrayBuffer(),t}}
// Копія журналу одним файлом
const b64=buf=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]||'');r.onerror=no;r.readAsDataURL(new Blob([buf]))});
const unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
export async function backup(){const out=[];for(const e of entries)out.push({...plain(e),photos:await Promise.all(e.photos.map(b64)),wav:e.wav?await b64(e.wav):null});return new Blob([JSON.stringify({app:'zhab-watching',v:1,entries:out})],{type:'application/json'})}
export async function restore(file){const d=JSON.parse(await file.text());if(d.app!=='zhab-watching'||!Array.isArray(d.entries))throw Error('format');
 const list=d.entries.map(x=>blank({id:/^[\w-]{1,60}$/.test(x.id)?x.id:newId(),t:Number.isFinite(x.t)?x.t:Date.now(),sp:Object.hasOwn(SPECIES,x.sp)?x.sp:'',heard:!!x.heard,note:String(x.note||'').slice(0,2000),photos:(x.photos||[]).map(unb),wav:x.wav?unb(x.wav):null}));
 for(const e of list){entries=entries.filter(o=>o.id!==e.id||(drop(o),false));await save(e)}return list.length}

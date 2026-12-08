import {SPECIES,frog} from './species.js';
import * as E from './engine.js';
import * as D from './diary.js';
import {OBL,fit,validate} from './regions.js';
import {VB,PATHS} from './map-data.js';
import {PAL,seasonOf,scene} from './seasons.js';
const $=q=>document.querySelector(q),view=$('#view'),dlg=$('#dlg'),PREVIEW=!!window.PREVIEW,MAX=60;
const HERO=SPECIES['Hyla orientalis'],MN='СЛБКТЧЛСВЖЛГ';
const IN=['січні','лютому','березні','квітні','травні','червні','липні','серпні','вересні','жовтні','листопаді','грудні'];
let month=new Date().getMonth()+1,pick=month,night=false,photoFor='',region='',jm=new Date(),jd=0,cur=null,used=false;jm.setDate(1);try{region=localStorage.getItem('zhaby-oblast')||'';if(!OBL[region])region='';night=localStorage.getItem('zhaby-night')==='1';used=localStorage.getItem('zhaby-used')==='1'}catch{}
const theme=()=>night?'night':seasonOf(month);
function paint(){const t=theme();document.documentElement.dataset.themeNow=t;document.querySelector('meta[name=theme-color]').content=PAL[t].bg}
let tab='listen',st='idle',msg='',mic,tally,result,raf,t0,gen=0;
const esc=x=>x.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
if(PREVIEW)D.allowMemory();
const when=t=>new Date(t).toLocaleString('uk',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const SN={winter:'зима',spring:'весна',summer:'літо',autumn:'осінь'};
const seasonLine=()=>{const n=Object.values(SPECIES).filter(x=>x.m.includes(month)).length;return `Зараз ${SN[seasonOf(month)]}, ${!n?'ніхто не кумкає':n<5?`кумкають ${n} види`:`кумкають ${n} видів`}`};
const row=(id,sub,attr='data-sp')=>`<button class="row" ${attr}="${id}"><span class="pic">${frog(SPECIES[id])}</span><span><h3>${SPECIES[id].n}</h3><small>${sub}</small></span></button>`;
const bars=s=>`<div class="season" role="img" aria-label="Співає в місяці: ${s.m.join(', ')}">${[...MN].map((l,i)=>`<span class="${s.m.includes(i+1)?'on':''} ${i+1===month?'now':''}"><i></i>${l}</span>`).join('')}</div>`;

function render(){
 paint();const hero=tab==='listen'&&st!=='result';
 view.className=hero?'listen':'';document.body.classList.toggle('hero',hero);
 document.querySelectorAll('nav [data-tab]').forEach(b=>b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const go=$('nav .go'),on=st==='on';tab==='listen'?go.setAttribute('aria-current','page'):go.removeAttribute('aria-current');go.classList.toggle('rec',on);go.classList.toggle('pulse',hero&&st==='idle'&&!used);go.querySelector('em').textContent=on?'Досить':'Слухати';go.disabled=st==='busy'||st==='wait';
 view.innerHTML={frogs,map:mapView,cal:calendar,log:journal,listen:st==='result'?res:listen}[tab]();scrollTo(0,0)}
function listen(){const on=st==='on',busy=st==='busy';return `<button class="moon" data-act="night" aria-pressed="${night}" aria-label="Нічний вигляд"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="${night?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button><div class="top"><h1>${on?'Слухаю…':busy?'Аналізую запис…':'Хто там кумкає?'}</h1><p class="mute">${on?'Тримай телефон мікрофоном до води':msg||seasonLine()}</p>${st==='idle'?`<button class="chip" data-act="region">${region?OBL[region]:'Обрати область'}</button>`:''}</div>
<div class="pond">${scene(theme())}${frog({...HERO,skin:PAL[theme()].skin},true,seasonOf(month)==='winter'&&!on)}${on?'<div class="sacb" aria-hidden="true"></div>':st==='idle'?'<button class="tap" data-act="start" aria-label="Слухати"></button>':''}</div>
<div class="deep"><canvas></canvas>${on?`<div class="heard" aria-live="polite"></div><p class="clock mute">0 с</p><button class="link" data-act="cancel">Скасувати</button>`:busy?`<p class="mute" role="status">Першого разу завантажується модель, близько 40 МБ</p>`:`<button class="link" data-act="file">Відкрити готовий запис</button><button class="link" data-act="safe">Перед виходом до води</button>${used?'':'<p class="hint">Чуєш жабу? Натисни</p>'}`}</div>`}
function res(){const r=result;
 const rec=r.audio?`<button class="btn soft" data-act="wav">Зберегти запис</button>`:'';
 const again=`<button class="btn" data-act="reset">Слухати ще</button>`,unk=r.clip&&!r.saved?`<button class="btn soft" data-act="other">Додати в журнал як невідому</button>`:'';
 if(r.nomodel)return `<h1>Запис є, слухача ще немає</h1><p>Модель розпізнавання поки не підключена. Можна зберегти запис або подивитися, як виглядатиме результат.</p>${rec}<button class="btn" data-act="demo">Показати приклад</button><button class="link" data-act="reset">На початок</button>`;
 if(r.error)return `<h1>Не вдалося розпізнати</h1><p>${r.error}</p>${rec}${again}`;
 if(!r.top.length)return `<h1>Знайомих голосів не чути</h1><p>Це не означає, що жаб тут немає. Тихі й підводні види модель часто пропускає.</p><ul><li>Підійди ближче, але не лізь у воду</li><li>Спробуй у сутінках, коли тихо й тепло</li><li>Не закривай мікрофон рукою</li></ul>${again}${unk}${r.saved?`<button class="btn soft" data-en="${r.saved}">Відкрити в журналі</button>`:''}${rec}`;
 const [a,...o]=r.top,s=SPECIES[a.id],can=!r.demo||PREVIEW;
 return `${r.demo?'<p class="note">Це приклад, а не справжнє розпізнавання</p>':''}<p class="mute" style="margin-bottom:-12px">${a.fit===0?'Схоже за голосом, але сумнівно':a.sure?'Чути кілька разів. Схоже, це':'Можливо, це'}</p><h1>${s.n}</h1>${place(a)}<div class="portrait">${frog(s,false,false,true)}</div><p>Порівняй із тим, що чуєш: ${s.v[0].toLowerCase()+s.v.slice(1)}</p>${r.saved?`<button class="btn" data-en="${r.saved}">У журналі. Додати фото чи нотатку</button>`:can?`<button class="btn" data-act="save">Так, це вона. Додати в журнал</button><button class="btn soft" data-act="other">Це інша жаба</button>`:''}<button class="link" data-sp="${a.id}">Більше про цю жабу</button>${o.length?`<h2>Ще могли співати</h2><div>${o.map(x=>row(x.id,x.fit===0?'Сумнівно: тут не живе':x.sure?'Чути кілька разів':'Можливо')).join('')}</div>`:''}${rec}<button class="link" data-act="reset">Слухати ще</button>`}
const of=id=>D.entries.filter(e=>e.sp===id),cover=id=>of(id).find(e=>e.urls.length)?.urls[0];
const times=n=>n%10===1&&n%100!==11?`${n} раз`:n%10>1&&n%10<5&&(n%100<12||n%100>14)?`${n} рази`:`${n} разів`;
const status=id=>{const h=of(id).filter(e=>e.heard).length,t=[h&&'почуто '+times(h),cover(id)&&'є фото'].filter(Boolean).join(', ');return t?t[0].toUpperCase()+t.slice(1):SPECIES[id].ai===0?'За голосом не впізнаємо':'Ще не траплялась'};
const thumb=e=>e.urls.length?`<span class="pic ph"><img src="${e.urls[0]}" alt=""></span>`:`<span class="pic">${e.sp?frog(SPECIES[e.sp]):'<b class="q">?</b>'}</span>`;
const entry=e=>`<button class="row" data-en="${e.id}">${thumb(e)}<span><h3>${e.sp?SPECIES[e.sp].n:'Хто це?'}</h3><small>${when(e.t)}${e.snd?', є звук':''}</small>${e.note?`<span class="clip">${esc(e.note)}</span>`:''}</span></button>`;
const ORDER=Object.keys(SPECIES).sort((a,b)=>SPECIES[a].m[0]-SPECIES[b].m[0]||SPECIES[a].m.at(-1)-SPECIES[b].m.at(-1));
const place=a=>a.fit===null||a.fit===undefined?`<button class="link" style="text-align:left" data-act="region">Обери область, і ми перевіримо, чи цей вид там живе</button>`:a.was?`<p class="note">Модель почула вид «${SPECIES[a.was].n}», але у твоєму регіоні живе його двійник, тож назву уточнено (${OBL[region]}).</p>`:a.fit===0?`<p class="note">За відомими даними, цей вид тут не живе: ${OBL[region]}. Можлива помилка.</p>`:`<p>${a.fit===2?'Живе у твоєму регіоні':'У твоєму регіоні трапляється рідко або даних мало'}: ${OBL[region]}</p>`;
const map=(cls,me)=>`<svg class="map" viewBox="${VB}" aria-hidden="true">${Object.keys(PATHS).sort((a,b)=>(a==='kyiv-city')-(b==='kyiv-city')||(a===me)-(b===me)).map(o=>`<path data-ob="${o}" class="${cls(o)} ${o===me?'me':''}" d="${PATHS[o]}"/>`).join('')}</svg>`;
function setRegion(o){region=o;try{o?localStorage.setItem('zhaby-oblast',o):localStorage.removeItem('zhaby-oblast')}catch{}if(st==='result'&&result.top){result.top=validate(result.top.map(x=>({...x,id:x.was||x.id,was:undefined})),o)}const y=scrollY;render();scrollTo(0,y)}
function mapView(){const by=k=>ORDER.filter(id=>fit(id,region)===k),names=Object.entries(OBL).sort((a,b)=>a[1].localeCompare(b[1],'uk')),a=region?by(2):[],b=region?by(1):[];
 return `<h1>Мапа жаб</h1><label>Моя область<select id="obl"><option value="">Не обрано</option>${names.map(([k,n])=>`<option value="${k}" ${k===region?'selected':''}>${n}</option>`).join('')}</select></label>${map(()=>'n2',region)}${region?`${st==='result'?'<button class="btn" data-tab="listen" data-keep="1">До результату</button>':''}<h2>Тут живуть</h2><div>${a.map(id=>row(id,SPECIES[id].w)).join('')}</div>${b.length?`<h2>Рідко або мало даних</h2><div>${b.map(id=>row(id,SPECIES[id].w)).join('')}</div>`:''}`:'<p>Торкнись області, щоб побачити, хто там живе. За нею ми перевірятимемо й почуті голоси.</p>'}<p class="mute">Ареали приблизні, їх ще має перевірити герпетолог.</p>`}
const tile=id=>`<button class="tile" data-sp="${id}">${cover(id)?`<span class="pic ph"><img src="${cover(id)}" alt=""></span>`:`<span class="pic">${frog(SPECIES[id],false,false,true)}</span>`}<span><h3>${SPECIES[id].n}</h3><small>${status(id)}</small></span></button>`;
function frogs(){const all=ORDER.flatMap(id=>SPECIES[id].f.map(f=>[id,f])),[fi,ft]=all[Math.floor(Date.now()/864e5)*5%all.length],now=ORDER.filter(id=>SPECIES[id].m.includes(month)),first=now.length?now:ORDER.filter(id=>SPECIES[id].m[0]===3),rest=ORDER.filter(id=>!first.includes(id));
 return `<h1>Жаби України</h1><p class="mute">${seasonLine()}</p><h2>${now.length?'Кумкають зараз':'Прокинуться першими'}</h2><div class="grid">${first.map(tile).join('')}</div><button class="fact" data-sp="${fi}"><h3>Факт дня: ${SPECIES[fi].n.toLowerCase()}</h3><span>${ft}</span></button><h2>Решта жаб</h2><div class="grid">${rest.map(tile).join('')}</div>`}
function calendar(){const now=ORDER.filter(id=>SPECIES[id].m.includes(pick)),got=(id,m)=>of(id).some(e=>new Date(e.t).getMonth()+1===m);
 return `<h1>Коли хто співає</h1><div class="cal"><span></span>${[...MN].map((l,i)=>`<button class="mon" data-month="${i+1}" aria-pressed="${i+1===pick}" aria-label="Хто співає в ${IN[i]}">${l}</button>`).join('')}${ORDER.map(id=>{const m=SPECIES[id].m;return `<button class="nm" data-sp="${id}">${SPECIES[id].n.replace(' (квакша)','')}</button>${[...MN].map((_,i)=>`<i class="${m.includes(i+1)?'on':'off'} ${m[0]===i+1?'a':''} ${m.at(-1)===i+1?'z':''} ${got(id,i+1)?'got':''}"></i>`).join('')}`}).join('')}</div>${D.entries.length?'<p class="mute">Крапка означає, що цього місяця вид є у твоєму журналі</p>':''}<h2>${now.length?`У ${IN[pick-1]} співають`:`У ${IN[pick-1]} тихо`}</h2>${now.length?`<div>${now.map(id=>row(id,SPECIES[id].v)).join('')}</div>`:`<p>${pick>7?'Жаби вже відспівали й готуються до зимівлі.':'Жаби зимують.'} Перші голоси чекаємо в березні.</p>`}`}
const NM=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
function journal(){const y=jm.getFullYear(),m=jm.getMonth(),n=new Date(y,m+1,0).getDate(),pad=(jm.getDay()+6)%7,now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const inM=D.entries.filter(e=>{const d=new Date(e.t);return d.getFullYear()===y&&d.getMonth()===m}),at=k=>inM.filter(e=>new Date(e.t).getDate()===k),list=jd?at(jd):inM;
 const cell=k=>{const a=at(k),d=new Date(y,m,k),e=a.find(x=>x.urls.length)||a[0];return `<button class="day ${e?'has':''} ${+d===+today?'today':''}" data-day="${k}" aria-pressed="${k===jd}" ${d>today&&!e?'disabled':''} aria-label="${k}, записів: ${a.length}">${e?thumb(e):''}<b>${k}</b></button>`};
 return `<h1>Журнал</h1><div class="mhead"><button data-mv="-1" aria-label="Попередній місяць">‹</button><h2>${NM[m]} ${y}</h2><button data-mv="1" aria-label="Наступний місяць" ${new Date(y,m+1,1)>today?'disabled':''}>›</button></div><div class="month">${['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map(x=>`<span>${x}</span>`).join('')}${'<i></i>'.repeat(pad)}${Array.from({length:n},(_,i)=>cell(i+1)).join('')}</div><button class="btn" data-act="add">Додати зустріч</button>${list.length?`<div>${list.map(entry).join('')}</div>`:`<p class="mute">${jd?'Цього дня записів немає.':D.entries.length?'Цього місяця записів немає.':'Тут збиратимуться зустрічі з жабами: почуті голоси, фото й нотатки. Усе лишається тільки на цьому телефоні.'}</p>`}${PREVIEW?'':`<div class="two">${D.entries.length?'<button class="link" data-act="backup">Зберегти копію</button>':''}<button class="link" data-act="restore">Відновити з копії</button></div>`}`}
const local=t=>{const d=new Date(t);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)};
function editor(e){cur=e;const old=D.entries.some(x=>x.id===e.id);open(`<h2>${old?'Зустріч':'Нова зустріч'}</h2>${e.urls?.length?`<div class="strip">${e.urls.map((u,i)=>`<span class="shot"><img src="${u}" alt="Твоє фото"><button class="x" data-un="${i}" aria-label="Прибрати фото">×</button></span>`).join('')}</div>`:''}<button class="btn soft" data-act="photo" data-entry="1">Додати фото</button>${e.snd?`<audio controls src="${e.snd}"></audio>`:''}<label>Хто це?<select id="esp"><option value="">Ще не знаю</option>${ORDER.map(k=>`<option value="${k}" ${k===e.sp?'selected':''}>${SPECIES[k].n}</option>`).join('')}</select></label><label>Коли<input id="et" type="datetime-local" value="${local(e.t)}"></label><label>Нотатка<textarea id="enote" rows="3" maxlength="2000" placeholder="Перші цього року, за дачею">${esc(e.note)}</textarea></label><button class="btn" data-act="done">Готово</button>${old?'<button class="link" data-act="del">Видалити запис</button>':''}`)}
const full=e=>e.photos.length||e.wav||e.sp||e.note.trim()||e.heard;
let wait;const flush=async()=>{clearTimeout(wait);wait=0;const e=cur;if(e&&full(e))try{await D.save(e)}catch(x){console.error(x);fail()}};
const open=h=>{dlg.innerHTML=`<form method="dialog"><button class="link">Закрити</button></form><div class="stack">${h}</div>`;if(!dlg.open)dlg.showModal();dlg.focus();dlg.scrollTop=0};
function card(id){cur=null;const s=SPECIES[id],mine=of(id);open(`<div class="portrait">${frog(s,false,false,true)}</div><h2>${s.n}</h2><p class="mute"><i lang="la">${id}</i></p>${mine.length?`<h3>Твої зустрічі</h3><div>${mine.map(entry).join('')}</div>`:''}<button class="btn" data-act="photo" data-for="${id}">Додати фото</button><p class="mute">Фотографуй здалеку, без спалаху, не бери жабу до рук.</p><h3>Цікаве</h3><ul>${s.f.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Голос</h3><p>${s.v}</p><p class="mute">${s.ai===0?'Цей вид застосунок за голосом не впізнає, але можна зібрати фото.':'Застосунок упізнає цей вид за голосом.'}</p><h3>Де шукати</h3><p>${s.w}</p>${map(o=>'n'+fit(id,o),region)}<div class="legend"><span><i class="n2"></i>Живе</span><span><i class="n1"></i>Рідко або мало даних</span><span><i class="n0"></i>Не живе</span></div><h3>Коли співає</h3>${bars(s)}`)}

function draw(){const c=$('.deep canvas');if(!c||st!=='on')return;const g=c.getContext('2d',{willReadFrequently:true});
 if(c.width!==160){c.width=160;c.height=64;}
 const f=new Uint8Array(512);let lvl;
 if(mic){mic.an.getByteFrequencyData(f);const td=new Float32Array(1024);mic.an.getFloatTimeDomainData(td);lvl=Math.min(1,Math.sqrt(td.reduce((a,v)=>a+v*v,0)/1024)*6)}
 else{const t=performance.now()/1000,p=Math.max(0,Math.sin(t*9))*(Math.sin(t*1.3)>-.2);lvl=p;for(let i=20;i<70;i++)f[i]=p*255*Math.exp(-((i-42)**2)/90)}
 g.globalAlpha=1;g.drawImage(c,-1,0);const cs=getComputedStyle(document.documentElement);g.globalAlpha=1;g.fillStyle=cs.getPropertyValue('--water');g.fillRect(159,0,1,64);g.fillStyle=cs.getPropertyValue('--leaf');
 for(let y=0;y<64;y++){const i=2+Math.floor(y*1.8),v=Math.max(0,f[i]-70)/185;if(v>0){g.globalAlpha=v;g.fillRect(159,63-y,1,1)}}
 $('.sacb').style.setProperty('--lvl',lvl.toFixed(2));
 const s=Math.floor((performance.now()-t0)/1000);$('.clock').textContent=s+' с';
 if(s>=MAX)return stop();raf=requestAnimationFrame(draw)}
function showHeard(){const h=$('.heard');if(!h)return;for(const d of tally.top(region))if(d.fit!==0&&!h.querySelector(`[data-h="${d.id}"]`))h.insertAdjacentHTML('beforeend',`<span data-h="${d.id}">${SPECIES[d.id].n}</span>`)}
const DEMO=()=>({top:validate([{id:'Hyla orientalis',sure:true},{id:'Bombina variegata',sure:false},{id:'Bombina bombina',sure:false}],region),demo:true});
let lock;
function rise(){return()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const f=$('.pond .frog');if(!f)return;const o={duration:420,easing:'cubic-bezier(.2,1.2,.4,1)'};
 f.animate([{transform:'translateY(70%)'},{transform:'none'}],o)}}
async function start(){const g=++gen;msg='';st='wait';const go=tab==='listen'&&document.body.classList.contains('hero')?null:rise();tab='listen';render();go?.();tally=new E.Tally();mic=null;
 if(!PREVIEW){const m=new E.Mic();try{await m.start()}catch(e){if(g!==gen)return;st='idle';msg=e.name==='NotAllowedError'?'Дозволь доступ до мікрофона в налаштуваннях браузера':e.name==='NotFoundError'?'Мікрофон не знайдено':'Мікрофон недоступний. Відкрий сторінку в Safari або Chrome';return render()}
  if(g!==gen)return m.stop();mic=m}
 if(tab!=='listen'){st='idle';mic?.stop();mic=null;return}st='on';used=true;try{localStorage.setItem('zhaby-used','1')}catch{}t0=performance.now();if(go)await new Promise(r=>setTimeout(r,430));if(g!==gen||tab!=='listen')return;render();draw();navigator.wakeLock?.request('screen').then(l=>{g===gen&&st==='on'?lock=l:l.release()}).catch(()=>{});
 if(mic&&await E.hasModel()){try{await E.loadModel();while(st==='on'&&g===gen){const w=await mic.window();if(w){const d=await E.classify(w);if(g!==gen||st!=='on')break;tally.add(d);showHeard()}await new Promise(r=>setTimeout(r,1500))}}catch(e){console.error(e)}}}
async function stop(){if(st!=='on')return;cancelAnimationFrame(raf);lock?.release();lock=null;const m=mic;mic=null;
 if(!m){result=DEMO();st='result';return render()}
 m.stop();await finish(m.all(),m.rate,true)}
async function finish(audio,rate,own,at=Date.now()){const g=++gen;st='busy';render();const a=own?{audio,rate}:{};
 try{if(!await E.hasModel())result={...a,nomodel:true};
 else{await E.loadModel();const x=await E.resample(audio,rate),t=new E.Tally(),first={};
  if(x.length<E.RATE)throw new Error('Запис закороткий. Потрібно хоча б 3 секунди.');
  const hop=E.WIN/2;for(let p=0;p===0||p+E.WIN<=x.length;p+=hop){const w=new Float32Array(E.WIN);w.set(x.subarray(p,p+E.WIN));const ds=await E.classify(w);t.add(ds);for(const d of ds)first[d.id]??=p;await new Promise(r=>setTimeout(r));if(g!==gen)return}
  const top=t.top(region),p=Math.max(0,(first[top[0]?.was||top[0]?.id]??x.length-E.RATE*15)-E.RATE*2);result={...a,top,at,clip:x.slice(p,p+E.RATE*15)}}}
 catch(e){console.error(e);result={...a,error:/закороткий/.test(e.message)?e.message:'Модель не завантажилась. Перевір інтернет і спробуй ще раз.'}}
 if(g!==gen)return;st='result';render()}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;gen++;st='busy';render();try{const x=await E.decode(f);await finish(x,E.RATE,false,f.lastModified||Date.now())}catch(err){st='idle';msg='Цей файл не відкривається. Спробуй WAV, MP3 або M4A';render()}};
async function give(blob,name){const f=new File([blob],name,{type:blob.type});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const stamp=()=>local(Date.now()).replace(':','-');
async function keepHeard(sp){const r=result;let wav=null;if(r.clip)wav=await E.wav(await E.resample(r.clip,E.RATE,24000),24000).arrayBuffer();const e=D.blank({sp,heard:true,t:r.at||Date.now(),wav});try{await D.save(e);r.saved=e.id;render();return e}catch(x){console.error(x);fail()}}
const halt=()=>{if(st==='on'||st==='wait'){gen++;cancelAnimationFrame(raf);mic?.stop();mic=null;lock?.release();lock=null;st='idle'}};
// ТИМЧАСОВО: лише в прев'ю, щоб подивитися всі сезони. Скидається після перезавантаження.
const seasonPick=()=>`<h3>Подивитися сезон</h3><div class="pick">${[['Зима',12],['Весна',4],['Літо',6],['Осінь',10]].map(([n,m])=>`<button data-look="${m}" aria-pressed="${seasonOf(m)===seasonOf(month)}">${n}</button>`).join('')}</div>`;
const acts={start,stop,go:()=>st==='on'?stop():start(),cancel(){halt();render()},region(){halt();tab='map';render()},night(){night=!night;try{localStorage.setItem('zhaby-night',night?'1':'0')}catch{}render()},photo(){$('#photo').click()},reset(){gen++;st='idle';msg='';render()},demo(){result=DEMO();st='result';render()},file(){PREVIEW?(result=DEMO(),st='result',render()):$('#file').click()},wav:()=>give(E.wav(result.audio,result.rate),`zhaby-${stamp()}.wav`),
 save:()=>keepHeard(result.top[0].id),async other(){const e=await keepHeard('');if(e)editor(e)},
 add(){const t=jd?+new Date(jm.getFullYear(),jm.getMonth(),jd,12):Date.now();editor({...D.blank({t}),fresh:!jd})},
 async done(){await flush();dlg.close();render()},
 async del(){const b=dlg.querySelector('[data-act=del]');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Точно видалити?';return}clearTimeout(wait);wait=0;const id=cur.id;cur=null;if(result?.saved===id)result.saved='';try{await D.remove(id);dlg.close();render()}catch{fail()}},
 async backup(){give(await D.backup(),`zhab-zhurnal-${stamp()}.json`)},restore(){$('#restore').click()},
 safe(){open(`<h2>Перед виходом до води</h2><ul><li>Не ходи в ліси, на береги й луки, де можуть бути міни. Перевір мапу ДСНС і місцеві заборони.</li><li>Зважай на комендантську годину: жаби найактивніші саме ввечері.</li><li>Йди з кимось і не підходь близько до слизького берега.</li><li>Не лови жаб і не світи на них довго.</li></ul><p class="mute">Запис аналізується на телефоні й нікуди не надсилається. Точне місце не зберігається, лише область, яку ти обереш. GPS-мітки з фото видаляються.</p>`)},
 about(){cur=null;open(`<h2>Жаб-watching</h2>${PREVIEW?seasonPick():''}<p>Безкоштовний застосунок, щоб упізнавати жаб України за голосом і збирати зустрічі з ними.</p><h3>Як працює розпізнавання</h3><p>Телефон слухає й порівнює звук із голосами 11 видів. Потім перевіряє, чи живе цей вид у твоїй області. Модель може помилятися, тож останнє слово за тобою. Тиша не означає, що жаб тут немає.</p><h3>Приватність</h3><p>Запис аналізується на телефоні й нікуди не надсилається. Журнал, фото й обрана область теж лишаються тут. GPS-мітки з фото видаляються.</p><button class="btn soft" data-act="safe">Перед виходом до води</button><h3>Автори й ліцензії</h3><p>Модель: AnuraSearch (Strus et al., 2026, DOI 10.5281/zenodo.17736510), CC BY 4.0. Основа: BirdNET 2.4, Cornell Lab of Ornithology та Chemnitz University of Technology, CC BY-NC-SA 4.0. Контури мапи: svg-maps, CC BY 4.0.</p><p class="mute">Тексти, ареали й малюнки ще має перевірити герпетолог.</p>`)}};
addEventListener('click',e=>{const ob=e.target.closest('main [data-ob]');if(ob)return setRegion(ob.dataset.ob);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){halt();tab=d.tab;jd=0;if(dlg.open)dlg.close();return render()}
 if(d.look){month=pick=+d.look;night=false;const y=scrollY;render();scrollTo(0,y);return dlg.querySelectorAll('[data-look]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(d.month){pick=+d.month;const y=scrollY;render();scrollTo(0,y);return view.querySelector(`[data-month="${pick}"]`).focus()}
 if(d.mv||d.day){if(d.mv){jm=new Date(jm.getFullYear(),jm.getMonth()+ +d.mv,1);jd=0}else jd=jd===+d.day?0:+d.day;const y=scrollY;render();scrollTo(0,y);return view.querySelector(d.mv?`[data-mv="${d.mv}"]`:`[data-day="${d.day}"]`)?.focus()}
 if(d.en){const x=D.entries.find(x=>x.id===d.en);return x&&flush().then(()=>editor(x))}
 if(d.un){cur.photos.splice(+d.un,1);const x=cur;return D.save(x).then(()=>editor(x)).catch(fail)}
 if(d.act==='photo')photoFor=d.entry?null:d.for;
 if(d.sp)return card(d.sp);if(d.act)acts[d.act]()});
const fail=()=>open('<h2>Не вдалося зберегти</h2><p>Можливо, на телефоні мало місця або цей формат не підтримується. Спробуй ще раз або обери інше фото.</p>');
$('#photo').onchange=async e=>{const f=e.target.files[0],sp=photoFor,x=cur;e.target.value='';if(!f)return;try{const p=await D.shrink(f);
 if(sp===null){x.photos.push(p.buf);if(x.fresh){x.t=p.t;x.fresh=false}delete x.fresh;await D.save(x);render();editor(x)}else{await D.save(D.blank({sp,t:p.t,photos:[p.buf]}));render();card(sp)}}catch(err){console.error(err);fail()}};
$('#restore').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const n=await D.restore(f);render();open(`<h2>Журнал відновлено</h2><p>Записів: ${n}</p>`)}catch(err){console.error(err);open('<h2>Файл не підходить</h2><p>Обери файл копії, який зберіг цей застосунок.</p>')}};
view.addEventListener('change',e=>{if(e.target.id==='obl')setRegion(e.target.value)});
dlg.addEventListener('input',e=>{if(!cur)return;const {id,value}=e.target;if(id==='esp')cur.sp=value;else if(id==='enote')cur.note=value;else if(id==='et'){const t=+new Date(value);if(!Number.isFinite(t))return;cur.t=t;delete cur.fresh}else return;clearTimeout(wait);wait=setTimeout(flush,500)});
dlg.addEventListener('close',async()=>{if(wait)await flush();cur=null;dlg.innerHTML='';if(tab!=='listen'||st==='result'){const y=scrollY;render();scrollTo(0,y)}});
render();D.load().then(()=>{if(D.entries.length&&tab!=='listen')render()});
if(!PREVIEW&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

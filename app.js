import {SPECIES,frog} from './species.js';
import * as E from './engine.js';
import * as P from './photos.js';
import {OBL,fit,validate} from './regions.js';
import {VB,PATHS} from './map-data.js';
import {PAL,seasonOf,scene} from './seasons.js';
const $=q=>document.querySelector(q),view=$('#view'),dlg=$('#dlg'),PREVIEW=!!window.PREVIEW,MAX=60;
const HERO=SPECIES['Hyla orientalis'],MN='СЛБКТЧЛСВЖЛГ';
const IN=['січні','лютому','березні','квітні','травні','червні','липні','серпні','вересні','жовтні','листопаді','грудні'];
let month=new Date().getMonth()+1,pick=month,night=false,photoFor='',region='',mode='album';try{region=localStorage.getItem('zhaby-oblast')||'';if(!OBL[region])region='';night=localStorage.getItem('zhaby-night')==='1'}catch{}
const theme=()=>night?'night':seasonOf(month);
function paint(){const t=theme();document.documentElement.dataset.themeNow=t;document.querySelector('meta[name=theme-color]').content=PAL[t].bg}
let tab='listen',st='idle',msg='',mic,tally,result,raf,t0,gen=0;
let log=[];try{log=JSON.parse(localStorage.getItem('zhaby')||'[]')}catch{}
const keep=()=>{try{localStorage.setItem('zhaby',JSON.stringify(log));return true}catch{return false}};
const when=t=>new Date(t).toLocaleString('uk',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const SN={winter:'зима',spring:'весна',summer:'літо',autumn:'осінь'};
const seasonLine=()=>{const n=Object.values(SPECIES).filter(x=>x.m.includes(month)).length;return `Зараз ${SN[seasonOf(month)]}, ${!n?'ніхто не кумкає':n<5?`кумкають ${n} види`:`кумкають ${n} видів`}`};
const row=(id,sub,attr='data-sp')=>`<button class="row" ${attr}="${id}"><span class="pic">${frog(SPECIES[id])}</span><span><h3>${SPECIES[id].n}</h3><small>${sub}</small></span></button>`;
const bars=s=>`<div class="season" role="img" aria-label="Співає в місяці: ${s.m.join(', ')}">${[...MN].map((l,i)=>`<span class="${s.m.includes(i+1)?'on':''} ${i+1===month?'now':''}"><i></i>${l}</span>`).join('')}</div>`;

function render(){
 paint();
 view.className=tab==='listen'&&st!=='result'?'listen':'';
 document.querySelectorAll('nav button').forEach(b=>b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 view.innerHTML=tab==='frogs'?frogs():tab==='cal'?calendar():tab==='log'?journal():st==='result'?res():listen();scrollTo(0,0)}
function listen(){const on=st==='on',busy=st==='busy';return `<button class="moon" data-act="night" aria-pressed="${night}" aria-label="Нічний вигляд"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="${night?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button><div class="top"><h1>${on?'Слухаю…':busy?'Аналізую запис…':'Хто там кумкає?'}</h1><p class="mute">${on?'Тримай телефон мікрофоном до води':msg||seasonLine()}</p>${st==='idle'?`<button class="chip" data-act="region">${region?OBL[region]:'Обрати область'}</button>`:''}</div>
<div class="pond">${scene(theme())}${frog({...HERO,skin:PAL[theme()].skin},true,seasonOf(month)==='winter'&&!on)}<button class="sacbtn" data-act="${on?'stop':'start'}" ${busy||st==='wait'?'disabled':''}>${on?'Досить':busy||st==='wait'?'Хвилинку':'Слухати'}</button></div>
<div class="deep"><canvas></canvas>${on?`<div class="heard" aria-live="polite"></div><p class="clock mute">0 с</p>`:busy?`<p class="mute" role="status">Це може тривати кілька хвилин</p>`:`<button class="link" data-act="file">Відкрити готовий запис</button><button class="link" data-act="safe">Перед виходом до води</button>`}</div>`}
function res(){const r=result;
 const rec=r.audio?`<button class="btn soft" data-act="wav">Зберегти запис</button>`:'';
 const again=`<button class="btn" data-act="reset">Слухати ще</button>`;
 if(r.nomodel)return `<h1>Запис є, слухача ще немає</h1><p>Модель розпізнавання поки не підключена. Можна зберегти запис або подивитися, як виглядатиме результат.</p>${rec}<button class="btn" data-act="demo">Показати приклад</button><button class="link" data-act="reset">На початок</button>`;
 if(r.error)return `<h1>Не вдалося розпізнати</h1><p>${r.error}</p>${rec}${again}`;
 if(!r.top.length)return `<h1>Знайомих голосів не чути</h1><p>Це не означає, що жаб тут немає. Тихі й підводні види модель часто пропускає.</p><ul><li>Підійди ближче, але не лізь у воду</li><li>Спробуй у сутінках, коли тихо й тепло</li><li>Не закривай мікрофон рукою</li></ul>${again}${rec}`;
 const [a,...o]=r.top,s=SPECIES[a.id];
 return `${r.demo?'<p class="note">Це приклад, а не справжнє розпізнавання</p>':''}<p class="mute" style="margin-bottom:-12px">${a.fit===0?'Схоже за голосом, але сумнівно':a.sure?'Чути кілька разів. Схоже, це':'Можливо, це'}</p><h1>${s.n}</h1>${place(a)}<div class="portrait">${frog(s)}</div><p>Порівняй із тим, що чуєш: ${s.v[0].toLowerCase()+s.v.slice(1)}</p>${r.saved?'<button class="btn" disabled>У журналі</button>':`<button class="btn" data-act="save">Додати в журнал</button>`}${rec}<button class="btn soft" data-sp="${a.id}">Більше про цю жабу</button>${o.length?`<h2>Ще могли співати</h2><div>${o.map(x=>row(x.id,x.fit===0?'Сумнівно: тут не живе':x.sure?'Чути кілька разів':'Можливо')).join('')}</div>`:''}<button class="link" data-act="reset">Слухати ще</button>`}
const mine=id=>P.photos.filter(p=>p.sp===id),heard=id=>log.some(l=>l.id===id);
const pic=id=>{const p=mine(id)[0];return p?`<span class="pic ph"><img src="${p.url}" alt=""></span>`:`<span class="pic">${frog(SPECIES[id])}</span>`};
const shots=a=>a.length?`<div class="strip">${a.map(p=>`<button class="shot" data-ph="${p.id}" aria-label="Відкрити фото, ${when(p.t)}"><img src="${p.url}" alt=""></button>`).join('')}</div>`:'';
const ORDER=Object.keys(SPECIES).sort((a,b)=>SPECIES[a].m[0]-SPECIES[b].m[0]||SPECIES[a].m.at(-1)-SPECIES[b].m.at(-1));
const place=a=>a.fit===null||a.fit===undefined?`<button class="link" style="text-align:left" data-act="region">Обери область, і ми перевіримо, чи цей вид там живе</button>`:a.was?`<p class="note">Модель почула вид «${SPECIES[a.was].n}», але у твоєму регіоні живе його двійник, тож назву уточнено (${OBL[region]}).</p>`:a.fit===0?`<p class="note">За відомими даними, цей вид тут не живе: ${OBL[region]}. Можлива помилка.</p>`:`<p>${a.fit===2?'Живе у твоєму регіоні':'У твоєму регіоні трапляється рідко або даних мало'}: ${OBL[region]}</p>`;
const map=(cls,me)=>`<svg class="map" viewBox="${VB}" aria-hidden="true">${Object.keys(PATHS).sort((a,b)=>(a==='kyiv-city')-(b==='kyiv-city')||(a===me)-(b===me)).map(o=>`<path data-ob="${o}" class="${cls(o)} ${o===me?'me':''}" d="${PATHS[o]}"/>`).join('')}</svg>`;
const seg=()=>`<div class="seg"><button data-mode="album" aria-pressed="${mode==='album'}">Альбом</button><button data-mode="map" aria-pressed="${mode==='map'}">Мапа</button></div>`;
function setRegion(o){region=o;try{o?localStorage.setItem('zhaby-oblast',o):localStorage.removeItem('zhaby-oblast')}catch{}if(st==='result'&&result.top){result.top=validate(result.top.map(x=>({...x,id:x.was||x.id,was:undefined})),o)}const y=scrollY;render();scrollTo(0,y)}
function mapView(){const by=k=>ORDER.filter(id=>fit(id,region)===k),names=Object.entries(OBL).sort((a,b)=>a[1].localeCompare(b[1],'uk')),a=region?by(2):[],b=region?by(1):[];
 return `<h1>Мапа жаб</h1>${seg()}<label>Моя область<select id="obl"><option value="">Не обрано</option>${names.map(([k,n])=>`<option value="${k}" ${k===region?'selected':''}>${n}</option>`).join('')}</select></label>${map(()=>'n2',region)}${region?`${st==='result'?'<button class="btn" data-tab="listen" data-keep="1">До результату</button>':''}<h2>Тут живуть</h2><div>${a.map(id=>row(id,SPECIES[id].w)).join('')}</div>${b.length?`<h2>Рідко або мало даних</h2><div>${b.map(id=>row(id,SPECIES[id].w)).join('')}</div>`:''}`:'<p>Торкнись області, щоб побачити, хто там живе. За нею ми перевірятимемо й почуті голоси.</p>'}<p class="mute">Ареали приблизні, їх ще має перевірити герпетолог.</p>`}
function frogs(){if(mode==='map')return mapView();const all=ORDER.flatMap(id=>SPECIES[id].f.map(f=>[id,f])),[fi,ft]=all[Math.floor(Date.now()/864e5)*5%all.length],un=mine('');
 const seen=ORDER.filter(id=>mine(id).length).length,hd=ORDER.filter(heard).length;
 return `<h1>Мої жаби</h1><p class="mute">Почуто ${hd}, сфотографовано ${seen} із ${ORDER.length}</p>${seg()}<button class="fact" data-sp="${fi}"><h3>Факт дня: ${SPECIES[fi].n.toLowerCase()}</h3><span>${ft}</span></button><button class="btn" data-act="photo">Додати фото</button>${un.length?`<h2>Хто це?</h2>${shots(un)}`:''}<div class="grid">${ORDER.map(id=>{const t=[heard(id)&&'почуто',mine(id).length&&'є фото'].filter(Boolean).join(', ');return `<button class="tile" data-sp="${id}">${pic(id)}<span><h3>${SPECIES[id].n}</h3><small>${t?t[0].toUpperCase()+t.slice(1):SPECIES[id].ai===0?'За голосом не впізнаємо':'Ще не траплялась'}</small></span></button>`}).join('')}</div><button class="link" data-act="about">Про застосунок</button>`}
function calendar(){const now=ORDER.filter(id=>SPECIES[id].m.includes(pick)),got=(id,m)=>log.some(l=>l.id===id&&new Date(l.t).getMonth()+1===m);
 return `<h1>Календар співів</h1><div class="cal"><span></span>${[...MN].map((l,i)=>`<button class="mon" data-month="${i+1}" aria-pressed="${i+1===pick}" aria-label="Хто співає в ${IN[i]}">${l}</button>`).join('')}${ORDER.map(id=>{const m=SPECIES[id].m;return `<button class="nm" data-sp="${id}">${SPECIES[id].n.replace(' (квакша)','')}</button>${[...MN].map((_,i)=>`<i class="${m.includes(i+1)?'on':'off'} ${m[0]===i+1?'a':''} ${m.at(-1)===i+1?'z':''} ${got(id,i+1)?'got':''}"></i>`).join('')}`}).join('')}</div>${log.length?'<p class="mute">Крапка означає, що цього місяця вид є у твоєму журналі</p>':''}<h2>${now.length?`У ${IN[pick-1]} співають`:`У ${IN[pick-1]} тихо`}</h2>${now.length?`<div>${now.map(id=>row(id,SPECIES[id].v)).join('')}</div>`:`<p>${pick>7?'Жаби вже відспівали й готуються до зимівлі.':'Жаби зимують.'} Перші голоси чекаємо в березні.</p>`}`}
function journal(){const items=[...log.map((l,i)=>({...l,i})),...P.photos].sort((a,b)=>b.t-a.t);
 if(!items.length)return `<h1>Журнал порожній</h1><p>Тут з’являться жаби, яких ти почуєш або сфотографуєш. Усе лишається тільки на цьому телефоні.</p><button class="btn" data-tab="listen">Слухати</button><button class="btn soft" data-act="photo">Додати фото</button>`;
 return `<h1>Журнал</h1><div>${items.map(x=>x.url?`<button class="row" data-ph="${x.id}"><span class="pic ph"><img src="${x.url}" alt=""></span><span><h3>${x.sp?SPECIES[x.sp].n:'Хто це?'}</h3><small>Фото, ${when(x.t)}</small></span></button>`:SPECIES[x.id]?row(x.id,'Почуто, '+when(x.t)).replace('data-sp=',`data-i="${x.i}" data-sp=`):'').join('')}</div>`}
function photoView(id){const p=P.photos.find(x=>x.id===id);if(!p)return;open(`<img class="big" src="${p.url}" alt="Твоє фото жаби"><p class="mute">${when(p.t)}</p><label>Хто це?<select data-who="${id}"><option value="">Ще не знаю</option>${ORDER.map(k=>`<option value="${k}" ${k===p.sp?'selected':''}>${SPECIES[k].n}</option>`).join('')}</select></label><button class="link" data-rm="${id}">Видалити фото</button>`)}
const open=h=>{dlg.innerHTML=`<form method="dialog"><button class="link">Закрити</button></form><div class="stack">${h}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
function card(id,i){const s=SPECIES[id];open(`<div class="portrait">${frog(s)}</div><h2>${s.n}</h2><p class="mute"><i lang="la">${id}</i></p>${shots(mine(id))}<button class="btn" data-act="photo" data-for="${id}">Додати фото</button><p class="mute">Фотографуй здалеку, без спалаху, не бери жабу до рук.</p><h3>Цікаве</h3><ul>${s.f.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Голос</h3><p>${s.v}</p><p class="mute">${s.ai===0?'Цей вид застосунок за голосом не впізнає, але можна зібрати фото.':'Застосунок упізнає цей вид за голосом.'}</p><h3>Де шукати</h3><p>${s.w}</p>${map(o=>'n'+fit(id,o),region)}<div class="legend"><span><i class="n2"></i>Живе</span><span><i class="n1"></i>Рідко або мало даних</span><span><i class="n0"></i>Не живе</span></div><h3>Коли співає</h3>${bars(s)}${i!=null?`<button class="link" data-del="${i}">Видалити із журналу</button>`:''}`)}

function draw(){const c=$('.deep canvas');if(!c||st!=='on')return;const g=c.getContext('2d',{willReadFrequently:true});
 if(c.width!==160){c.width=160;c.height=64;}
 const f=new Uint8Array(512);let lvl;
 if(mic){mic.an.getByteFrequencyData(f);const td=new Float32Array(1024);mic.an.getFloatTimeDomainData(td);lvl=Math.min(1,Math.sqrt(td.reduce((a,v)=>a+v*v,0)/1024)*6)}
 else{const t=performance.now()/1000,p=Math.max(0,Math.sin(t*9))*(Math.sin(t*1.3)>-.2);lvl=p;for(let i=20;i<70;i++)f[i]=p*255*Math.exp(-((i-42)**2)/90)}
 g.globalAlpha=1;g.drawImage(c,-1,0);const cs=getComputedStyle(document.documentElement);g.globalAlpha=1;g.fillStyle=cs.getPropertyValue('--water');g.fillRect(159,0,1,64);g.fillStyle=cs.getPropertyValue('--leaf');
 for(let y=0;y<64;y++){const i=2+Math.floor(y*1.8),v=Math.max(0,f[i]-70)/185;if(v>0){g.globalAlpha=v;g.fillRect(159,63-y,1,1)}}
 $('.sacbtn').style.setProperty('--lvl',lvl.toFixed(2));
 const s=Math.floor((performance.now()-t0)/1000);$('.clock').textContent=s+' с';
 if(s>=MAX)return stop();raf=requestAnimationFrame(draw)}
function showHeard(){const h=$('.heard');if(!h)return;for(const d of tally.top(region))if(d.fit!==0&&!h.querySelector(`[data-h="${d.id}"]`))h.insertAdjacentHTML('beforeend',`<span data-h="${d.id}">${SPECIES[d.id].n}</span>`)}
const DEMO=()=>({top:validate([{id:'Hyla orientalis',sure:true},{id:'Bombina variegata',sure:false},{id:'Bombina bombina',sure:false}],region),demo:true});
let lock;
async function start(){const g=++gen;msg='';st='wait';render();tally=new E.Tally();mic=null;
 if(!PREVIEW){const m=new E.Mic();try{await m.start()}catch(e){if(g!==gen)return;st='idle';msg=e.name==='NotAllowedError'?'Дозволь доступ до мікрофона в налаштуваннях браузера':e.name==='NotFoundError'?'Мікрофон не знайдено':'Мікрофон недоступний. Відкрий сторінку в Safari або Chrome';return render()}
  if(g!==gen)return m.stop();mic=m}
 st='on';t0=performance.now();tab='listen';render();draw();navigator.wakeLock?.request('screen').then(l=>{g===gen&&st==='on'?lock=l:l.release()}).catch(()=>{});
 if(mic&&await E.hasModel()){try{await E.loadModel();while(st==='on'&&g===gen){const w=await mic.window();if(w){const d=await E.classify(w);if(g!==gen||st!=='on')break;tally.add(d);showHeard()}await new Promise(r=>setTimeout(r,1500))}}catch(e){console.error(e)}}}
async function stop(){if(st!=='on')return;cancelAnimationFrame(raf);lock?.release();lock=null;const m=mic;mic=null;
 if(!m){result=DEMO();st='result';return render()}
 m.stop();await finish(m.all(),m.rate,true)}
async function finish(audio,rate,own){const g=++gen;st='busy';render();const a=own?{audio,rate}:{};
 try{if(!await E.hasModel())result={...a,nomodel:true};
 else{await E.loadModel();const x=await E.resample(audio,rate),t=new E.Tally();
  if(x.length<E.RATE)throw new Error('Запис закороткий. Потрібно хоча б 3 секунди.');
  const hop=E.WIN/2;for(let p=0;p===0||p+E.WIN<=x.length;p+=hop){const w=new Float32Array(E.WIN);w.set(x.subarray(p,p+E.WIN));t.add(await E.classify(w));await new Promise(r=>setTimeout(r));if(g!==gen)return}
  result={...a,top:t.top(region)}}}
 catch(e){console.error(e);result={...a,error:/закороткий/.test(e.message)?e.message:'Модель не завантажилась. Перевір інтернет і спробуй ще раз.'}}
 if(g!==gen)return;st='result';render()}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;gen++;st='busy';render();try{const x=await E.decode(f);await finish(x,E.RATE,false)}catch(err){st='idle';msg='Цей файл не відкривається. Спробуй WAV, MP3 або M4A';render()}};
async function saveWav(){const f=new File([E.wav(result.audio,result.rate)],`zhaby-${new Date().toISOString().slice(0,16).replace(':','-')}.wav`,{type:'audio/wav'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const acts={start,stop,region(){tab='frogs';mode='map';render()},night(){night=!night;try{localStorage.setItem('zhaby-night',night?'1':'0')}catch{}render()},photo(){$('#photo').click()},reset(){gen++;st='idle';msg='';render()},demo(){result=DEMO();st='result';render()},file(){PREVIEW?(result=DEMO(),st='result',render()):$('#file').click()},wav:saveWav,
 save(){if(result.demo&&!PREVIEW){result.saved=true;return render()}log.unshift({id:result.top[0].id,t:Date.now()});if(keep())result.saved=true;else log.shift();render()},
 safe(){open(`<h2>Перед виходом до води</h2><ul><li>Не ходи в ліси, на береги й луки, де можуть бути міни. Перевір мапу ДСНС і місцеві заборони.</li><li>Зважай на комендантську годину: жаби найактивніші саме ввечері.</li><li>Йди з кимось і не підходь близько до слизького берега.</li><li>Не лови жаб і не світи на них довго.</li></ul><p class="mute">Запис аналізується на телефоні й нікуди не надсилається. Точне місце не зберігається, лише область, яку ти обереш. GPS-мітки з фото видаляються.</p>`)},
 about(){open(`<h2>Жаб-watching</h2><p>Безкоштовний застосунок, щоб упізнавати жаб України за голосом.</p><p>Модель: AnuraSearch (Strus et al., 2026, DOI 10.5281/zenodo.17736510), CC BY 4.0. Основа: BirdNET 2.4, Cornell Lab of Ornithology та Chemnitz University of Technology, CC BY-NC-SA 4.0.</p><p>Модель знає 11 видів і може помилятися. Контури мапи: svg-maps (CC BY 4.0). Не використовуй її як доказ, що виду десь немає.</p>`)}};
addEventListener('click',e=>{const ob=e.target.closest('main [data-ob]');if(ob)return setRegion(ob.dataset.ob);const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.del!=null){log.splice(+d.del,1);keep();dlg.close();return render()}
 if(d.tab){if(st==='on'){gen++;cancelAnimationFrame(raf);mic?.stop();mic=null;lock?.release();st='idle'}if(d.tab==='listen'&&tab==='listen'&&st==='result'&&!d.keep)st='idle';tab=d.tab;return render()}
 if(d.mode){mode=d.mode;return render()}
 if(d.month){pick=+d.month;const y=scrollY;render();scrollTo(0,y);return view.querySelector(`[data-month="${pick}"]`).focus()}
 if(d.ph)return photoView(d.ph);if(d.rm)return P.remove(d.rm).then(()=>{dlg.close();render()}).catch(fail);
 if(d.act==='photo')photoFor=d.for||'';
 if(d.sp)return card(d.sp,d.i);if(d.act)acts[d.act]()});
const fail=()=>open('<h2>Фото не збереглося</h2><p>Можливо, на телефоні мало місця або цей формат не підтримується. Спробуй інше фото.</p>');
$('#photo').onchange=async e=>{const f=e.target.files[0],sp=photoFor;e.target.value='';if(!f)return;try{const p=await P.add(f,sp);render();sp?card(sp):photoView(p.id)}catch(err){console.error(err);fail()}};
view.addEventListener('change',e=>{if(e.target.id==='obl')setRegion(e.target.value)});
dlg.addEventListener('change',async e=>{const id=e.target.dataset.who;if(!id)return;try{await P.assign(id,e.target.value);render()}catch{fail()}});
render();P.load().then(()=>{if(P.photos.length&&st==='idle')render()});
if(!PREVIEW&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

import {SPECIES,frog} from './species.js';
import * as E from './engine.js';
const $=q=>document.querySelector(q),view=$('#view'),dlg=$('#dlg'),PREVIEW=!!window.PREVIEW,MAX=60;
const HERO=SPECIES['Hyla orientalis'],month=new Date().getMonth()+1,MN='СЛБКТЧЛСВЖЛГ';
let tab='listen',st='idle',msg='',mic,tally,result,raf,t0,gen=0;
let log=[];try{log=JSON.parse(localStorage.getItem('zhaby')||'[]')}catch{}
const keep=()=>{try{localStorage.setItem('zhaby',JSON.stringify(log));return true}catch{return false}};
const when=t=>new Date(t).toLocaleString('uk',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const seasonLine=()=>{const n=Object.values(SPECIES).filter(s=>s.m.includes(month)).length;return n?`Цього місяця співають ${n} з ${Object.keys(SPECIES).length} видів`:month>7?'Жаби вже відспівали. Чекаємо на березень':'Жаби ще сплять. Чекаємо на березень'};
const row=(id,sub,attr='data-sp')=>`<button class="row" ${attr}="${id}"><span class="pic">${frog(SPECIES[id])}</span><span><h3>${SPECIES[id].n}</h3><small>${sub}</small></span></button>`;
const bars=s=>`<div class="season" role="img" aria-label="Співає в місяці: ${s.m.join(', ')}">${[...MN].map((l,i)=>`<span class="${s.m.includes(i+1)?'on':''} ${i+1===month?'now':''}"><i></i>${l}</span>`).join('')}</div>`;

function render(){
 view.className=tab==='listen'&&st!=='result'?'listen':'';
 document.querySelectorAll('nav button').forEach(b=>b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 view.innerHTML=tab==='frogs'?frogs():tab==='log'?journal():st==='result'?res():listen();scrollTo(0,0)}
function listen(){const on=st==='on',busy=st==='busy';return `<div class="top"><h1>${on?'Слухаю…':busy?'Аналізую запис…':'Хто там кумкає?'}</h1><p class="mute">${on?'Тримай телефон мікрофоном до води':msg||(PREVIEW?'Це прев’ю без мікрофона: результат буде прикладом':seasonLine())}</p></div>
<div class="pond">${frog(HERO,true)}<button class="sacbtn" data-act="${on?'stop':'start'}" ${busy||st==='wait'?'disabled':''}>${on?'Досить':busy||st==='wait'?'Хвилинку':'Слухати'}</button></div>
<div class="deep"><canvas></canvas>${on?`<div class="heard" aria-live="polite"></div><p class="clock mute">0 с</p>`:busy?`<p class="mute" role="status">Це може тривати кілька хвилин</p>`:`<button class="link" data-act="file">Відкрити готовий запис</button><button class="link" data-act="safe">Перед виходом до води</button>`}</div>`}
function res(){const r=result;
 const rec=r.audio?`<button class="btn soft" data-act="wav">Зберегти запис</button>`:'';
 const again=`<button class="btn" data-act="reset">Слухати ще</button>`;
 if(r.nomodel)return `<h1>Запис є, слухача ще немає</h1><p>Модель розпізнавання поки не підключена. Можна зберегти запис або подивитися, як виглядатиме результат.</p>${rec}<button class="btn" data-act="demo">Показати приклад</button><button class="link" data-act="reset">На початок</button>`;
 if(r.error)return `<h1>Не вдалося розпізнати</h1><p>${r.error}</p>${rec}${again}`;
 if(!r.top.length)return `<h1>Знайомих голосів не чути</h1><p>Це не означає, що жаб тут немає. Тихі й підводні види модель часто пропускає.</p><ul><li>Підійди ближче, але не лізь у воду</li><li>Спробуй у сутінках, коли тихо й тепло</li><li>Не закривай мікрофон рукою</li></ul>${again}${rec}`;
 const [a,...o]=r.top,s=SPECIES[a.id];
 return `${r.demo?'<p class="note">Це приклад, а не справжнє розпізнавання</p>':''}<p class="mute" style="margin-bottom:-12px">${a.sure?'Чути кілька разів. Схоже, це':'Можливо, це'}</p><h1>${s.n}</h1><div class="portrait">${frog(s)}</div><p>Порівняй із тим, що чуєш: ${s.v[0].toLowerCase()+s.v.slice(1)}</p>${r.saved?'<button class="btn" disabled>У журналі</button>':`<button class="btn" data-act="save">Додати в журнал</button>`}${rec}<button class="btn soft" data-sp="${a.id}">Більше про цю жабу</button>${o.length?`<h2>Ще могли співати</h2><div>${o.map(x=>row(x.id,x.sure?'Чути кілька разів':'Можливо')).join('')}</div>`:''}<button class="link" data-act="reset">Слухати ще</button>`}
function frogs(){const ids=Object.keys(SPECIES).sort((a,b)=>SPECIES[a].m[0]-SPECIES[b].m[0]);return `<h1>Кого ми впізнаємо</h1><p class="mute">Від найперших навесні до найпізніших</p><div>${ids.map(id=>row(id,log.some(l=>l.id===id)?'Уже в журналі':SPECIES[id].m.includes(month)?'Співає зараз':SPECIES[id].v)).join('')}</div><button class="link" data-act="about">Про застосунок</button>`}
function journal(){if(!log.length)return `<h1>Журнал порожній</h1><p>Тут зберігатимуться жаби, яких ти почуєш. Журнал лишається тільки на цьому телефоні.</p><button class="btn" data-tab="listen">Слухати</button>`;
 const n=new Set(log.map(l=>l.id)).size;return `<h1>Почуто видів: ${n} з ${Object.keys(SPECIES).length}</h1><div>${log.map((l,i)=>row(l.id,when(l.t)).replace('data-sp=',`data-i="${i}" data-sp=`)).join('')}</div>`}
const open=h=>{dlg.innerHTML=`<form method="dialog"><button class="link">Закрити</button></form><div class="stack">${h}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
function card(id,i){const s=SPECIES[id];open(`<div class="portrait">${frog(s)}</div><h2>${s.n}</h2><p class="mute"><i lang="la">${id}</i></p><h3>Голос</h3><p>${s.v}</p><h3>Де шукати</h3><p>${s.w}</p><h3>Коли співає</h3>${bars(s)}${i!=null?`<button class="link" data-del="${i}">Видалити із журналу</button>`:''}`)}

function draw(){const c=$('.deep canvas');if(!c||st!=='on')return;const g=c.getContext('2d',{willReadFrequently:true});
 if(c.width!==160){c.width=160;c.height=64;}
 const f=new Uint8Array(512);let lvl;
 if(mic){mic.an.getByteFrequencyData(f);const td=new Float32Array(1024);mic.an.getFloatTimeDomainData(td);lvl=Math.min(1,Math.sqrt(td.reduce((a,v)=>a+v*v,0)/1024)*6)}
 else{const t=performance.now()/1000,p=Math.max(0,Math.sin(t*9))*(Math.sin(t*1.3)>-.2);lvl=p;for(let i=20;i<70;i++)f[i]=p*255*Math.exp(-((i-42)**2)/90)}
 g.drawImage(c,-1,0);g.fillStyle='#181d43';g.fillRect(159,0,1,64);
 for(let y=0;y<64;y++){const i=2+Math.floor(y*1.8),v=Math.max(0,f[i]-70)/185;if(v>0){g.fillStyle=`rgba(140,191,79,${v})`;g.fillRect(159,63-y,1,1)}}
 $('.sacbtn').style.setProperty('--lvl',lvl.toFixed(2));
 const s=Math.floor((performance.now()-t0)/1000);$('.clock').textContent=s+' с';
 if(s>=MAX)return stop();raf=requestAnimationFrame(draw)}
function showHeard(){const h=$('.heard');if(!h)return;for(const d of tally.top())if(!h.querySelector(`[data-h="${d.id}"]`))h.insertAdjacentHTML('beforeend',`<span data-h="${d.id}">${SPECIES[d.id].n}</span>`)}
const DEMO=()=>({top:[{id:'Hyla orientalis',sure:true},{id:'Bombina bombina',sure:false}],demo:true});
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
  result={...a,top:t.top()}}}
 catch(e){console.error(e);result={...a,error:/закороткий/.test(e.message)?e.message:'Модель не завантажилась. Перевір інтернет і спробуй ще раз.'}}
 if(g!==gen)return;st='result';render()}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;gen++;st='busy';render();try{const x=await E.decode(f);await finish(x,E.RATE,false)}catch(err){st='idle';msg='Цей файл не відкривається. Спробуй WAV, MP3 або M4A';render()}};
async function saveWav(){const f=new File([E.wav(result.audio,result.rate)],`zhaby-${new Date().toISOString().slice(0,16).replace(':','-')}.wav`,{type:'audio/wav'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}
const acts={start,stop,reset(){gen++;st='idle';msg='';render()},demo(){result=DEMO();st='result';render()},file(){PREVIEW?(result=DEMO(),st='result',render()):$('#file').click()},wav:saveWav,
 save(){if(result.demo){result.saved=true;return render()}log.unshift({id:result.top[0].id,t:Date.now()});if(keep())result.saved=true;else log.shift();render()},
 safe(){open(`<h2>Перед виходом до води</h2><ul><li>Не ходи в ліси, на береги й луки, де можуть бути міни. Перевір мапу ДСНС і місцеві заборони.</li><li>Зважай на комендантську годину: жаби найактивніші саме ввечері.</li><li>Йди з кимось і не підходь близько до слизького берега.</li><li>Не лови жаб і не світи на них довго.</li></ul><p class="mute">Запис аналізується на телефоні й нікуди не надсилається. Місце не зберігається.</p>`)},
 about(){open(`<h2>Жаб-watching</h2><p>Безкоштовний застосунок, щоб упізнавати жаб України за голосом.</p><p>Модель: AnuraSearch (Strus et al., 2026, DOI 10.5281/zenodo.17736510), CC BY 4.0. Основа: BirdNET 2.4, Cornell Lab of Ornithology та Chemnitz University of Technology, CC BY-NC-SA 4.0.</p><p>Модель знає 11 видів і може помилятися. Не використовуй її як доказ, що виду десь немає.</p>`)}};
addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.del!=null){log.splice(+d.del,1);keep();dlg.close();return render()}
 if(d.tab){if(st==='on'){gen++;cancelAnimationFrame(raf);mic?.stop();mic=null;lock?.release();st='idle'}if(d.tab==='listen'&&tab==='listen'&&st==='result')st='idle';tab=d.tab;return render()}
 if(d.sp)return card(d.sp,d.i);if(d.act)acts[d.act]()});
render();
if(!PREVIEW&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

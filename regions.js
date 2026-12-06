// Ареали по областях і перевірка розпізнаного виду.
// 2 = живе, 1 = рідко, на межі ареалу або дані неповні, 0 = за відомими даними не живе.
// Де джерела розходяться, ставимо 1: краще пропустити, ніж помилково відкинути.
// Джерела: batrachos.com (батрахофауна України); Suriadna & Mykytynets 2023, GEO&BIO 25 (Rana в степу);
// Smirnov 2013 (R. dalmatina); Dufresnes et al. 2019 і Shydlovskyy 2024 (Pelobates); Amphibian Species of the World (Hyla);
// публікації про Pelophylax басейну Сіверського Дінця. Решта - оцінка, ПОТРЕБУЄ ПЕРЕВІРКИ ГЕРПЕТОЛОГОМ.
export const OBL={cherkasy:'Черкаська область',chernihiv:'Чернігівська область',chernivtsi:'Чернівецька область',crimea:'Крим',dnipropetrovsk:'Дніпропетровська область',donetsk:'Донецька область','ivano-frankivsk':'Івано-Франківська область',kharkiv:'Харківська область',kherson:'Херсонська область',khmelnytskyi:'Хмельницька область',kirovohrad:'Кіровоградська область',kyiv:'Київська область','kyiv-city':'Київ',luhansk:'Луганська область',lviv:'Львівська область',mykolaiv:'Миколаївська область',odessa:'Одеська область',poltava:'Полтавська область',rivne:'Рівненська область',sumy:'Сумська область',ternopil:'Тернопільська область',vinnytsia:'Вінницька область',volyn:'Волинська область',zakarpattia:'Закарпатська область',zaporizhia:'Запорізька область',zhytomyr:'Житомирська область'};
// d = значення за замовчуванням; далі винятки за рівнем
const R={
'Bombina bombina':{d:2,0:['crimea']},
'Bombina variegata':{d:0,2:['zakarpattia','lviv','ivano-frankivsk','chernivtsi'],1:['ternopil']},
'Bufo bufo':{d:2,1:['dnipropetrovsk','zaporizhia','kirovohrad','mykolaiv','odessa','kherson','kharkiv','donetsk','luhansk'],0:['crimea']},
'Bufotes viridis':{d:2},
'Epidalea calamita':{d:0,2:['volyn','rivne','lviv']},
'Hyla orientalis':{d:2,0:['zakarpattia']},
'Hyla arborea':{d:0,2:['zakarpattia']},
'Pelobates fuscus':{d:2,1:['zakarpattia','ivano-frankivsk','kharkiv','zaporizhia','crimea'],0:['donetsk','luhansk']},
'Pelobates vespertinus':{d:0,2:['zaporizhia','donetsk','luhansk','kharkiv','kherson'],1:['crimea','dnipropetrovsk','sumy','poltava']},
'Pelophylax ridibundus':{d:2},
'Pelophylax lessonae':{d:2,1:['kharkiv','odessa','mykolaiv','kherson','zaporizhia','dnipropetrovsk','kirovohrad'],0:['luhansk','donetsk','crimea']},
'Pelophylax esculentus':{d:2,1:['odessa','mykolaiv','kherson','zaporizhia','dnipropetrovsk'],0:['crimea']},
'Rana arvalis':{d:2,1:['odessa','mykolaiv','donetsk','luhansk','zaporizhia'],0:['crimea']},
'Rana temporaria':{d:2,1:['dnipropetrovsk','mykolaiv','kirovohrad','odessa','poltava','zaporizhia','kherson','kharkiv'],0:['luhansk','donetsk','crimea']},
'Rana dalmatina':{d:0,2:['zakarpattia','chernivtsi','ivano-frankivsk','lviv'],1:['ternopil','khmelnytskyi','vinnytsia']}};
export function fit(id,ob){const r=R[id];if(!ob||!r||!OBL[ob])return null;for(const k of [0,1,2])if(r[k]?.includes(ob))return k;return r.d}
// Види-двійники: модель знає лише перший, голос майже однаковий, тож назву уточнює область.
const TWIN={'Hyla orientalis':'Hyla arborea','Pelobates fuscus':'Pelobates vespertinus'};
// [{id,...}] -> те саме + fit (0/1/2/null) і was (що почула модель, якщо назву уточнено). Несумісні з областю йдуть у кінець.
export function validate(list,ob){
 return list.map(x=>{const f=fit(x.id,ob),t=TWIN[x.id];return f===0&&t&&fit(t,ob)>0?{...x,id:t,was:x.id,fit:fit(t,ob)}:{...x,fit:f}})
  .sort((a,b)=>(a.fit===0)-(b.fit===0))}

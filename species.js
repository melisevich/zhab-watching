// 11 видів, які розпізнає AnuraSearch. Тексти карток — чернетка, потребує перевірки герпетологом.
export const SPECIES = {
"Bombina bombina":{n:"Кумка червоночерева",v:"Сумне тихе «у-у… у-у…» з води, ніби хтось дує в пляшку.",w:"Мілкі стави, заплави, канави з рослинами.",m:[4,5,6,7],skin:"#6f7058",spot:"#3d4034",sac:"throat",sacC:"#e8683c",p:"tri"},
"Bombina variegata":{n:"Кумка жовточерева",v:"М'яке коротке «у, у, у», швидше, ніж у червоночеревої.",w:"Карпати й передгір'я: калюжі, колії, струмки.",m:[5,6,7],skin:"#8a8060",spot:"#55503c",sac:"none",p:"tri"},
"Bufo bufo":{n:"Ропуха сіра",v:"Тихе хрипке «еук-еук», схоже на попискування цуценяти.",w:"Ліси, парки й сади; співає у великих ставах.",m:[3,4],skin:"#a58a66",spot:"#7d6648",sac:"none",p:"hor"},
"Bufotes viridis":{n:"Ропуха зелена",v:"Довга мелодійна трель, схожа на спів цвіркуна чи канарки.",w:"Міста, поля, калюжі й фонтани.",m:[4,5,6],skin:"#d9d2b4",spot:"#5b8a4a",sac:"throat",sacC:"#f0ead4",p:"hor"},
"Hyla orientalis":{n:"Райка східна (квакша)",v:"Дзвінке швидке «кре-кре-кре».",w:"Кущі, очерет і дерева біля води.",m:[4,5,6],skin:"#79b35c",sac:"throat",sacC:"#f4d978",p:"hor"},
"Pelobates fuscus":{n:"Часничниця звичайна",v:"Глухе «клок-клок-клок» з-під води. Почути складно.",w:"Пухкі ґрунти, городи; співає в глибших ставах.",m:[4,5],skin:"#c2ab84",spot:"#7a5f43",sac:"none",p:"ver"},
"Pelophylax ridibundus":{n:"Жаба озерна",v:"Гучний уривчастий «сміх»: «ква-ква-кв-кв-кв».",w:"Річки, озера, великі стави.",m:[4,5,6,7],skin:"#7c9150",spot:"#4b5c34",sac:"cheeks",sacC:"#9a9ea8",p:"hor"},
"Pelophylax lessonae":{n:"Жаба ставкова",v:"Рівне довге муркотливе «ррррр».",w:"Невеликі зарослі стави й болота.",m:[5,6,7],skin:"#93b84a",spot:"#59713a",sac:"cheeks",sacC:"#f4f4ee",p:"hor"},
"Rana arvalis":{n:"Жаба гостроморда",v:"Тихе булькання, ніби з пляшки під водою виходить повітря.",w:"Болота, вологі луки й ліси. Навесні самці синіють.",m:[3,4],skin:"#8fb1e6",sac:"none",p:"hor"},
"Rana temporaria":{n:"Жаба трав'яна",v:"Тихе низьке бурчання, як далекий мотоцикл.",w:"Ліси й луки; прокидається серед перших.",m:[3,4],skin:"#b98f5c",spot:"#7d5a38",sac:"none",p:"hor"},
"Rana dalmatina":{n:"Жаба прудка",v:"Тихе швидке «ко-ко-ко-ко».",w:"Світлі листяні ліси на заході.",m:[3,4],skin:"#d0a478",sac:"none",p:"hor"}
};
const eye=(x,p)=>`<circle cx="${x}" cy="66" r="20" fill="#e9b949"/>`+({hor:`<rect x="${x-13}" y="60" width="26" height="12" rx="6" fill="#171a33"/>`,ver:`<rect x="${x-5}" y="52" width="10" height="28" rx="5" fill="#171a33"/>`,tri:`<path d="M${x-10} 59q10-6 20 0q-3 13-10 18q-7-5-10-18z" fill="#171a33"/>`})[p];
export function frog(s,hero=false){
 const spots=s.spot?[[62,118,13],[92,88,9],[150,84,11],[184,116,12],[120,104,6],[40,164,11],[200,166,12]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.75}" fill="${s.spot}"/>`).join(''):'';
 const sac=hero||s.sac==='none'?'':s.sac==='throat'?`<circle cx="120" cy="168" r="36" fill="${s.sacC}"/>`:`<circle cx="26" cy="142" r="25" fill="${s.sacC}"/><circle cx="214" cy="142" r="25" fill="${s.sacC}"/>`;
 return `<svg class="frog" viewBox="0 0 240 200" aria-hidden="true"><path d="M18 200C6 128 46 64 120 64s114 64 102 136z" fill="${s.skin}"/><circle cx="66" cy="66" r="31" fill="${s.skin}"/><circle cx="174" cy="66" r="31" fill="${s.skin}"/>${spots}${eye(66,s.p)}${eye(174,s.p)}<circle cx="110" cy="100" r="3" fill="#171a33"/><circle cx="130" cy="100" r="3" fill="#171a33"/><path d="M36 126q84 32 168 0" fill="none" stroke="#171a33" stroke-width="4" stroke-linecap="round"/>${sac}</svg>`}

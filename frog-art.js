// Портрети 15 видів. Вигляд спереду-згори, тож видно форму морди:
// tip - наскільки тупа морда (мало = гостра), W - ширина голови, yT - кінчик морди.
// Ознаки взято з описів видів; малюнки стилізовані й не замінюють визначник.
const A={
'Bombina bombina':{k:.86,W:56,yT:132,tip:50,ex:27,ey:66,er:13,iris:'#c9a24a',p:'tri',skin:'#75796a',dark:'#454a3f',belly:'#25272e',lip:'#4b4d48',wart:1,blot:'#4c6b45',under:'spots',uc:'#f0622d',sac:['throat','#5a5750',25],arm:'#75796a'},
'Bombina variegata':{k:.84,W:55,yT:130,tip:54,ex:26,ey:66,er:13,iris:'#d5ac4c',p:'tri',skin:'#9a8c62',dark:'#675c3f',belly:'#f4c22f',lip:'#c5ab55',wart:2,under:'marble',uc:'#3b4048',arm:'#9a8c62'},
'Bufo bufo':{k:1.04,W:78,yT:134,tip:76,ex:46,ey:68,er:17,iris:'#d9722e',p:'hor',skin:'#a1805a',dark:'#76593b',belly:'#d9c6a4',lip:'#c7ae87',wart:3,par:'out',brow:1},
'Bufotes viridis':{k:.95,W:70,yT:132,tip:68,ex:41,ey:67,er:16,iris:'#c9cf5a',p:'hor',skin:'#ded6bd',dark:'#b3a988',belly:'#f1ecdd',lip:'#efe8d4',wart:1,wc:'#c9544a',par:'out',patch:'#4f9148',patchE:'#2f6331',sac:['throat','#efe6cf',30]},
'Epidalea calamita':{k:.9,W:68,yT:131,tip:70,ex:38,ey:68,er:15,iris:'#d3d65c',p:'hor',skin:'#98925f',dark:'#6d6a41',belly:'#dcd6b4',lip:'#cfc99f',wart:2,wc:'#a2553c',par:'in',stripe:'#f2e04f',sac:['throat','#a79fd0',36]},
'Hyla arborea':{k:.84,W:60,yT:133,tip:56,ex:40,ey:72,er:17,iris:'#d9a93f',p:'hor',skin:'#93c84e',dark:'#6f9f35',belly:'#f3f0de',lip:'#dfe8b8',line:'#5b4426',lineE:'#f0eec0',pads:1,sac:['throat','#e9cf74',34]},
'Hyla orientalis':{k:.84,W:60,yT:133,tip:56,ex:40,ey:72,er:17,iris:'#d9a93f',p:'hor',skin:'#74b94a',dark:'#528f31',belly:'#f3f0de',lip:'#d3e2ad',line:'#4a3a22',lineE:'#eaf0bd',pads:1,sac:['throat','#e9cf74',34]},
'Pelobates fuscus':{k:.95,W:64,yT:136,tip:62,ex:45,ey:70,er:20,iris:'#dd9a3e',p:'ver',skin:'#cfc09c',dark:'#a08f6b',belly:'#efe8d6',lip:'#e3d8bd',dome:16,isle:'#7d5d3d',dots:'#d2603a'},
'Pelobates vespertinus':{k:.95,W:64,yT:136,tip:62,ex:45,ey:70,er:20,iris:'#d8a548',p:'ver',skin:'#c3b79f',dark:'#93876f',belly:'#ece5d6',lip:'#dad0bb',dome:5,isle:'#66644a',small:1,dots:'#c9583a'},
'Pelophylax ridibundus':{k:.98,W:68,yT:146,tip:36,ex:30,ey:62,er:16,iris:'#d7b04a',p:'hor',skin:'#80864b',dark:'#5a5f33',belly:'#e6e3cc',lip:'#c8c89c',spot:'#474c2b',stripe:'#b3bd6c',wart:1,ear:1,sac:['cheeks','#8d919b',25]},
'Pelophylax lessonae':{k:.88,W:60,yT:138,tip:28,ex:27,ey:63,er:15,iris:'#e2b23c',p:'hor',skin:'#a3cb45',dark:'#76a02c',belly:'#f5f3e4',lip:'#dfe89c',spot:'#4c5a2a',few:1,stripe:'#e0eb8a',ear:1,sac:['cheeks','#fdfdf8',26]},
'Pelophylax esculentus':{k:.93,W:64,yT:142,tip:32,ex:29,ey:62,er:15.5,iris:'#dcb244',p:'hor',skin:'#7faa48',dark:'#5a8030',belly:'#efedd8',lip:'#c9d89a',spot:'#40502a',stripe:'#b9d273',ear:1,sac:['cheeks','#cfd2d4',26]},
'Rana arvalis':{k:.9,W:60,yT:146,tip:10,ex:36,ey:69,er:15,iris:'#d9b457',p:'hor',skin:'#86abe4',dark:'#5f83c2',belly:'#dfe6f5',lip:'#c7d6f2',mask:'#33476f',ear:1},
'Rana temporaria':{k:.98,W:68,yT:132,tip:62,ex:38,ey:69,er:15.5,iris:'#cfa246',p:'hor',skin:'#b5793f',dark:'#845427',belly:'#e8dcc4',lip:'#d8bd92',throat:'#b9c8dc',mask:'#4d3019',spot:'#6b4320',ear:1},
'Rana dalmatina':{k:.96,W:58,yT:150,tip:20,ex:36,ey:68,er:18,iris:'#d7a24c',p:'hor',skin:'#dcb089',dark:'#b5855d',belly:'#f5ecdf',lip:'#f3e3cd',mask:'#6b452b',ear:2,long:1}
};
let uid=0;
const both=f=>f(-1)+f(1), X=(s,v)=>120+s*v;
const pupil={hor:(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r*.68}" ry="${r*.34}" fill="#14162a"/>`,ver:(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r*.24}" ry="${r*.76}" fill="#14162a"/>`,tri:(x,y,r)=>`<path d="M${x-r*.62} ${y-r*.4}q${r*.62} ${r*.28} ${r*1.24} 0q-${r*.1} ${r*.75}-${r*.62} ${r*1.1}q-${r*.52}-${r*.35}-${r*.62}-${r*1.1}z" fill="#14162a"/>`};
export function portrait(id){
 const a=A[id],n='fr'+uid++,yC=100,top=66-(a.dome||0);
 const tip=Math.min(a.tip,a.W*.74),low=`M${120+a.W} ${yC}C${120+a.W} ${yC+18} ${120+tip} ${a.yT} 120 ${a.yT}C${120-tip} ${a.yT} ${120-a.W} ${yC+18} ${120-a.W} ${yC}`;
 // рот: нижній контур голови без крайніх чвертей
 const mx=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],mouth=both(s=>{const P=[[a.W,yC],[a.W,yC+18],[tip,a.yT],[0,a.yT]],t=.17,A1=mx(P[0],P[1],t),B1=mx(P[1],P[2],t),C1=mx(P[2],P[3],t),D=mx(A1,B1,t),G=mx(B1,C1,t),H=mx(D,G,t),f=v=>`${X(s,v[0])} ${v[1]}`;return `<path d="M${f([H[0]+3,H[1]-3])}L${f(H)}C${f(G)} ${f(C1)} 120 ${a.yT}" fill="none" stroke="#14162a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`});
 const head=`${low}C${120-a.W} ${yC-24} ${120-a.W*.62} ${top} 120 ${top}S${120+a.W} ${yC-24} ${120+a.W} ${yC}z`;
 const hind=both(s=>`<path d="M${X(s,52)} 200C${X(s,58)} ${a.long?112:132} ${X(s,102)} ${a.long?108:130} ${X(s,106)} 200z" fill="${a.dark}"/>`+(a.spot||a.isle||a.patch||a.mask?[158,176].map(y=>`<path d="M${X(s,79)} ${y}q${s*6}-4 ${s*12} 1" stroke="${a.spot||a.isle||a.patchE||a.mask}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".55"/>`).join(''):''));
 const body=`M50 200C44 146 72 106 120 106S196 146 190 200z`;
 const bl=[[98,160,9],[142,156,10],[120,180,11],[90,188,7],[150,186,8],[118,154,5]];
 const belly=`<path d="${body}" fill="${a.belly}"/><g clip-path="url(#${n}b)">`+(a.under?bl.map(([x,y,r],i)=>`<path d="M${x-r} ${y}q${r*.4}-${r*1.3} ${r*1.2}-${r*.6}t${r*.8} ${r*.8}t-${r} ${r*.7}t-${r}-${r*.9}" fill="${a.uc}"/>`).join('')+(a.under==='spots'?[[108,172],[132,168],[106,146],[138,178],[84,172],[160,170]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#eef2f6"/>`).join(''):''):'')+(a.throat?`<ellipse cx="120" cy="140" rx="44" ry="24" fill="${a.throat}"/>`:'')+`</g>`;
 const fing=s=>[-15,-5,6,16].map(d=>`<path d="M${X(s,66)} 186L${X(s,66+d)} 197" stroke="${a.skin}" stroke-width="6" stroke-linecap="round"/>`+(a.pads?`<circle cx="${X(s,66+d)}" cy="195" r="5.2" fill="${a.skin}" stroke="${a.dark}" stroke-width="1"/>`:'')).join('');
 const arms=both(s=>`<path d="M${X(s,52)} 128C${X(s,76)} 144 ${X(s,74)} 162 ${X(s,66)} 186" stroke="${a.skin}" stroke-width="17" stroke-linecap="round" fill="none"/>${fing(s)}`);
 const sac=!a.sac?'':a.sac[0]==='throat'?`<circle cx="120" cy="${a.yT+a.sac[2]*.45}" r="${a.sac[2]}" fill="${a.sac[1]}" stroke="${a.dark}" stroke-width="1.5"/><path d="M${120-a.sac[2]*.55} ${a.yT+a.sac[2]*.75}q${a.sac[2]*.2} ${a.sac[2]*.45} ${a.sac[2]*.7} ${a.sac[2]*.5}" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".5"/>`:both(s=>`<circle cx="${X(s,a.W+10)}" cy="${yC+17}" r="${a.sac[2]}" fill="${a.sac[1]}" stroke="${a.dark}" stroke-width="1.5"/><circle cx="${X(s,a.W+10)-8}" cy="${yC+9}" r="5" fill="#fff" opacity=".6"/>`);
 let m='';
 if(a.blot)m+=both(s=>`<ellipse cx="${X(s,30)}" cy="96" rx="13" ry="8" fill="${a.blot}"/>`)+`<ellipse cx="120" cy="82" rx="12" ry="7" fill="${a.blot}"/>`;
 if(a.patch)m+=[[-8,78,13,9],[-40,104,15,10],[26,100,16,11],[52,88,10,10],[-14,112,10,7],[-58,86,9,9],[6,124,9,5],[46,116,9,6]].map(([x,y,r,q])=>`<ellipse cx="${120+x}" cy="${y}" rx="${r}" ry="${q}" transform="rotate(${x} ${120+x} ${y})" fill="${a.patch}" stroke="${a.patchE}" stroke-width="2"/>`).join('');
 if(a.isle)m+=(a.small?[[-30,92,7],[28,98,8],[-8,82,6],[10,108,6],[-44,104,5],[46,92,5],[-16,116,5],[26,118,5],[0,66,6]]:[[-28,96,14],[30,100,15],[0,74,11],[-8,118,9]]).map(([x,y,r])=>`<path d="M${120+x-r} ${y}c${r*.3}-${r} ${r*1.2}-${r*.8} ${r*2}-${r*.2}s-${r*.4} ${r}-${r} ${r*.8}s-${r*1.4} ${r*.1}-${r}-${r*.6}z" fill="${a.isle}"/>`).join('')+[[-16,104],[16,86],[40,112],[-42,84],[4,96]].map(([x,y])=>`<circle cx="${120+x}" cy="${y}" r="2" fill="${a.dots}"/>`).join('');
 if(a.spot)m+=(a.few?[[-34,104,5],[38,98,6],[22,116,4],[-20,88,4]]:[[-36,100,9],[38,104,10],[-18,118,6],[24,88,7],[-48,112,6],[14,124,5]]).map(([x,y,r])=>`<ellipse cx="${120+x}" cy="${y}" rx="${r}" ry="${r*.75}" fill="${a.spot}"/>`).join('');
 if(a.stripe)m+=`<path d="M120 ${top}L120 ${a.yT-16}" stroke="${a.stripe}" stroke-width="7" stroke-linecap="round"/>`;
 // темна скронева «маска» бурих жаб
 if(a.mask)m+=both(s=>`<path d="M${X(s,10)} ${a.yT-21}L${X(s,a.ex-4)} ${a.ey+14}" stroke="${a.mask}" stroke-width="4.5" stroke-linecap="round"/><path d="M${X(s,a.ex-4)} ${a.ey+14}L${X(s,a.W+3)} ${yC-14}V${yC+9}Q${X(s,a.W-10)} ${yC+17} ${X(s,a.ex-4)} ${a.ey+17}z" fill="${a.mask}"/>${a.tip>25?"":`<path d="M${X(s,16)} ${a.yT-13}Q${X(s,a.ex+2)} ${yC+20} ${X(s,a.W)} ${yC+10}" stroke="${a.lip}" stroke-width="4" fill="none"/>`}`);
 // темна смуга квакш із світлою облямівкою
 if(a.line)m+=both(s=>[[a.lineE,11,-2],[a.line,6.5,0]].map(([c,w,d])=>`<path d="M${X(s,12)} ${a.yT-20+d}Q${X(s,32)} ${a.ey+26+d} ${X(s,a.W+4)} ${yC+4+d}" stroke="${c}" stroke-width="${w}" fill="none"/>`).join(''));
 if(a.ear)m+=both(s=>`<circle cx="${X(s,a.W-13)}" cy="${yC+1}" r="${a.ear===2?8:6.5}" fill="${a.mask?a.dark:a.skin}" stroke="${a.dark}" stroke-width="2"/>`);
 const wl=[[-26,84],[12,78],[-6,94],[30,92],[-44,98],[50,102],[-20,108],[22,110],[-58,106],[2,114],[-36,118],[38,120],[-12,72],[60,96],[-10,124]];
 if(a.wart)m+=wl.slice(0,a.wart*5).map(([x,y],i)=>`<circle cx="${120+x}" cy="${y}" r="${3+i%3}" fill="${i%2&&a.wc||a.dark}"/><circle cx="${119+x}" cy="${y-1.2}" r="${1+i%3*.4}" fill="#fff" opacity=".35"/>`).join('');
 // привушні залози ропух
 const par=a.par?both(s=>`<ellipse cx="${X(s,a.W-9)}" cy="92" rx="8.5" ry="${a.par==='in'?13:16}" transform="rotate(${s*(a.par==='in'?-2:-14)} ${X(s,a.W-9)} 92)" fill="${a.skin}" stroke="${a.dark}" stroke-width="2.5"/><circle cx="${X(s,a.W-10)}" cy="86" r="1.6" fill="${a.dark}"/><circle cx="${X(s,a.W-8)}" cy="96" r="1.6" fill="${a.dark}"/>`):'';
 const eyes=both(s=>{const x=X(s,a.ex),y=a.ey,r=a.er;return `<circle cx="${x}" cy="${y}" r="${r+6}" fill="${a.skin}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${a.iris}" stroke="#14162a" stroke-width="2"/>${pupil[a.p](x,y,r)}<circle cx="${x-r*.35}" cy="${y-r*.42}" r="${r*.17}" fill="#fff"/>${a.brow?`<path d="M${x-r-5} ${y-5}A${r+5} ${r+5} 0 0 1 ${x+r+5} ${y-5}L${x+r} ${y-6}Q${x} ${y-r*.9} ${x-r} ${y-6}z" fill="${a.dark}"/>`:''}`});
 const nos=both(s=>`<ellipse cx="${X(s,a.tip<25?6:10)}" cy="${a.yT-(a.tip<25?20:17)}" rx="2.4" ry="1.9" fill="#14162a"/>`);
 return `<svg viewBox="10 22 220 178" aria-hidden="true"><clipPath id="${n}h"><path d="${head}"/></clipPath><clipPath id="${n}b"><path d="${body}"/></clipPath><g transform="translate(120 200) scale(${a.k}) translate(-120 -200)">${hind}${belly}${arms}${a.sac?.[0]==='throat'?sac:''}<path d="${head}" transform="translate(0 7)" fill="${a.sac?.[0]==='throat'?a.sac[1]:a.lip}"/>${a.sac?.[0]==='cheeks'?sac:''}<path d="${head}" fill="${a.skin}"/><g clip-path="url(#${n}h)">${m}</g>${par}${mouth}${nos}${eyes}</g></svg>`}

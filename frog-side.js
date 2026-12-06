// Портрети в напівпрофіль для каталогу: один контур на силует, лапки без лінії в місці з'єднання. Кольори й ознаки беруться з A (frog-art.js).
import {A} from './frog-art.js';
// x,y - кінчик морди; h - тупість морди; d - висота тімені; e - радіус ока; b - випуклість спини; hab - фон
const S={
'Bombina bombina':{x:56,y:112,h:15,d:-3,e:13,b:-6,hab:'pond'},'Bombina variegata':{x:56,y:112,h:16,d:-3,e:13,b:-6,hab:'mount'},
'Bufo bufo':{x:48,y:110,h:26,d:2,e:17,b:10,hab:'forest'},'Bufotes viridis':{x:51,y:110,h:22,d:1,e:16,b:5,hab:'city'},'Epidalea calamita':{x:52,y:110,h:22,d:0,e:15,b:5,hab:'sand'},
'Hyla arborea':{x:54,y:112,h:18,d:1,e:17,b:-5,hab:'bush'},'Hyla orientalis':{x:54,y:112,h:18,d:1,e:17,b:-5,hab:'bush'},
'Pelobates fuscus':{x:53,y:112,h:18,d:6,e:20,b:7,dome:13,hab:'sand'},'Pelobates vespertinus':{x:53,y:112,h:18,d:5,e:20,b:7,dome:2,hab:'steppe'},
'Pelophylax ridibundus':{x:38,y:116,h:9,d:0,e:16,b:2,hab:'river'},'Pelophylax lessonae':{x:45,y:115,h:8,d:0,e:15,b:-3,hab:'pond'},'Pelophylax esculentus':{x:41,y:115,h:9,d:0,e:15,b:0,hab:'pond'},
'Rana arvalis':{x:40,y:119,h:3,d:0,e:15,b:-2,hab:'bog'},'Rana temporaria':{x:50,y:112,h:20,d:0,e:15,b:4,hab:'forest'},'Rana dalmatina':{x:32,y:121,h:4,d:0,e:18,b:-5,hab:'leaves'}};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const fir=(x,y,k)=>`<path d="M${x} ${y-70*k}l${16*k} ${28*k}h-${7*k}l${15*k} ${24*k}h-${18*k}v${18*k}h-${12*k}v-${18*k}h-${18*k}l${15*k}-${24*k}h-${7*k}z"/>`;
const reed=(x,h)=>`<path d="M${x-2} 260q0-${h*.6} 3-${h}l3 0q-1 ${h*.5} 0 ${h}z"/><rect x="${x-3}" y="${252-h}" width="10" height="34" rx="5"/>`;
const tree=(x,y,r)=>`<path d="M${x-4} 260v-${260-y}h8v${260-y}z"/><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x-r*.7}" cy="${y+r*.5}" r="${r*.7}"/><circle cx="${x+r*.7}" cy="${y+r*.5}" r="${r*.7}"/>`;
const lily=(x,y,r)=>`<path d="M${x} ${y}L${x+r*.8} ${y-r*.3}A${r} ${r*.42} 0 1 1 ${x+r*.3} ${y-r*.4}z"/>`;
const leaf=(x,y,r,a)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0-${r}q${r*.9} ${r*.8} 0 ${r*2}q-${r*.9}-${r*1.2} 0-${r*2}"/>`;
const grass=xs=>xs.map(([x,h])=>`<path d="M${x} 232q-4-${h*.6}-12-${h}q12 ${h*.4} 16 ${h*.8}q2-${h*.5} 10-${h*.9}q-5 ${h*.6}-4 ${h}z"/>`).join('');
const drop=(x,y,w)=>`<path d="M${x-w} ${y}q${w/2}-5 ${w} 0t${w} 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`;
const HAB={
pond:reed(24,170)+reed(48,120)+reed(272,190)+reed(250,130)+lily(40,236,26)+lily(256,240,30)+drop(150,236,60),
river:`<path d="M0 120q80-26 150-8t150-14v34q-80-10-150 6t-150-4z"/>`+drop(60,160,44)+drop(230,148,40)+drop(240,190,44)+reed(282,150)+reed(18,120),
mount:`<path d="M-10 160L60 60l44 60 50-84 74 100 34-40 60 66v30H-10z"/>`+fir(26,236,.9)+fir(276,240,1.1),
forest:tree(36,96,34)+tree(264,84,40)+tree(150,50,26)+grass([[30,26],[276,30]]),
leaves:tree(270,80,36)+leaf(34,60,16,40)+leaf(84,34,13,-30)+leaf(200,40,14,70)+leaf(26,150,14,10)+leaf(280,200,16,100)+grass([[30,28]]),
city:`<path d="M0 236V110h44v-30h40v60h24v96zM300 236V90h-52v46h-34v100z"/><g fill="var(--reed)">${[[14,126],[28,126],[56,98],[56,124],[70,98],[262,106],[280,106],[262,132],[280,132],[226,152]].map(([x,y])=>`<rect x="${x}" y="${y}" width="8" height="12"/>`).join('')}</g><path d="M150 236V60q0-16 18-16h14v8h-12q-12 0-12 10v174z"/><circle cx="186" cy="58" r="9"/>`,
sand:`<path d="M0 190q70-50 150-16t150-34v120H0z"/>`+tree(40,86,28)+fir(266,172,1),
steppe:`<path d="M0 196q150-30 300-4v68H0z"/>`+grass([[20,70],[52,46],[238,60],[270,84],[292,50],[86,36]])+`<circle cx="236" cy="62" r="24"/>`,
bog:grass([[18,60],[46,84],[262,90],[284,60],[236,46]])+`<path d="M60 236L66 40h6l4 196z"/><path d="M72 70l26-22M72 104l-24-20M74 130l24-18" fill="none" stroke="currentColor" stroke-width="4"/>`+drop(200,240,40),
bush:`<path d="M-4 70q120-40 190-10t130-30" fill="none" stroke="currentColor" stroke-width="7"/>`+[[30,44,-20],[70,74,160],[110,30,-10],[150,78,170],[196,44,10],[236,74,200],[270,30,20],[24,110,190]].map(([x,y,a])=>leaf(x,y,16,a)).join('')+reed(284,110)};
let uid=0;
export function side(id,bg){
 const a=A[id],s=S[id],n='fs'+uid++,ink=mix(mix(a.skin,'#123a5c',.72),'#0c2036',.25),skin=a.skin,lite=mix(skin,a.belly,.42),shade=mix(skin,ink,.2),G=`url(#${n}g)`;
 const {x,y,h,d,e:r,b:B}=s,ey=84-d,top=70-d,NX=136,FX=76;
 const head=`M62 86C56 95 ${x} ${y-h} ${x} ${y}C${x} ${y+h} 70 146 108 149C142 152 172 142 178 116C182 92 166 72 142 ${top}${s.dome?`Q108 ${top-s.dome*1.6} 80 ${top}`:`Q108 ${top+3} 80 ${top}`}z`;
 const body=`M132 ${78-B*.3}C186 ${70-B} 240 ${108-B} 258 172C266 198 263 211 252 214L106 215C88 200 77 170 82 130z`;
 const thigh=`M252 178C238 146 200 144 191 176C187 198 204 212 230 214L256 214C263 200 259 188 252 178z`;
 const armN=`M140 150C154 168 154 190 134 208L170 210C206 190 206 158 180 140z`,armF=`M86 150C70 168 60 186 61 209L86 211C88 196 98 186 110 176z`;
 const fN=[[116,212],[126,221],[148,225],[168,219]],fF=[[42,211],[46,220],[64,225],[80,219]],ft=[[176,213],[186,222],[206,225]];
 // pass 0 = чорнило під контур, pass 1 = заливка. Контур лишається тільки по зовнішньому краю групи.
 const P=(p,f,k)=>k?`<path d="${p}" fill="${f}"/>`:`<path d="${p}" fill="${ink}" stroke="${ink}" stroke-width="7.5"/>`;
 const C=(cx,cy,rx,ry,f,k)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx+(k?0:3.7)}" ry="${ry+(k?0:3.7)}" fill="${k?f:ink}"/>`;
 const T=(px,py,L,f,k)=>L.map(([tx,ty])=>`<path d="M${px} ${py}Q${(px+tx)/2} ${Math.min(py,ty)+1} ${tx} ${ty}" fill="none" stroke="${k?f:ink}" stroke-width="${k?9:16}"/>`+(a.pads?`<circle cx="${tx}" cy="${ty}" r="${k?6.2:9.600}" fill="${k?f:ink}"/>`:'')).join('');
 const two=f=>f(0)+f(1),cheek=a.sac?.[0]==='cheeks',throat=a.sac?.[0]==='throat';
 const L=(p,w=2.4,o=1)=>`<path d="${p}" fill="none" stroke="${ink}" stroke-width="${w}" opacity="${o}"/>`;
 const mouth=`M${x+1} ${y+Math.min(h*.45,8)+2}C${x+14} ${y+20} 112 ${146} 162 118`,jaw=`${mouth}L178 116C172 142 142 152 108 149C70 146 ${x} ${y+h} ${x} ${y+4}z`;
 const chest=`M84 134C78 170 90 200 106 216L176 216C150 200 142 176 168 138C142 154 104 152 84 134z`;
 let m='';
 const back=[[188,104,11],[212,124,12],[234,154,11],[194,132,9],[218,150,8],[172,94,7],[204,100,6]],hd=[[106,90,7],[92,106,5],[120,110,5]];
 const turn=(q,R)=>`rotate(${q} ${R})`;
 if(a.blot)m+=[...back.slice(0,4),hd[0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="${a.blot}" opacity=".75"/>`).join('');
 if(a.patch)m+=[...back,...hd,[74,104,5],[158,112,7]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.05}" ry="${r*.74}" transform="rotate(${x*3} ${x} ${y})" fill="${a.patch}"/>`).join('');
 if(a.isle)m+=(a.small?back.flatMap(([x,y])=>[[x,y,5.5],[x+9,y+12,4]]).concat([[106,92,5]]):[...back.slice(0,5),hd[0]].map(([x,y,r])=>[x,y,r*1.15])).map(([x,y,r])=>`<path transform="rotate(38 ${x} ${y})" d="M${x-r*1.4} ${y}q${r*.5}-${r*.9} ${r*1.4}-${r*.5}t${r*1.4}-${r*.1}q-${r*.2} ${r*.9}-${r*1.3} ${r*.8}t-${r*1.5}-${r*.2}" fill="${a.isle}"/>`).join('')+[[178,108],[200,118],[222,138],[204,146],[92,96],[118,102]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="${a.dots}"/>`).join('');
 if(a.spot)m+=(a.few?back.slice(0,4):[...back,hd[2]]).map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*(a.few?.6:.9)}" ry="${r*(a.few?.45:.62)}" transform="rotate(38 ${x} ${y})" fill="${a.spot}" opacity=".9"/>`).join('');
 if(a.stripe)m+=`<path d="M${x+30} ${y-12}Q100 ${ey+16} 107 ${top-1}M146 ${80-B*.3}C188 ${80-B} 230 ${112-B} 250 172" fill="none" stroke="${a.stripe}" stroke-width="6"/>`;
 if(a.wart)m+=[[180,100],[202,112],[224,136],[192,126],[214,148],[240,162],[108,92],[94,104],[122,106],[170,112],[206,132],[228,158],[84,112],[196,98],[160,126]].slice(0,3+a.wart*4).map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${2.6+i%3}" fill="${i%2&&a.wc||shade}"/>`).join('');
 if(a.mask)m+=`<path d="M${x+22} ${y-12}L${NX-r-6} ${ey-4}V${ey+8}L${x+22} ${y-7}zM${NX+r-4} ${ey-4}Q178 ${ey+6} 178 120Q162 128 ${NX+4} ${ey+r+5}z" fill="${a.mask}" stroke="${a.mask}" stroke-width="3"/>`;
 if(a.line)m+=`<path d="M${x+20} ${y-9}Q104 ${ey+10} ${NX-r} ${ey+3}M${NX+r} ${ey+10}C176 112 204 132 222 172" fill="none" stroke="${a.lineE}" stroke-width="9"/><path d="M${x+20} ${y-8}Q104 ${ey+12} ${NX-r} ${ey+5}M${NX+r} ${ey+12}C174 114 202 136 220 174" fill="none" stroke="${a.line}" stroke-width="5"/>`;
 const ub=a.under?[[98,166,9],[120,176,10],[106,196,9],[132,196,9],[146,172,6],[118,154,5],[96,146,6]].map(([x,y,r])=>`<path d="M${x-r} ${y}q${r*.4}-${r*1.3} ${r*1.2}-${r*.6}t${r*.8} ${r*.8}t-${r} ${r*.7}t-${r}-${r*.9}" fill="${a.uc}"/>`).join('')+(a.under==='spots'?[[110,164],[94,182],[122,190],[138,182]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#eef"/>`).join(''):''):'';
 const R=a.sac?.[2]||0,sac=throat?`<ellipse cx="98" cy="${142+R*.5}" rx="${R}" ry="${R*.92}" fill="url(#${n}s)"/>`:'';
 const pup=(cx,cy,rr,w)=>a.p==='ver'?`<ellipse cx="${cx}" cy="${cy}" rx="${rr*.24*w}" ry="${rr*.74}" fill="#0e1a2b"/>`:a.p==='tri'?`<path d="M${cx-rr*.6*w} ${cy-rr*.35}q${rr*.6*w} ${rr*.25} ${rr*1.2*w} 0q-${rr*.1} ${rr*.7}-${rr*.6*w} ${rr*1.05}q-${rr*.5*w}-${rr*.35}-${rr*.6*w}-${rr*1.05}z" fill="#0e1a2b"/>`:`<ellipse cx="${cx}" cy="${cy+1}" rx="${rr*.66*w}" ry="${rr*.38}" fill="#0e1a2b"/>`;
 const eyes=`<ellipse cx="${FX-2}" cy="${ey}" rx="${r*.62}" ry="${r*.92}" fill="${a.iris}" stroke="${ink}" stroke-width="3"/>${pup(FX-4,ey,r*.95,.62)}<circle cx="${FX-r*.3-3}" cy="${ey-r*.4}" r="${r*.15}" fill="#fff"/><circle cx="${NX}" cy="${ey}" r="${r}" fill="${a.iris}" stroke="${ink}" stroke-width="3.4"/>${pup(NX-2,ey,r,1)}<circle cx="${NX-r*.4}" cy="${ey-r*.42}" r="${r*.2}" fill="#fff"/>`;
 const bumps=k=>C(NX+1,ey,r+6,r+6,G,k)+C(FX-1,ey,r*.62+5,r+5,G,k);
 const ear=a.ear?`<ellipse cx="170" cy="${ey+23}" rx="${a.ear===2?8:6.500}" ry="${a.ear===2?10:8.500}" fill="${a.mask?mix(a.mask,skin,.35):shade}"/>`:'';
 const par=a.par?`<ellipse cx="178" cy="${ey+12}" rx="${a.par==='in'?15:20}" ry="10" transform="rotate(34 178 ${ey+12})" fill="${mix(skin,'#ffffff',.2)}"/>${[[169,6],[178,12],[187,18]].map(([X,q])=>`<circle cx="${X}" cy="${ey+q}" r="1.500" fill="${shade}"/>`).join('')}`:'';
 const band=a.spot||a.isle||a.mask||a.patch?[212,236].map(x=>`<path d="M${x} 150q-5 18 0 34" fill="none" stroke="${a.spot||a.isle||a.patch||a.mask}" stroke-width="7" opacity=".4"/>`).join(''):'';
 const cs=k=>cheek?C(x+9,y+22,R*.62,R*.68,a.sac[1],k):'';
 return `<svg class="side" viewBox="${bg?'0 0 300 260':'28 44 244 188'}" ${bg?'preserveAspectRatio="xMidYMax slice"':''} aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${bg?`<g class="hab" fill="currentColor" stroke="none">${HAB[s.hab]}</g><ellipse cx="154" cy="234" rx="118" ry="9" fill="currentColor" opacity=".1"/>`:''}<defs><linearGradient id="${n}g" gradientUnits="userSpaceOnUse" x1="120" y1="60" x2="140" y2="222"><stop offset=".3" stop-color="${skin}"/><stop offset="1" stop-color="${lite}"/></linearGradient>${throat?`<radialGradient id="${n}s" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="${mix(a.sac[1],'#ffffff',.45)}"/><stop offset=".55" stop-color="${a.sac[1]}"/><stop offset="1" stop-color="${mix(a.sac[1],ink,.3)}"/></radialGradient>`:''}<clipPath id="${n}b"><path d="${body}"/><path d="${head}"/></clipPath><clipPath id="${n}t"><path d="${thigh}"/></clipPath></defs><g transform="${bg?`translate(150 228) scale(${Math.min(1.02,a.k+.06)}) translate(-152 -222)`:''}">
${two(k=>P(armF,shade,k)+T(70,209,fF,shade,k))}
${two(k=>cs(k)+P(body,G,k)+P(thigh,G,k)+T(232,212,ft,lite,k)+(throat?C(98,142+R*.5,R,R*.92,a.sac[1],k):'')+P(head,G,k)+bumps(k))}
<g clip-path="url(#${n}b)"><path d="${chest}" fill="${a.belly}"/>${ub}<path d="M82 136Q120 164 156 144Q150 160 146 166Q112 172 84 154z" fill="${ink}" opacity=".13"/></g>${sac}<path d="${head}" fill="${G}"/><g clip-path="url(#${n}b)"><path d="${jaw}" fill="${a.throat||mix(a.belly,a.lip,.5)}"/>${m}</g>${bumps(1)}
${L(`M${x} ${y}C${x} ${y+h} 70 146 108 149C138 151 164 144 174 128`,2.8,.8)}${L(mouth,3.6)}${L('M162 118q6-3 7-9',2.8)}
${par}${ear}
<ellipse cx="${x+21}" cy="${y-10}" rx="2.600" ry="1.800" fill="${ink}"/><ellipse cx="${x+8}" cy="${y-Math.min(h*.6,10)}" rx="1.800" ry="1.600" fill="${ink}"/>${eyes}
<path d="${thigh}" fill="${G}"/><g clip-path="url(#${n}t)">${band}</g>${T(232,212,ft,lite,1)}${L('M246 168C232 148 201 148 193 174C189 192 198 204 212 209',4.2)}
${T(150,208,fN,lite,0)}${L('M190 150C206 164 202 192 170 210M147 162C154 178 150 194 134 208',7.5)}<path d="${armN}" fill="${G}"/>${T(150,208,fN,lite,1)}<path d="M136 204Q152 198 170 205L166 212L138 212z" fill="${lite}"/>${cheek?`<circle cx="172" cy="130" r="${R*.8}" fill="${a.sac[1]}"/><path d="M${172-R*.5} ${130+R*.45}a${R*.7} ${R*.7} 0 0 0 ${R*1.1}-.4" fill="none" stroke="${ink}" stroke-width="3" opacity=".25"/>`:''}</g></svg>`}

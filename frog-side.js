// Чорнильні портрети збоку для каталогу. Кольори й ознаки беруться з A (frog-art.js).
import {A} from './frog-art.js';
// x,y - кінчик морди; h - тупість морди; d - висота тімені; e - радіус ока; b - випуклість спини; hab - фон
const S={
'Bombina bombina':{x:56,y:101,h:13,d:0,e:13,b:-8,hab:'pond'},'Bombina variegata':{x:57,y:101,h:14,d:0,e:13,b:-8,hab:'mount'},
'Bufo bufo':{x:57,y:97,h:21,d:3,e:17,b:12,hab:'forest'},'Bufotes viridis':{x:57,y:98,h:18,d:2,e:16,b:6,hab:'city'},'Epidalea calamita':{x:57,y:99,h:18,d:0,e:15,b:6,hab:'sand'},
'Hyla arborea':{x:57,y:100,h:14,d:2,e:17,b:-6,hab:'bush'},'Hyla orientalis':{x:57,y:100,h:14,d:2,e:17,b:-6,hab:'bush'},
'Pelobates fuscus':{x:58,y:100,h:15,d:9,e:20,b:8,dome:15,hab:'sand'},'Pelobates vespertinus':{x:58,y:100,h:15,d:7,e:20,b:8,dome:4,hab:'steppe'},
'Pelophylax ridibundus':{x:38,y:102,h:6,d:-1,e:16,b:0,hab:'river'},'Pelophylax lessonae':{x:46,y:102,h:5,d:-1,e:15,b:-4,hab:'pond'},'Pelophylax esculentus':{x:42,y:102,h:6,d:-1,e:15,b:-2,hab:'pond'},
'Rana arvalis':{x:41,y:104,h:2,d:0,e:15,b:-2,hab:'bog'},'Rana temporaria':{x:54,y:99,h:15,d:0,e:15,b:4,hab:'forest'},'Rana dalmatina':{x:32,y:105,h:3,d:0,e:18,b:-6,hab:'leaves'}};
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
 const a=A[id],s=S[id],n='fs'+uid++,ink=mix(mix(a.skin,'#10283f',.74),a.dark,.12),skin=a.skin,lite=mix(skin,a.belly,.5),shade=mix(skin,ink,.22);
 const {x,y,h}=s,ey=74-s.d,ex=104,r=s.e,pk=62-s.d*.6,B=s.b;
 // голова й тулуб
 const body=`M${x} ${y-h*.55}C${x+h*.35} ${y-h-9} 66 ${pk+14} 82 ${ey-r*.55}C88 ${ey-r-11} 118 ${ey-r-12} 124 ${ey-r*.2}${s.dome?`C130 ${ey-s.dome-5} 144 ${ey-s.dome+8} 150 ${84-B*.4}`:`C132 ${ey+3} 142 ${78-B*.3} 150 ${84-B*.4}`}C186 ${92-B} 226 ${126-B} 242 172C250 192 250 204 240 210L112 212C98 206 94 186 92 166C86 150 72 138 64 127C56 122 ${x+2} ${y+17} ${x} ${y+h*.45}Q${x-3} ${y} ${x} ${y-h*.55}z`;
 const under=`M${x+5} ${y+12}C76 ${y+20} 102 124 130 122C142 150 152 180 206 212L112 214C96 206 92 180 92 166C86 150 72 138 64 127z`;
 const thigh=`M240 158C220 130 182 138 174 168C170 190 192 206 216 209L248 210C260 196 258 174 240 158z`;
 const arm=`M122 138C142 128 162 148 156 172C152 188 140 192 138 206L112 207C112 190 124 182 123 166C122 154 114 150 122 138z`;
 const far=`M92 160C80 172 70 184 74 206L92 207C92 196 100 186 106 176z`;
 const O=(d,f,w=4.6)=>`<path d="${d}" fill="${ink}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" transform="translate(.7 1)"/><path d="${d}" fill="${f}"/>`;
 const toes=(px,py,L,c)=>L.map(([tx,ty])=>`<path d="M${px} ${py}L${tx} ${ty}" stroke="${ink}" stroke-width="12"/>`).join('')+L.map(([tx,ty])=>`<path d="M${px} ${py}L${tx} ${ty}" stroke="${c}" stroke-width="7.5"/>`+(a.pads?`<circle cx="${tx}" cy="${ty}" r="6" fill="${c}" stroke="${ink}" stroke-width="2.2"/>`:'')).join('');
 const L=(d,w=1.8,o=1)=>`<path d="${d}" fill="none" stroke="${ink}" stroke-width="${w}" opacity="${o}"/>`;
 let m='';
 const back=[[150,104,11],[178,116,13],[206,142,12],[168,144,10],[196,172,10],[132,112,7],[222,170,9],[150,128,7],[186,94,6]];
 if(a.blot)m+=back.slice(0,6).map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="${a.blot}" opacity=".8"/>`).join('');
 if(a.patch)m+=[...back,[86,82,8],[70,98,7],[112,104,9]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.72}" transform="rotate(${x*3} ${x} ${y})" fill="${a.patch}" stroke="${a.patchE}" stroke-width="1.6"/>`).join('');
 if(a.isle)m+=(a.small?back.flatMap(([x,y])=>[[x,y,6],[x+14,y+10,4]]):[...back,[84,90,7]].map(([x,y,r])=>[x,y,r*1.2])).map(([x,y,r])=>`<path transform="rotate(35 ${x} ${y})" d="M${x-r*1.4} ${y}q${r*.5}-${r*.9} ${r*1.4}-${r*.5}t${r*1.4}-${r*.1}q-${r*.2} ${r*.9}-${r*1.3} ${r*.8}t-${r*1.5}-${r*.2}" fill="${a.isle}"/>`).join('')+[[140,96],[164,128],[190,132],[212,160],[178,164],[96,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.3" fill="${a.dots}"/>`).join('');
 if(a.spot)m+=back.slice(0,a.few?5:9).map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*(a.few?.6:.95)}" ry="${r*(a.few?.45:.65)}" transform="rotate(35 ${x} ${y})" fill="${a.spot}"/>`).join('');
 if(a.stripe)m+=`<path d="M${x+14} ${y-18}C80 ${ey-r+4} 130 ${ey-4} 152 ${89-B*.4}C186 ${98-B} 224 ${132-B} 238 176" fill="none" stroke="${a.stripe}" stroke-width="6"/>`;
 if(a.wart)m+=[...back,[164,100,0],[192,122,0],[214,152,0],[158,156,0],[182,180,0],[138,126,0],[206,188,0],[76,96,0],[116,112,0],[88,104,0]].slice(0,6+a.wart*4).map(([x,y],i)=>`<circle cx="${x+5}" cy="${y-3}" r="${3+i%3}" fill="${i%2&&a.wc||shade}"/><path d="M${x+2} ${y-3}a4 4 0 0 1 5-4" fill="none" stroke="#fff" stroke-width="1.2" opacity=".45"/>`).join('');
 if(a.mask)m+=`<path d="M${x+8} ${y-4}L${ex-r} ${ey+5}L${ex+r} ${ey+6}L148 ${y+3}Q146 ${y+17} 128 ${y+15}L${ex-4} ${ey+r+7}L${x+8} ${y+1}z" fill="${a.mask}"/>${a.tip<25?`<path d="M${x+8} ${y+6}Q94 ${y+12} 128 ${y+16}" fill="none" stroke="${a.lip}" stroke-width="4"/>`:''}`;
 if(a.line)m+=`<path d="M${x+8} ${y-7}L${ex-r} ${ey+6}M${ex+r} ${ey+6}C150 100 176 126 190 172" fill="none" stroke="${a.lineE}" stroke-width="10"/><path d="M${x+8} ${y-6}L${ex-r} ${ey+8}M${ex+r} ${ey+8}C150 104 174 130 188 174" fill="none" stroke="${a.line}" stroke-width="5.5"/>`;
 const ub=a.under?[[104,150,9],[112,176,9],[134,196,10],[160,200,10],[84,132,7],[152,178,7],[110,200,7]].map(([x,y,r])=>`<path d="M${x-r} ${y}q${r*.4}-${r*1.3} ${r*1.2}-${r*.6}t${r*.8} ${r*.8}t-${r} ${r*.7}t-${r}-${r*.9}" fill="${a.uc}"/>`).join('')+(a.under==='spots'?[[98,166],[124,186],[146,188],[96,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#eef"/>`).join(''):''):'';
 const eye=`<circle cx="${ex}" cy="${ey}" r="${r+5}" fill="${skin}"/><circle cx="${ex}" cy="${ey}" r="${r}" fill="${a.iris}" stroke="${ink}" stroke-width="3"/>${a.p==='ver'?`<ellipse cx="${ex}" cy="${ey}" rx="${r*.24}" ry="${r*.74}" fill="#0e1626"/>`:a.p==='tri'?`<path d="M${ex-r*.6} ${ey-r*.35}q${r*.6} ${r*.25} ${r*1.2} 0q-${r*.1} ${r*.7}-${r*.6} ${r*1.05}q-${r*.5}-${r*.35}-${r*.6}-${r*1.05}z" fill="#0e1626"/>`:`<ellipse cx="${ex}" cy="${ey+1}" rx="${r*.66}" ry="${r*.38}" fill="#0e1626"/>`}<circle cx="${ex-r*.34}" cy="${ey-r*.4}" r="${r*.2}" fill="#fff"/><path d="M${ex-r-3} ${ey-3}A${r+2} ${r+2} 0 0 1 ${ex+r+4} ${ey-2}" fill="none" stroke="${ink}" stroke-width="4.6"/>`;
 const ear=a.ear?`<circle cx="138" cy="${y+(a.mask?4:-6)}" r="${a.ear===2?10:8.500}" fill="${a.mask?mix(a.mask,skin,.35):shade}" stroke="${ink}" stroke-width="1.8"/>`:'';
 const par=a.par?`<ellipse cx="146" cy="93" rx="${a.par==='in'?18:23}" ry="10.500" transform="rotate(${a.par==='in'?16:26} 146 93)" fill="${mix(skin,'#ffffff',.12)}" stroke="${ink}" stroke-width="2"/>${[[136,89],[146,93],[156,99]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="${ink}"/>`).join('')}`:'';
 const sac=!a.sac?'':a.sac[0]==='throat'?`<circle cx="84" cy="${136+a.sac[2]*.35}" r="${a.sac[2]*.95}" fill="${a.sac[1]}" stroke="${ink}" stroke-width="3.2"/><path d="M${68} ${140+a.sac[2]*.2}q-2 12 7 19" fill="none" stroke="#fff" stroke-width="4" opacity=".55"/>`:`<circle cx="124" cy="${y+30}" r="${a.sac[2]*.9}" fill="${a.sac[1]}" stroke="${ink}" stroke-width="3.2"/><path d="M${114} ${y+20}q6-6 13-5" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`;
 const band=a.spot||a.isle||a.mask||a.patch?[186,208,230].map(x=>`<path d="M${x} 136q-8 30 4 76" fill="none" stroke="${a.spot||a.isle||a.patch||a.mask}" stroke-width="7" opacity=".5"/>`).join(''):'';
 return `<svg class="side" viewBox="${bg?'0 0 300 260':'28 28 240 200'}" ${bg?'preserveAspectRatio="xMidYMax slice"':''} aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${bg?`<g class="hab" fill="currentColor" stroke="none">${HAB[s.hab]}</g><ellipse cx="156" cy="234" rx="116" ry="9" fill="currentColor" opacity=".1"/>`:''}<defs><linearGradient id="${n}g" x1="0" y1="0" x2=".25" y2="1"><stop offset=".25" stop-color="${skin}"/><stop offset="1" stop-color="${lite}"/></linearGradient><clipPath id="${n}b"><path d="${body}"/></clipPath><clipPath id="${n}t"><path d="${thigh}"/></clipPath></defs><g transform="${bg?`translate(150 226) scale(${.98*Math.min(1.02,a.k+.06)}) translate(-150 -218)`:''}">
${toes(84,203,[[60,206],[64,214],[80,217]],shade)}${O(far,shade)}<ellipse cx="80" cy="${ey-2}" rx="${r*.8}" ry="${r+3}" fill="${shade}" stroke="${ink}" stroke-width="4"/>
${O(body,`url(#${n}g)`,5.4)}<g clip-path="url(#${n}b)"><path d="${under}" fill="${a.belly}"/>${a.throat?`<ellipse cx="74" cy="126" rx="26" ry="17" transform="rotate(38 74 126)" fill="${a.throat}"/>`:''}${ub}${m}<path d="M240 120q16 60 0 100l-30 0q36-40 30-100" fill="${ink}" opacity=".12"/></g>
${a.sac?.[0]==='cheeks'?'':sac}${par}${ear}${a.sac?.[0]==='cheeks'?sac:''}${L(`M${x+3} ${y+h*.45+3}C${x+26} ${y+14} 92 ${y+20} 124 ${y+8}`,3.2)}${L(`M124 ${y+8}q4-3 4-7`,2.4)}${L(`M${x+12} ${y+20}C84 ${y+30} 100 ${y+28} 114 ${y+22}`,1.4,.5)}<ellipse cx="${x+11}" cy="${y-h*.4-5}" rx="2.6" ry="1.8" fill="${ink}"/>
${a.ear&&!a.mask?L(`M${ex+r+6} ${ey+6}C168 92 206 128 226 160`,2,.6):''}${L('M150 120q10 10 10 24',1.6,.6)}${L('M166 182q4 14 14 22',1.5,.5)}
${toes(196,207,[[166,206],[168,215],[182,219]],lite)}${O(thigh,`url(#${n}g)`)}<g clip-path="url(#${n}t)">${band}</g>${L('M184 200q26 8 56 2',2,.7)}${L('M232 160q-18-14-34-4',1.4,.5)}
${toes(124,204,[[98,205],[102,214],[118,219],[136,216]],lite)}${O(arm,`url(#${n}g)`)}${L('M146 156q2 14-6 24',1.5,.5)}${eye}</g></svg>`}

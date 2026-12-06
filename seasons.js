export const PAL={
winter:{skin:'#86ae8e',bg:'#f3f7fc'},spring:{skin:'#67ab3c',bg:'#e3f4c4'},summer:{skin:'#a2d63f',bg:'#12703a'},autumn:{skin:'#7e9c38',bg:'#ffd34f'},night:{skin:'#8cbf4f',bg:'#262c5c'}};
export const seasonOf=m=>m<3||m===12?'winter':m<6?'spring':m<9?'summer':'autumn';
const reed=(x,h,c,head)=>`<path d="M${x} 400q-4-${h/2} 4-${h}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>${head?`<rect x="${x-5}" y="${400-h-8}" width="18" height="62" rx="9" fill="${head}"/>`:''}`;
const leafs=(a,c)=>a.map(([x,y,r],i)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0-18q16 14 0 36q-16-22 0-36" fill="${c[i%c.length]}"/>`).join('');
const flower=(x,y)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(r=>`<circle r="8" cx="0" cy="-9" transform="rotate(${r})" fill="#fff"/>`).join('')}<circle r="6" fill="#f3c93f"/></g>`;
const S={
winter:`<path d="M0 300q110-90 220-30t180-30v160H0z" fill="#fff"/>`+[[30,60],[90,150],[150,40],[215,110],[290,50],[345,140],[385,70],[55,220],[330,215]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${5+i%3*2}" fill="#bcd4ec"/>`).join(''),
spring:reed(22,250,'#8cc765')+reed(48,180,'#8cc765')+reed(372,230,'#8cc765')+reed(350,160,'#8cc765')+flower(26,138)+flower(58,208)+flower(368,156)+flower(340,225)+flower(392,232),
summer:`<circle cx="318" cy="92" r="52" fill="#ffe27a"/>`+reed(18,300,'#2f9a52','#6b4a24')+reed(54,220,'#2f9a52','#6b4a24')+reed(384,250,'#2f9a52','#6b4a24')+reed(350,190,'#2f9a52','#6b4a24'),
autumn:reed(24,250,'#c98a1e','#8a4a16')+reed(376,220,'#c98a1e','#8a4a16')+leafs([[70,90,30],[130,40,-40],[205,95,70],[275,40,15],[330,110,-60],[60,200,100],[345,200,40]],['#e8641b','#f08a24','#c9481a']),
night:`<circle cx="322" cy="70" r="30" fill="#f4d978"/>`+reed(20,240,'#3a427e','#3a427e')+reed(380,220,'#3a427e','#3a427e')};
export const scene=t=>`<svg class="scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${S[t]}</svg>`;

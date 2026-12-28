// הזר של היום: כל צעד שסומן הוא פרח. משותף לשני המסכים.
const FLOWER={garden:'#d9434f',queen:'#a13a63',sky:'#7a74c9',sea:'#2f97a3',studio:'#f39a3d',challah:'#b5413f',movement:'#ffffff'};
const FEEL={easy:'היה לי קל',ok:'הלך בסדר',stuck:'נתקעתי, צריכה עזרה'};
function zer(list){const k=Math.min(list.length,12),R={small:.62,medium:.76,big:.92},f=k>8?.66:k>5?.78:1,half=Math.min(50,13*(k-1));let stems='',heads='',green='';
  const at=(a,l)=>[150+Math.sin(a*Math.PI/180)*l,236-Math.cos(a*Math.PI/180)*l];
  for(const [a,l,c] of [[-58,122,'#4d7a67'],[58,122,'#4d7a67'],[-40,150,'#73aa94'],[40,150,'#73aa94'],[-22,168,'#4d7a67'],[22,168,'#4d7a67'],[0,150,'#73aa94']]){const [x,y]=at(a,l);
    green+=`<path d="M150 230L${x} ${y}" stroke="#17463a" stroke-width="2.5"/><g transform="translate(${x} ${y}) rotate(${a})" fill="${c}" stroke="#17463a" stroke-width="2"><path d="M0-30C13-16 11 4 0 14-11 4-13-16 0-30Z"/><path d="M0 34C4 16 16 8 26 8 24 24 12 32 0 34ZM0 34C-4 16-16 8-26 8-24 24-12 32 0 34Z"/></g>`}
  list.slice(0,k).forEach((x,i)=>{const a=k===1?0:-half+2*half*i/(k-1),[X,Y]=at(a,k===1?128:i%2?108:148),s=(R[x.size]||.62)*f;
    stems+=`<path d="M${X} ${Y}L150 230" stroke="#17463a" stroke-width="3.5"/>`;
    heads+=`<g transform="translate(${X} ${Y}) scale(${s}) rotate(${i*17})">${[0,60,120,180,240,300].map(d=>`<ellipse cy="-30" rx="18" ry="27" transform="rotate(${d})" fill="${FLOWER[x.art]||'#f08a90'}" stroke="#17463a" stroke-width="3.5"/>`).join('')}<circle r="15" fill="#f7c04a" stroke="#17463a" stroke-width="3.5"/></g>`});
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 28 300 272');s.setAttribute('class','zer');s.setAttribute('aria-hidden','true');
  s.innerHTML=green+stems+heads+'<path d="M84 176C108 196 130 186 150 200 170 186 192 196 216 176L172 246 188 292C164 284 136 284 112 292L128 246Z" fill="#ffc9cd" stroke="#17463a" stroke-width="3" stroke-linejoin="round"/><path d="M150 200L150 244M112 190L138 242M188 190L162 242" stroke="#f08a90" stroke-width="2.5" fill="none"/><g fill="#d9434f" stroke="#17463a" stroke-width="2.5" stroke-linejoin="round"><path d="M148 250L130 284 144 280 152 252ZM152 250L172 282 158 280 148 252Z"/><path d="M150 246C132 226 110 232 114 247 118 262 138 258 150 246ZM150 246C168 226 190 232 186 247 182 262 162 258 150 246Z"/><circle cx="150" cy="246" r="7"/></g>';return s}

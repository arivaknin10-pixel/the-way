// מד ההתקדמות: הציור מתחיל כגזה ונצבע מלמטה למעלה עם כל צעד. המד לא יורד בגלל זמן שעבר.
// המשפטים בקול של ארי. לשנות כאן.
const STAGES=[[1,'נבט','התחלת. זה החלק הכי אמיץ, בייב.'],[3,'עלה ראשון','שלושה צעדים. זה כבר לא רק רעיון, זו דרך.'],[7,'ניצן','משהו עומד להיפתח כאן. אני רואה את זה.'],
 [14,'פרח','תסתכלי כמה רחוק הגעת, קורל.'],[25,'זר','צעד אחרי צעד, ותראי מה בנית. אני כל כך גאה בך.'],[40,'גן','יש לך כאן גן שלם. את גידלת אותו.']];
const START='הציור הזה מחכה לצבע שלך. כל צעד צובע עוד קצת.';
function stage(b){let i=STAGES.findIndex(s=>b<s[0]);if(i<0)i=STAGES.length;const from=i?STAGES[i-1][0]:0,to=STAGES[i]?.[0];const part=to?(b-from)/(to-from):0;
  return{i,part,name:i?STAGES[i-1][1]:'',words:i?STAGES[i-1][2]:START,left:to?to-b:0,next:STAGES[i]?.[1],p:(i+part)/STAGES.length}}
const steps=n=>n===1?'צעד אחד':n+' צעדים';
function toNext(b){const s=stage(b);return (b?steps(b)+'. ':'')+(s.next?`עוד ${steps(s.left)} עד "${s.next}"`:'הגן מלא, וממשיך לגדול')}
function meter(b,color){const s=stage(b),X=[264,216,168,120,72,24],Y=[40,30,42,28,40,26];
  const g=X.map((x,i)=>{const on=i<s.i,now=i===s.i,k=.32+i*.025;
    return `<g transform="translate(${x} ${Y[i]})"><path d="M0 0V${62-Y[i]}" stroke="currentColor" stroke-width="2.5"/>${on?`<g transform="scale(${k})">${[0,60,120,180,240,300].map(d=>`<ellipse cy="-30" rx="18" ry="27" transform="rotate(${d})" fill="${color}" stroke="#17463a" stroke-width="5"/>`).join('')}<circle r="16" fill="#f7c04a" stroke="#17463a" stroke-width="5"/></g>`
      :`<path d="M0-13C9-5 9 5 0 9-9 5-9-5 0-13Z" fill="#fff" fill-opacity="${now?.9:.35}" stroke="currentColor" stroke-width="2.5"/>${now&&s.part?`<path d="M0-13C9-5 9 5 0 9-9 5-9-5 0-13Z" fill="${color}" transform="translate(0 9) scale(${.35+s.part*.6}) translate(0 -9)"/>`:''}`}</g>`}).join('');
  const m=document.createElementNS('http://www.w3.org/2000/svg','svg');m.setAttribute('viewBox','0 0 288 80');m.setAttribute('class','meter');m.setAttribute('role','img');m.setAttribute('aria-label',`${s.i} שלבים מתוך ${STAGES.length}. ${toNext(b)}`);
  m.innerHTML=`<path d="M6 70C60 56 110 72 160 62S250 58 282 66" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>`+g;return m}
// הסטאטוס: משיכת מכחול שמתארכת מימין לשמאל. from = איפה המכחול היה לפני ה-V
const PAINT={...FLOWER,movement:'#f0705f'},TAU='M10 15C44 7 92 11 134 9S188 8 194 15C191 20 196 24 187 28 142 31 92 27 52 30 32 31 12 29 7 25 3 21 5 18 10 15Z';
const status=b=>b?'נצבע: '+stage(b).name:'מחכה לצבע שלך';
let pid=0;
function paint(b,art,from){const p=stage(b).p,c=PAINT[art]||'#f08a90',id='pt'+(++pid),at=q=>-(q*182)+'px';
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 -30 214 66');s.setAttribute('class','paint');s.setAttribute('aria-hidden','true');
  s.innerHTML=`<defs><clipPath id="${id}"><path d="${TAU}"/></clipPath></defs><path d="${TAU}" fill="#fffaf2" fill-opacity=".72" stroke="currentColor" stroke-width="2" stroke-dasharray="${b?'0':'5 5'}"/><g clip-path="url(#${id})"><path class="mv" d="M194 0H410V40H192L198 30 191 24 197 16 190 9Z" fill="${c}"/></g>${b?`<path d="${TAU}" fill="none" stroke="currentColor" stroke-width="2"/>`:''}
  <g class="mv"><g transform="translate(193 19) rotate(38)"><path d="M0 2C-8-5-7-14-3-19H4C8-14 7-5 0 2Z" fill="${c}" stroke="#17463a" stroke-width="2"/><path d="M-4-19H5V-27H-4Z" fill="#f7c04a" stroke="#17463a" stroke-width="2"/><path d="M-3-27H4L2-52C1-55-1-55-1-52Z" fill="#fff6ee" stroke="#17463a" stroke-width="2"/></g></g>`;
  s.style.setProperty('--x',at(from==null?p:from));if(from!=null)requestAnimationFrame(()=>requestAnimationFrame(()=>s.style.setProperty('--x',at(p))));return s}
function drop(b,art){const p=stage(b).p,id='dr'+(++pid),s=document.createElementNS('http://www.w3.org/2000/svg','svg'),d='M15 2C22 12 27 18 27 25A12 12 0 013 25C3 18 8 12 15 2Z';s.setAttribute('viewBox','0 0 30 40');s.setAttribute('class','drop');s.setAttribute('aria-hidden','true');
  s.innerHTML=`<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#fffaf2"/><rect clip-path="url(#${id})" x="0" width="30" height="40" y="${b?37-Math.max(.16,p)*35:40}" fill="${PAINT[art]}"/><path d="${d}" fill="none" stroke="#17463a" stroke-width="2.5"/>`;return s}

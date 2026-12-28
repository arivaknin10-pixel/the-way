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

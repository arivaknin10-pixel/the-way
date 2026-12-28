// מד אחד לכל חלום: תחנות בדרך למטרה. תחנה מתמלאת לפי הצעדים שלה, ונסגרת רק כשקורל אומרת "הגעתי" וארי מאשר.
function where(d){const s=d.stations||[],i=s.findIndex(t=>!t.reached),at=i<0?s.length:i,t=s[at];return{n:s.length,at,t,part:t&&t.total?Math.round(t.done/t.total*100):0}}
function whereText(d){const w=where(d);return !w.n?'':w.t?`תחנה ${w.at+1} מתוך ${w.n}: ${w.t.title}`:'הגעת למטרה'}
function bar(d){const w=where(d),b=document.createElement('span');b.className='bar';b.setAttribute('role','img');b.setAttribute('aria-label',whereText(d));
  for(let i=0;i<w.n;i++){const s=document.createElement('i');s.style.setProperty('--f',(i<w.at?100:i===w.at?w.part:0)+'%');b.append(s)}return b}

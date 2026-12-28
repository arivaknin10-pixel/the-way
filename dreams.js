// משותף לשני המסכים. מד אחד לכל חלום: תחנה מתמלאת לפי הצעדים שלה, ונסגרת רק כשקורל אומרת "הגעתי" וארי מאשר.
const FEEL={easy:'היה לי קל',ok:'הלך בסדר',stuck:'נתקעתי, צריכה עזרה'};
function where(d){const s=d.stations||[],i=s.findIndex(t=>!t.reached),at=i<0?s.length:i,t=s[at];return{n:s.length,at,t,part:t&&t.total?Math.round(t.done/t.total*100):0}}
function whereText(d){const w=where(d);return !w.n?'':w.t?`תחנה ${w.at+1} מתוך ${w.n}: ${w.t.title}`:'הגעת למטרה'}
function bar(d){const w=where(d),b=document.createElement('span');b.className='bar';b.setAttribute('role','img');b.setAttribute('aria-label',whereText(d));
  for(let i=0;i<w.n;i++){const s=document.createElement('i');s.style.setProperty('--f',(i<w.at?100:i===w.at?w.part:0)+'%');b.append(s)}return b}
// שעות וימים. שעה נשמרת כדקות מתחילת היום.
const hm=m=>Math.floor(m/60)%24+':'+String(m%60).padStart(2,'0'),toMin=v=>{const [a,b]=v.split(':').map(Number);return a*60+b},toVal=m=>hm(m).padStart(5,'0');
const addDay=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10),dow=d=>new Date(d+'T00:00:00Z').getUTCDay();
const heDay=(d,o)=>new Date(d+'T12:00:00Z').toLocaleDateString('he-IL',{timeZone:'UTC',...o});
const occurs=(e,d)=>!(e.step_id&&dow(d)===6)&&(e.day===d||(d>e.day&&(e.repeat==='day'||(e.repeat==='week'&&dow(e.day)===dow(d)))));
// הקלטות ותמונות מגיעות ממסד הנתונים רק עם המפתח, ומתנגנות מתוך הדף
const mediaCache={},player=new Audio();let playing=null;
const toBlob=d=>{const [h,b]=d.split(',');const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:h.slice(5).split(';')[0]}))};
const mediaUrl=m=>mediaCache[m.id]??=(m.data?Promise.resolve(m.data):rpc('way_media',{p_id:m.id})).then(toBlob).catch(e=>{delete mediaCache[m.id];throw e});
function playBtn(m,label,cls){const b=document.createElement('button'),t=document.createElement('span');b.type='button';b.className=cls||'play';t.textContent=`${label}${m.secs?', '+hm(m.secs):''}`;b.append(t);b.setAttribute('aria-pressed','false');
  b.onclick=async()=>{const was=playing;if(was){player.pause();was.setAttribute('aria-pressed','false');playing=null}if(was===b)return;playing=b;b.setAttribute('aria-pressed','true');
    try{player.src=await mediaUrl(m);await player.play()}catch{b.setAttribute('aria-pressed','false');playing=null;say('ההקלטה לא נפתחה. בדקו את החיבור ונסו שוב.')}};return b}
player.onended=()=>{playing?.setAttribute('aria-pressed','false');playing=null};
function photo(m){const i=document.createElement('img');i.className='shot';i.alt='תמונה שקורל הוסיפה';mediaUrl(m).then(u=>i.src=u,()=>i.alt='התמונה לא נטענה');return i}
const mediaList=l=>(l||[]).map(m=>m.kind==='audio'?playBtn(m,'לשמוע הקלטה'):photo(m));
// הקלטה: עד שתי דקות
let rec=null;
async function record(onTick,onDone){const st=await navigator.mediaDevices.getUserMedia({audio:true}),ty=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  const r=new MediaRecorder(st,{...(ty?{mimeType:ty}:{}),audioBitsPerSecond:32000}),parts=[],t0=Date.now();let drop=false;r.ondataavailable=e=>parts.push(e.data);
  const secs=()=>Math.min(120,Math.round((Date.now()-t0)/1000)),iv=setInterval(()=>{onTick(secs());if(Date.now()-t0>=12e4)r.stop()},250),len={s:0};
  r.onstop=()=>{len.s=secs();clearInterval(iv);st.getTracks().forEach(t=>t.stop());rec=null;if(drop)return;const f=new FileReader();f.onload=()=>onDone({kind:'audio',secs:Math.max(1,len.s),data:f.result.replace(/^data:([^;,]+)[^,]*,/,'data:$1;base64,')});f.readAsDataURL(new Blob(parts,{type:r.mimeType}))};
  r.start();rec={stop:()=>r.state!=='inactive'&&r.stop(),drop:()=>{drop=true;if(r.state!=='inactive')r.stop()}};return rec}

const API='https://ntpuwrinqpvjusgzuvet.supabase.co/rest/v1/rpc/',PUB='sb_publishable_AMJ6_cIptJnOWLu88b0RrQ_ZI8bIA1j';
const $=i=>document.getElementById(i),H=new URLSearchParams(location.hash.slice(1)),PREVIEW=H.get('v');
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
if(H.get('k'))store.set('way-key',H.get('k'));
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
if(H.get('k')&&!IOS&&store.get('way-key')===H.get('k'))history.replaceState(null,'',location.pathname);
const KEY=PREVIEW||H.get('k')||store.get('way-key');
async function rpc(f,b={}){const r=await fetch(API+f,{method:'POST',headers:{apikey:PUB,'content-type':'application/json'},body:JSON.stringify({p_key:KEY,...b})});
  if(!r.ok){const e=new Error('rpc');e.denied=r.status===401||r.status===403||(await r.text()).includes('no access');throw e}
  const t=await r.text();return t?JSON.parse(t):null}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const NS='http://www.w3.org/2000/svg';
const svg=(c,vb,inner)=>{const s=document.createElementNS(NS,'svg');if(c)s.setAttribute('class',c);s.setAttribute('viewBox',vb);s.setAttribute('aria-hidden','true');s.innerHTML=inner;return s};
const seg=d=>{const s=svg('seg','0 0 96 100',`<path d="M48 0C48 22 ${d} 22 ${d} 50S48 78 48 100"/>`);s.setAttribute('preserveAspectRatio','none');return s};
const SIZE={small:42,medium:56,big:72},WHEN={day:'היום',week:'השבוע',month:'החודש'};
const petals=c=>[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="22" rx="16" ry="24" transform="rotate(${a} 50 50)" fill="${c}" stroke="#17463a" stroke-width="2.5"/>`).join('');
let data,n=0,hard=false;
function say(t){$('msg').textContent=t;$('msg').hidden=!t;if(t){clearTimeout(say.t);say.t=setTimeout(()=>say(''),6000)}}
function garden(){const d=data.steps.filter(s=>s.done).length;document.querySelectorAll('.sf').forEach((f,i)=>f.classList.toggle('on',i<d))}
function step(x){
  const li=el('li'),id='s'+(++n),left=n%2,dream=data.dreams.find(d=>d.id===x.dream)||{title:''};li.className=(left?'l':'r')+(x.done?' done':'');
  const stone=el('span','stone');stone.style.setProperty('--s',(SIZE[x.size]||42)+'px');
  const box=el('input');box.type='checkbox';box.id=id;box.checked=x.done;box.disabled=!!PREVIEW;
  stone.append(box,svg('','0 0 100 100',`<path class="rock" d="M50 4C78 2 97 22 96 50S76 97 48 96 3 76 4 48 24 6 50 4Z"/><g class="bloom">${petals(FLOWER[dream.art]||'#f08a90')}<circle cx="50" cy="50" r="13" fill="#f7c04a" stroke="#17463a" stroke-width="2.5"/></g>`));
  const lab=el('label','t',x.title);lab.htmlFor=id;
  const cheer=el('span','cheer',x.done?x.cheer:'');cheer.setAttribute('aria-live','polite');
  const said=el('p','said'),rep=el('p','ari rep',x.reply);rep.hidden=!x.reply;
  const tell=el('button','tell');tell.type='button';tell.hidden=!!PREVIEW;
  const told=()=>{said.textContent=[x.note,FEEL[x.feel]].filter(Boolean).join('\n');said.hidden=!said.textContent;tell.textContent=said.textContent?'לשנות את מה שכתבתי':'לכתוב מה עשיתי'};told();
  const note=el('div','note');note.hidden=true;const ta=el('textarea');ta.maxLength=2000;ta.id=id+'n';
  const ask=el('label','ask',x.ask||'מה בדיוק עשית?');ask.htmlFor=ta.id;const eg=el('p','eg','למשל: '+(x.example||'עשיתי חצי, עצרתי באמצע, ועכשיו חסר לי רעיון להמשך.'));
  let feel='';const feels=el('div','feels');feels.setAttribute('role','group');feels.setAttribute('aria-label','איך הלך?');const mark=()=>[...feels.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===feel));
  for(const f in FEEL){const b=el('button','',FEEL[f]);b.type='button';b.dataset.f=f;b.onclick=()=>{feel=feel===f?'':f;mark()};feels.append(b)}
  const later=el('button','tell','לא עכשיו');later.type='button';
  const send=el('button','send','לשמור');send.type='button';note.append(ask,eg,ta,feels,el('small','','ארי קורא את זה, כדי לדעת איך לעזור בצעד הבא.'),send,later);
  li.append(seg(left?36:60),stone,lab,el('span','of',dream.title));if(x.why)li.append(el('span','why',x.why));li.append(cheer,said,rep,tell,note);
  box.onchange=async()=>{const on=box.checked;x.done=on;const show=()=>{li.classList.toggle('done',x.done);cheer.textContent=x.done?x.cheer:'';garden()};show();box.disabled=true;
    try{await rpc('coral_check',{p_step:x.id,p_on:on})}catch{x.done=box.checked=!on;show();say('לא נשמר. בדקי את החיבור ונסי שוב.')}box.disabled=false;x.done_today=x.done;if(x.done===on)bump();bouquet();if(x.done&&on&&!said.textContent)tell.onclick()};
  const open=o=>{note.hidden=!o;tell.hidden=o};
  tell.onclick=()=>{ta.value=x.note;feel=x.feel;mark();open(true);ta.focus({preventScroll:true});note.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};later.onclick=()=>{open(false);tell.focus()};
  send.onclick=async()=>{const v=ta.value.trim();send.disabled=true;try{await rpc('coral_note',{p_step:x.id,p_body:v,p_feel:feel});x.note=v;x.feel=feel;told();bouquet();open(false);tell.focus()}
    catch{say('לא נשמר. מה שכתבת עדיין כאן, נסי שוב.')}send.disabled=false};
  return li}
function bouquet(){const l=data.steps.filter(s=>s.done&&s.done_today);$('did').hidden=!l.length;if(!l.length)return;
  $('zer').replaceChildren(zer(l.map(s=>({size:s.size,art:data.dreams.find(d=>d.id===s.dream)?.art}))));
  $('didL').replaceChildren(...l.map(s=>{const li=el('li');li.append(el('b','',s.title));if(s.note)li.append(el('q','',s.note));if(s.feel)li.append(el('span','',FEEL[s.feel]));return li}))}
function path(){$('way').replaceChildren();const main=data.steps.filter(s=>!s.tiny);
  if(!data.saturday)for(const h of ['day','week','month']){const l=main.filter(s=>s.horizon===h);if(!l.length)continue;
    const w=el('li','when');w.append(seg(48),el('h2','',WHEN[h]));$('way').append(w);l.forEach(s=>$('way').append(step(s)))}
  const tiny=data.steps.filter(s=>s.tiny);$('tiny').replaceChildren();if(tiny.length)$('tiny').append(step(tiny[new Date(data.today).getDate()%tiny.length]));bouquet()}
function render(){const v=data.verse;$('verse').hidden=!v;
  if(v){$('vb').textContent=v.body;$('vs').textContent=v.source;$('vw').textContent=v.words}
  path();
  replies();week();
  gates();gallery();garden();mode();if(view==='room')room()}
const arts={};
async function art(name,imgs){try{arts[name]??=rpc('way_art',{p_name:name});const v=await arts[name];if(v&&v.startsWith('data:image/'))imgs.forEach(i=>i.src=v)}catch{delete arts[name]}}
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);art(e.target.dataset.art,[...e.target.querySelectorAll('img')])}}),{rootMargin:'500px'});
let uid=0;
function sky(a){const t=document.getElementById('bg-'+a);if(!t)return null;const f=t.content.cloneNode(true).querySelector('svg'),u='u'+(++uid);f.innerHTML=f.innerHTML.replace(/ id="([^"]+)"/g,' id="'+u+'$1"').replace(/url\(#/g,'url(#'+u).replace(/href="#/g,'href="#'+u);return f}
function portrait(d,small){const w=el('div','portrait');w.dataset.art=d.art+(small?'-s':'');const i=el('img');i.alt='';w.append(i);seen.observe(w);return w}
const ink=d=>document.getElementById('bg-'+d.art)?.dataset.ink||'#17463a';
const open=d=>data.steps.filter(x=>x.dream===d.id&&!x.tiny);
function gates(){$('gates').replaceChildren(...data.dreams.filter(d=>d.art).map(d=>{const b=el('button','gate'),a=el('span','arch');b.type='button';a.append(sky(d.art),portrait(d,true));const left=open(d).filter(x=>!x.done).length;
  b.append(a,el('b','',d.title),el('small','',left?(left===1?'צעד אחד מחכה':left+' צעדים מחכים'):d.stations.length?whereText(d):d.answered?'התחנות בדרך':'לספר מה המטרה'));b.onclick=()=>go('room',d.id);return b}))}
function gallery(){$('sum').textContent='לאן את הולכת, ואיפה את עכשיו';
  $('worlds').replaceChildren(...data.dreams.map((d,i)=>{if(!d.art){const s=el('section','later');s.append(el('h2','',d.title),el('p','',d.sub));return s}
    const s=el('button','band'+(i%2?' flip':''));s.type='button';s.dataset.a=d.art;s.style.color=ink(d);const t=el('span','txt');t.append(el('b','',d.title),el('span','nx',d.aim||d.sub),...(d.stations.length?[bar(d),el('span','nx',whereText(d))]:[el('span','stg',d.answered?'התחנות בדרך אלייך':'לספר מה המטרה')]));s.append(sky(d.art),portrait(d),t);s.onclick=()=>go('room',d.id);return s}));mirror()}
const dateHe=x=>new Date(x+'T12:00').toLocaleDateString('he-IL',{day:'numeric',month:'long'});
function roomStatus(d){const w=where(d),L=[];if(d.aim)L.push(el('p','lab','המטרה שלי'),el('h2','',d.aim));
  if(w.n){L.push(bar(d),el('p','lab',whereText(d)));if(d.metric_now)L.push(el('p','',d.metric_now+' '+d.metric_label));const ol=el('ol','st');
    d.stations.forEach((t,i)=>{const li=el('li',t.reached?'ok':i===w.at?'now':'');li.append(el('b','',t.title));if(t.reached)li.append(el('span','','הגעת לכאן'));else if(t.note)li.append(el('span','',t.note));
      if(i===w.at){li.setAttribute('aria-current','step');if(t.claimed)li.append(el('span','','אמרת שהגעת. ארי רואה את זה.'));
        if(!PREVIEW){const b=el('button','tell',t.claimed?'עוד לא, טעיתי':'הגעתי לתחנה הזאת');b.type='button';b.onclick=async()=>{b.disabled=true;const on=!t.claimed;try{await rpc('coral_claim',{p_station:t.id,p_on:on});t.claimed=on;roomStatus(d);if(on)say('כל הכבוד, קורל. אני מסתכל על זה.')}catch{say('לא נשלח. בדקי את החיבור ונסי שוב.');b.disabled=false}};li.append(b)}}
      ol.append(li)});L.push(ol)}
  else if(d.answered)L.push(el('p','ari','קראתי מה כתבת. אני בונה לך את התחנות.'));
  $('roomMeter').replaceChildren(...L);$('roomMeter').hidden=!L.length}
const GOAL=[['want','מה את רוצה שיקרה?','למשל: שיהיה לי ספר גמור ביד.'],['why','למה זה חשוב לך?','למשל: כדי שאישה אחת תקרא ותרגיש שהיא לא לבד.'],['know','איך תדעי שהגעת?','למשל: כשמישהי שאני לא מכירה תקרא אותו.']];
function roomGoal(d,openIt){const g=$('roomGoal'),has=GOAL.some(q=>d[q[0]]);
  if(!openIt&&(d.answered||d.stations.length)){const L=[];if(d.why)L.push(el('p','lab','למה זה חשוב לי'),el('q','',d.why));
    if(!PREVIEW){const b=el('button','tell',has?'לשנות את מה שכתבתי על החלום':'לספר למה החלום הזה חשוב לי');b.type='button';b.onclick=()=>{roomGoal(d,true);g.querySelector('textarea').focus()};L.push(b)}g.replaceChildren(...L);g.hidden=!L.length;return}
  if(PREVIEW){g.replaceChildren(el('p','','כאן קורל עונה על שלוש שאלות: מה היא רוצה, למה, ואיך תדע שהגיעה.'));g.hidden=false;return}
  const T={},L=[el('h2','','לאן את רוצה להגיע?')];for(const [k,q,eg] of GOAL){const id='g'+k,l=el('label','ask',q),t=el('textarea','keep');l.htmlFor=id;t.id=id;t.maxLength=1000;t.value=t.dataset.was=d[k];T[k]=t;L.push(l,el('p','eg',eg),t)}
  const s=el('button','send','לשמור');s.type='button';s.onclick=async()=>{if(!T.want.value.trim()){say('כתבי לפחות מה את רוצה שיקרה.');T.want.focus();return}s.disabled=true;
    try{await rpc('coral_dream',{p_dream:d.id,p_want:T.want.value,p_why:T.why.value,p_know:T.know.value});for(const k in T)d[k]=T[k].value.trim();d.answered=true;roomGoal(d);roomStatus(d);gates();gallery();say('שמרתי. ארי יקרא, ויחד תבנו את הדרך.')}catch{say('לא נשמר. מה שכתבת עדיין כאן, נסי שוב.')}s.disabled=false};
  L.push(el('small','','ארי קורא את זה, ויחד תבנו את התחנות.'),s);g.hidden=false;g.replaceChildren(...L)}
// מה שארי ענה לה בימים האחרונים
function replies(){const l=data.replies.slice(0,3);$('rep').hidden=!l.length;$('repL').replaceChildren(...l.map(r=>{const li=el('li');li.append(el('span','','על "'+r.title+'"'),el('p','ari',r.reply));return li}))}
// שאלה אחת בשבוע, והמילים שלה לאורך זמן
function week(){const w=data.week;$('weekQ').textContent=w.question;const show=()=>{$('weekA').textContent=w.answer;$('weekA').hidden=!w.answer;$('weekF').hidden=!!w.answer||!!PREVIEW;$('weekE').hidden=!w.answer||!!PREVIEW};
  const t=$('weekT');t.value=t.dataset.was=w.answer;show();$('weekE').onclick=()=>{$('weekF').hidden=false;$('weekE').hidden=$('weekA').hidden=true;t.focus()};
  $('weekS').onclick=async()=>{const v=t.value.trim();if(!v&&!w.answer){t.focus();return}$('weekS').disabled=true;try{await rpc('coral_reflect',{p_body:v});w.answer=v;t.dataset.was=t.value=v;const f=await rpc('coral_home');data.mirror=f.mirror;show();mirror();say(v?'נשמר. תוכלי לקרוא את זה גם בעוד חודש.':'נמחק.')}catch{say('לא נשמר. מה שכתבת עדיין כאן, נסי שוב.')}$('weekS').disabled=false}}
function mirror(){const l=data.mirror;$('mir').hidden=!l.length;$('mirL').replaceChildren(...l.map(r=>{const li=el('li');li.append(el('span','',dateHe(r.week)+'. '+r.question),el('q','',r.body));return li}))}
function roomWish(d,l){$('roomNone').hidden=l.length>0;$('wish').hidden=!!PREVIEW||d.wished||data.saturday;$('wishT').textContent=data.saturday?'היום נחים. הצעדים יחכו לך במוצאי שבת.':d.wished?'אמרת לי שבא לך להתקדם כאן. אני מכין לך צעד.':'עוד אין כאן צעד פתוח. בא לך להתקדם בחלום הזה? תגידי לי, ואכין לך את הצעד הראשון.';
  $('wish').onclick=async()=>{$('wish').disabled=true;try{await rpc('coral_wish',{p_dream:d.id});d.wished=true;roomWish(d,l)}catch{say('לא נשלח. בדקי את החיבור ונסי שוב.')}$('wish').disabled=false}}
function room(){const d=data.dreams.find(x=>x.id===roomId);if(!d)return go('dreams');const h=$('roomHead');h.style.color=ink(d);
  h.replaceChildren(sky(d.art),portrait(d),el('h1','',d.title),el('p','sub',d.sub));
  roomStatus(d);roomGoal(d);
  const l=data.saturday?[]:open(d);$('roomWay').replaceChildren();for(const k of ['day','week','month']){const g=l.filter(x=>x.horizon===k);if(!g.length)continue;const w=el('li','when');w.append(seg(48),el('h2','',WHEN[k]));$('roomWay').append(w);g.forEach(x=>$('roomWay').append(step(x)))}
  roomWish(d,l);
  const p=data.past.filter(x=>x.dream===d.id);$('past').hidden=!p.length;$('pastL').replaceChildren(...p.slice(0,20).map(x=>{const li=el('li');li.append(el('b','',x.title),el('span','',dateHe(x.day)));if(x.note)li.append(el('q','',x.note));if(x.reply)li.append(el('p','ari',x.reply));return li}))}
// אחרי V המד מתעדכן במקום, בלי לסגור לה את תיבת הכתיבה
async function bump(){try{data.dreams=(await rpc('coral_home')).dreams}catch{return}gates();gallery();const d=data.dreams.find(y=>y.id===roomId);if(view==='room'&&d)roomStatus(d)}
let view='today',roomId=null;
function show(v,id){view=v;roomId=id||null;$('today').hidden=v!=='today';$('dreams').hidden=v!=='dreams';$('room').hidden=v!=='room';$('tT').setAttribute('aria-pressed',v==='today');$('tD').setAttribute('aria-pressed',v!=='today');
  if(v==='today')path();if(v==='room')room();scrollTo(0,0)}
function go(v,id){history.pushState({v,id},'');show(v,id)}
addEventListener('popstate',e=>show(e.state?.v||'today',e.state?.id));
function mode(){document.body.classList.toggle('low',hard);['word','gatesW','way'].forEach(i=>$(i).hidden=hard);$('week').hidden=hard||data.saturday;
  if(hard){$('none').hidden=$('rest').hidden=true}else{$('rest').hidden=!data.saturday;$('none').hidden=data.saturday||data.steps.some(s=>!s.tiny)}
  $('easy').hidden=!hard;$('hi').replaceChildren(...(hard?['אני איתך,',el('br'),'בייב']:[data.saturday?'שבת שלום,':hello(),el('br'),'בייב']))}
const hello=()=>{const h=new Date().getHours();return h<5||h>=18?'ערב טוב,':h<12?'בוקר טוב,':'היי,'};
// היום הקשה נשאר רק בטלפון שלה. לא נשלח לשום מקום.
$('hard').onclick=()=>{hard=true;store.set('way-hard',data.today);mode();scrollTo(0,0);$('easy').focus({preventScroll:true})};
$('back').onclick=()=>{hard=false;store.set('way-hard','');mode();scrollTo(0,0);$('hard').focus({preventScroll:true})};
$('tT').onclick=()=>go('today');$('tD').onclick=()=>go('dreams');$('all').onclick=()=>go('dreams');
async function load(first){try{data=await rpc('coral_home');hard=store.get('way-hard')===data.today;$('gate').hidden=true;$('app').hidden=false;render();if(first)art('garden',[$('hero')])}
  catch(e){if(first||e.denied){$('gate').hidden=false;$('app').hidden=true;$('gateT').textContent=e.denied?'הקישור הזה לא נפתח':'אין חיבור כרגע';$('gateP').textContent=e.denied?'פתחי את הקישור המלא שארי שלח לך.':'בדקי את האינטרנט ונסי שוב.';$('retry').hidden=e.denied}}}
$('retry').onclick=()=>load(true);
const writing=()=>[...document.querySelectorAll('.note')].some(x=>!x.hidden)||[...document.querySelectorAll('.keep')].some(t=>t.value!==(t.dataset.was||'')),mine=document.querySelector('script[src^="app.js"]')?.getAttribute('src');
async function fresh(){try{const t=await(await fetch(location.pathname,{cache:'no-store'})).text(),v=t.match(/app\.js\?[0-9a-f]+/)?.[0];if(v&&mine&&v!==mine&&!writing()&&store.get('way-ver')!==v){store.set('way-ver',v);location.reload();return true}}catch{}return false}
document.addEventListener('visibilitychange',async()=>{if(document.hidden||!data||writing())return;if(!await fresh()&&!writing())load()});
if(!IOS&&!PREVIEW){const l=el('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}
if(PREVIEW)say('תצוגה בלבד: ככה היא רואה את זה.');
if(KEY)load(true);else{$('gate').hidden=false}

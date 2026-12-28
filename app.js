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
  const said=el('p','said');
  const tell=el('button','tell');tell.type='button';tell.hidden=!!PREVIEW;
  const told=()=>{said.textContent=[x.note,FEEL[x.feel]].filter(Boolean).join('\n');said.hidden=!said.textContent;tell.textContent=said.textContent?'לשנות את מה שכתבתי':'לכתוב מה עשיתי'};told();
  const note=el('div','note');note.hidden=true;const ta=el('textarea');ta.maxLength=2000;ta.id=id+'n';
  const ask=el('label','ask',x.ask||'מה בדיוק עשית?');ask.htmlFor=ta.id;const eg=el('p','eg','למשל: '+(x.example||'עשיתי חצי, עצרתי באמצע, ועכשיו חסר לי רעיון להמשך.'));
  let feel='';const feels=el('div','feels');feels.setAttribute('role','group');feels.setAttribute('aria-label','איך הלך?');const mark=()=>[...feels.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===feel));
  for(const f in FEEL){const b=el('button','',FEEL[f]);b.type='button';b.dataset.f=f;b.onclick=()=>{feel=feel===f?'':f;mark()};feels.append(b)}
  const later=el('button','tell','לא עכשיו');later.type='button';
  const send=el('button','send','לשמור');send.type='button';note.append(ask,eg,ta,feels,el('small','','ארי קורא את זה, כדי לדעת איך לעזור בצעד הבא.'),send,later);
  li.append(seg(left?36:60),stone,lab,el('span','of',dream.title));if(x.why)li.append(el('span','why',x.why));li.append(cheer,said,tell,note);
  box.onchange=async()=>{const on=box.checked;x.done=on;const show=()=>{li.classList.toggle('done',x.done);cheer.textContent=x.done?x.cheer:'';garden()};show();box.disabled=true;
    try{await rpc('coral_check',{p_step:x.id,p_on:on})}catch{x.done=box.checked=!on;show();say('לא נשמר. בדקי את החיבור ונסי שוב.')}box.disabled=false;x.done_today=x.done;bouquet();if(x.done&&on&&!said.textContent)tell.onclick()};
  const open=o=>{note.hidden=!o;tell.hidden=o};
  tell.onclick=()=>{ta.value=x.note;feel=x.feel;mark();open(true);ta.focus({preventScroll:true});note.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};later.onclick=()=>{open(false);tell.focus()};
  send.onclick=async()=>{const v=ta.value.trim();send.disabled=true;try{await rpc('coral_note',{p_step:x.id,p_body:v,p_feel:feel});x.note=v;x.feel=feel;told();bouquet();open(false);tell.focus()}
    catch{say('לא נשמר. מה שכתבת עדיין כאן, נסי שוב.')}send.disabled=false};
  return li}
function bouquet(){const l=data.steps.filter(s=>s.done&&s.done_today);$('did').hidden=!l.length;if(!l.length)return;
  $('didT').textContent=l.length===1?'פרח אחד בזר של היום':`${l.length} פרחים בזר של היום`;$('zer').replaceChildren(zer(l.map(s=>({size:s.size,art:data.dreams.find(d=>d.id===s.dream)?.art}))));
  $('didL').replaceChildren(...l.map(s=>{const li=el('li');li.append(el('b','',s.title));if(s.note)li.append(el('q','',s.note));if(s.feel)li.append(el('span','',FEEL[s.feel]));return li}))}
function render(){n=0;const v=data.verse;$('verse').hidden=!v;
  if(v){$('vb').textContent=v.body;$('vs').textContent=v.source;$('vw').textContent=v.words}
  $('way').replaceChildren();
  const main=data.steps.filter(s=>!s.tiny);
  if(!data.saturday)for(const h of ['day','week','month']){const l=main.filter(s=>s.horizon===h);if(!l.length)continue;
    const w=el('li','when');w.append(seg(48),el('h2','',WHEN[h]));$('way').append(w);l.forEach(s=>$('way').append(step(s)))}
  $('rest').hidden=!data.saturday;$('none').hidden=data.saturday||main.length>0;
  const tiny=data.steps.filter(s=>s.tiny);$('tiny').replaceChildren();if(tiny.length)$('tiny').append(step(tiny[new Date(data.today).getDate()%tiny.length]));
  const m=data.dreams.find(d=>d.metric_target);$('field').hidden=!m;
  if(m){$('fh').textContent=m.metric_target+' '+m.metric_label;$('fp').textContent=(m.metric_now?`${Math.min(m.metric_now,m.metric_target)} כבר פרחו. `:'')+m.goal;
    $('buds').replaceChildren(...Array.from({length:Math.min(m.metric_target,200)},(_,i)=>el('i',i<m.metric_now?'on':'')));$('buds').setAttribute('aria-label',`${m.metric_now} מתוך ${m.metric_target}`)}
  worlds();garden();bouquet();mode()}
const arts={};
async function art(name,img){try{arts[name]??=rpc('way_art',{p_name:name});const s=await arts[name];if(s&&s.startsWith('data:image/'))img.src=s}catch{delete arts[name]}}
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);art(e.target.dataset.art,e.target)}}),{rootMargin:'600px'});
let drawn=false;
function worlds(){if(!drawn){drawn=true;for(const d of data.dreams){const bg=document.querySelector(`#bg-${d.art||'none'}`),s=el('section',bg?'world':'later');s.dataset.id=d.id;
    if(bg){s.style.color=bg.dataset.ink;s.style.setProperty('--m',bg.dataset.m);s.append(bg.content.cloneNode(true));const i=el('img');i.alt='';i.dataset.art=d.art;s.append(i);seen.observe(i)}
    s.append(el('h2','',d.title),el('p','sub',d.sub));if(bg)s.append(el('p','next'));$('worlds').append(s)}}
  for(const s of $('worlds').children){const x=data.steps.find(t=>t.dream===s.dataset.id&&!t.done&&!t.tiny),p=s.querySelector('.next');if(p){p.textContent=x?'הצעד הבא: '+x.title:'';p.hidden=!x}}}
function mode(){document.body.classList.toggle('low',hard);['word','way','field'].forEach(i=>{if(i!=='field'||hard)$(i).hidden=hard});if(!hard)$('field').hidden=!data.dreams.some(d=>d.metric_target);
  if(hard){$('none').hidden=$('rest').hidden=true}else{$('rest').hidden=!data.saturday;$('none').hidden=data.saturday||data.steps.some(s=>!s.tiny)}
  $('easy').hidden=!hard;$('hi').replaceChildren(...(hard?['אני איתך,',el('br'),'בייב']:[data.saturday?'שבת שלום,':hello(),el('br'),'בייב']))}
const hello=()=>{const h=new Date().getHours();return h<5||h>=18?'ערב טוב,':h<12?'בוקר טוב,':'היי,'};
// היום הקשה נשאר רק בטלפון שלה. לא נשלח לשום מקום.
$('hard').onclick=()=>{hard=true;store.set('way-hard',data.today);mode();scrollTo(0,0);$('easy').focus({preventScroll:true})};
$('back').onclick=()=>{hard=false;store.set('way-hard','');mode();scrollTo(0,0);$('hard').focus({preventScroll:true})};
function tab(d){$('today').hidden=d;$('dreams').hidden=!d;$('tT').setAttribute('aria-pressed',!d);$('tD').setAttribute('aria-pressed',d);scrollTo(0,0)}
$('tT').onclick=()=>tab(false);$('tD').onclick=()=>tab(true);
async function load(first){try{data=await rpc('coral_home');hard=store.get('way-hard')===data.today;$('gate').hidden=true;$('app').hidden=false;render();if(first)art('garden',$('hero'))}
  catch(e){if(first||e.denied){$('gate').hidden=false;$('app').hidden=true;$('gateT').textContent=e.denied?'הקישור הזה לא נפתח':'אין חיבור כרגע';$('gateP').textContent=e.denied?'פתחי את הקישור המלא שארי שלח לך.':'בדקי את האינטרנט ונסי שוב.';$('retry').hidden=e.denied}}}
$('retry').onclick=()=>load(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&data&&![...document.querySelectorAll('.note')].some(x=>!x.hidden))load()});
if(!IOS&&!PREVIEW){const l=el('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}
if(PREVIEW)say('תצוגה בלבד: ככה היא רואה את זה.');
if(KEY)load(true);else{$('gate').hidden=false}

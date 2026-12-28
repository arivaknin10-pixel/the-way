const BASE='https://ntpuwrinqpvjusgzuvet.supabase.co/',API=BASE+'rest/v1/rpc/',PUB='sb_publishable_AMJ6_cIptJnOWLu88b0RrQ_ZI8bIA1j';
const $=i=>document.getElementById(i),H=new URLSearchParams(location.hash.slice(1)),PREVIEW=H.get('v');
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
if(H.get('k'))store.set('way-key',H.get('k'));
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),APP=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
if(H.get('k')&&!IOS&&store.get('way-key')===H.get('k'))history.replaceState(null,'',location.pathname);
const KEY=PREVIEW||H.get('k')||store.get('way-key'),READ=['coral_home','coral_texts','coral_pics','coral_pic','way_art','way_media'];
async function rpc(f,b={}){if(PREVIEW&&!READ.includes(f)){const e=new Error('preview');e.preview=true;throw e}
  const r=await fetch(API+f,{method:'POST',headers:{apikey:PUB,'content-type':'application/json'},body:JSON.stringify({p_key:KEY,...b})});
  if(!r.ok){const t=await r.text(),e=new Error(t);e.denied=r.status===401||r.status===403||t.includes('no access');throw e}
  const t=await r.text();return t?JSON.parse(t):null}
const el=(t,c,...k)=>{const e=document.createElement(t);if(c)e.className=c;e.append(...k.flat().filter(x=>x!=null&&x!==''&&x!==false));return e};
const btn=(x,fn,c='',i)=>{const b=el('button',c,i?ico(i):'',x);b.type='button';b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await fn(b)}catch(e){fail(e)}b.disabled=false};return b};
const NAV={today:'<path d="M5 14L16 5L27 14V27H5ZM12 20l3 3 6-6"/>',cal:'<path d="M5 8H27V27H5ZM5 14H27M11 4V10M21 4V10"/>',dreams:'<path d="M16 4L19.5 12L28 13L21.5 18.5L23.5 27L16 22.5L8.5 27L10.5 18.5L4 13L12.5 12Z"/>',ari:'<path d="M16 27C8 21 4 17 4 12C4 8 7 5.5 10 5.5C13 5.5 15 7.5 16 9.5C17 7.5 19 5.5 22 5.5C25 5.5 28 8 28 12C28 17 24 21 16 27Z"/>',mic:'<path d="M16 4a4 4 0 014 4v7a4 4 0 01-8 0V8a4 4 0 014-4ZM7 15a9 9 0 0018 0M16 24v4"/>',cam:'<path d="M4 10H10L12 6H20L22 10H28V26H4Z"/><circle cx="16" cy="17.5" r="4.5"/>',pen:'<path d="M6 26L8 19L21 6L26 11L13 24Z"/>',back:'<path d="M12 7L21 16L12 25"/>',next:'<path d="M20 7L11 16L20 25"/>',text:'<path d="M8 4H20L25 9V28H8ZM19 4V10H25M12 15H21M12 19H21M12 23H17"/>',task:'<path d="M5 6H27V26H5ZM10 16l4 4 8-9"/>',idea:'<path d="M12 23V20C8 18 7 14 7 12a9 9 0 0118 0C25 14 24 18 20 20V23ZM13 27H19"/>'};
const ico=k=>{const s=el('span','i');s.innerHTML=ICON[k]?icon(k):`<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${NAV[k]}</svg>`;return s};
function say(t){const m=$('msg');($('sheet').open?$('sheet'):document.body).append(m);m.textContent=t;m.hidden=!t;clearTimeout(say.t);if(t)say.t=setTimeout(()=>say(''),6000)}
const fail=e=>{if(!(e instanceof TypeError)&&!e.message?.includes('{')&&!e.preview)console.error(e);say(e.preview?'תצוגה בלבד. כאן רק קורל מסמנת וכותבת.':e.message?.includes('shabbat')?'בשבת לא קובעים צעדים. בחרי יום אחר.':'לא נשמר. מה שכתבת עדיין כאן, נסי שוב.')};
let data,view='today',roomId=null,hard=false,P={},calMode='day',calDay=null,goalOpen=false;
const dream=i=>data.dreams.find(d=>d.id===i),step=i=>data.steps.find(s=>s.id===i),main=()=>data.steps.filter(s=>!s.tiny);
const WHEN={day:'היום',week:'השבוע',month:'החודש'},LEN={small:30,medium:60,big:90},nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const eventsOn=d=>data.events.filter(e=>occurs(e,d)).sort((a,b)=>a.start_min-b.start_min),slot=s=>eventsOn(data.today).find(e=>e.step_id===s.id),span=e=>hm(e.start_min)+' עד '+hm(e.end_min);

// תמונות: נטענות רק עם המפתח
const arts={};
function art(k,small,c){const w=el('span','pic '+(c||'')),i=el('img');i.alt='';w.append(i);const n='c-'+k+(small?'-s':'');(arts[n]??=rpc('way_art',{p_name:n})).then(v=>{if(v?.startsWith('data:image/'))i.src=v},()=>{delete arts[n]});return w}

// שלושה להיום: לפי הכוח של היום, ומה שקבוע בשעה קודם
const savePlan=()=>store.set('way-plan',JSON.stringify(P));
function todays(){if(P.day!==data.today){try{P=JSON.parse(store.get('way-plan'))||{}}catch{P={}}if(P.day!==data.today)P={day:data.today,power:0,picks:null}}
  const done=main().filter(s=>s.done_today),open=main().filter(s=>!s.done),rank=s=>slot(s)?slot(s).start_min:2000+['day','week','month'].indexOf(s.horizon)*100;let picks;
  if(P.picks)picks=open.filter(s=>P.picks.includes(s.id));
  else{const room=Math.max(0,(P.power||3)-done.length),left=[...open].sort((a,b)=>rank(a)-rank(b)),used=new Set(done.map(s=>s.dream));picks=[];while(picks.length<room&&left.length){let i=left.findIndex(s=>slot(s)||!used.has(s.dream));if(i<0)i=0;const s=left.splice(i,1)[0];used.add(s.dream);picks.push(s)}}
  picks.sort((a,b)=>rank(a)-rank(b));return{done,picks,rest:open.filter(s=>!picks.includes(s))}}
function pick(s,on){const t=todays();P.picks=t.picks.map(x=>x.id);if(on){if(P.picks.length>=3){say('שלושה להיום זה מספיק. הורידי אחד, ואז הוסיפי.');return false}P.picks.push(s.id)}else P.picks=P.picks.filter(i=>i!==s.id);savePlan();return true}

const tag=d=>!d?'':el('span','tag',d?.art?ico(d.art):'',d?.title||'');
const pickBtn=s=>{const on=todays().picks.includes(s);return btn(on?'להוריד מהיום':'להוסיף להיום',async()=>{if(pick(s,!on)){close();draw();say(on?'הצעד מחכה בצד.':'הצעד נוסף להיום.')}},'btn sec')};
async function did(s){await rpc('coral_check',{p_step:s.id,p_on:true});s.done=s.done_today=true;draw();after(s);reload(true)}
const bigBtn=s=>btn(s.big?'אמרת שזה גדול. ארי מחלק את זה לצעדים קטנים. לבטל?':'זה גדול לי',async()=>{await rpc('coral_big',{p_step:s.id,p_on:!s.big});s.big=!s.big;draw();if($('sheet').open)stepSheet(s);say(s.big?'ארי קיבל. הוא יחלק את זה לצעדים קטנים.':'בוטל.')},'lnk');
const timeBtn=s=>btn(slot(s)?'להזיז שעה':'לקבוע שעה',async()=>eventSheet(slot(s)||{title:s.title,step_id:s.id,dream_id:s.dream}),'btn sec');
const inRoom=()=>view==='room'&&!$('sheet').open,named=(d,x)=>[inRoom()?'':d?.title,x].filter(Boolean).join(', ');
function row(s){const d=dream(s.dream),e=slot(s),b=el('button','row'+(s.done?' dn':''),ico(d?.art||'task'),el('span','tx',el('b','',s.title),el('small','',named(d,s.done?[s.note||FEEL[s.feel]||'נעשה',s.media.length?' + שיתוף':''].join(''):e?span(e):WHEN[s.horizon]))),el('i','ck'));b.type='button';b.onclick=()=>s.done?after(s):stepSheet(s);return el('li','',b)}
function stepSheet(s){const d=dream(s.dream);sheet([tag(d),el('h1','',s.title),s.why?el('p','',s.why):'',slot(s)?el('small','',span(slot(s))):'',btn('עשיתי',()=>did(s),'btn full'),el('div','acts',timeBtn(s),s.tiny?'':pickBtn(s)),s.mine?btn('לערוך את המשימה',async()=>task(s),'lnk'):bigBtn(s)])}

function today(){const v=$('v-today');if(hard){const tiny=data.steps.filter(s=>s.tiny&&!s.done),t=tiny[new Date(data.today).getDate()%tiny.length]||null;
    v.replaceChildren(art('sea',false,'hero'),el('div','in',el('h1','','אני איתך, בייב'),el('p','words','היום מספיק צעד אחד קטן. ואם גם הוא יותר מדי, תנוחי. הדרך מחכה לך.'),t?el('div','now',tag(dream(t.dream)),el('h2','',t.title),el('div','acts',btn('עשיתי',()=>did(t),'btn'))):el('p','now','להיום זה מספיק. נוחי.'),btn('להחזיר את כל הצעדים',async()=>{hard=false;store.set('way-hard','');draw(1)},'lnk')));return}
  const T=todays(),s=T.picks[0],h=new Date().getHours(),V=data.verse,first=s||T.done[0],k=data.saturday?'challah':dream(first?.dream)?.art||'garden',n=T.done.length,L=[];
  L.push(el('div','sp',el('h1','',data.saturday?'שבת שלום, קורל':h<5||h>=18?'ערב טוב, קורל':h<12?'בוקר טוב, קורל':'היי, קורל'),!data.saturday&&(n||s)?el('span','cnt',`${n} מתוך ${n+T.picks.length}`):''));
  if(V)L.push(el('p','verse',V.body+' ',el('small','',V.source)),el('p','words',V.words));
  if(data.voice)L.push(playBtn(data.voice,'ארי הקליט לך'));
  if(data.saturday)L.push(el('p','now','היום נחים. הצעדים יחכו לך במוצאי שבת.'));
  else{if(!P.power)L.push(el('div','pw',el('b','','איך הכוח היום?'),chips([['1','קל'],['2','רגיל'],['3','חזק']],'',x=>{P.power=+x;P.picks=null;savePlan();draw(1)})));
    if(s)L.push(el('div','now',tag(dream(s.dream)),el('h2','',s.title),slot(s)?el('small','',span(slot(s))):s.why?el('small','',s.why):'',el('div','acts',btn('עשיתי',()=>did(s),'btn'),timeBtn(s)),s.mine?btn('לערוך את המשימה',async()=>task(s),'lnk'):bigBtn(s)));
    else L.push(el('p','now',n?'סיימת את מה שבחרת להיום. אני גאה בך.':T.rest.length?'בחרי צעד אחד מהצד, או תנוחי.':'אין צעדים פתוחים. אני מכין לך את הבא.'));
    L.push(el('ul','l',T.picks.slice(1).map(row),T.done.map(row)),btn('להוסיף משימה',async()=>task(),'lnk'),el('div','sp ft',T.rest.length?btn(`עוד ${T.rest.length} בצד`,async()=>aside(),'lnk'):el('span'),btn('קשה לי היום',async()=>{hard=true;store.set('way-hard',data.today);draw(1)},'lnk')))}
  const own=eventsOn(data.today).filter(e=>!e.step_id&&e.end_min>nowMin());if(own.length)L.push(el('div','later',el('b','','היום ביומן'),own.map(e=>btn(`${hm(e.start_min)}  ${e.title}`,async()=>eventSheet(e),'lnk ink'))));
  if(canPush()&&Notification.permission==='default'&&!store.get('way-ask'))L.push(el('div','ask1',el('b','','לקבל פסוק אחד בבוקר?'),el('small','','הודעה אחת ביום, בשעה שתבחרי. בשבת לא.'),el('div','acts',btn('כן, להפעיל',()=>pushOn(510),'btn'),btn('לא עכשיו',async()=>{store.set('way-ask','1');draw()},'btn sec'))));
  else if(IOS&&!APP&&!PREVIEW&&!store.get('way-ios'))L.push(el('div','ask1',el('b','','להפוך את זה לאפליקציה'),el('small','','בספארי: כפתור השיתוף, ואז "הוספה למסך הבית". משם אפשר גם להפעיל תזכורת.'),btn('הבנתי',async()=>{store.set('way-ios','1');draw()},'lnk')));
  v.replaceChildren(art(k,false,'hero'),el('div','in',L))}
function aside(){const T=todays();sheet([el('h1','','הצעדים שבצד'),el('p','','הם לא דחופים. אפשר להעביר עד שלושה להיום.'),el('ul','l',T.rest.map(row))])}
function chips(o,v,fn,lab){const w=el('div','chips');w.setAttribute('role','group');if(lab)w.setAttribute('aria-label',lab);const paint=()=>[...w.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(o[i][0]===v)));o.forEach(([k,t])=>{const b=el('button','',t);b.type='button';b.onclick=()=>{v=k;paint();fn(k)};w.append(b)});paint();return w}

// חלון תחתון אחד לכל הפעולות
let dirty=()=>false;
function sheet(kids,isDirty){const s=$('sheet');rec?.drop();leave?.();dirty=isDirty||(()=>false);if($('msg').parentNode===s)document.body.append($('msg'));const x=btn('לסגור',async()=>close(true),'x');s.replaceChildren(x,...kids.filter(k=>k));const h=s.querySelector('h1');if(h){h.id='shT';h.tabIndex=-1}if(!s.open)s.showModal();s.scrollTop=0;h?.focus({preventScroll:true})}
function close(ask){if(ask&&dirty()&&!confirm('לסגור בלי לשמור?'))return;rec?.drop();leave?.();document.body.append($('msg'));$('sheet').close();player.pause()}
$('sheet').oncancel=e=>{e.preventDefault();close(true)};$('sheet').onclick=e=>{if(e.target===$('sheet'))close(true)};
$('sheet').onclose=()=>{if(document.activeElement===document.body)document.querySelector('.view:not([hidden]) h1')?.focus({preventScroll:true})};

// להקליט, לכתוב, תמונה
function share(o){const pend=[],box=el('div','atts'),ta=el('textarea');ta.maxLength=2000;ta.value=o.text||'';ta.placeholder=o.eg||'';ta.setAttribute('aria-label',o.ask||'מה בדיוק עשית?');ta.hidden=!o.open&&!ta.value;const askL=el('p','q',o.ask||'מה בדיוק עשית?');askL.hidden=ta.hidden;
  const paint=()=>box.replaceChildren(...(o.media||[]).map(m=>el('div','att',m.kind==='audio'?playBtn(m,'ההקלטה שלך'):photo(m),btn('למחוק',async()=>{if(!confirm('למחוק את זה?'))return;await rpc('way_media_del',{p_id:m.id});o.media.splice(o.media.indexOf(m),1);paint();say('נמחק.')},'lnk'))),...pend.map(m=>el('div','att',m.kind==='audio'?playBtn(m,'ההקלטה שלך'):photo(m),btn('להוריד',async()=>{pend.splice(pend.indexOf(m),1);paint()},'lnk'))));
  const add=m=>{if(m.data.length>2.9e6){say('הקובץ גדול מדי. נסי קצר יותר.');return}pend.push({id:'p'+Math.random(),...m});paint()};
  const mic=btn('להקליט',async()=>{if(rec){rec.stop();return}try{await record(t=>{mic.lastChild.textContent='לעצור '+hm(t)},m=>{off();add(m)});mic.classList.add('on');mic.lastChild.textContent='לעצור 0:00'}catch{off();say('אין גישה למיקרופון. אפשר לאשר בהגדרות הדפדפן, או לכתוב.')}},'',"mic"),off=()=>{mic.classList.remove('on');mic.lastChild.textContent='להקליט'};
  const file=el('input');file.type='file';file.accept='image/*';file.hidden=true;file.onchange=()=>{const f=file.files[0];file.value='';if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,1280/Math.max(i.naturalWidth,i.naturalHeight)),c=el('canvas');c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);add({kind:'image',secs:0,data:c.toDataURL('image/jpeg',.8)})};i.onerror=()=>say('התמונה לא נפתחה. נסי תמונה אחרת.');i.src=u};
  const pen=btn('לכתוב',async()=>{ta.hidden=askL.hidden=false;ta.focus()},'','pen');paint();
  return{ta,node:el('div','',el('div','three big',mic,pen,btn('תמונה',async()=>file.click(),'','cam')),file,box,askL,ta),dirty:()=>!!rec||pend.length>0||ta.value!==(o.text||''),any:()=>pend.length>0||(o.media||[]).length>0,
    upload:async w=>{while(pend.length){const m=pend[0];await rpc('way_media_add',{p:{...w,kind:m.kind,secs:m.secs,data:m.data}});pend.shift();paint()}},busy:()=>{if(rec)say('עצרי קודם את ההקלטה.');return !!rec}}}
function after(s){let feel=s.feel;const sh=share({text:s.note,ask:s.ask,eg:s.example?'למשל: '+s.example:'',media:s.media});
  sheet([el('h1','',s.cheer||'יש, עשית את זה!'),el('small','',s.title),el('p','q','איך הלך?'),chips([['easy','היה קל'],['ok','בסדר'],['stuck','נתקעתי']],feel,k=>feel=k,'איך הלך?'),el('p','q','רוצה לספר מה עשית?'),sh.node,
    s.reply?el('p','words','ארי ענה: '+s.reply):'',btn('לשמור',async()=>{if(sh.busy())return;await sh.upload({step_id:s.id});await rpc('coral_note',{p_step:s.id,p_body:sh.ta.value.trim(),p_feel:feel});close();await reload();say(feel==='stuck'?'ארי יראה שנתקעת, ויעזור לך.':'נשמר.')},'btn full'),
    el('small','c','ה־V כבר נשמר. ארי שומע וקורא מה ששיתפת.'),btn('לבטל את ה־V',async()=>{await rpc('coral_check',{p_step:s.id,p_on:false});close();await reload()},'lnk')],()=>sh.dirty()||feel!==s.feel)}

// הכפתור האמצעי
function plus(){sheet([el('h1','','מה להוסיף?'),el('div','three big two',btn('משימה',async()=>task(),'','task'),btn('טקסט או שיר',async()=>pickBook(),'','text'),btn('תמונה',async()=>pickBook(b=>{try{pickPics(b)}catch(e){fail(e)}}),'','cam')),el('div','three big',btn('רעיון',async()=>idea(),'','idea'),btn('ליומן',async()=>eventSheet({}),'','cal'),btn('הקלטה',async()=>idea(null,true),'','mic')),data.ideas.length?el('div','',el('p','q','הרעיונות שלי'),el('ul','l',data.ideas.map(ideaRow))):el('p','','רעיון שעולה לך באמצע היום נשמר כאן, ולא הולך לאיבוד.')])}
const ideaRow=i=>{const b=el('button','row',ico(dream(i.dream)?.art||'idea'),el('span','tx',el('b','',i.body||'הקלטה או תמונה'),el('small','',dream(i.dream)?.title||'עוד בלי חלום'),i.reply?el('span','rp','ארי: '+i.reply):''));b.type='button';b.onclick=()=>idea(i);return el('li','',b)};
function dreamPick(v,fn){const n=el('small','c0'),w=el('div','pick'),D=data.dreams.filter(d=>d.art);w.setAttribute('role','group');w.setAttribute('aria-label','לאיזה חלום?');const paint=()=>{n.textContent=v?'':'אפשר גם בלי לבחור';[...w.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(D[i].id===v)))};
  D.forEach(d=>{const b=el('button','',ico(d.art),el('span','',d.title));b.type='button';b.onclick=()=>{v=v===d.id?null:d.id;paint();fn(v)};w.append(b)});paint();return[w,n]}
function idea(i,mic,to){let id=i?.id,d=i?.dream||to||null;const d0=d,sh=share({text:i?.body,ask:'הרעיון',media:i?.media,open:!mic});
  sheet([el('h1','',i?'הרעיון שלי':mic?'הקלטה חדשה':'רעיון חדש'),i?.reply?el('p','words','ארי ענה: '+i.reply):'',sh.node,el('p','q','לאיזה חלום?'),...dreamPick(d,v=>d=v),btn('לשמור',async()=>{if(sh.busy())return;if(!sh.ta.value.trim()&&!sh.any()){say('כתבי, הקליטי או הוסיפי תמונה.');return}id=await rpc('coral_idea',{p:{id:id||'',dream_id:d||'',body:sh.ta.value}});await sh.upload({idea_id:id});close();await reload();say('הרעיון נשמר.')},'btn full'),el('small','c','ארי רואה גם את הרעיונות.'),
    i?btn('להעביר לארכיון',async()=>{await rpc('coral_idea',{p:{id:i.id,dream_id:d||'',body:sh.ta.value,archived:true}});close();await reload();say('הרעיון עבר לארכיון.')},'lnk'):''],()=>sh.dirty()||d!==d0)}

// משימה שקורל מוסיפה בעצמה: מופיעה מיד, וארי רואה אותה
function task(s,to){let d=s?s.dream:to||null,h=s?.horizon||'day',touched=false;const t=el('input'),r=el('input'),rl=el('span','');t.type='text';t.maxLength=200;t.value=s?.title||'';t.placeholder='למשל: להתקשר לבית הדפוס';t.setAttribute('aria-label','המשימה');t.oninput=()=>touched=true;r.type='checkbox';r.checked=!!s?.repeat;r.onchange=()=>touched=true;
  const lab=()=>rl.textContent={day:'לחזור על זה כל יום',week:'לחזור על זה כל שבוע',month:'לחזור על זה כל חודש'}[h];lab();
  const save=async()=>{if(!t.value.trim()){say('כתבי מה המשימה.');t.focus();return}touched=false;const id=await rpc('coral_step_save',{p:{id:s?.id||'',title:t.value,dream_id:d||'',horizon:h,repeat:r.checked}});await reload();return id};
  const full=()=>{const T=todays();return T.picks.length>=3};
  sheet([el('h1','',s?'לערוך משימה':'משימה חדשה'),t,el('p','q','מתי?'),chips([['day','היום'],['week','השבוע'],['month','החודש']],h,k=>{h=k;touched=true;lab()},'מתי?'),el('label','chk',r,rl),el('p','q','לאיזה חלום?'),...dreamPick(d,v=>{d=v;touched=true}),
    btn('לשמור',async()=>{const was=todays().picks.map(x=>x.id),id=await save();if(!id)return;close();let m='המשימה נשמרה.';if(!s){P.picks=was.filter(i=>step(i));if(h==='day'&&!data.saturday){if(was.length<3)P.picks.push(id);else m='נשמרה בצד, כי יש כבר שלושה צעדים להיום.'}savePlan();draw()}say(m)},'btn full'),
    s?btn('להוריד את המשימה',async()=>{if(!confirm('להוריד את המשימה מהרשימה?'))return;await rpc('coral_step_save',{p:{id:s.id,title:s.title,dream_id:s.dream||'',horizon:s.horizon,repeat:s.repeat,archived:true}});close();await reload();say('המשימה ירדה.')},'lnk'):btn('לשמור ולקבוע שעה',async()=>{const id=await save();if(id)eventSheet({title:t.value.trim(),step_id:id,dream_id:d})},'btn sec full'),el('small','c','ארי רואה את המשימות שהוספת.')],()=>touched)}

// יומן
function eventSheet(e){const T=data.today,s=e.step_id&&step(e.step_id);let day=e.day&&!e.repeat?e.day:e.day||(view==='cal'&&calDay>=T?calDay:T),remind=e.id?e.remind:10,rep=e.repeat||'',d=e.dream_id||null,touched=false;
  const st=e.start_min??(day===T?Math.min(1380,Math.ceil((nowMin()+10)/30)*30):600),inp=(t,v,l,m)=>{const i=el('input');i.type=t;i.value=v;i.setAttribute('aria-label',l);if(m)i.maxLength=m;i.oninput=()=>touched=true;return i};
  const name=inp('text',e.title||'','שם',200),from=inp('time',toVal(st),'משעה'),to=inp('time',toVal(e.end_min??Math.min(1440,st+(LEN[s?.size]||60))),'עד שעה'),date=inp('date',day,'יום'),goal=inp('text',e.goal||'','מטרה',400),place=inp('text',e.place||'','מקום',200),priv=inp('checkbox','','רק שלי');priv.checked=!!e.private;name.placeholder='למשל: פגישה, שיעור, כתיבה';
  let len=toMin(to.value)-toMin(from.value);from.addEventListener('change',()=>{if(from.value)to.value=toVal(Math.min(1439,toMin(from.value)+Math.max(15,len)))});to.addEventListener('change',()=>{if(to.value)len=(toMin(to.value)||1440)-toMin(from.value)});
  const set=fn=>v=>{touched=true;fn(v)};date.hidden=day===T||day===addDay(T,1);date.addEventListener('change',()=>day=date.value);
  const save=async()=>{if(!name.value.trim()){say('כתבי שם.');name.focus();return}if(!from.value||!to.value||!day){say('בחרי יום ושעות.');return}const a=toMin(from.value),b=toMin(to.value)||1440;if(b<=a){say('שעת הסיום צריכה להיות אחרי ההתחלה.');to.focus();return}
    await rpc('coral_event_save',{p:{id:e.id||'',title:name.value,step_id:e.step_id||'',dream_id:d||'',day,start_min:a,end_min:b,repeat:rep,goal:goal.value,place:place.value,remind,private:priv.checked}});if(e.step_id&&day===T&&!todays().picks.some(x=>x.id===e.step_id)&&todays().picks.length<3&&s&&!s.done)pick(s,true);close();if(view==='cal')calDay=day;await reload();say('נשמר ביומן.')};
  sheet([el('h1','',e.id?'לערוך':e.step_id?'מתי נוח לך?':'חדש ביומן'),name,el('p','q','מתי?'),chips([['t','היום'],['m','מחר'],['o','יום אחר']],day===T?'t':day===addDay(T,1)?'m':'o',set(k=>{date.hidden=k!=='o';if(k!=='o')day=date.value=k==='t'?T:addDay(T,1);else date.focus()}),'יום'),date,el('div','time',from,el('span','','עד'),to),
    e.step_id?'':el('p','q','לאיזה חלום?'),...(e.step_id?[]:dreamPick(d,set(v=>d=v))),el('p','q','להזכיר לך?'),chips([['','לא'],['10','10 דקות לפני'],['60','שעה לפני']],remind==null?'':String(remind),set(k=>remind=k?+k:null),'תזכורת'),remindHint(),
    (()=>{const x=el('details','more',el('summary','lnk','עוד: מטרה, מקום, חזרה, רק שלי'),el('label','f','מה תרצי שייצא מזה?',goal),el('label','f','איפה?',place),el('p','q','חוזר?'),chips([['','פעם אחת'],['day','כל יום'],['week','כל שבוע']],rep,set(k=>rep=k),'חזרה'),e.step_id?'':el('label','chk',priv,'רק שלי. ארי לא רואה את זה.'));x.open=!!(e.goal||e.place||e.repeat||e.private);return x})(),
    btn('לשמור',save,'btn full'),e.id?btn('למחוק מהיומן',async()=>{if(!confirm(e.repeat?'למחוק את כל החזרות?':'למחוק מהיומן?'))return;await rpc('coral_event_del',{p_id:e.id});close();await reload();say('נמחק מהיומן.')},'lnk'):''],()=>touched)}
const remindHint=()=>pushed?'':el('small','','התזכורת תגיע רק אחרי שתפעילי התראות, במסך "מארי".');
const PX=1.1,T0=360;
function cal(){calDay??=data.today;const v=$('v-cal'),d=calDay,go=n=>btn('',async()=>{calDay=calMode==='month'?shiftMonth(d,n):addDay(d,n*7);draw()},'ar',n>0?'next':'back');
  const L=[el('div','sp',el('h1','',heDay(d,{month:'long',...(d.slice(0,4)!==data.today.slice(0,4)?{year:'numeric'}:{})})),chips([['day','יום'],['week','שבוע'],['month','חודש']],calMode,k=>{calMode=k;draw()},'תצוגה'))];
  const prev=go(-1),next=go(1);prev.setAttribute('aria-label',calMode==='month'?'החודש הקודם':'השבוע הקודם');next.setAttribute('aria-label',calMode==='month'?'החודש הבא':'השבוע הבא');
  const cell=(x,out)=>{const b=el('button',(x===d?'on ':'')+(x===data.today?'td ':'')+(dow(x)===6?'sh ':'')+(out?'out':''),calMode==='month'?'':heDay(x,{weekday:'narrow'}),el('b','',String(+x.slice(8))),el('i',eventsOn(x).length?'dot':''));b.type='button';b.setAttribute('aria-label',heDay(x,{weekday:'long',day:'numeric',month:'long'})+(eventsOn(x).length?`, ${eventsOn(x).length} ביומן`:''));if(x===d)b.setAttribute('aria-current','date');b.onclick=()=>{calDay=x;if(calMode!=='day'){calMode='day'}draw()};return b};
  const w0=addDay(d,-dow(d));
  if(calMode==='month'){const f=d.slice(0,8)+'01',s=addDay(f,-dow(f)),m=el('div','wk mo',['א','ב','ג','ד','ה','ו','ש'].map(x=>el('small','',x)));for(let i=0;i<42;i++){const x=addDay(s,i);if(i>=35&&x.slice(0,7)!==d.slice(0,7))break;m.append(cell(x,x.slice(0,7)!==d.slice(0,7)))}L.push(el('div','wkr',prev,next),m)}
  else{L.push(el('div','wkr',prev,el('div','wk',[0,1,2,3,4,5,6].map(i=>cell(addDay(w0,i)))),next))}
  if(calMode==='week')L.push(...[0,1,2,3,4,5,6].map(i=>{const x=addDay(w0,i),l=eventsOn(x);return el('section','ag',el('b','',heDay(x,{weekday:'long',day:'numeric'})),l.length?l.map(e=>{const b=btn('',async()=>eventSheet(e),'agr');b.append(el('small','',hm(e.start_min)),el('span','',e.title));return b}):el('small','',x>=data.today&&dow(x)===6?'שבת, נחים':'פנוי'))}));
  if(calMode==='day'){const own=eventsOn(d),T=todays(),free=(dow(d)===6||d<data.today)?[]:[...T.picks,...T.rest].filter(s=>!data.events.some(e=>e.step_id===s.id&&(e.repeat?occurs(e,d):e.day>=data.today))).slice(0,4);
    if(dow(d)===6)L.push(el('p','tray','שבת. היום נשאר פנוי מצעדים.'));
    if(free.length)L.push(el('div','tray',el('small','','גוררים לשעה שנוחה לך, או לוחצים'),el('div','',free.map(s=>chipDrag(s,d)))));
    const lo=Math.min(T0,...own.map(e=>Math.floor(e.start_min/60)*60)),g=el('div','grid');g.style.height=(1440-lo)*PX+'px';g.dataset.lo=lo;for(let m=lo;m<1440;m+=60){const p=el('p','',el('small','',hm(m)));p.style.top=(m-lo)*PX+'px';g.append(p)}
    let ends=[];const place=own.map(e=>{let c=ends.findIndex(x=>x<=e.start_min);if(c<0)c=ends.length;ends[c]=e.end_min;return c}),cols=Math.max(1,ends.length);
    own.forEach((e,i)=>{const s=e.step_id&&step(e.step_id),a=dream(e.dream_id)?.art,b=btn('',async()=>eventSheet(e),'ev'+(s?.done&&d===data.today?' dn':'')+(a?'':' mine'));b.append(a?ico(a):'',el('span','',el('b','',e.title),el('small','',(dream(e.dream_id)?dream(e.dream_id).title+', ':'')+span(e)+(e.private?', רק שלי':'')+(e.place?', '+e.place:''))));b.style.top=(e.start_min-lo)*PX+'px';b.style.height=Math.max(44,(e.end_min-e.start_min)*PX-3)+'px';b.style.setProperty('--c0',place[i]/cols);b.style.setProperty('--c1',1/cols);g.append(b)});
    if(d===data.today){const n=el('u','nowl');n.style.top=(nowMin()-lo)*PX+'px';g.append(n)}L.push(g)}
  L.push(btn('להציג ביומן של הטלפון',async()=>phone(),'lnk'));v.replaceChildren(el('div','in',L));
  if(calMode==='day'&&cal.day!==d){const f=eventsOn(d)[0],m=f?f.start_min:d===data.today?nowMin():540,g=v.querySelector('.grid');requestAnimationFrame(()=>scrollTo(0,m-+g.dataset.lo>300?g.offsetTop+(m-g.dataset.lo)*PX-260:0))}cal.day=calMode==='day'?d:null}
const shiftMonth=(d,n)=>{const x=new Date(d.slice(0,8)+'01T00:00:00Z');x.setUTCMonth(x.getUTCMonth()+n);const f=x.toISOString().slice(0,10);return f.slice(0,7)===data.today.slice(0,7)?data.today:f};
function chipDrag(s,d){const b=el('button','',ico(dream(s.dream)?.art||'task'),el('span','',s.title,el('small','',dream(s.dream)?.title||'')));b.type='button';let x0,y0,gh,m;const open=()=>eventSheet({title:s.title,step_id:s.id,dream_id:s.dream,day:d});b.onclick=e=>{if(!e.detail)open()};
  b.onpointerdown=e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(x0==null)return;if(!gh&&Math.hypot(e.clientX-x0,e.clientY-y0)<8)return;const g=document.querySelector('.grid');if(!gh){gh=b.cloneNode(true);gh.classList.add('ghost');document.body.append(gh);g.scrollIntoView({block:'start'})}gh.style.left=e.clientX+'px';gh.style.top=e.clientY+'px';if(e.clientY>innerHeight-130)scrollBy(0,12);else if(e.clientY<90)scrollBy(0,-12);
    const r=g.getBoundingClientRect();m=e.clientY>r.top&&e.clientY<innerHeight-70?Math.max(0,Math.min(1380,Math.round((+g.dataset.lo+(e.clientY-r.top)/PX)/15)*15)):null;gh.lastChild.textContent=(m==null?'':hm(m)+'  ')+s.title};
  const end=async drop=>{const was=gh,at=m;x0=null;gh?.remove();gh=null;m=null;if(!was){if(drop)open();return}if(!drop||at==null)return;try{await rpc('coral_event_save',{p:{title:s.title,step_id:s.id,day:d,start_min:at,end_min:Math.min(1440,at+LEN[s.size]),remind:10}});await reload();say(`נקבע ל־${hm(at)}.`)}catch(e){fail(e)}};
  b.onpointerup=()=>{if(x0!=null)end(true)};b.onpointercancel=()=>end(false);return b}
async function phone(){const t=await rpc('coral_feed'),u=BASE+'functions/v1/calendar?t='+t,w=u.replace('https:','webcal:'),a=el('a','btn full',IOS?'להוסיף ליומן של אייפון':'להוסיף ליומן של גוגל');a.href=IOS?w:'https://calendar.google.com/calendar/r?cid='+encodeURIComponent(w);if(!IOS){a.target='_blank';a.rel='noopener noreferrer'}
  sheet([el('h1','','ביומן של הטלפון'),el('p','','כל מה שכאן יופיע גם ביומן הרגיל שלך. שינוי יכול להגיע לשם אחרי כמה שעות.'),a,btn('להעתיק קישור ליומן אחר',async()=>{await navigator.clipboard.writeText(u);say('הקישור הועתק.')},'lnk'),el('small','c','הקישור פרטי. מי שמחזיק אותו רואה את כל היומן, גם מה שמסומן "רק שלי".')])}

// חלומות
const status=d=>d.stations.length?(where(d).t?`תחנה ${where(d).at+1} מתוך ${where(d).n}`:'הגעת למטרה'):(n=>n?(n===1?'צעד אחד פתוח':n+' צעדים פתוחים'):d.answered?'התחנות בדרך':'מה המטרה?')(main().filter(s=>s.dream===d.id&&!s.done).length);
function dreamsView(){$('v-dreams').replaceChildren(el('div','in',el('h1','','החלומות שלי'),el('div','cards',data.dreams.filter(d=>d.art).map(d=>{const b=el('button','card',art(d.art,true),el('span','cb',ico(d.art),el('span','',el('b','',d.title),el('small','',status(d)))),d.stations.length?bar(d):'');b.type='button';b.onclick=()=>go('room',d.id);return b})),data.dreams.filter(d=>!d.art).map(d=>el('p','soon',el('b','',d.title+'. '),d.sub))))}
const GOAL=[['want','מה את רוצה שיקרה?','למשל: שיהיה לי ספר גמור ביד.'],['why','למה זה חשוב לך?','למשל: כדי שאישה אחת תקרא ותרגיש שהיא לא לבד.'],['know','איך תדעי שהגעת?','למשל: כשמישהי שאני לא מכירה תקרא אותו.']];
function goalForm(d){const T={},L=[el('h2','','לאן את רוצה להגיע?')];for(const [k,q,eg] of GOAL){const t=el('textarea','keep');t.id='g-'+d.id+k;t.maxLength=1000;t.value=t.dataset.was=d[k];t.placeholder=eg;T[k]=t;L.push(el('label','f',q,t))}
  L.push(btn('לשמור',async()=>{if(!T.want.value.trim()){say('כתבי לפחות מה את רוצה שיקרה.');T.want.focus();return}await rpc('coral_dream',{p_dream:d.id,p_want:T.want.value,p_why:T.why.value,p_know:T.know.value});for(const k in T)T[k].dataset.was=T[k].value;goalOpen=false;await reload();say('שמרתי. ארי יקרא, ויחד תבנו את הדרך.')},'btn full'),el('small','c','ארי קורא את זה, ויחד תבנו את התחנות.'));return el('div','goalf',L)}
function room(){const d=dream(roomId);if(!d)return go('dreams');const w=where(d),open=data.saturday?[]:main().filter(s=>s.dream===d.id&&!s.done),nx=open.find(s=>s.station===w.t?.id&&s.station)||open[0],bk=btn('',async()=>go('dreams'),'bk','back');bk.setAttribute('aria-label','לכל החלומות');
  const L=[el('span','badge',ico(d.art)),el('h1','',d.title),el('p','goal',d.aim||d.sub)];if(w.n)L.push(bar(d));if(d.metric_now)L.push(el('small','',`${d.metric_now} ${d.metric_label}`));
  if(nx)L.push(el('div','now slim',el('small','','הצעד הבא'),el('h2','',nx.title),el('div','acts',btn('עשיתי',()=>did(nx),'btn'),pickBtn(nx)),nx.mine?btn('לערוך את המשימה',async()=>task(nx),'lnk'):bigBtn(nx)));
  else L.push(el('div','now slim',el('p','',data.saturday?'היום נחים. הצעדים יחכו לך במוצאי שבת.':d.wished?'אמרת שבא לך להתקדם כאן. אני מכין לך צעד.':'אין כאן צעד פתוח עכשיו.'),data.saturday||d.wished?'':btn('בא לי להתקדם כאן',async()=>{await rpc('coral_wish',{p_dream:d.id});await reload()},'btn full')));
  if(BOOKS.includes(d.id)){const n=data.texts?.[d.id]||0,m=data.pics?.[d.id]||0,sg=isSong(d.id),door=(i,t,x,v)=>{const b=el('button','row txb',ico(i),el('span','tx',el('b','',t),el('small','',x)),ico('next'));b.type='button';b.onclick=()=>go(v,d.id);return b};
    L.push(door('text',sg?'כל השירים':'הטקסטים שלי',n?cntOf(d.id,n):sg?'חומרי גלם ושירים ערוכים':'להדביק, לאסוף ולהעתיק','texts'),door('cam','תמונות והשראה',m?(m===1?'תמונה אחת':m+' תמונות'):'מה שיצרת, ראית או קיבלת','pics'))}
  if(w.n)L.push(el('ol','st',d.stations.map((t,i)=>{const li=el('li',t.reached?'ok':i===w.at?'cur':'',el('i'),el('div','',el('b','',t.title),t.reached?el('small','','הגעת לכאן'):i===w.at?el('small','',t.claimed?'אמרת שהגעת. ארי רואה את זה.':'את כאן. '+(t.note||'')):t.note?el('small','',t.note):'',i===w.at?btn(t.claimed?'עוד לא, טעיתי':'הגעתי לתחנה הזאת',async()=>{const on=!t.claimed;await rpc('coral_claim',{p_station:t.id,p_on:on});await reload();if(on)say('כל הכבוד, קורל. אני מסתכל על זה.')},'lnk'):''));if(i===w.at)li.setAttribute('aria-current','step');return li})));
  const more=open.filter(s=>s!==nx);if(more.length)L.push(el('h2','h','עוד צעדים כאן'),el('ul','l',more.map(row)));
  L.push(btn('להוסיף משימה כאן',async()=>task(null,d.id),'lnk'));
  if(goalOpen||(!d.answered&&!w.n))L.push(goalForm(d));else{if(d.answered&&!w.n)L.push(el('p','words','קראתי מה כתבת. אני בונה לך את התחנות. ארי'));if(d.why)L.push(el('h2','h','למה זה חשוב לי'),el('p','mine',d.why));L.push(btn(d.answered?'לשנות את מה שכתבתי על החלום':'לספר למה החלום הזה חשוב לי',async()=>{goalOpen=true;draw();document.querySelector('.goalf textarea').focus()},'lnk'))}
  const I=data.ideas.filter(i=>i.dream===d.id);L.push(el('h2','h','הרעיונות שלי'),I.length?el('ul','l',I.map(ideaRow)):'',btn('להוסיף רעיון',async()=>idea(null,false,d.id),'lnk'));
  const past=data.past.filter(x=>x.dream===d.id);if(past.length)L.push(el('h2','h','מה כבר עשיתי כאן'),el('ul','past',past.slice(0,20).map(x=>el('li','',el('b','',x.title),el('small','',heDay(x.day,{day:'numeric',month:'long'})),x.note?el('p','',x.note):'',x.reply?el('p','words','ארי: '+x.reply):''))));
  $('v-room').replaceChildren(el('div','top',art(d.art,false,'hero tall'),bk),el('div','in up',L))}

// מארי
// כמה דברים חדשים מארי מחכים. יורד כשקורל פותחת את "מארי".
const fromAri=()=>[...(data.voices||[]),...data.letters,...data.replies],freshOf=()=>fromAri().filter(x=>x.new&&!opened.has(x.at));const opened=new Set();
function badge(){const b=document.querySelector('nav [data-v=ari]'),n=freshOf().length;b.querySelector('.num')?.remove();if(n){b.append(el('span','num',n>99?'99':String(n)));b.setAttribute('aria-label',n===1?'מארי, דבר חדש אחד':`מארי, ${n} דברים חדשים`)}else b.removeAttribute('aria-label')}
function sawAri(){if(PREVIEW||document.hidden)return;const f=freshOf();if(!f.length)return;f.forEach(x=>opened.add(x.at));rpc('coral_ari_seen',{p_at:f.map(x=>x.at).sort().at(-1)}).catch(()=>f.forEach(x=>opened.delete(x.at)))}
const isNew=x=>x.new?el('span','new','חדש'):'';
function ari(){const L=[el('h1','','מארי')],w=data.week;for(const v of data.voices||[])L.push(el('div','sp',playBtn(v,'ארי הקליט לך'),isNew(v)));
  const [l0,...ls]=data.letters;if(l0)L.push(el('article','letter',ico('ari'),isNew(l0),el('h2','',l0.title||'מכתב בשבילך'),el('p','',l0.body),el('b','','ארי')));if(ls.length)L.push(...ls.map(l=>el('details','old',el('summary','',l.title||'מכתב',isNew(l),el('small','',heDay(l.at.slice(0,10),{day:'numeric',month:'long'}))),el('p','',l.body))));
  if(data.replies.length)L.push(el('h2','h','ארי ענה לך'),el('ul','past',data.replies.filter((r,i)=>i<5||r.new).map(r=>el('li','',isNew(r),el('small','',r.title),el('p','words',r.reply)))));
  if(!l0)L.push(el('article','letter',ico('ari'),el('h2','','בייב, את בפנים'),el('p','','הצעד הראשון שלך מחכה, ואני איתך.'),el('b','','ארי')));
  if(!data.saturday){const t=el('textarea','keep');t.id='weekT';t.maxLength=2000;t.value=t.dataset.was=w.answer;const lab=el('label','f',w.question,t);L.push(el('section','week',el('small','','שאלה אחת לשבוע'),lab,btn('לשמור',async()=>{const v=t.value.trim();if(!v&&!w.answer){t.focus();return}await rpc('coral_reflect',{p_body:v});t.dataset.was=t.value;await reload();say(v?'נשמר. תוכלי לקרוא את זה גם בעוד חודש.':'נמחק.')},'btn full'),el('small','c','ארי קורא גם את זה.')))}
  if(data.mirror.length)L.push(el('h2','h','מה השתנה בי'),el('ul','past',data.mirror.map(r=>el('li','',el('small','',heDay(r.week,{day:'numeric',month:'long'})+'. '+r.question),el('p','mine',r.body)))));
  L.push(notif());$('v-ari').replaceChildren(el('div','in',L))}

// התראות לטלפון
let pushed=null;const canPush=()=>!PREVIEW&&!!data?.push_key&&'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
function notif(){const s=el('section','notif',el('h2','','הודעה אחת ביום'),el('small','','הפסוק של היום, בשעה שתבחרי. בשבת לא. גם התזכורות מהיומן מגיעות מכאן.')),t=el('input');t.type='time';t.min='06:00';t.max='23:00';t.value=toVal(+store.get('way-min')||510);t.setAttribute('aria-label','שעה');
  const min=()=>{const m=toMin(t.value||'08:30');if(m<360||m>1380){say('בחרי שעה בין 6:00 ל־23:00.');return 0}return m};
  if(PREVIEW)s.append(el('p','','כאן קורל מפעילה את ההתראה ובוחרת שעה.'));
  else if(!canPush())s.append(el('p','',IOS&&!APP?'באייפון: בספארי, כפתור השיתוף ואז "הוספה למסך הבית". פתחי מהאייקון, וכאן יופיע הכפתור.':'הדפדפן הזה לא תומך בהתראות.'));
  else if(Notification.permission==='denied')s.append(el('p','','ההתראות חסומות. אפשר לפתוח אותן בהגדרות הטלפון, תחת התראות.'));
  else s.append(el('div','time',t,pushed?btn('לשמור שעה',async()=>{const m=min();if(m){await sendSub(pushed,m);say('השעה נשמרה.')}},'btn'):btn('להפעיל',async()=>{const m=min();if(m)await pushOn(m)},'btn')),pushed?btn('להפסיק התראות',async()=>{await rpc('coral_push',{p:{off:true,endpoint:pushed.endpoint}});await pushed.unsubscribe();pushed=null;draw();say('ההתראות הופסקו.')},'lnk'):'');return s}
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function sendSub(s,m){await rpc('coral_push',{p:{endpoint:s.endpoint,p256dh:b64u(s.getKey('p256dh')),auth:b64u(s.getKey('auth')),minute:m}});store.set('way-min',m)}
async function pushOn(m){if(await Notification.requestPermission()!=='granted'){store.set('way-ask','1');draw();say('ההתראות לא הופעלו. אפשר להפעיל אחר כך במסך "מארי".');return}
  try{await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready;const s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:data.push_key});await sendSub(s,m);pushed=s}catch(e){console.error(e);say('ההתראה לא הופעלה. נסי שוב בעוד רגע.');return}
  draw();say('הופעל. ההודעה הראשונה מחכה לך גם במסך "מארי".');fetch(BASE+'functions/v1/push',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:'welcome',p_key:KEY})}).catch(()=>{})}

// ציור המסך, בלי לאבד מה שכתבה באמצע
const VIEWS={today,cal,dreams:dreamsView,room,texts,pics,ari};
function draw(focus){const kept=[...document.querySelectorAll('.keep')].filter(t=>t.value!==t.dataset.was).map(t=>[t.id,t.value]);for(const v in VIEWS)$('v-'+v).hidden=v!==view;VIEWS[view]();if(view==='ari')sawAri();badge();for(const [i,v] of kept)if($(i))$(i).value=v;
  document.querySelectorAll('nav [data-v]').forEach(b=>{const on=b.dataset.v===(view==='room'||view==='texts'||view==='pics'?'dreams':view);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});const h=$('v-'+view).querySelector('h1');if(h)h.tabIndex=-1;if(focus){scrollTo(0,0);h?.focus({preventScroll:true})}}
function go(v,id){history.pushState({v,id},'');show(v,id)}
function show(v,id){view=v;roomId=id||null;goalOpen=false;sorting=false;find='';if(v==='texts')TX=null;if(v==='pics')delete PICS[id];cal.day=null;if(v==='cal')calDay=data.today;scrollTo(0,0);draw(1);if(v==='cal')cal.day=calMode==='day'?calDay:null}
addEventListener('popstate',e=>{if($('sheet').open)close();show(e.state?.v||'today',e.state?.id)});
document.querySelectorAll('nav [data-v]').forEach(b=>{b.prepend(ico(b.dataset.v));b.onclick=()=>go(b.dataset.v)});$('plus').onclick=plus;
async function reload(quiet){try{data=await rpc('coral_home')}catch(e){if(!quiet)throw e;return}draw()}
async function load(first){try{data=await rpc('coral_home');hard=store.get('way-hard')===data.today;$('gate').hidden=true;$('app').hidden=false;draw();sendDrafts().then(n=>n&&reload(true));if(canPush()&&Notification.permission==='granted'){pushed=await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()||null}}
  catch(e){if(!e.denied&&!(e instanceof TypeError))console.error(e);if(first||e.denied){$('gate').hidden=false;$('app').hidden=true;$('gateT').textContent=e.denied?'הקישור הזה לא נפתח':'אין חיבור כרגע';$('gateP').textContent=e.denied?'הדביקי כאן את הקישור המלא שארי שלח לך.':'בדקי את האינטרנט ונסי שוב.';$('retry').hidden=!!e.denied;$('gateF').hidden=!e.denied}}}
$('retry').onclick=()=>load(true);
$('gateF').onsubmit=e=>{e.preventDefault();const k=$('gateI').value.match(/#k=([\w-]+)/)?.[1];if(!k){$('gateP').textContent='זה לא הקישור המלא. העתיקי אותו שוב מההודעה של ארי.';return}store.set('way-key',k);location.hash='k='+k;location.reload()};
const writing=()=>uploading||$('sheet').open||[...document.querySelectorAll('.keep')].some(t=>t.value!==(t.dataset.was||'')),mine=document.querySelector('script[src^="app.js"]')?.getAttribute('src');
async function fresh(){try{const t=await(await fetch(location.pathname,{cache:'no-store'})).text(),v=t.match(/app\.js\?[0-9a-f]+/)?.[0];if(v&&mine&&v!==mine&&!writing()&&store.get('way-ver')!==v){store.set('way-ver',v);location.reload();return true}}catch{}return false}
document.addEventListener('visibilitychange',async()=>{if(document.hidden||!data||writing())return;if(!await fresh()&&!writing())load()});
// באייפון בלי start_url, כדי שהאייקון יישמר עם הקישור האישי
if(!PREVIEW){const l=el('link');l.rel='manifest';l.href=IOS?'manifest-ios.webmanifest':'manifest.webmanifest';document.head.append(l)}
if(PREVIEW)$('pv').hidden=false;
if(KEY)load(true);else $('gate').hidden=false;

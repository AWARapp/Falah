const DB=[{"id": "monstera", "ar": "مونستيرا", "en": "Monstera", "scientific": "Monstera deliciosa", "water": 7, "feed": 30, "ico": "🌿"}, {"id": "pothos", "ar": "بوتس", "en": "Epipremnum", "scientific": "Epipremnum aureum", "water": 7, "feed": 30, "ico": "🍃"}, {"id": "snake", "ar": "سانسيفيريا", "en": "Dracaena", "scientific": "Dracaena trifasciata", "water": 18, "feed": 60, "ico": "🪴"}, {"id": "aloe", "ar": "ألوفيرا", "en": "Aloe", "scientific": "Aloe vera", "water": 14, "feed": 60, "ico": "🌵"}, {"id": "basil", "ar": "ريحان", "en": "Ocimum", "scientific": "Ocimum basilicum", "water": 3, "feed": 21, "ico": "🌱"}, {"id": "rose", "ar": "ورد", "en": "Rosa", "scientific": "Rosa spp.", "water": 4, "feed": 30, "ico": "🌹"}, {"id": "spider", "ar": "نبات العنكبوت", "en": "Chlorophytum", "scientific": "Chlorophytum comosum", "water": 7, "feed": 45, "ico": "🌾"}, {"id": "peace", "ar": "زنبق السلام", "en": "Spathiphyllum", "scientific": "Spathiphyllum spp.", "water": 7, "feed": 45, "ico": "🕊️"}, {"id": "zz", "ar": "زاميوكولكاس", "en": "Zamioculcas", "scientific": "Zamioculcas zamiifolia", "water": 16, "feed": 60, "ico": "🌿"}, {"id": "jade", "ar": "نبات اليشم", "en": "Crassula", "scientific": "Crassula ovata", "water": 14, "feed": 60, "ico": "💚"}, {"id": "lavender", "ar": "لافندر", "en": "Lavandula", "scientific": "Lavandula angustifolia", "water": 7, "feed": 40, "ico": "💜"}, {"id": "mint", "ar": "نعناع", "en": "Mentha", "scientific": "Mentha spicata", "water": 3, "feed": 25, "ico": "🌿"}, {"id": "rosemary", "ar": "إكليل الجبل", "en": "Salvia", "scientific": "Salvia rosmarinus", "water": 7, "feed": 45, "ico": "🌲"}, {"id": "tomato", "ar": "طماطم", "en": "Solanum", "scientific": "Solanum lycopersicum", "water": 3, "feed": 14, "ico": "🍅"}, {"id": "cactus", "ar": "صبار", "en": "Cactaceae", "scientific": "Cactaceae spp.", "water": 20, "feed": 90, "ico": "🌵"}, {"id": "fern", "ar": "سرخس بوسطن", "en": "Nephrolepis", "scientific": "Nephrolepis exaltata", "water": 5, "feed": 40, "ico": " fern".trim() || "🌿"}, {"id": "orchid", "ar": "أوركيد", "en": "Phalaenopsis", "scientific": "Phalaenopsis spp.", "water": 9, "feed": 30, "ico": "🌸"}, {"id": "rubber", "ar": "فيكس مطاط", "en": "Ficus", "scientific": "Ficus elastica", "water": 10, "feed": 45, "ico": "🌳"}];
const T={ar:{care:'العناية',careSub:'مهام الري والتسميد والمتابعة اليومية',myGarden:'حديقتي',gardenSub:'إدارة نباتاتك، المواعيد، وسجل العناية',miniGardenSub:'نباتاتك المضافة حالياً',goGarden:'إدارة الحديقة',plantsTab:'النباتات',scheduleTab:'المواعيد',identify:'التعرف',encyclopedia:'الموسوعة',encySub:'دليل النباتات واحتياجات الري والتسميد',settings:'الإعدادات',backupTitle:'النسخ الاحتياطي والبيانات',allTasks:'الكل',tapDay:'الأسبوع الحالي',pickPhoto:'اختر صورة للنبتة أو التقطها',photoHint:'يدعم الكاميرا أو المعرض المحلي',tip:'نصيحة اليوم: افحص رطوبة التربة قبل الري.',undo:'تراجع عن آخر إجراء',custom:'+ نبتة مخصصة',timeline:'سجل العناية',demo:'وضع المعاينة المحلي تجريبي، لا يحلل الصورة.',demoRun:'معاينة محلية',liveRun:'التعرف الحي (Gemini)',history:'سجل التعرف',theme:'المظهر',reminder:'وقت التذكير',reminderNote:'الوقت محفوظ، ولا توجد إشعارات خلفية.',saveKey:'حفظ المفتاح',removeKey:'حذف المفتاح',keyWarning:'مفتاح المتصفح ليس آمنًا للإنتاج. استخدم مفتاح اختبار محدودًا فقط.',export:'تصدير نسخة احتياطية',restore:'استعادة نسخة',clear:'مسح البيانات',safety:'لا تتناول نباتًا اعتمادًا على التعرف بالصور وحده.',search:'بحث عن نبتة...',add:'أضف لحديقتي',water:'تسجيل الري',feed:'تسجيل التسميد',edit:'تعديل المواعيد',pause:'إيقاف التذكيرات',remove:'حذف',none:'لا توجد مهام',due:'مستحقة الآن',upcoming:'القادمة',confirm:'هل أنت متأكد؟',notVerified:'لم يتم توثيق معلومات السلامة والتكثير لهذا النوع بعد.',noKey:'أضف مفتاح Gemini في الإعدادات',noPhoto:'اختر صورة أولًا'},en:{care:'Care',careSub:'Daily watering, feeding, and plant care tasks',myGarden:'My Garden',gardenSub:'Manage your plants, schedules, and care history',miniGardenSub:'Plants currently in your space',goGarden:'Open garden',plantsTab:'Plants',scheduleTab:'Schedule',identify:'Identify',encyclopedia:'Encyclopedia',encySub:'Browse plant care intervals and profiles',settings:'Settings',backupTitle:'Backup & Data',allTasks:'All',tapDay:'Current week',pickPhoto:'Choose or capture a plant photo',photoHint:'Supports camera or local gallery',tip:'Daily tip: Check soil moisture before watering.',undo:'Undo last action',custom:'+ Custom plant',timeline:'Care history',demo:'Local preview is a demo, not photo analysis.',demoRun:'Local preview',liveRun:'Live identify (Gemini)',history:'Identification history',theme:'Theme',reminder:'Reminder time',reminderNote:'Time is saved; no background notifications.',saveKey:'Save key',removeKey:'Remove key',keyWarning:'Browser keys are not secure for production. Use a restricted test key only.',export:'Export backup',restore:'Restore backup',clear:'Clear data',safety:'Never eat a plant based on photo identification alone.',search:'Search plants...',add:'Add to garden',water:'Log watering',feed:'Log feeding',edit:'Edit schedules',pause:'Pause reminders',remove:'Delete',none:'No tasks',due:'Due now',upcoming:'Upcoming',confirm:'Are you sure?',notVerified:'Safety and propagation details not yet professionally verified.',noKey:'Add Gemini key in settings',noPhoto:'Choose a photo first'}};
const $=id=>document.getElementById(id),uid=()=>globalThis.crypto?.randomUUID?.()||String(Date.now()+Math.random());
let lang=localStorage.getItem('gc_lang')==='en'?'en':'ar';
let state={garden:[],logs:[],ids:[],prefs:{theme:'light',reminder:'09:00'}};
let taskFilter='all';
let gardenTab='plants';
try{const v=JSON.parse(localStorage.getItem('gc_state')||'null');if(v&&Array.isArray(v.garden)&&Array.isArray(v.logs)&&Array.isArray(v.ids))state={...state,...v}}catch{}
if(!state.garden.length){try{const old=JSON.parse(localStorage.getItem('gc_plants')||'[]');if(Array.isArray(old))state.garden=old.filter(x=>DB.some(d=>d.id===x.species)).map(x=>({id:x.key||uid(),species:x.species,name:'',water:DB.find(d=>d.id===x.species).water,feed:DB.find(d=>d.id===x.species).feed,lastWater:Number.isFinite(x.last)?x.last:null,lastFeed:null,paused:false}))}catch{}}
let undo=null,photo=null;
const tr=k=>T[lang][k]||k,n=d=>lang==='ar'?d.ar:d.en;
function save(){localStorage.setItem('gc_state',JSON.stringify(state))}
function e(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x}
function b(text,fn,cls){const x=e('button',text,cls);x.type='button';x.onclick=fn;return x}
function fmt(t){return new Date(t).toLocaleDateString(lang==='ar'?'ar-JO':'en-US')}
function sp(x){return DB.find(d=>d.id===x.species)||{id:'custom',ar:x.name||'مخصص',en:x.name||'Custom',scientific:'—',water:x.water||7,feed:x.feed||30,ico:'🌱'}}
function add(d){state.garden.push({id:uid(),species:d.id,name:d.id==='custom'?d.ar:'',water:d.water||7,feed:d.feed||30,lastWater:null,lastFeed:null,paused:false});save();render();page('garden')}
function log(x,type){undo=JSON.stringify(state);const k=type==='water'?'lastWater':'lastFeed';x[k]=Date.now();state.logs.unshift({id:uid(),plant:x.id,type,at:x[k]});state.logs=state.logs.slice(0,500);save();render()}

function profile(d){
  const x=e('div',undefined,'detail');
  x.append(
    e('h3',(d.ico||'🌿')+' '+n(d)+' • '+d.scientific),
    e('p',(lang==='ar'?'سقي تقريبي كل ':'Approx. water every ')+d.water+' '+(lang==='ar'?'يوم • تسميد كل ':'days • Feed every ')+d.feed+' '+(lang==='ar'?'يوم':'days')),
    e('p',tr('notVerified'),'warning'),
    e('p',tr('safety')),
    b(tr('add'),()=>add(d),'primary-btn')
  );
  return x;
}

function renderCare(){
  const start=new Date();start.setHours(0,0,0,0);
  const doneToday=state.logs.filter(x=>x.at>=start.getTime()).length;
  const all=[];
  for(const x of state.garden){
    if(x.paused)continue;
    for(const [type,last,interval] of [['water',x.lastWater,x.water],['feed',x.lastFeed,x.feed]]){
      all.push({x,type,at:last===null?Date.now():last+interval*86400000});
    }
  }
  all.sort((a,b)=>a.at-b.at);
  const dueItems=all.filter(x=>x.at<=Date.now());
  const upItems=all.filter(x=>x.at>Date.now());

  $('summary').replaceChildren();
  const s1=e('div',undefined,'stat-card');
  s1.append(e('span',String(state.garden.length),'stat-num'),e('span',lang==='ar'?'نباتات حديقتي':'Garden plants','stat-lbl'));
  const s2=e('div',undefined,'stat-card');
  s2.append(e('span',String(dueItems.length),'stat-num'),e('span',lang==='ar'?'مهام مستحقة':'Due tasks','stat-lbl'));
  const s3=e('div',undefined,'stat-card');
  s3.append(e('span',String(doneToday),'stat-num'),e('span',lang==='ar'?'منجز اليوم':'Done today','stat-lbl'));
  $('summary').append(s1,s2,s3);

  $('calMonthLabel').textContent=start.toLocaleDateString(lang==='ar'?'ar-JO':'en-US',{month:'long',year:'numeric'});
  $('week').replaceChildren();
  for(let i=0;i<7;i++){
    const d=new Date(start);d.setDate(d.getDate()+i);
    const day=e('div',undefined,'day');
    if(!i)day.classList.add('current');
    day.append(
      e('span',d.toLocaleDateString(lang==='ar'?'ar-JO':'en-US',{weekday:'short'})),
      e('span',String(d.getDate()))
    );
    $('week').append(day);
  }

  $('tasks').replaceChildren();
  const groups=[];
  if(taskFilter==='all'||taskFilter==='due')groups.push([tr('due'),dueItems,'due-row']);
  if(taskFilter==='all'||taskFilter==='upcoming')groups.push([tr('upcoming'),upItems,'']);

  for(const [label,items,rowCls] of groups){
    $('tasks').append(e('h4',label+' ('+items.length+')','task-group-title'));
    if(!items.length){$('tasks').append(e('p',tr('none'),'muted-sm'));continue;}
    for(const item of items.slice(0,25)){
      const plantData=sp(item.x);
      const row=e('div',undefined,'task-row'+(rowCls?' '+rowCls:''));
      const main=e('div',undefined,'task-main');
      const badge=e('span',item.type==='water'?'💧':'🌱','task-badge');
      const info=e('div',undefined,'task-info');
      info.append(
        e('div',n(plantData),'task-title'),
        e('div',tr(item.type)+' • '+fmt(item.at),'task-meta')
      );
      main.append(badge,info);
      row.append(main,b('✓',()=>log(item.x,item.type),'check-btn'));
      $('tasks').append(row);
    }
  }

  $('gardenAvatars').replaceChildren();
  if(!state.garden.length){
    $('gardenAvatars').append(e('p',lang==='ar'?'أضف نباتات من الموسوعة أو بالزر (+) لتظهر هنا.':'Add plants from Encyclopedia or (+) to see them here.','muted-sm'));
  }else{
    for(const x of state.garden.slice(0,10)){
      const d=sp(x);
      const item=e('div',undefined,'avatar-item');
      item.append(e('div',d.ico||'🌿','avatar-circle'),e('span',n(d)));
      $('gardenAvatars').append(item);
    }
  }
}

function renderGarden(){
  $('gardenPlantsView').classList.toggle('hidden',gardenTab!=='plants');
  $('gardenScheduleView').classList.toggle('hidden',gardenTab!=='schedule');
  $('gardenTimelineView').classList.toggle('hidden',gardenTab!=='timeline');

  const q=$('gardenSearch').value.toLowerCase();
  $('gardenList').replaceChildren();
  for(const x of state.garden){
    const d=sp(x);
    if(!(n(d)+' '+x.name).toLowerCase().includes(q))continue;
    const c=e('article',undefined,'plant-card');
    const thumb=e('div',d.ico||'🌿','plant-thumb');
    const status=e('span',x.paused?(lang==='ar'?'متوقف':'Paused'):(lang==='ar'?'نشط':'Active'),'pill-tag');
    const chips=e('div',undefined,'care-chips');
    chips.append(
      e('span','💧 '+(lang==='ar'?'كل ':'Every ')+x.water+(lang==='ar'?'ي':'d'),'care-chip'),
      e('span','🌱 '+(lang==='ar'?'كل ':'Every ')+x.feed+(lang==='ar'?'ي':'d'),'care-chip')
    );
    const acts=e('div',undefined,'card-actions');
    acts.append(
      b('💧 '+tr('water'),()=>log(x,'water'),'soft-btn'),
      b('🌱 '+tr('feed'),()=>log(x,'feed'),'soft-btn'),
      b(tr('edit'),()=>{
        const w=prompt('Water days',x.water),f=prompt('Feed days',x.feed);
        if(w===null||f===null)return;
        const a=Number(w),z=Number(f);
        if(!Number.isInteger(a)||!Number.isInteger(z)||a<1||z<1||a>365||z>365)return alert('Invalid');
        x.water=a;x.feed=z;save();render();
      },'ghost-btn'),
      b(x.paused?'▶':'⏸',()=>{x.paused=!x.paused;save();render()},'ghost-btn'),
      b(tr('remove'),()=>{
        if(confirm(tr('confirm'))){state.garden=state.garden.filter(y=>y.id!==x.id);save();render()}
      },'danger-btn')
    );
    c.append(thumb,status,e('h3',n(d),'plant-title'),e('p',d.scientific,'plant-sci'),chips,acts);
    $('gardenList').append(c);
  }

  $('gardenScheduleList').replaceChildren();
  for(const x of state.garden){
    const d=sp(x);
    const row=e('div',undefined,'task-row');
    const info=e('div',undefined,'task-info');
    info.append(
      e('div',n(d),'task-title'),
      e('div',(lang==='ar'?'آخر ري: ':'Last water: ')+(x.lastWater?fmt(x.lastWater):'—')+' • '+(lang==='ar'?'آخر تسميد: ':'Last feed: ')+(x.lastFeed?fmt(x.lastFeed):'—'),'task-meta')
    );
    row.append(info,b('💧',()=>log(x,'water'),'check-btn'));
    $('gardenScheduleList').append(row);
  }

  $('timeline').replaceChildren(...state.logs.slice(0,30).map(l=>e('div',fmt(l.at)+' • '+tr(l.type),'timeline-row')));
}

function renderEncy(){
  const chips=$('encyQuickChips');
  chips.replaceChildren();
  for(const d of DB.slice(0,6)){
    chips.append(b((d.ico||'🌿')+' '+n(d),()=>{$('detail').replaceChildren(profile(d))},'chip-btn'));
  }
  const q=$('encySearch').value.toLowerCase();
  $('encyList').replaceChildren();
  for(const d of DB){
    if(!(d.ar+d.en+d.scientific).toLowerCase().includes(q))continue;
    const item=e('div',undefined,'lib-item');
    const left=e('div',undefined,'lib-left');
    const txt=e('div');
    txt.append(
      e('div',n(d),'task-title'),
      e('div',d.scientific+' • 💧 '+d.water+(lang==='ar'?'ي':'d')+' • 🌱 '+d.feed+(lang==='ar'?'ي':'d'),'task-meta')
    );
    left.append(e('span',d.ico||'🌿','lib-ico'),txt);
    item.append(left,b(lang==='ar'?'عرض':'View',()=>{$('detail').replaceChildren(profile(d))},'soft-btn'));
    $('encyList').append(item);
  }
}

function renderIds(){
  $('demoSpecies').replaceChildren(...DB.map(d=>{const o=e('option',(d.ico||'🌿')+' '+n(d));o.value=d.id;return o}));
  $('idHistory').replaceChildren(...state.ids.slice(0,30).map(x=>e('div',fmt(x.at)+' • '+x.label+' • '+x.mode,'timeline-row')));
}

function result(d,mode,label){
  $('result').replaceChildren(e('p',mode==='demo'?tr('demo'):'AI result is an estimate','warning'));
  if(d)$('result').append(profile(d));
  else $('result').append(e('h3',label));
  state.ids.unshift({at:Date.now(),label:label||n(d),mode});
  state.ids=state.ids.slice(0,80);
  save();
  renderIds();
}

function applyTheme(){
  document.body.classList.toggle('dark',state.prefs.theme==='dark'||(state.prefs.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches));
}

function render(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(x=>x.textContent=tr(x.dataset.t));
  document.querySelectorAll('[data-ph]').forEach(x=>x.placeholder=tr(x.dataset.ph));
  const navLabels=lang==='ar'?['العناية','حديقتي','التعرف','الموسوعة','الإعدادات']:['Care','Garden','Identify','Library','Settings'];
  document.querySelectorAll('#nav button .nav-txt').forEach((x,i)=>{if(navLabels[i])x.textContent=navLabels[i]});
  $('lang').textContent=lang==='ar'?'English':'العربية';
  renderCare();
  renderGarden();
  renderEncy();
  renderIds();
  $('theme').value=state.prefs.theme||'light';
  $('reminder').value=state.prefs.reminder||'09:00';
  $('apiKey').value=localStorage.getItem('gc_key')||'';
  $('settingsStats').textContent=(lang==='ar'?'النباتات في حديقتي: ':'Plants in garden: ')+state.garden.length;
  applyTheme();
}

function page(id){
  document.querySelectorAll('.page').forEach(x=>x.classList.toggle('hidden',x.id!==id));
  document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('active',x.dataset.page===id));
}

document.querySelectorAll('#nav button').forEach(x=>x.onclick=()=>page(x.dataset.page));
document.querySelectorAll('.filter-pill').forEach(btn=>{
  btn.onclick=()=>{
    taskFilter=btn.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach(b2=>b2.classList.toggle('active',b2===btn));
    renderCare();
  };
});
document.querySelectorAll('.seg-btn').forEach(btn=>{
  btn.onclick=()=>{
    gardenTab=btn.dataset.gtab;
    document.querySelectorAll('.seg-btn').forEach(b2=>b2.classList.toggle('active',b2===btn));
    renderGarden();
  };
});

$('goGardenBtn').onclick=()=>page('garden');
$('quickAddCustom').onclick=()=>$('custom').click();
$('lang').onclick=()=>{lang=lang==='ar'?'en':'ar';localStorage.setItem('gc_lang',lang);render()};
$('gardenSearch').oninput=renderGarden;
$('encySearch').oninput=renderEncy;
$('custom').onclick=()=>{const name=prompt(lang==='ar'?'اسم النبتة':'Plant name');if(name?.trim())add({id:'custom',ar:name.trim(),en:name.trim(),water:7,feed:30,ico:'🌱'})};
$('undo').onclick=()=>{if(undo){state=JSON.parse(undo);undo=null;save();render()}};
$('demoRun').onclick=()=>result(DB.find(x=>x.id===$('demoSpecies').value),'demo');
$('photo').onchange=x=>{photo=x.target.files[0];if(!photo){$('preview').classList.add('hidden');return}const r=new FileReader();r.onload=()=>{$('preview').src=r.result;$('preview').classList.remove('hidden')};r.readAsDataURL(photo)};
$('theme').onchange=x=>{state.prefs.theme=x.target.value;save();applyTheme()};
$('reminder').onchange=x=>{state.prefs.reminder=x.target.value;save()};
$('saveKey').onclick=()=>{localStorage.setItem('gc_key',$('apiKey').value.trim());alert('Saved')};
$('removeKey').onclick=()=>{localStorage.removeItem('gc_key');$('apiKey').value=''};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify({state,lang},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='falah-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('import').onchange=async x=>{try{const v=JSON.parse(await x.target.files[0].text());if(!v.state||!Array.isArray(v.state.garden)||!Array.isArray(v.state.logs)||!Array.isArray(v.state.ids))throw Error('Invalid backup');if(confirm(tr('confirm'))){state=v.state;save();render()}}catch(err){alert(err.message)}};
$('clear').onclick=()=>{if(confirm(tr('confirm'))){state={garden:[],logs:[],ids:[],prefs:{theme:'light',reminder:'09:00'}};localStorage.removeItem('gc_key');save();render()}};

$('liveRun').onclick=async()=>{
  const status=$('aiStatus'),key=localStorage.getItem('gc_key');
  if(!photo)return status.textContent=tr('noPhoto');
  if(!key)return status.textContent=tr('noKey');
  if(!navigator.onLine)return status.textContent='Offline';
  if(!confirm(lang==='ar'?'إرسال الصورة إلى Google Gemini؟':'Send image to Google Gemini?'))return;
  status.textContent='Analyzing...';
  try{
    const b64=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]);r.onerror=reject;r.readAsDataURL(photo)});
    const resp=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',{
      method:'POST',
      headers:{'Content-Type':'application/json','x-goog-api-key':key},
      body:JSON.stringify({contents:[{parts:[{text:'Identify the plant. Return only JSON with scientificName and commonName strings. Never advise on edibility.'},{inline_data:{mime_type:photo.type,data:b64}}]}],generationConfig:{responseMimeType:'application/json'}})
    });
    if(!resp.ok)throw Error('Gemini HTTP '+resp.status);
    const obj=await resp.json(),parsed=JSON.parse(obj.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')||'{}');
    const d=DB.find(x=>x.scientific.toLowerCase()===String(parsed.scientificName||'').toLowerCase());
    result(d,'live',String(parsed.commonName||parsed.scientificName||'Unknown'));
    status.textContent='AI identification is uncertain; verify independently.';
  }catch(err){status.textContent=err.message}
};

render();
page('care');
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));

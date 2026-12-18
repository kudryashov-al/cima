'use strict';
const MockSchedule=(()=>{
 const unit={test:90000,case:900000}, count={test:30,case:3};
 function begin(kind,at){const end=at+unit[kind]*count[kind];return {kind,index:0,deadline:at+unit[kind],end};}
 function advance(st,at){const index=st.index+1;if(index>=count[st.kind]||at>=st.end)return null;return {...st,index,deadline:Math.min(st.end,at+unit[st.kind])};}
 function calculate(input){
  const s=String(input).replace(/\s/g,'').replace(/[−–]/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/,/g,'.').replace(/sqrt/gi,'√');
  if(!s||s.length>100||!/^[\d.+*/()%√^-]+$/.test(s))throw Error('expression');
  let i=0;
  function atom(depth){
   if(depth>20)throw Error('depth');
   let v;
   if(s[i]==='√'){i++;if(s[i++]!=='(')throw Error('root');const r=expression(depth+1);if(s[i++]!==')'||r<0)throw Error('root');v=Math.sqrt(r);}
   else if(s[i]==='('){i++;v=expression(depth+1);if(s[i++]!==')')throw Error('bracket');}
   else{const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);if(!m)throw Error('number');v=Number(m[0]);i+=m[0].length;}
   while(s[i]==='%'){v/=100;i++;}return v;
  }
  function power(d){let v=atom(d);if(s[i]==='^'){i++;v=v**unary(d+1);}return v;}
  function unary(d){if(d>20)throw Error('depth');if(s[i]==='+'||s[i]==='-'){const sign=s[i++];return (sign==='-'?-1:1)*unary(d+1);}return power(d);}
  function term(d){let v=unary(d);while(s[i]==='*'||s[i]==='/'){const op=s[i++],w=unary(d);v=op==='*'?v*w:v/w;}return v;}
  function expression(d){let v=term(d);while(s[i]==='+'||s[i]==='-'){const op=s[i++],w=term(d);v=op==='+'?v+w:v-w;}return v;}
  const n=expression(0);if(i!==s.length||!Number.isFinite(n))throw Error('invalid');return Number(n.toPrecision(12));
 }
 function scale(raw){
   if(typeof raw!=='number'||!Number.isFinite(raw)||raw<0||raw>150)throw Error('score range');
   const p=100*raw/150;
   const lerp=(a,b,c,d)=>c+(p-a)*(d-c)/(b-a);
   const points=p>=85?60:Math.ceil((p>=67?lerp(67,85,47,60):p>=53?lerp(53,67,38,47):lerp(0,53,0,38))-1e-9);
   return {percent:p,points:points||0,passed:raw>=79.5};
 }
 return {begin,advance,calculate,scale};
})();
if(typeof module==='object') module.exports=MockSchedule;
if(typeof document!=='undefined') (() => {
 const el=id=>document.getElementById(id);
 let slot=null, locked=false, enforceFullscreen=false, protectedPractice=false, events=[], warning=0, moving=false;
 const groupIndex=(i)=>{const tag=el('top')?.dataset?.caseGroups;return tag?Number(tag.split(',')[i]):Math.floor(i/2);};
 const storageKey='cima-practice-management-mock-v2:'+location.pathname;
 const baseStart=start, baseCase=openCase, baseFinish=finish, baseTick=tick;
 function active(){return phase==='test'||phase==='case';}
 function enabled(){return mode==='mock'&&active();}
 function guarded(){return active()&&(mode==='mock'||protectedPractice);}
 function remember(){
  try{
   if(!enabled()||!slot){sessionStorage.removeItem(storageKey);return;}
   const answers=Array.from(document.querySelectorAll('#items input:checked,#numbers input,#written select')).filter(x=>x.id).map(x=>[x.id,x.type==='radio'?true:x.value]);
   sessionStorage.setItem(storageKey,JSON.stringify({slot,set,memoKeys,answers,events,warning}));
  }catch{}
 }
 function log(tag){if(events.length<500)events.push({tag,at:Date.now()});el('mockJournalCount').textContent='Событий в этой попытке: '+events.length+'.';remember();}
 function restore(){
  let v;
  try{v=JSON.parse(sessionStorage.getItem(storageKey)||'null');}catch{return;}
  if(!v||!Array.isArray(v.set)||v.set.length!==30||!v.slot||!['test','case'].includes(v.slot.kind))return;
  moving=true;baseStart('mock');set=v.set;memoKeys=v.memoKeys;slot=v.slot;events=v.events||[];warning=v.warning||0;
  el('items').innerHTML=set.map(itemHTML).join('');
  el('written').querySelectorAll('select').forEach(x=>{
   const id=x.id.match(/^m(\d+)p(\d+)$/);if(!id)return;
   x.replaceChildren(new Option('Выберите формулировку',''),...memoKeys[Number(id[1])][Number(id[2])].map((o,j)=>new Option(o.label,String(j))));
  });
  (v.answers||[]).forEach(([id,value])=>{const x=el(id);if(x){if(x.type==='radio')x.checked=!!value;else x.value=value;}});
  if(slot.kind==='case'){for(let i=0;i<30;i++)closeItem({kind:'test',index:i});baseCase(true);}
  for(let i=0;i<slot.index;i++)closeItem({kind:slot.kind,index:i});
  locked=document.fullscreenEnabled&&!document.fullscreenElement;enforceFullscreen=!!document.fullscreenElement;
  moving=false;log('reload');paint();reconcile();
 }
 function views(){
  const queue=Array.from(el('items').querySelectorAll(':scope > fieldset'));
  const numbers=Array.from(el('numbers').querySelectorAll(':scope > label'));
  const memos=Array.from(el('written').querySelectorAll(':scope > fieldset'));
  return {queue,numbers,memos};
 }
 function paint(){
  const {queue,numbers,memos}=views();
  queue.forEach((x,i)=>x.hidden=!!slot&&slot.kind==='test'&&i!==slot.index);
  numbers.forEach((x,i)=>x.hidden=!!slot&&slot.kind==='case'&&groupIndex(i)!==slot.index);
  memos.forEach((x,i)=>x.hidden=!!slot&&slot.kind==='case'&&i!==slot.index);
  el('next').textContent=mode==='mock'?'Зафиксировать ответ и продолжить':'Перейти к кейсу';
  el('finish').textContent=mode==='mock'?'Зафиксировать этап и продолжить':'Завершить попытку';
  el('mockTools').hidden=!(phase==='test'||phase==='case');
  el('mockReturn').hidden=!locked||!guarded();
  ['objective','case'].forEach(id=>el(id).inert=locked&&guarded());
  el('calcPanel').inert=locked&&guarded();
  if(enabled()&&slot) el('phase').textContent=slot.kind==='test'?'Вопрос '+(slot.index+1)+' из 30':'Этап кейса '+(slot.index+1)+' из 3';
 }
 function report(){
  if(phase!=='done')return;
  const target=el('attemptProtocol');target.replaceChildren();
  const records=[],lines=['Протокол тренировки CIMA',mode==='mock'?'Пробный зачет':'Свободная тренировка',el('summary').textContent,''];
  const value=(v)=>typeof v==='number'?v.toLocaleString('ru-RU',{maximumFractionDigits:10}):String(v??'');
  const state=(answer,ok)=>answer===''?'Без ответа':ok?'Верно':'Неверно';
  function item(question,answer,correct,ok,points,reason){return {question,answer,correct,status:state(answer,ok),points:(ok?points:0)+' из '+points,reason};}
  records.push(['Тест',set.map((q,i)=>{
    const picked=el('item'+i).querySelector('input:checked');
    const chosen=picked?q.options[Number(picked.value)]:null, correct=q.options.find(x=>x.ok);
    return item((i+1)+'. '+q.q,chosen?.label||'',correct.label,!!chosen?.ok,2,q.why);
  })]);
  records.push(['Расчеты',checks.map(([q,n,reason],i)=>{
    const ans=el('n'+i).value.trim();
    return item((i+1)+'. '+q,ans,value(n),accept(ans,n),30/checks.length,reason);
  })]);
  rubric.forEach(([prompt,max,parts,example],i)=>{
    const fields=parts.map(([title,pts],j)=>{
      const opts=memoKeys[i][j], id=el('m'+i+'p'+j).value;
      const chosen=id===''?null:opts[Number(id)], correct=opts.find(x=>x.ok);
      return item(title,chosen?.label||'',correct.label,!!chosen?.ok,pts,example);
    });
    records.push(['Записка '+(i+1)+' ('+max+' баллов). '+prompt,fields,example]);
  });
  const mk=(tag,t,parent)=>{const n=document.createElement(tag);n.textContent=t;parent.append(n);return n;};
  mk('h3','Протокол ответов и разбор',target);
  records.forEach(([title,rows,example])=>{
    lines.push(title);
    const details=mk('details','',target);mk('summary',title,details);const list=mk('ol','',details);
    rows.forEach(r=>{
      const next=mk('li','',list);mk('strong',r.question,next);
      const info=[r.status+' · '+r.points+' баллов','Ваш ответ: '+(r.answer||'—'),'Правильный ответ: '+r.correct];
      if(!example)info.push('Обоснование: '+r.reason);
      info.forEach(t=>mk('div',t,next));lines.push(r.question,...info,'');
    });
    if(example){mk('p','Пример записки и обоснование: '+example,details);lines.push('Пример записки и обоснование: '+example,'');}
  });
  const download=mk('button','Скачать протокол',target);download.type='button';
  download.onclick=()=>{const blob=new Blob(['\uFEFF',lines.join('\r\n')],{type:'text/plain;charset=utf-8'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='CIMA-протокол.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
 }
 function closeItem(st){
  const {queue,numbers,memos}=views();
  const current=st.kind==='test'?[queue[st.index]]:[...numbers.filter((_,i)=>groupIndex(i)===st.index),memos[st.index]];
  current.filter(Boolean).forEach(unit=>unit.querySelectorAll('input,select').forEach(x=>x.disabled=true));
 }
 function step(at){
  if(!slot||moving)return;
  moving=true;
  const from=slot;closeItem(from);
  slot=MockSchedule.advance(from,at);
  if(!slot&&from.kind==='test'){baseCase(true);slot=MockSchedule.begin('case',at);}
  else if(!slot&&from.kind==='case'){baseFinish(true);locked=false;el('calcPanel').hidden=true;report();}
  moving=false;paint();remember();
  if(enabled()&&!locked){const v=views();const a=slot.kind==='test'?v.queue[slot.index]?.querySelector('legend'):v.memos[slot.index]?.querySelector('legend');if(a){a.tabIndex=-1;a.focus();}}
 }
 function reconcile(){
  if(moving)return;
  for(let i=0;enabled()&&slot&&Date.now()>=slot.deadline&&i<34;i++)step(slot.deadline);
  if(!enabled()||!slot)return;
  const t=Math.max(0,Math.ceil((slot.deadline-Date.now())/1000));
  el('time').textContent='На задание '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
 }
 async function fullscreen(){
  if(!document.fullscreenEnabled||typeof document.documentElement.requestFullscreen!=='function'){enforceFullscreen=false;locked=false;paint();el('mockNote').textContent='Этот браузер не поддерживает полноэкранный режим. Таймер остается активным.';return;}
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();enforceFullscreen=true;locked=false;}
  catch{enforceFullscreen=false;locked=false;el('mockNote').textContent='Не удалось открыть полноэкранный режим. Таймер остается активным.';}
  paint();
 }
 start=function(m){
  if(enabled()){el('mockNote').textContent='Пробная попытка уже идет. Сначала завершите ее.';return;}
  slot=null;locked=false;enforceFullscreen=false;events=[];warning=0;el('mockJournalCount').textContent='';el('mockNote').textContent='';
  moving=true;baseStart(m);moving=false;
  protectedPractice=m==='practice'&&!!el('practiceGuard')?.checked;
  if(m==='mock')slot=MockSchedule.begin('test',Date.now());
  if(guarded())fullscreen();
  paint();reconcile();remember();
 };
 openCase=function(automatic){if(!enabled()){if(!locked){baseCase(automatic);paint();}return;}if(locked)return;const shown=slot;reconcile();if(slot===shown&&slot?.kind==='test')step(Date.now());};
 finish=function(automatic){if(!enabled()){if(locked)return;const before=phase;baseFinish(automatic);if(before!=='done'&&phase==='done'){el('calcPanel').hidden=true;paint();report();}return;}if(locked)return;const shown=slot;reconcile();if(slot===shown&&slot?.kind==='case')step(Date.now());};
 tick=function(){if(mode==='mock'){reconcile();return;}baseTick();};
 document.addEventListener('fullscreenchange',()=>{if(guarded()&&enforceFullscreen&&!document.fullscreenElement){locked=true;log('fullscreen_exit');paint();}});
 document.addEventListener('visibilitychange',()=>{if(guarded()){if(document.hidden){locked=true;log('tab_hidden');}else{paint();reconcile();}}});
 for(const type of ['paste','drop','cut']) document.addEventListener(type,e=>{if(guarded()){e.preventDefault();log(type);if(type==='paste'||type==='drop'){warning++;el('mockNote').textContent='Вставка в пробном режиме отключена. Попыток вставки: '+warning+'.';}}},true);
 function coversMaterial(e){
   const elements=['objective','case','attemptProtocol'].map(el).filter(Boolean);
   if(elements.some(x=>x.contains(e.target)))return true;
   try{const selection=document.getSelection();return !!selection?.rangeCount&&!selection.isCollapsed&&elements.some(x=>selection.getRangeAt(0).intersectsNode(x));}catch{return false;}
 }
 document.addEventListener('copy',e=>{
   if(coversMaterial(e)){e.preventDefault();if(guarded()){log('copy');el('mockNote').textContent='Копирование заданий отключено.';}}
 },true);
 el('mockResume').onclick=()=>fullscreen();
 el('calcToggle').onclick=()=>{el('calcPanel').hidden=!el('calcPanel').hidden;if(!el('calcPanel').hidden)el('calcInput').focus();};
 el('calcPanel').addEventListener('click',e=>{const key=e.target.closest('button[data-key]')?.dataset.key;if(!key)return;const inp=el('calcInput');if(key==='C'){inp.value='';el('calcOut').textContent='';}else if(key==='⌫'){inp.value=inp.value.slice(0,-1);}else if(key==='='){try{const n=MockSchedule.calculate(inp.value);el('calcOut').textContent=inp.value+' =';inp.value=String(Math.round(n*1e10)/1e10).replace('.',',');}catch{el('calcOut').textContent='Проверьте выражение';}}else if(inp.value.length<100){inp.value+=key==='√'?'√(':key;}});
 const panel=el('calcPanel'), handle=el('calcHandle');
 let drag=null;
 function movePanel(x,y){const nx=Math.max(0,Math.min(x,innerWidth-panel.offsetWidth)),ny=Math.max(0,Math.min(y,innerHeight-panel.offsetHeight));panel.style.right='auto';panel.style.bottom='auto';panel.style.left=nx+'px';panel.style.top=ny+'px';}
 el('calcClose').onclick=()=>{panel.hidden=true;el('calcToggle').focus();};
 handle.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button'))return;const r=panel.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top,id:e.pointerId};handle.setPointerCapture(e.pointerId);e.preventDefault();});
 handle.addEventListener('pointermove',e=>{if(drag&&drag.id===e.pointerId)movePanel(e.clientX-drag.x,e.clientY-drag.y);});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,e=>{if(drag?.id===e.pointerId)drag=null;});
 function fitCalc(){
   if(panel.hidden)return;
   const v=window.visualViewport;
   if(v){const cover=Math.max(0,innerHeight-v.height-v.offsetTop);panel.style.setProperty('--keyboard-cover',cover+'px');
    if(panel.style.left){const b=panel.getBoundingClientRect();if(b.bottom>v.offsetTop+v.height-8)movePanel(b.left,Math.max(v.offsetTop+4,v.offsetTop+v.height-b.height-8));}
   }else if(panel.style.left){const r=panel.getBoundingClientRect();movePanel(r.left,r.top);}
 }
 window.addEventListener('resize',fitCalc);
 window.visualViewport?.addEventListener('resize',fitCalc);
 window.visualViewport?.addEventListener('scroll',fitCalc);
 el('calcInput').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el('calcPanel').querySelector('[data-key="="]').click();}});
 for(const type of ['pointerdown','keydown','beforeinput','change']) document.addEventListener(type,e=>{
  if(!enabled()||!slot||!e.target.closest('#objective,#case'))return;
  if(locked||Date.now()>=slot.deadline){e.preventDefault();e.stopImmediatePropagation();reconcile();}
 },true);
 document.addEventListener('input',e=>{if(e.target.closest('#objective,#case'))remember();});
 document.addEventListener('change',e=>{if(e.target.closest('#objective,#case'))remember();});
 setInterval(()=>tick(),200);
 paint();restore();
})();

/* CIMA mobile tables */
;(()=>{
  if(typeof document==='undefined'||!document.currentScript||!document.querySelectorAll)return;
  const css=new URL('mobile-tables.css',document.currentScript.src);
  function fitTables(){
    const tables=[...document.querySelectorAll('table')];
    if(!tables.length||document.getElementById('cima-mobile-table-style'))return;
    const style=document.createElement('link');
    style.id='cima-mobile-table-style';style.rel='stylesheet';style.href=css.href;document.head.append(style);
    tables.forEach((table,i)=>{
      if(!table.tHead||table.tHead.rows.length!==1)return;
      const columns=[...table.tHead.rows[0].cells];
      const rows=[...table.tBodies].flatMap(body=>[...body.rows]);
      if(columns.length<2||columns.some(c=>c.colSpan!==1||c.rowSpan!==1)||rows.some(r=>r.cells.length!==columns.length||[...r.cells].some(c=>c.colSpan!==1||c.rowSpan!==1)))return;
      table.classList.add('fit-table');
      if(columns.length===2)return;
      const tag=cell=>cell.tagName==='TH'&&cell.scope==='row'?'rowheader':cell.tagName==='TH'?'columnheader':'cell';
      table.classList.add('fit-table-stack');table.setAttribute('role','table');
      [table.tHead,...table.tBodies].forEach(g=>g.setAttribute('role','rowgroup'));
      [...table.rows].forEach(r=>{r.setAttribute('role','row');[...r.cells].forEach(c=>c.setAttribute('role',tag(c)));});
      columns.forEach((c,j)=>{if(!c.id)c.id='fit-col-'+i+'-'+j;});
      rows.forEach(r=>[...r.cells].forEach((c,j)=>{
        if(!c.hasAttribute('headers'))c.setAttribute('headers',columns[j].id);
        const label=document.createElement('span');
        label.className='fit-table-label';label.setAttribute('aria-hidden','true');
        label.textContent=columns[j].textContent.trim();c.prepend(label);
      }));
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fitTables,{once:true});
  else fitTables();
})();

;(() => {
  if (window.__cimaAnalyticsLoader) return;
  const current = document.currentScript;
  if (!current || !current.src) return;
  window.__cimaAnalyticsLoader = true;
  const script = document.createElement('script');
  script.async = true;
  script.src = new URL('analytics.js', current.src).href;
  document.head.append(script);
})();

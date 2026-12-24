'use strict';
const MockSchedule=(()=>{
 const duration=45*60000, perQuestion=90000;
 function begin(kind,at){const end=at+duration;return {kind,index:0,deadline:kind==='test'?at+perQuestion:end,end};}
 function advanceTest(slot,at){const index=slot.index+1;return index<30&&at<slot.end?{...slot,index,deadline:Math.min(slot.end,at+perQuestion)}:null;}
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
 return {begin,advanceTest,calculate,scale};
})();
if(typeof module==='object') module.exports=MockSchedule;
if(typeof document!=='undefined') (() => {
 const el=id=>document.getElementById(id);
 let slot=null, locked=false, enforceFullscreen=false, protectedPractice=false, events=[], warning=0, moving=false;
 if(document.currentScript?.src){const layout=document.createElement('link');layout.rel='stylesheet';layout.href=new URL('mock-card-layout.css',document.currentScript.src).href;document.head.append(layout);}
 const make=(tag,txt,parent)=>{const node=document.createElement(tag);node.textContent=txt;parent.append(node);return node;};
 const mixed=el('top').querySelector('p.muted');
 if(mixed)mixed.textContent='Это независимый учебный вариант по E2, P2 и F2. Он не заменяет вузовский зачет по P2 или официальный экзамен CIMA. В свободной тренировке нужно выбрать формулировки для записок. В пробной попытке — 30 вопросов, до 90 секунд на каждый. Возвращаться к предыдущим вопросам нельзя. На решение кейса отводится 45 минут, записки нужно написать самостоятельно.';
 el('modehelp').textContent='Регистрация не требуется, результаты не отправляются. Пробная попытка восстанавливается в той же вкладке, таймер не останавливается.';
 const nav=make('nav','',el('objective'));
 nav.hidden=true;nav.setAttribute('aria-label','Вопросы теста');
 el('items').before(nav);
 const button=(txt,root,fn)=>{const b=make('button',txt,root);b.type='button';b.onclick=fn;return b;};
 const autoHint=make('p','Выбор сразу фиксирует ответ. Если время истекло, откроется следующий вопрос. Вернуться назад нельзя.',nav);
 autoHint.className='muted';
 const overview=make('p','',nav);overview.className='muted';
 const free=make('div','',el('written').parentElement);free.hidden=true;el('written').after(free);
 const heading=el('written').parentElement.querySelector('h3'), guidance=el('written').parentElement.querySelector('p');
 const legacyTitle=heading.textContent,legacyText=guidance.textContent;
 const dialog=make('dialog','',document.body);
 const dialogMessage=make('p','',dialog);
 dialogMessage.id='mockDecisionText';dialog.setAttribute('aria-labelledby',dialogMessage.id);
 const choices=make('div','',dialog);choices.className='actions';
 const cancel=button('Продолжить работу',choices,()=>dialog.close());
 const agree=button('Подтвердить',choices,()=>{const fn=decision;dialog.close();fn?.();});
 let decision=null;
 function confirmStep(text,fn){decision=fn;dialogMessage.textContent=text;if(!dialog.open)dialog.showModal();cancel.focus();}
 function mountWritten(){
  free.replaceChildren();
  rubric.forEach(([prompt,max],i)=>{
    const card=make('fieldset','',free);make('legend',prompt,card);
    const label=make('label','Записка '+(i+1)+' · до '+max+' баллов после проверки',card);
    label.htmlFor='mock-response-'+i;
    const area=make('textarea','',card);area.id=label.htmlFor;area.style.userSelect='text';area.maxLength=16000;
  });
 }
 function blocked(kind){const shown=slot;reconcile();return !enabled()||locked||slot!==shown||slot.kind!==kind;}
 function focusQuestion(){const legend=el('item'+slot.index)?.querySelector('legend');if(legend){legend.tabIndex=-1;legend.focus();}}
 function lockQuestion(index){const field=el('item'+index);if(field)field.disabled=true;}

 const storageKey='cima-practice-management-mock-v4:'+location.pathname;
 const baseStart=start, baseCase=openCase, baseFinish=finish, baseTick=tick;
 function active(){return phase==='test'||phase==='case';}
 function enabled(){return mode==='mock'&&active();}
 function guarded(){return active()&&(mode==='mock'||protectedPractice);}
 function remember(){
  try{
   if(!enabled()||!slot){sessionStorage.removeItem(storageKey);return;}
   const answers=Array.from(document.querySelectorAll('#items input:checked,#numbers input,#written select,#case textarea[id^="mock-response-"]')).filter(x=>x.id).map(x=>[x.id,x.type==='radio'?true:x.value]);
   sessionStorage.setItem(storageKey,JSON.stringify({slot,set,memoKeys,answers,events,warning}));
  }catch{}
 }
 function log(tag){if(events.length<500)events.push({tag,at:Date.now()});el('mockJournalCount').textContent='Событий за попытку: '+events.length+'.';remember();}
 function restore(){
  let v;
  try{v=JSON.parse(sessionStorage.getItem(storageKey)||'null');}catch{return;}
  if(!v||!Array.isArray(v.set)||v.set.length!==30||!v.slot||!['test','case'].includes(v.slot.kind)||!Number.isInteger(v.slot.index)||v.slot.index<0||v.slot.index>=30||!Number.isFinite(v.slot.deadline)||!Number.isFinite(v.slot.end))return;
  moving=true;baseStart('mock');mountWritten();set=v.set;memoKeys=v.memoKeys;slot=v.slot;events=v.events||[];warning=v.warning||0;
  el('items').innerHTML=set.map(itemHTML).join('');
  el('written').querySelectorAll('select').forEach(x=>{
   const id=x.id.match(/^m(\d+)p(\d+)$/);if(!id)return;
   x.replaceChildren(new Option('Выберите формулировку',''),...memoKeys[Number(id[1])][Number(id[2])].map((o,j)=>new Option(o.label,String(j))));
  });
  (v.answers||[]).forEach(([id,value])=>{const x=el(id);if(x){if(x.type==='radio')x.checked=!!value;else x.value=value;}});
  if(slot.kind==='case'){for(let i=0;i<30;i++)lockQuestion(i);baseCase(true);}
  else for(let i=0;i<slot.index;i++)lockQuestion(i);
  locked=document.fullscreenEnabled&&!document.fullscreenElement;enforceFullscreen=!!document.fullscreenElement;
  moving=false;log('reload');paint();reconcile();
 }
 function paint(){
  const mock=mode==='mock',test=mock&&phase==='test'&&slot?.kind==='test', writtenMock=mock&&phase==='case';
  [...el('items').querySelectorAll(':scope > fieldset')].forEach((x,i)=>x.hidden=!!test&&i!==slot.index);
  nav.hidden=!test; free.hidden=!writtenMock;el('written').hidden=writtenMock;
  heading.textContent=writtenMock?'Письменные ответы':legacyTitle;
  guidance.textContent=writtenMock?'Напишите три короткие записки своими словами. Тренажер проверит ответы на тест и расчеты. Записки проверяются отдельно по указанным критериям после завершения попытки.':legacyText;
  if(test){const done=el('items').querySelectorAll('input:checked').length;overview.textContent='Дано ответов: '+done+' из 30.';}
  el('next').hidden=!!test;
  el('next').textContent='Перейти к кейсу';
  el('finish').textContent=mock?'Завершить кейс':'Завершить попытку';
  el('mockTools').hidden=!active();
  el('mockReturn').hidden=!locked||!guarded();
  ['objective','case'].forEach(id=>el(id).inert=locked&&guarded());
  el('calcPanel').inert=locked&&guarded();
  if(enabled()&&slot)el('phase').textContent=test?'Тест · вопрос '+(slot.index+1)+' из 30':'Кейс · расчеты и письменные ответы';
 }
 function report(){
  if(phase!=='done')return;
  const target=el('attemptProtocol');target.replaceChildren();
  const records=[],lines=['Протокол тренировки CIMA',mode==='mock'?'Пробная попытка с ограничением времени':'Свободная тренировка',el('summary').textContent,''];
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
  if(mode!=='mock')rubric.forEach(([prompt,max,parts,example],i)=>{
    const fields=parts.map(([title,pts],j)=>{
      const opts=memoKeys[i][j], id=el('m'+i+'p'+j).value;
      const chosen=id===''?null:opts[Number(id)], correct=opts.find(x=>x.ok);
      return item(title,chosen?.label||'',correct.label,!!chosen?.ok,pts,example);
    });
    records.push(['Записка '+(i+1)+' ('+max+' баллов). '+prompt,fields,example]);
  });
  const mk=make;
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
  if(mode==='mock')rubric.forEach(([prompt,max,parts,example],i)=>{
   const title='Записка '+(i+1)+' · до '+max+' баллов, ручная проверка';
   const answer=el('mock-response-'+i).value.trim()||'Без ответа';
   const detail=mk('details','',target);mk('summary',title,detail);
   mk('p',prompt,detail);
   const response=mk('p',answer,detail);response.style.whiteSpace='pre-wrap';response.style.overflowWrap='anywhere';
   const list=mk('ul','',detail);
   const criteria=parts.map(([label,pts])=>label+' · до '+pts+' баллов');
   criteria.forEach(c=>mk('li',c,list));
   mk('p','Пример ответа: '+example,detail);
   lines.push(title,prompt,'Ваш ответ: '+answer,...criteria,'Пример ответа: '+example,'');
  });
  const download=mk('button','Скачать протокол',target);download.type='button';
  download.onclick=()=>{const blob=new Blob(['\uFEFF',lines.join('\r\n')],{type:'text/plain;charset=utf-8'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='CIMA-протокол.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
 }
 function timedFinish(){
  phase='done';deadline=null;locked=false;
  let test=0, calc=0;
  set.forEach((q,i)=>{const opt=el('item'+i).querySelector('input:checked');if(opt&&q.options[Number(opt.value)].ok)test+=2;});
  checks.forEach(([,value],i)=>{if(accept(el('n'+i).value,value))calc+=30/checks.length;});
  const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2});
  el('summary').textContent='Тест: '+fmt(test)+' из 60. Расчеты: '+fmt(calc)+' из 30. За три записки можно получить еще до 60 баллов после ручной проверки. Итоговый результат пока не определен.';
  el('scoreRaw').textContent=fmt(test+calc)+' / 90';
  el('scorePercent').textContent='—';
  el('scoreFinal').textContent='— / 60';
  el('scoreVerdict').textContent='Письменные ответы не проверены. Учебный итог по шкале 150 → 60 пока не рассчитан.';
  el('phase').textContent='Попытка завершена';el('time').textContent='';
  ['objective','case','finish','calcPanel'].forEach(id=>el(id).hidden=true);
  el('result').hidden=false;report();focusHeading('result');el('result').scrollIntoView({block:'start'});
 }
 function step(at){
  if(!slot||moving)return;
  moving=true;if(dialog.open)dialog.close();
  const from=slot;slot=null;
  if(from.kind==='test'){
   lockQuestion(from.index);
   slot=MockSchedule.advanceTest(from,at);
   if(!slot){baseCase(true);slot=MockSchedule.begin('case',at);}
  }else timedFinish();
  moving=false;paint();remember();
  if(slot?.kind==='test'&&!locked)focusQuestion();
 }
 function reconcile(){
  if(moving)return;
  for(let i=0;enabled()&&slot&&Date.now()>=slot.deadline&&i<31;i++)step(slot.deadline);
  if(!enabled()||!slot)return;
  const t=Math.max(0,Math.ceil((slot.deadline-Date.now())/1000));
  el('time').textContent=(slot.kind==='test'?'На вопрос ':'До конца кейса ')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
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
  if(m==='mock'){mountWritten();slot=MockSchedule.begin('test',Date.now());}
  if(guarded())fullscreen();
  paint();reconcile();remember();
 };
 openCase=function(automatic){
  if(!enabled()){if(!locked){baseCase(automatic);paint();}return;}
  // Timed test moves to the case only after the thirtieth question.
  reconcile();
 };
 finish=function(automatic){
  if(!enabled()){if(locked)return;const before=phase;baseFinish(automatic);if(before!=='done'&&phase==='done'){el('calcPanel').hidden=true;paint();report();}return;}
  if(blocked('case'))return;
  confirmStep('Завершить кейс? После этого изменить ответы нельзя.',()=>{if(!blocked('case'))step(Date.now());});
 };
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
 // In the timed test arrows only move focus; a click, Space or Enter submits once.
 const radioSelector='input[type=radio]';
 const currentRadio=input=>slot?.kind==='test'&&input.matches(radioSelector)&&input.closest('fieldset')===el('item'+slot.index);
 el('items').addEventListener('keydown',e=>{
  const input=e.target;if(!enabled()||!currentRadio(input))return;
  if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)input.click();return;}
  if(!['ArrowLeft','ArrowUp','ArrowRight','ArrowDown','Home','End'].includes(e.key))return;
  e.preventDefault();
  const fields=[...input.closest('fieldset').querySelectorAll(radioSelector)], pos=fields.indexOf(input);
  const i=e.key==='Home'?0:e.key==='End'?fields.length-1:(pos+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+fields.length)%fields.length;
  fields[i]?.focus();
 });
 el('items').addEventListener('click',e=>{
  const input=e.target;
  if(!enabled()||!input.matches(radioSelector))return;
  const now=Date.now();
  if(!currentRadio(input)||locked||dialog.open||e.detail>1||now>=slot.deadline){
   e.preventDefault();if(slot&&now>=slot.deadline)setTimeout(reconcile,0);return;
  }
  if(!input.checked)return;
  step(now);reconcile();
 });
 document.addEventListener('input',e=>{if(e.target.closest('#objective,#case'))remember();});
 document.addEventListener('change',e=>{if(e.target.closest('#objective,#case')){if(enabled())paint();remember();}});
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

const topLink = document.querySelector('[data-to-top]');
function updateTop(){ topLink?.classList.toggle('shown', window.scrollY > 420); }
window.addEventListener('scroll', updateTop, {passive:true}); updateTop();
document.addEventListener('click', event => { if(event.target.closest('[data-print]')) window.print(); });
const selected = new URLSearchParams(location.search).get('topic');
if(selected) document.querySelectorAll('.trainer-chooser a').forEach(link=>{ if(new URL(link.href).searchParams.get('topic')===selected) link.setAttribute('aria-current','page'); });
const trainer = document.getElementById('trainer');
if (trainer) {
  const topics={costs:'Учет затрат',budgets:'Бюджетирование',decisions:'Краткосрочные решения',risk:'Риск и неопределенность'};
  let topicCrumb;
  function markTopic() {
    const topic = new URLSearchParams(location.search).get('topic');
    document.querySelectorAll('.trainer-chooser a').forEach(link=>{
      if(new URL(link.href).searchParams.get('topic')===topic) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    const current = document.querySelector('.crumbs [aria-current="page"]');
    if (!current) return;
    if (topics[topic]) {
      if (!topicCrumb) {
        topicCrumb=document.createElement('li');
        topicCrumb.appendChild(document.createElement('a'));
        current.before(topicCrumb);
      }
      topicCrumb.firstElementChild.href='/'+topic+'.html';
      topicCrumb.firstElementChild.textContent=topics[topic];
    } else if(topicCrumb) {topicCrumb.remove(); topicCrumb=null;}
  }
  markTopic();
  trainer.addEventListener('change', event=>{if(event.target.id==='practice-topic') queueMicrotask(markTopic);});
}
const volume = document.getElementById('volume');
if (volume) {
  const show=(selector,text)=>{document.querySelector(selector).textContent=text;};
  volume.addEventListener('input',()=>{
    const q=Number(volume.value);
    const revenue=q*1200, costs=180000+q*750, profit=revenue-costs;
    const fmt=new Intl.NumberFormat('ru-RU');
    show('[data-volume]',fmt.format(q));
    show('[data-profit]',profit===0?'Безубыточность: 0 руб.':(profit>0?'Прибыль: ':'Убыток: ')+fmt.format(Math.abs(profit))+' руб.');
    for(const [selector,value] of [['[data-volume-point]',revenue],['[data-cost-point]',costs]]){
      const point=document.querySelector(selector);
      point.setAttribute('cx',74+q*476/600);
      point.setAttribute('cy',226-value*176/720000);
    }
  });
}
(() => {
  const keys=['costs','budgets','decisions','risk'];
  const name='cima-p1-study-progress-v1';
  let saved={done:{},last:null}, available=true;
  try {
    const previous=JSON.parse(localStorage.getItem(name));
    if(previous&&typeof previous==='object'){
      saved.done=Object.fromEntries(keys.map(key=>[key,previous.done?.[key]===true]));
      if(keys.includes(previous.last))saved.last=previous.last;
    }
  } catch { available=false; }
  const persist=()=>{
    try{localStorage.setItem(name,JSON.stringify(saved));return true;}
    catch{available=false;return false;}
  };
  const mark = document.querySelector('[data-mark-topic]');
  if(mark && keys.includes(mark.dataset.markTopic)) {
    const key=mark.dataset.markTopic;
    mark.checked=!!saved.done[key];
    saved.last=key; persist();
    mark.addEventListener('change',()=>{
      saved.done[key]=mark.checked;
      const ok=persist();
      document.querySelector('[data-module-feedback]').textContent=ok
        ? (mark.checked?'Отметка сохранена в этом браузере.':'Отметка снята.')
        : 'Браузер не разрешил сохранить отметку.';
    });
  }
  const n=keys.filter(key=>saved.done[key]).length;
  const total=document.querySelector('[data-route-count]');
  if(total)total.textContent=n+' из 4 разделов отмечено';
  const progress=document.querySelector('[data-course-progress]');
  if(progress)progress.value=n;
  document.querySelectorAll('[data-status]').forEach(el=>{
    const done=saved.done[el.dataset.status];
    el.textContent=done?'Изучен':'Не отмечен';
    el.classList.toggle('done',!!done);
  });
  if(!available){
    const hint=document.querySelector('[data-storage-note]');
    if(hint)hint.textContent='Браузер не разрешил сохранять отметки. Все материалы доступны без них.';
  }
  if(saved.last)document.querySelectorAll('[data-resume]').forEach(el=>{
    el.href='/'+saved.last+'.html';el.hidden=false;
  });
})();

(() => {
  const stage=document.querySelector('[data-lesson-stage]');
  if(!stage)return;
  const frames=[...stage.querySelectorAll('[data-frame]')];
  const jumps=[...stage.querySelectorAll('[data-frame-jump]')];
  const skip=stage.querySelector('[data-frame-prev]');
  const next=stage.querySelector('[data-frame-next]');
  const count=stage.querySelector('[data-deck-count]');
  const follow=stage.querySelector('[data-reveal-next]');
  let pending=[];
  function prepare(){
    const frame=frames[index];
    for(const el of stage.querySelectorAll('[data-reveal-unit]'))el.classList.remove('await-reveal','just-revealed');
    const units=[...frame.querySelectorAll('[data-reveal-unit]')];
    const enabled=document.body.classList.contains('presentation-mode');
    pending=enabled?units:[];
    for(const el of pending)el.classList.add('await-reveal');
    if(follow){ follow.hidden=!pending.length; follow.disabled=false; follow.textContent='Показать следующий шаг'; }
  }
  function reveal(){
    if(!pending.length)return;
    const el=pending.shift();
    el.classList.remove('await-reveal');
    el.classList.add('just-revealed');
    if(follow){follow.disabled=!pending.length;follow.textContent=pending.length?'Показать следующий шаг':'Все шаги показаны';}
  }
  follow?.addEventListener('click',reveal);
  document.addEventListener('cima-mode-change',prepare);
  const activeFromURL=()=>Math.max(0,frames.findIndex(frame=>'#'+frame.id===location.hash));
  let index=activeFromURL();
  function show(i,focus=false) {
    index=Math.max(0,Math.min(frames.length-1,i));
    frames.forEach((frame,k)=>frame.hidden=k!==index);
    jumps.forEach((jump,k)=>{
      if(k===index)jump.setAttribute('aria-current','step');else jump.removeAttribute('aria-current');
    });
    count.textContent='Слайд '+(index+1)+' из '+frames.length;
    skip.disabled=index===0;next.disabled=index===frames.length-1;
    prepare();
    if(focus){
      history.replaceState(null,'','#'+frames[index].id);
      const h=frames[index].querySelector('h2');
      h.tabIndex=-1;h.focus({preventScroll:true});
    }
  }
  stage.classList.add('slide-interactive');
  show(index);
  skip.addEventListener('click',()=>show(index-1,true));
  next.addEventListener('click',()=>show(index+1,true));
  jumps.forEach((a,i)=>a.addEventListener('click',event=>{event.preventDefault();show(i,true);}));
  stage.addEventListener('keydown',event=>{
    if(event.target.closest('summary,input,select,textarea')||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.key===' ' && !event.target.closest('button,a') && pending.length){event.preventDefault();reveal();return;}
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(index+(event.key==='ArrowRight'?1:-1),true);}
  });
  addEventListener('hashchange',()=>show(activeFromURL()));
})();
(() => {
  const button=document.querySelector('[data-show-mode]');
  if(!button)return;
  const toggle=on=>{
    document.body.classList.toggle('presentation-mode',on);
    button.setAttribute('aria-pressed',String(on));
    document.dispatchEvent(new Event('cima-mode-change'));
    button.textContent=on?'Выйти из показа':'Режим показа';
    if(on)document.querySelector('.deck-toolbar')?.scrollIntoView({block:'start',behavior:'instant'});
  };
  button.addEventListener('click',()=>toggle(button.getAttribute('aria-pressed')!=='true'));
  document.addEventListener('keydown',evt=>{if(evt.key==='Escape'&&button.getAttribute('aria-pressed')==='true'){toggle(false);button.focus();}});
})();

;(()=>{
  if(typeof document==='undefined'||!document.currentScript||!document.querySelectorAll)return;
  const css=new URL('mobile-tables.css',document.currentScript.src);
  function fitTables(){
    const tables=[...document.querySelectorAll('table')];
    if(!tables.length)return;
    const style=document.createElement('link');
    style.rel='stylesheet';style.href=css.href;document.head.append(style);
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

;(()=>{
  if(typeof document==='undefined'||!document.currentScript||!document.querySelectorAll)return;
  const css=new URL('mobile-tables.css',document.currentScript.src);
  function fitTables(){
    const tables=[...document.querySelectorAll('table')];
    if(!tables.length)return;
    const style=document.createElement('link');
    style.rel='stylesheet';style.href=css.href;document.head.append(style);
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

;(()=>{
  if(typeof document==='undefined'||!document.currentScript||!document.querySelectorAll)return;
  const css=new URL('mobile-tables.css',document.currentScript.src);
  function fitTables(){
    const tables=[...document.querySelectorAll('table')];
    if(!tables.length)return;
    const style=document.createElement('link');
    style.rel='stylesheet';style.href=css.href;document.head.append(style);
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

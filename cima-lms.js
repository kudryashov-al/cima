/* Only navigation chrome: no changes to lesson controls, scores or assessment state. */
(()=>{'use strict';
const src=document.currentScript?.src;if(!src)return;
const base=new URL('.',src),root=document.documentElement,menu=document.getElementById('cima-lms-menu'),header=document.querySelector('.cima-lms-header');
const isMobile=matchMedia('(max-width:720px)');
const languageNav=header?.querySelector('.cima-lms-language');
let languageSwitch=null;
if(languageNav){
 languageSwitch=document.createElement('details');languageSwitch.className='cima-lms-language-switch';
 const summary=document.createElement('summary');
 const selected=languageNav.querySelector('[aria-current]');
 summary.textContent=(selected?.textContent||root.lang||'Language').trim()+' ▾';
 summary.setAttribute('aria-label',languageNav.getAttribute('aria-label')||'Language');
 languageNav.before(languageSwitch);languageSwitch.append(summary,languageNav);
 languageSwitch.addEventListener('keydown',e=>{if(e.key==='Escape'&&isMobile.matches&&languageSwitch.open){languageSwitch.open=false;summary.focus()}});
}
const setMenu=()=>{if(menu)menu.open=!isMobile.matches;if(languageSwitch)languageSwitch.open=!isMobile.matches};
setMenu();isMobile.addEventListener?.('change',setMenu);
const measure=()=>{if(header)root.style.setProperty('--lms-head',Math.ceil(header.getBoundingClientRect().height)+'px')};
measure();if(header&&'ResizeObserver'in window)new ResizeObserver(measure).observe(header);
if(menu)menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&isMobile.matches&&menu.open){menu.open=false;menu.querySelector('summary')?.focus()}});
function localize(a){const h=a.getAttribute('href');if(!h)return;let u;try{u=new URL(h,location.href)}catch{return}
 if((u.hostname==='kudryashov-al.ru'||u.hostname==='www.kudryashov-al.ru')&&/^\/cima(?:\/|$)/.test(u.pathname)){
  const path=u.pathname.replace(/^\/cima\/?/,'');const dest=new URL(path,base);
  dest.search=u.search;dest.hash=u.hash;if(dest.href!==u.href)a.href=dest.href;
 }}
document.querySelectorAll('a[href]').forEach(localize);
// For a started practice attempt, retain the full rules and mode controls in one expandable disclosure.
const attemptHeader=document.querySelector('body.cima-lms-focus header[data-case-groups]');
const objective=document.querySelector('#objective'),casePanel=document.querySelector('#case');
const attemptStatus=document.querySelector('body.cima-lms-focus main > #status');
const attemptTools=document.querySelector('body.cima-lms-focus main > #mockTools');
if(attemptStatus&&attemptTools&&attemptStatus.parentElement===attemptTools.parentElement){
 // Move existing controls, not clones: original calculator click handlers and timer stay intact.
 const toolbar=document.createElement('div');toolbar.className='cima-lms-attempt-toolbar';
 attemptStatus.before(toolbar);toolbar.append(attemptStatus,attemptTools);
 const measureToolbar=()=>root.style.setProperty('--lms-attempt-toolbar',Math.ceil(toolbar.getBoundingClientRect().height)+'px');
 measureToolbar();if('ResizeObserver'in window)new ResizeObserver(measureToolbar).observe(toolbar);
}

if(attemptHeader&&objective&&casePanel){
 const nodes=[...attemptHeader.children].filter(n=>n.matches('p,div.actions'));
 if(nodes.length){
  const info=document.createElement('details');info.className='cima-lms-attempt-rules';
  const summary=document.createElement('summary');
  const lang=root.lang.split('-')[0];summary.textContent={ru:'Правила и режим выполнения',en:'Rules and practice mode',zh:'规则与练习模式',vi:'Quy tắc và chế độ luyện tập'}[lang]||'Instructions';
  info.append(summary);nodes[0].before(info);info.append(...nodes);
  let active=null;
  const update=()=>{const running=!objective.hidden||!casePanel.hidden;
   if(running!==active){active=running;info.open=!running;attemptHeader.classList.toggle('cima-lms-attempt-active',running);}
  };
  new MutationObserver(update).observe(objective,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(update).observe(casePanel,{attributes:true,attributeFilter:['hidden']});update();
 }
}
new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='attributes'&&m.target.matches('a[href]'))localize(m.target);for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches?.('a[href]'))localize(n);n.querySelectorAll?.('a[href]').forEach(localize)}})).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']});
})();
/* Desktop-only LMS navigation width, shared across languages; no assessment/content changes. */
(()=>{'use strict';
const grid=document.querySelector('body.cima-lms-study .cima-lms-grid');
const sidebar=grid?.querySelector(':scope > .cima-lms-sidebar');
const workspace=grid?.querySelector(':scope > .cima-lms-workspace');
if(!grid||!sidebar||!workspace)return;
const wide=matchMedia('(min-width:752px)'),key='cima.lms.sidebarWidth.v1',min=190,divider=12,workspaceMin=550;
let preferred=null,current=0,limit=0,drag=null;
try{const raw=localStorage.getItem(key);if(raw!==null&&Number.isFinite(Number(raw)))preferred=Math.max(min,Math.min(440,Math.round(Number(raw))))}catch{}
const separator=document.createElement('div');separator.className='cima-lms-resizer';separator.setAttribute('role','separator');separator.setAttribute('aria-orientation','vertical');
const labels={ru:'Ширина меню курса',en:'Course navigation width',zh:'课程导航宽度',vi:'Độ rộng menu khóa học'};
separator.setAttribute('aria-label',labels[document.documentElement.lang.split('-')[0]]||labels.en);
if(!sidebar.id)sidebar.id='cima-lms-sidebar-resizable';separator.setAttribute('aria-controls',sidebar.id);separator.tabIndex=-1;sidebar.after(separator);
const defaultWidth=()=>innerWidth<=960?212:innerWidth<=1140?238:272;
const clamp=n=>Math.max(min,Math.min(limit,Math.round(n)));
function render(n){current=clamp(n);grid.style.setProperty('--lms-side-width',current+'px');separator.setAttribute('aria-valuemin',String(min));separator.setAttribute('aria-valuemax',String(limit));separator.setAttribute('aria-valuenow',String(current))}
function save(){preferred=current;try{localStorage.setItem(key,String(preferred))}catch{}}
function sync(){
 const permitted=wide.matches&&!document.body.classList.contains('presentation-mode')&&!grid.closest('.presentation-mode')&&!document.body.querySelector('.presentation-mode');
 limit=Math.min(440,Math.floor(grid.getBoundingClientRect().width)-workspaceMin-divider);
 const active=permitted&&limit>=min;grid.classList.toggle('cima-lms-resizable',active);separator.tabIndex=active?0:-1;
 if(active)render(drag?current:preferred??defaultWidth());
 else if(drag){drag=null;separator.classList.remove('is-dragging')}
}
separator.addEventListener('pointerdown',e=>{if(e.button!==0||!grid.classList.contains('cima-lms-resizable'))return;e.preventDefault();separator.focus();drag={id:e.pointerId,start:e.clientX,width:current};separator.setPointerCapture(e.pointerId);separator.classList.add('is-dragging')});
separator.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)render(drag.width+e.clientX-drag.start)});
function stop(e,commit){if(!drag||drag.id!==e.pointerId)return;const before=drag.width;drag=null;separator.classList.remove('is-dragging');if(separator.hasPointerCapture(e.pointerId))separator.releasePointerCapture(e.pointerId);if(commit)save();else render(before)}
separator.addEventListener('pointerup',e=>stop(e,true));separator.addEventListener('pointercancel',e=>stop(e,false));separator.addEventListener('lostpointercapture',e=>stop(e,false));
separator.addEventListener('keydown',e=>{if(separator.tabIndex<0)return;let target;const delta=e.shiftKey?32:16;switch(e.key){case'ArrowLeft':target=current-delta;break;case'ArrowRight':target=current+delta;break;case'Home':target=min;break;case'End':target=limit;break;default:return}e.preventDefault();render(target);save()});
wide.addEventListener?.('change',sync);window.addEventListener('resize',sync,{passive:true});if('ResizeObserver'in window)new ResizeObserver(sync).observe(grid);
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});if(workspace.querySelector('main'))new MutationObserver(sync).observe(workspace.querySelector('main'),{attributes:true,attributeFilter:['class']});sync();
})();

/* Follow-up: accessible table names and contextual navigation, without changing materials. */
(()=>{'use strict';
const lang=document.documentElement.lang.split('-')[0],file=location.pathname.split('/').pop()||'index.html';
const labels={ru:{table:'Таблица'},en:{table:'Table'},zh:{table:'表格'},vi:{table:'Bảng'}}[lang]||{table:'Table'};
const context={
 'ethics.html':'ethics-theory.html','ethics-principles.html':'ethics-theory.html','ethics-decisions.html':'ethics-theory.html','author-video-map.html':'videos.html','open-flexible-budget.html':'cima-p1.html','ifrs-18.html':'resources.html',
 'official-exam-guide.html':'resources.html','course-videos.html':'videos.html','course-casebook.html':'cima-cases.html','course-open-resources.html':'resources.html','course-ethics.html':'ethics-theory.html','cima-dec23-practice.html':'trainer.html'
};
function tidy(t){return (t||'').replace(/\s+/g,' ').trim()}
function headingBefore(table){
 for(let n=table;n&&n!==document.body;n=n.parentElement){
  for(let prior=n.previousElementSibling;prior;prior=prior.previousElementSibling){
   // Never use text from another table or hidden content as a label.
   if(prior.matches('table,[hidden],template,script,style'))continue;
   if(prior.matches('h1,h2,h3,h4,h5,h6,summary'))return tidy(prior.textContent);
   const hs=[...prior.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h=>!h.closest('[hidden],template'));
   if(hs.length)return tidy(hs.at(-1).textContent);
  }
  if(n.matches('details')){const s=n.querySelector(':scope > summary');if(s)return tidy(s.textContent)}
  if(n.matches('main'))break;
 }
 return tidy(document.querySelector('main h1,h1')?.textContent);
}
function nameTables(){
 for(const [index,t] of [...document.querySelectorAll('table')].entries()){
  if(t.hasAttribute('aria-label')||t.hasAttribute('aria-labelledby')||tidy(t.caption?.textContent))continue;
  const head=headingBefore(t).slice(0,120), cols=[...t.querySelectorAll('thead tr:first-child th,tbody tr:first-child th, :scope > tr:first-child th')].filter(x=>x.closest('table')===t).slice(0,3).map(x=>tidy(x.textContent)).filter(Boolean).join(' / ').slice(0,110);
  t.setAttribute('aria-label',`${labels.table} ${index+1}${head?' — '+head:''}${cols?' ('+cols+')':''}`);
 }
}
function run(){
 const nav=document.querySelector('.cima-lms-sidebar-content');
 if(nav&&context[file]&&!nav.querySelector('[aria-current]')){
  const a=[...nav.querySelectorAll('a[href]')].find(a=>new URL(a.getAttribute('href'),location.href).pathname.split('/').pop()===context[file]);
  if(a){a.classList.add('is-current');a.setAttribute('aria-current','location')}
 }
 if(/^unit-[epf][123]\.html$/.test(file))for(const a of document.querySelectorAll('main a.mat-link'))if(/^[EPF][123]$/.test(tidy(a.textContent)))a.classList.add('cima-code-target');
 if(lang==='zh'&&file==='theory-scs.html')document.querySelector('main nav[aria-label="SCS 书面练习与案例资料"]')?.classList.add('cima-written-links');
 nameTables();
 // Some quizzes display existing tables only after entering a stage. Label newly inserted tables, no scoring hooks.
 new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('table')||n.querySelector?.('table')))))nameTables()}).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();

// Copyright statement for authored learning materials; not a claim to third-party resources.
;(() => {
  function insertCopyright(){
    const footer=document.querySelector('footer.footer');if(!footer||footer.querySelector('.cima-authored-rights'))return;
    const lang=(document.documentElement.lang||'ru').split('-')[0];
    const messages={ru:'Авторские учебные материалы предназначены для индивидуального обучения. Перепубликация, распространение и коммерческое использование без разрешения правообладателя не допускаются, кроме случаев, предусмотренных законом.',en:'Original course materials are for individual study. Republication, distribution and commercial use require the rights holder’s permission, except where permitted by law.',zh:'原创课程资料仅供个人学习。除法律允许的情形外，未经权利人许可，不得转载、传播或用于商业用途。',vi:'Tài liệu học tập do tác giả biên soạn dành cho việc tự học cá nhân. Không được tái xuất bản, phân phối hoặc sử dụng thương mại khi chưa có sự cho phép của chủ sở hữu quyền, trừ trường hợp pháp luật cho phép.'};
    const signature=[...footer.querySelectorAll('p')].find(p=>p.textContent.includes('©'));const target=signature?.parentElement||footer;
    const p=document.createElement('p');p.className='cima-authored-rights';const small=document.createElement('small');small.textContent=messages[lang]||messages.ru;p.append(small);target.append(p);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',insertCopyright,{once:true});else insertCopyright();
})();

/* Direct route back to the author's course catalogue, even with collapsed mobile menus. */
;(() => {
 function installCourseCatalogueLink(){
  const header=document.querySelector('.cima-lms-header');if(!header)return;
  const lang=(document.documentElement.lang||'ru').split('-')[0];
  const routes={ru:{href:'/courses/',label:'Все авторские курсы'},en:{href:'/courses/en/',label:'All author courses'},zh:{href:'/courses/zh/',label:'全部作者课程'},vi:{href:'/courses/vi/',label:'Tất cả khóa học'}};const item=routes[lang]||routes.ru;
  const nav=header.querySelector('.cima-lms-hlinks');
  const mk=(cl)=>{const a=document.createElement('a');a.className=cl;a.href=item.href;a.textContent='← '+item.label;return a;};
  if(nav&&!nav.querySelector('.cima-course-catalogue-desktop'))nav.prepend(mk('cima-course-catalogue-desktop'));
  if(!header.querySelector('.cima-course-catalogue-mobile'))header.append(mk('cima-course-catalogue-mobile'));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installCourseCatalogueLink,{once:true});else installCourseCatalogueLink();
})();

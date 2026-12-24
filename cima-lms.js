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

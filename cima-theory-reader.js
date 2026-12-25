/* Progressive behavior of the original chapter contents only. No grading/data hooks. */
(()=>{
'use strict';
const layout=document.querySelector('body.cima-study-theory main > .cima-theory-layout');
if(!layout)return;
const rail=layout.querySelector(':scope > .cima-theory-rail'),reader=layout.querySelector(':scope > .reader-body');
const workspace=layout.closest('.cima-lms-workspace'),details=rail?.querySelector('details');
const nav=details?.querySelector('nav'),summary=details?.querySelector('summary'),header=document.querySelector('.cima-lms-header');
if(!reader||!nav||!summary||!workspace)return;
const entries=[...nav.querySelectorAll('a[href^="#"]')].map(link=>{
  let id;try{id=decodeURIComponent(link.hash.slice(1));}catch{return null;}
  const section=document.getElementById(id);
  return section&&reader.contains(section)?{link,section}:null;
}).filter(Boolean);
if(!entries.length)return;
// Original chapter contents are ordered by the source DOM; sort defensively.
entries.sort((a,b)=>a.section===b.section?0:a.section.compareDocumentPosition(b.section)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
let wide=null,pending=false;
function syncWidth(){
  // Match the CSS container query (workspace uses a CSS content-box with no padding).
  const next=workspace.getBoundingClientRect().width>=940&&window.innerHeight>=480;
  if(next!==wide){wide=next;details.open=wide;}
}
function update(){
  pending=false;
  syncWidth();
  const desktopHeader=header&&getComputedStyle(header).position==='sticky';
  const top=desktopHeader?Math.ceil(header.getBoundingClientRect().height):0;
  const threshold=top+Math.min(100,window.innerHeight*.12);
  let current=entries[0];
  for(const item of entries){if(item.section.getBoundingClientRect().top<=threshold)current=item;else break;}
  for(const item of entries){
    if(item===current)item.link.setAttribute('aria-current','location');else item.link.removeAttribute('aria-current');
  }
}
function queue(){if(!pending){pending=true;requestAnimationFrame(update);}}
nav.addEventListener('click',event=>{
  const a=event.target.closest?.('a[href^="#"]');
  if(!a||wide||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const entry=entries.find(x=>x.link===a);if(!entry)return;
  details.open=false; // collapse before the default fragment navigation, preserving history and hash
  requestAnimationFrame(()=>{
    if(!entry.section.hasAttribute('tabindex'))entry.section.setAttribute('tabindex','-1');
    entry.section.focus({preventScroll:true});
    entry.section.scrollIntoView({block:'start'});
    queue();
  });
});
details.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&details.open&&!wide){details.open=false;summary.focus();}
});
window.addEventListener('scroll',queue,{passive:true});
window.addEventListener('resize',queue,{passive:true});
window.addEventListener('hashchange',queue);
if('ResizeObserver'in window)new ResizeObserver(queue).observe(workspace);
syncWidth();queue();
})();

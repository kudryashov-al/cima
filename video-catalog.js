'use strict';
(()=>{
 const v=document.querySelector('#cover-film');
 if(!v||v.controls)return;
 const shell=v.closest('[data-course-motion]');
 if(!shell)return;
 const btn=shell.querySelector('[data-motion-toggle]');
 if(!btn)return;
 btn.hidden=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const save=!!navigator.connection?.saveData;
 const setButton=(paused)=>{
   btn.textContent=paused?(btn.dataset.motionPlay||'Включить видео'):(btn.dataset.motionPause||'Остановить видео');
   btn.setAttribute('aria-pressed',String(paused));
   shell.toggleAttribute('data-paused',paused);
 };
 const play=()=>{
   if(!v.src)v.src=v.dataset.clip;
   v.muted=true;
   v.play().then(()=>setButton(false)).catch(()=>setButton(true));
 };
 btn.addEventListener('click',()=>{
   if(v.paused)play();
   else{v.pause();setButton(true);}
 });
 v.addEventListener('error',()=>setButton(true));
 reduced.addEventListener?.('change',event=>{if(event.matches){v.pause();setButton(true);}else if(!save)play();});
 if(reduced.matches||save)setButton(true);
 else play();
})();

'use strict';
const key=[1,2,0,1,2,0];
document.querySelectorAll('[data-ethics-case]').forEach((el,i)=>{
 el.querySelector('[data-check-ethics]').addEventListener('click',()=>{
  const choice=el.querySelector('input:checked');
  const out=el.querySelector('[data-ethics-result]');
  out.textContent=!choice?'Сначала выберите действие.':Number(choice.value)===key[i]?'Верно. Проверьте, как вы объяснили свой выбор.':'Попробуйте еще раз или откройте разбор.';
 });
});
const motion=document.querySelector('[data-course-motion]');
if(motion){
 const btn=motion.querySelector('[data-motion-toggle]');
 btn.hidden=false;
 btn.addEventListener('click',()=>{
  const paused=motion.toggleAttribute('data-paused');
  btn.setAttribute('aria-pressed',String(paused));
  btn.textContent=paused?'Продолжить':'Пауза';
 });
}

'use strict';
const key=[1,2,0,1,2,0];
const ethicsLabels={"ru": ["Сначала выберите действие.", "Верно. Теперь объясните, почему вы выбрали это действие.", "Попробуйте еще раз или откройте разбор.", "Продолжить", "Пауза"], "en": ["Select an action first.", "Correct. Check how you explained your choice.", "Try again or open the worked answer.", "Resume", "Pause"], "zh": ["请先选择一项行动。", "正确。请检查你能否说明作出这一选择的理由。", "请再试一次，或查看解析。", "继续播放", "暂停"], "vi": ["Hãy chọn một hành động trước.", "Chính xác. Hãy kiểm tra lại cách bạn giải thích lựa chọn của mình.", "Hãy thử lại hoặc mở phần phân tích.", "Tiếp tục", "Tạm dừng"]};
const ethicsText=ethicsLabels[document.documentElement.lang.split('-')[0]]||ethicsLabels.ru;
document.querySelectorAll('[data-ethics-case]').forEach((el,i)=>{
 el.querySelector('[data-check-ethics]').addEventListener('click',()=>{
  const choice=el.querySelector('input:checked');
  const out=el.querySelector('[data-ethics-result]');
  out.textContent=!choice?ethicsText[0]:Number(choice.value)===key[i]?ethicsText[1]:ethicsText[2];
 });
});
const motion=document.querySelector('[data-course-motion]');
if(motion && !motion.querySelector("#cover-film")){
 const btn=motion.querySelector('[data-motion-toggle]');
 btn.hidden=false;
 btn.addEventListener('click',()=>{
  const paused=motion.toggleAttribute('data-paused');
  btn.setAttribute('aria-pressed',String(paused));
  btn.textContent=paused?ethicsText[3]:ethicsText[4];
 });
}

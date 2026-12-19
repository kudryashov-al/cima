"use strict";
const i18n = {
  "en": {yes:"Correct.", no:"Review the explanation.",score:(n,k,r)=>"Correct: "+n+" of "+k+(r?". Unanswered: "+r+".":"."),all:"Total: ",single:"One slide at a time",allBtn:"All slides"},
  "zh-Hans": {yes:"正确。",no:"请查看解析。",score:(n,k,r)=>"答对 "+n+" / "+k+(r?"，未答 "+r+" 题。":"。"),all:"共 ",single:"单页显示",allBtn:"全部幻灯片"},
  "vi": {yes:"Đúng.",no:"Xem lại lời giải.",score:(n,k,r)=>"Đúng "+n+" / "+k+(r?". Chưa trả lời: "+r+".":"."),all:"Tổng số: ",single:"Từng trang chiếu",allBtn:"Tất cả trang chiếu"},
  "ru": {yes:"Верно.", no:"Проверьте решение.",score:(n,k,r)=>"Верно: "+n+" из "+k+(r?". Без ответа: "+r+".":"."),all:"Всего: ",single:"По одному слайду",allBtn:"Все слайды"}
};const ui=i18n[document.documentElement.lang]??i18n.ru;
for (const form of document.querySelectorAll("[data-course-quiz]")){
  const questions=[...form.querySelectorAll("fieldset.mat-q[data-correct]")].map(field=>{
    // Draw the card around the native fieldset, not through its legend.
    const card=document.createElement("div");
    card.className="mat-q-card";
    field.replaceWith(card);
    card.append(field);
    const feedback=field.querySelector("[data-qfeedback]");
    return {field,feedback,status:feedback.querySelector("strong")};
  });
  const score=form.querySelector("[data-score]");
  const clearResult=()=>{
    score.textContent="";
    for(const {feedback,status} of questions){
      feedback.hidden=true;
      feedback.classList.remove("ok","no");
      status.textContent="";
    }
  };
  form.addEventListener("change", ev=>{
    if(ev.target.matches('fieldset.mat-q input[type="radio"]'))clearResult();
  });
  form.addEventListener("reset",clearResult);
  form.addEventListener("submit", ev=>{
    ev.preventDefault();
    let n=0,answered=0;
    for(const {field,feedback,status} of questions){
      const sel=field.querySelector("input:checked");
      feedback.hidden=!sel;
      if(sel){
        const ok=sel.value===field.dataset.correct;
        answered++;
        if(ok)n++;
        feedback.classList.toggle("ok",ok);
        feedback.classList.toggle("no",!ok);
        status.textContent=ok?ui.yes:ui.no;
      }
    }
    score.textContent=ui.score(n,questions.length,questions.length-answered);
  });
}
for(const deck of document.querySelectorAll("[data-presentation]")){
  const list=[...deck.querySelectorAll(".mat-slide")],control=deck.querySelector(".mat-deck-controls");let idx=0,all=false;control.hidden=false;
  const prev=deck.querySelector("[data-prev]"),next=deck.querySelector("[data-next]"),view=deck.querySelector("[data-view]"),jump=deck.querySelector("[data-jump]");
  const draw=(scroll=false)=>{
    list.forEach((s,i)=>s.hidden=!all&&i!==idx);prev.disabled=idx===0||all;next.disabled=idx===list.length-1||all;
    view.textContent=all?ui.single:ui.allBtn;jump.value=idx+1;jump.disabled=all;
    deck.querySelector("[data-status]").textContent=all?(ui.all+list.length):((idx+1)+" / "+list.length);
    if(scroll)list[idx].scrollIntoView({block:"start",behavior:"instant"});
  };
  const change=(delta,scroll=false)=>{if(!all){idx=Math.min(list.length-1,Math.max(0,idx+delta));draw(scroll);}};
  prev.addEventListener("click",()=>change(-1));next.addEventListener("click",()=>change(1));
  view.addEventListener("click",()=>{all=!all;draw();});jump.addEventListener("change",()=>{idx=Number(jump.value)-1;draw();});
  window.addEventListener("keydown", ev=>{if(ev.altKey||ev.ctrlKey||ev.metaKey||ev.shiftKey||/^(INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(document.activeElement?.tagName??""))return;
    if(!all&&ev.key==="ArrowLeft"){ev.preventDefault();change(-1,true);}
    if(!all&&ev.key==="ArrowRight"){ev.preventDefault();change(1,true);}
  });
  const hash=location.hash.match(/^#slide-(\d+)$/);if(hash&&+hash[1]<=list.length)idx=+hash[1]-1;
  draw();
}
for(const b of document.querySelectorAll("[data-print]"))b.addEventListener("click",()=>window.print());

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

'use strict';
function budgetModel(percent=70,defer=false) {
  if (!Number.isInteger(percent)||percent<40||percent>90) throw new RangeError('Доля оплаты вне модели');
  const janSales=1200000,febSales=1440000;
  const janReceipts=360000+janSales*percent/100;
  const febReceipts=janSales*(100-percent)/100+febSales*percent/100;
  const janBefore=90000+janReceipts-508200-520000-(defer?0:320000);
  const janDraw=Math.max(0,50000-janBefore);
  const janEnd=janBefore+janDraw;
  const febBefore=janEnd+febReceipts-452000-560000-300000-(defer?320000:0);
  const febDraw=Math.max(0,50000-febBefore);
  const febRepay=Math.min(janDraw,Math.max(0,febBefore-50000));
  return {janReceipts,febReceipts,janBefore,janDraw,janEnd,febBefore,febDraw,febRepay,
    febEnd:febBefore+febDraw-febRepay,febDebt:janDraw+febDraw-febRepay};
}
const quizHints={purchase:'В расход 2 420 кг добавьте остаток на конец и вычтите остаток на начало.',
 cash:'Разделите поступления от январских продаж и декабрьскую задолженность; учтите оплату оборудования.',
 loan:'Посчитайте, сколько не хватает от остатка до целевых 50 000 руб.',
 repay:'От февральских поступлений отнимите все февральские платежи; резерв 50 000 руб. должен сохраниться.'};
function budgetQuiz(values){
  const x=budgetModel(60);
  const expected={purchase:2438,cash:x.janBefore,loan:x.janDraw,repay:x.febRepay};
  return Object.fromEntries(Object.keys(expected).map(k=>{
    const v=String(values[k]??'').replaceAll('−','-').replace(/\s/g,'');
    return [k,/^-?\d+$/.test(v)&&Number(v)===expected[k]];
  }));
}
if (typeof module!=='undefined') module.exports={budgetModel,budgetQuiz};
if (typeof document!=='undefined'){
  const form=document.querySelector('#budget-model');
  if(form){
    const number=new Intl.NumberFormat('ru-RU');
    const money=v=>number.format(v).replace(/^-/, '−')+' ₽';
    const slider=document.querySelector('#collect-percent'), def=document.querySelector('#defer-capex');
    function sync(){
      const p=Number(slider.value), plan=budgetModel(p,def.checked);
      document.querySelector('#collect-label').textContent=p+'%';
      document.querySelectorAll('[data-metric]').forEach(x=>x.textContent=money(plan[x.dataset.metric]));
      document.querySelectorAll('[data-bar]').forEach(x=>{
        const v=plan[x.dataset.bar];
        x.style.setProperty('--mag',Math.abs(v)/12000+'%');
        x.classList.toggle('is-negative',v<0);
      });
    }
    form.addEventListener('input',sync);
    form.addEventListener('reset',()=>requestAnimationFrame(sync));
    sync();
  }
  const quiz=document.querySelector('#budget-quiz');
  if(quiz){
    quiz.addEventListener('submit',e=>{
      e.preventDefault();
      const fields=new FormData(quiz), result=budgetQuiz(Object.fromEntries(fields.entries()));
      const failed=Object.keys(result).filter(k=>!result[k]);
      Object.keys(result).forEach(k=>quiz.elements.namedItem(k).setAttribute('aria-invalid',String(!result[k])));
      document.querySelector('#budget-quiz-result').textContent=failed.length?
        'Верно: '+(4-failed.length)+' из 4. Что перепроверить:\n'+failed.map(k=>quizHints[k]).join('\n'):
        'Все четыре расчета верны. Проверьте, можете ли вы объяснить, почему погашение не равно всему остатку денег.';
    });
  }
}

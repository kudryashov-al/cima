'use strict';
function budgetModel(percent=70,defer=false) {
  if (!Number.isInteger(percent)||percent<40||percent>90) throw new RangeError('Доля оплаты за пределами допустимого диапазона');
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
const budgetLabels={"ru": {"purchase": "К расходу материалов в объеме 2 420 кг прибавьте плановый остаток на конец месяца и вычтите остаток на начало месяца.", "cash": "Рассчитайте поступления в оплату январских продаж и в погашение задолженности покупателей на начало месяца. Не забудьте начальный остаток денежных средств и все январские платежи, включая оплату оборудования.", "loan": "Определите, сколько нужно добавить к остатку до финансирования, чтобы на счете было 50 000 руб.", "repay": "К остатку денег на начало февраля прибавьте поступления, затем вычтите все платежи, кроме погашения кредита. На погашение можно направить сумму сверх резерва 50 000 руб., но не больше остатка кредита.", "start": "Верно: ", "end": " из 4. Что перепроверить:", "success": "Все четыре расчета верны. Объясните, почему на погашение кредита нельзя направить весь остаток денежных средств.", "number": "ru-RU"}, "en": {"purchase": "Add closing inventory to usage of 2 420 kg, then deduct opening inventory.", "cash": "Separate receipts from January sales and December receivables. Include the payment for equipment.", "loan": "Calculate how much cash is needed to reach the 50 000 rouble target.", "repay": "Deduct all February payments from February receipts. Preserve the 50 000 rouble reserve.", "start": "Correct: ", "end": " of 4. Check the following:", "success": "All four calculations are correct. Explain why loan repayment is not equal to the full cash balance.", "number": "en-GB"}, "zh": {"purchase": "在耗用量 2 420 千克的基础上加上期末存货，再扣除期初存货。", "cash": "区分 1 月销售收款与 12 月应收账款回款，并计入设备付款。", "loan": "计算现金余额距离 50 000 卢布目标还差多少。", "repay": "从 2 月收款中扣除 2 月的所有付款，并保留 50 000 卢布的储备。", "start": "答对 ", "end": " / 4。请复核以下内容：", "success": "四项计算均正确。请解释为什么还款金额并不等于全部现金余额。", "number": "zh-CN"}, "vi": {"purchase": "Cộng tồn kho cuối kỳ vào lượng sử dụng 2 420 kg rồi trừ tồn kho đầu kỳ.", "cash": "Tách khoản thu từ doanh số tháng Một và công nợ tháng Mười Hai. Tính cả khoản thanh toán thiết bị.", "loan": "Tính số tiền còn thiếu để đạt mức tiền mặt mục tiêu 50 000 rúp.", "repay": "Trừ toàn bộ khoản chi tháng Hai khỏi khoản thu tháng Hai. Phải giữ lại dự trữ 50 000 rúp.", "start": "Đúng ", "end": " / 4. Kiểm tra lại các mục sau:", "success": "Cả bốn phép tính đều đúng. Hãy giải thích vì sao số tiền trả nợ không bằng toàn bộ số dư tiền mặt.", "number": "vi-VN"}};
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
  const quizHints=budgetLabels[document.documentElement.lang.split('-')[0]]||budgetLabels.ru;
  const form=document.querySelector('#budget-model');
  if(form){
    const number=new Intl.NumberFormat(quizHints.number);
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
        quizHints.start+(4-failed.length)+quizHints.end+'\n'+failed.map(k=>quizHints[k]).join('\n'):
        quizHints.success;
    });
  }
}

(() => {
'use strict';
const $ = id => document.getElementById(id);
const key = 'cima-mcs-regiontech-study-v1';
const slot = 45 * 60000;
const titles = ['Модель услуги и решение о пилоте','Качество обслуживания и передача риска','Риск результата и позиция кредитора','Внутригрупповые операции и отчет совету'];
const blank = () => ({ phase: 0, deadline: 0, began: 0, answers: ['', '', '', ''] });
let st = blank();
let retains = true;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Number.isInteger(saved.phase) && saved.phase >= 0 && saved.phase <= 5 &&
      Number.isFinite(saved.deadline) && Number.isFinite(saved.began) &&
      Array.isArray(saved.answers) && saved.answers.length === 4 && saved.answers.every(s => typeof s === 'string')) st = saved;
} catch { retains = false; }
function save() {
  if (retains) {
    try { localStorage.setItem(key, JSON.stringify(st)); }
    catch { retains = false; }
  }
  $('storage-note').hidden = retains;
}
function updateClock() {
  if (st.phase === 0 || st.phase === 5) return;
  const now = Date.now();
  if (now >= st.deadline) {
    let jumped = 0;
    while (st.phase <= 4 && now >= st.deadline) {
      st.phase += 1; jumped += 1;
      st.deadline += slot;
    }
    if (st.phase === 5) st.deadline = 0;
    save(); render();
    $('update').textContent = st.phase === 5 ? 'Время истекло. Открыт разбор.' :
      jumped > 1 ? 'Время предыдущих блоков истекло. Открыт текущий блок.' : 'Время блока истекло. Открыт следующий блок.';
    return;
  }
  const left = Math.max(0, Math.ceil((st.deadline - now) / 1000));
  $('clock').textContent = Math.floor(left / 60).toString().padStart(2,'0') + ':' + (left % 60).toString().padStart(2,'0');
}
function render() {
  $('intro').hidden = st.phase !== 0;
  $('run').hidden = st.phase < 1 || st.phase > 4;
  $('review').hidden = st.phase !== 5;
  for (let i=1; i <= 4; i++) $('task-' + i).hidden = st.phase !== i;
  if (st.phase >= 1 && st.phase <= 4) {
    $('stage-name').textContent = 'Блок ' + st.phase + ' из 4. ' + titles[st.phase - 1];
    $('answer').value = st.answers[st.phase - 1];
    $('next').textContent = st.phase === 4 ? 'Завершить и открыть разбор' : 'Завершить блок';
    updateClock();
  }
  if (st.phase === 5) {
    for (let i=1; i <= 4; i++) {
      $('response-' + i).textContent = st.answers[i-1] || 'Ответ не введен.';
    }
  }
  $('storage-note').hidden = retains;
}
const focusStage = () => (st.phase === 5 ? $('review-title') : $('stage-name')).focus();
$('begin').addEventListener('click', () => {
  st = blank(); st.phase = 1; st.began = Date.now(); st.deadline = st.began + slot;
  save(); render(); focusStage();
});
$('answer').addEventListener('input', () => {
  if (st.phase >= 1 && st.phase <= 4) {
    st.answers[st.phase - 1] = $('answer').value; save();
  }
});
$('next').addEventListener('click', () => {
  if (st.phase < 1 || st.phase > 4) return;
  if (Date.now() >= st.deadline) { updateClock(); return; }
  if (!window.confirm('Перейти дальше? Вернуться к этому блоку нельзя.')) return;
  st.answers[st.phase-1] = $('answer').value;
  st.phase += 1;
  st.deadline = st.phase === 5 ? 0 : Date.now() + slot;
  save(); render(); focusStage();
});
$('restart').addEventListener('click', () => {
  if (!window.confirm('Удалить ответы этой тренировки и начать заново?')) return;
  st = blank(); save(); render(); $('begin').focus();
});
$('download').addEventListener('click', () => {
  if (st.phase !== 5) return;
  const content = ['Практикум CIMA. MCS: РегионТех Сервис',
    ...st.answers.map((x,i) => 'Блок ' + (i+1) + '. ' + titles[i] + '\n' + (x || 'Ответ не введен.'))].join('\n\n');
  const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
  const el = document.createElement('a');
  el.href = url; el.download = 'MCS-RegionTech-otvety.txt'; document.body.append(el); el.click(); el.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateClock(); });
render();
setInterval(updateClock, 1000);
})();

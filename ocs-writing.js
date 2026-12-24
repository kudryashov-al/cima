(() => {
'use strict';
const $ = id => document.getElementById(id);
const strict = new URLSearchParams(location.search).get('mode') === 'strict';
const key = strict ? 'cima-ocs-ladoga-study-strict-v1' : 'cima-ocs-ladoga-study-v1';
$(strict ? 'mode-strict' : 'mode-guided').setAttribute('aria-current', 'page');
$('mode-status').textContent = strict ? 'Режим без подсказок' : 'Режим с подсказками';
$('mode-status').hidden = false;
for (const hint of document.querySelectorAll('[data-guided-hint]')) {
  if (strict) hint.remove();
  else hint.hidden = false;
}
let reviewLoad = null;
function loadReview() {
  if (reviewLoad || st.phase !== review || stale) return;
  const started = st.began;
  const status = $('review-status');
  status.textContent = 'Загружаются примеры ответов и критерии.';
  reviewLoad = fetch('./ocs-pismennaya-razbor.html?v=1', {credentials: 'same-origin'})
    .then(r => { if (!r.ok) throw new Error('Review not available'); return r.text(); })
    .then(body => {
      const data = new DOMParser().parseFromString(body, 'text/html').querySelector('#solution-content');
      if (!data || [...data.content.children].filter(el => el.tagName === 'DETAILS').length !== n ||
          !st.answers.every((_, i) => data.content.querySelector('#response-' + (i + 1)))) throw new Error('Incomplete review');
      if (st.phase !== review || st.began !== started || stale) return;
      const content = data.content.cloneNode(true);
      for (let i = 1; i <= n; i++) content.querySelector('#response-' + i).textContent = st.answers[i - 1] || 'Ответ не введен.';
      $('models').replaceChildren(content);
      status.textContent = 'Примеры ответов и критерии доступны.';
    }).catch(() => {
      if (st.phase !== review || st.began !== started || stale) return;
      reviewLoad = null;
      status.textContent = 'Разбор не удалось загрузить. Можно скачать свои ответы.';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Повторить загрузку разбора';
      retry.addEventListener('click', loadReview, {once: true});
      status.append(' ', retry);
    });
}
const slot = 45 * 60000;
const titles = ['Калькуляция и операционный бюджет','Производственные затраты и показатели','Отчетность, этика и специальный заказ','Оборотный капитал и кредитные условия'];
const blank = () => ({ phase: 0, deadline: 0, began: 0, answers: ['', '', '', ''] });
const n = titles.length, review = n + 1;
let st = blank(), retains = true, persisted = null, stale = false, ticking = false, warning = '';
try {
  persisted = localStorage.getItem(key);
  const saved = JSON.parse(persisted);
  if (saved && Number.isInteger(saved.phase) && saved.phase >= 0 && saved.phase <= review &&
      Number.isFinite(saved.deadline) && Number.isFinite(saved.began) &&
      Array.isArray(saved.answers) && saved.answers.length === n && saved.answers.every(s => typeof s === 'string')) st = saved;
} catch { retains = false; }

const conflict = document.createElement('div');
conflict.id = 'draft-conflict';
conflict.className = 'info';
conflict.setAttribute('role', 'alert');
conflict.hidden = true;
const info = document.createElement('p');
info.textContent = 'Черновик изменился в другой вкладке. В этой вкладке ответы и таймер больше не обновляются. При необходимости скачайте текст ответа, затем откройте актуальный черновик.';
const refresh = document.createElement('button');
refresh.type = 'button';
refresh.textContent = 'Открыть актуальный черновик';
refresh.addEventListener('click', () => location.reload());
conflict.append(info, refresh);
$('storage-note').before(conflict);
const backup = document.createElement('button');
backup.type = 'button';
backup.id = 'backup-draft';
backup.textContent = 'Скачать черновик';
$('next').after(backup);

function confirmCurrent() {
  if (stale) return false;
  if (retains) {
    let stored;
    try { stored = localStorage.getItem(key); }
    catch { retains = false; $('storage-note').hidden = false; return true; }
    if (stored !== persisted) {
      stale = true;
      conflict.hidden = false;
      for (const id of ['begin', 'next', 'restart', 'download']) $(id).disabled = true;
      $('answer').readOnly = true;
      backup.textContent = 'Скачать текст этой вкладки';
      return false;
    }
  }
  return true;
}

function save() {
  if (retains) {
    try {
      const content = JSON.stringify(st);
      localStorage.setItem(key, content);
      persisted = content;
    } catch { retains = false; }
  }
  $('storage-note').hidden = retains;
}

// Serialize all changes under one same-origin storage key, then recheck the
// saved snapshot. A tab with an outdated snapshot is never allowed to write.
function mutate(action) {
  const apply = () => { if (confirmCurrent()) action(); };
  if (retains && navigator.locks?.request) {
    let entered = false;
    return navigator.locks.request(key, () => { entered = true; apply(); }).catch(error => {
      if (entered) throw error;
      apply(); // The storage guard also applies where the lock is unavailable.
    });
  }
  apply();
  return Promise.resolve();
}

function advanceExpired(now) {
  if (st.phase < 1 || st.phase > n || now < st.deadline) return false;
  const shouldFocus = !document.hidden && $('run').contains(document.activeElement);
  let jumped = 0;
  while (st.phase <= n && now >= st.deadline) {
    st.phase += 1;
    jumped += 1;
    st.deadline += slot;
  }
  if (st.phase === review) st.deadline = 0;
  save();
  render();
  $('update').textContent = st.phase === review ? 'Время истекло. Открыт разбор.' :
    (jumped > 1 ? 'Время предыдущих блоков истекло. ' : 'Время блока истекло. ') + $('stage-name').textContent;
  if (shouldFocus) focusStage();
  return true;
}

function showClock(now = Date.now()) {
  const left = Math.max(0, Math.ceil((st.deadline - now) / 1000));
  $('clock').textContent = Math.floor(left / 60).toString().padStart(2, '0') + ':' + (left % 60).toString().padStart(2, '0');
}

function updateClock() {
  if (!confirmCurrent() || st.phase < 1 || st.phase > n) return;
  const now = Date.now();
  const remaining = st.deadline - now;
  showClock(now);
  const threshold = remaining <= 60000 ? 1 : remaining <= 300000 ? 5 : 0;
  const notice = st.deadline + ':' + threshold;
  if (remaining > 0 && threshold && warning !== notice && !document.hidden) {
    warning = notice;
    $('update').textContent = threshold === 1 ? 'До конца блока осталось не больше минуты.' : 'До конца блока осталось не больше пяти минут.';
  }
  if (now >= st.deadline && !ticking) {
    ticking = true;
    void mutate(() => advanceExpired(Date.now())).finally(() => { ticking = false; });
  }
}

function render() {
  $('intro').hidden = st.phase !== 0;
  $('run').hidden = st.phase < 1 || st.phase > n;
  $('review').hidden = st.phase !== review;
  for (let i = 1; i <= n; i++) $('task-' + i).hidden = st.phase !== i;
  if (st.phase >= 1 && st.phase <= n) {
    $('stage-name').textContent = 'Блок ' + st.phase + ' из ' + n + '. ' + titles[st.phase - 1];
    $('answer').value = st.answers[st.phase - 1];
    $('next').textContent = st.phase === n ? 'Завершить и открыть разбор' : 'Завершить блок';
    showClock();
  }
  if (st.phase === review) {
    loadReview();
  }
  $('storage-note').hidden = retains;
}

const focusStage = () => (st.phase === review ? $('review-title') : $('stage-name')).focus();
$('begin').addEventListener('click', () => {
  void mutate(() => {
    if (st.phase !== 0) return;
    st = blank();
    st.phase = 1;
    st.began = Date.now();
    st.deadline = st.began + slot;
    $('update').textContent = '';
    save(); render(); focusStage();
  });
});
$('answer').addEventListener('input', () => {
  const phase = st.phase, deadline = st.deadline, value = $('answer').value, inputTime = Date.now();
  void mutate(() => {
    if (phase < 1 || phase > n || st.phase !== phase || st.deadline !== deadline) return;
    if (inputTime >= deadline) { advanceExpired(inputTime); return; }
    st.answers[phase - 1] = value;
    save();
  });
});
$('next').addEventListener('click', () => {
  if (!confirmCurrent() || st.phase < 1 || st.phase > n) return;
  const phase = st.phase, deadline = st.deadline;
  if (Date.now() >= deadline) { updateClock(); return; }
  const approved = window.confirm('Перейти дальше? Вернуться к этому блоку нельзя.');
  void mutate(() => {
    if (st.phase !== phase || st.deadline !== deadline) return;
    const now = Date.now();
    if (advanceExpired(now) || !approved) return;
    st.phase += 1;
    st.deadline = st.phase === review ? 0 : now + slot;
    $('update').textContent = '';
    save(); render(); focusStage();
  });
});
$('restart').addEventListener('click', () => {
  if (!confirmCurrent() || st.phase !== review) return;
  if (!window.confirm('Удалить ответы этой тренировки и начать заново?')) return;
  void mutate(() => {
    if (st.phase !== review) return;
    st = blank();
    reviewLoad = null;
    $('models').replaceChildren();
    $('review-status').textContent = '';
    $('update').textContent = '';
    save(); render(); $('begin').focus();
  });
});
function exportAnswers(draft) {
  const current = confirmCurrent();
  if (draft ? st.phase < 1 || st.phase > n : !current || st.phase !== review) return;
  const answers = st.answers.slice(0, draft ? st.phase : n);
  if (draft) answers[st.phase - 1] = $('answer').value;
  const content = ['Практикум CIMA. OCS: Ладога Оснастка',
    ...answers.map((x,i) => 'Блок ' + (i+1) + '. ' + titles[i] + '\n' + (x || 'Ответ не введен.'))].join('\n\n');
  const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
  const el = document.createElement('a');
  el.href = url; el.download = (draft ? 'Chernovik-' : '') + (strict ? 'OCS-Ladoga-bez-podskazok-otvety.txt' : 'OCS-Ladoga-otvety.txt'); document.body.append(el); el.click(); el.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('download').addEventListener('click', () => { void mutate(() => exportAnswers(false)); });
backup.addEventListener('click', () => exportAnswers(true));
window.addEventListener('storage', e => {
  if (e.storageArea === localStorage && (e.key === key || e.key === null)) confirmCurrent();
});
window.addEventListener('focus', updateClock);
window.addEventListener('pageshow', updateClock);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateClock(); });
render();
updateClock();
setInterval(updateClock, 1000);
})();

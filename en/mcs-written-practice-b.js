(() => {
'use strict';
const $ = id => document.getElementById(id);
const key = 'cima-mcs-en-loopline-variant-b-v1';
const slot = 45 * 60000;
const titles = Array.from(document.querySelectorAll('[data-section-title]'), x => x.dataset.sectionTitle);
let modelPromise;
function prepareReview() {
  if (modelPromise) return;
  const started = st.began;
  const status = $('models-status');
  status.textContent = 'Loading the model answers and marking guides…';
  modelPromise = fetch('./mcs-written-review-b.html', {credentials: 'same-origin'})
    .then(response => { if (!response.ok) throw new Error('Review unavailable'); return response.text(); })
    .then(text => {
      const source = new DOMParser().parseFromString(text, 'text/html');
      const models = source.querySelector('template#models')?.content;
      if (!models) throw new Error('Review template missing');
      for (let i = 1; i <= titles.length; i++) {
        const match = models.querySelector('section[data-model="' + i + '"]');
        if (!match) throw new Error('Incomplete review');
      }
      if (st.phase !== review || st.began !== started || stale) { modelPromise = undefined; return; }
      for (let i = 1; i <= titles.length; i++) {
        const match = models.querySelector('section[data-model="' + i + '"]');
        $('model-' + i).replaceChildren(...match.childNodes);
      }
      status.textContent = 'Model answers and marking guides are ready.';
    }).catch(() => {
      modelPromise = undefined;
      status.textContent = 'The model answers could not be loaded. Your written answers are still available in the review.';
      if (st.phase === review && !stale) {
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = 'Retry loading model answers';
        retry.addEventListener('click', prepareReview, {once:true});
        status.append(' ', retry);
      }
    });
}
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
info.textContent = 'The draft changed in another tab. This tab can no longer change the answers or timer. You can download this tab’s text, then reload the current draft.';
const refresh = document.createElement('button');
refresh.type = 'button';
refresh.textContent = 'Reload current draft';
refresh.addEventListener('click', () => location.reload());
conflict.append(info, refresh);
$('storage-note').before(conflict);
const backup = document.createElement('button');
backup.type = 'button';
backup.id = 'backup-draft';
backup.textContent = 'Download draft';
$('next').after(backup);

// Keep forward confirmation in the training page. Native browser dialogs can
// be suppressed, and an open native dialog pauses the on-screen timer.
const confirmLabels = ['Stay on this section', 'Continue'];
const blockPrompt = document.createElement('dialog');
blockPrompt.setAttribute('aria-labelledby', 'loopline-confirm-message');
Object.assign(blockPrompt.style, {
  maxInlineSize: 'min(34rem, calc(100% - 2rem))', boxSizing: 'border-box',
  margin: 'auto', padding: '1rem', border: '1px solid #d9d1c3',
  borderRadius: '.65rem', background: '#fffdf8', color: '#282720'
});
const blockMessage = document.createElement('p');
blockMessage.id = 'loopline-confirm-message';
blockMessage.textContent = 'Move on? You cannot return to this section.';
const blockActions = document.createElement('div');
blockActions.className = 'actions';
const stay = document.createElement('button');
stay.type = 'button';
stay.className = 'secondary';
stay.textContent = confirmLabels[0];
const continueBlock = document.createElement('button');
continueBlock.type = 'button';
continueBlock.textContent = confirmLabels[1];
blockActions.append(stay, continueBlock);
blockPrompt.append(blockMessage, blockActions);
$('run').append(blockPrompt);
let pendingAdvance = null, advancing = false;
function closeBlockPrompt(returnFocus = false) {
  pendingAdvance = null;
  if (blockPrompt.open && typeof blockPrompt.close === 'function') blockPrompt.close();
  else blockPrompt.removeAttribute('open');
  if (returnFocus && !$('next').disabled) $('next').focus({preventScroll: true});
}
stay.addEventListener('click', () => closeBlockPrompt(true));
blockPrompt.addEventListener('cancel', event => {
  event.preventDefault();
  closeBlockPrompt(true);
});
continueBlock.addEventListener('click', () => {
  if (!pendingAdvance || advancing) return;
  const {phase, deadline} = pendingAdvance;
  advancing = true;
  closeBlockPrompt();
  void mutate(() => {
    if (st.phase !== phase || st.deadline !== deadline) return;
    const now = Date.now();
    if (advanceExpired(now)) return;
    st.phase += 1;
    st.deadline = st.phase === review ? 0 : now + slot;
    $('update').textContent = '';
    save(); render(); focusStage();
  }).finally(() => { advancing = false; });
});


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
      backup.textContent = 'Download this tab’s text';
      closeBlockPrompt();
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
  $('update').textContent = st.phase === review ? 'Time is up. Review is now available.' :
    (jumped > 1 ? 'Earlier sections have expired. ' : 'Time for the previous section has ended. Now open: ') + $('stage-name').textContent;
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
    $('update').textContent = threshold === 1 ? 'One minute or less remains.' : 'Five minutes or less remain.';
  }
  if (now >= st.deadline && !ticking) {
    ticking = true;
    void mutate(() => advanceExpired(Date.now())).finally(() => { ticking = false; });
  }
}

function render() {
  if (pendingAdvance && (st.phase !== pendingAdvance.phase || st.deadline !== pendingAdvance.deadline)) closeBlockPrompt();
  $('intro').hidden = st.phase !== 0;
  $('run').hidden = st.phase < 1 || st.phase > n;
  $('review').hidden = st.phase !== review;
  for (let i = 1; i <= n; i++) $('task-' + i).hidden = st.phase !== i;
  if (st.phase >= 1 && st.phase <= n) {
    $('stage-name').textContent =  'Section ' + st.phase + ' of ' + n + '. ' + titles[st.phase - 1];
    $('answer').value = st.answers[st.phase - 1];
    $('next').textContent = st.phase === n ? 'Finish and open review' : 'Finish section';
    showClock();
  }
  if (st.phase === review) {
    for (let i = 1; i <= n; i++) {
      const target = $('revisit-' + i);
      if (!target.hasChildNodes()) target.append(...Array.from($('task-' + i).childNodes, x => x.cloneNode(true)));
    }
    prepareReview();
    for (let i = 1; i <= n; i++) $('response-' + i).textContent = st.answers[i - 1] || 'No answer entered.';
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
  if (pendingAdvance || advancing || !confirmCurrent() || st.phase < 1 || st.phase > n) return;
  const phase = st.phase, deadline = st.deadline;
  if (Date.now() >= deadline) { updateClock(); return; }
  pendingAdvance = {phase, deadline};
  continueBlock.textContent = phase === n ? 'Finish and open review' : confirmLabels[1];
  if (typeof blockPrompt.showModal === 'function') {
    try { blockPrompt.showModal(); }
    catch { blockPrompt.setAttribute('open', ''); }
  } else {
    blockPrompt.setAttribute('open', '');
  }
  stay.focus();
});
$('restart').addEventListener('click', () => {
  if (!confirmCurrent() || st.phase !== review) return;
  if (!window.confirm('Delete this practice attempt and start again?')) return;
  void mutate(() => {
    if (st.phase !== review) return;
    st = blank();
    modelPromise = undefined;
    $('models-status').textContent = '';
    for (let i = 1; i <= n; i++) $('model-' + i).replaceChildren();
    $('update').textContent = '';
    save(); render(); $('begin').focus();
  });
});
function exportAnswers(draft) {
  const current = confirmCurrent();
  if (draft ? st.phase < 1 || st.phase > n : !current || st.phase !== review) return;
  const answers = st.answers.slice(0, draft ? st.phase : n);
  if (draft) answers[st.phase - 1] = $('answer').value;
  const content = ['CIMA practice. Management Case Study, Variant B',
    ...answers.map((x,i) =>  'Section ' + (i+1) + '. ' + titles[i] + '\n' + (x || 'No answer entered.'))].join('\n\n');
  const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
  const el = document.createElement('a');
  el.href = url; el.download = (draft ?  'Draft-' : '') + 'MCS-LoopLine-Variant-B-answers.txt'; document.body.append(el); el.click(); el.remove();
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

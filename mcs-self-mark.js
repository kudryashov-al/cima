(() => {
'use strict';
const review = document.querySelector('#review[data-mcs-attempt-key]');
if (!review) return;
const lang = document.documentElement.lang.toLowerCase().split('-')[0];
const strings = {
  ru: {title:'Самостоятельная оценка ответов', guide:'Сверьте ответы с критериями и укажите баллы за каждую подзадачу. Учебные баллы не переводятся в официальную шкалу CIMA.', task:'Подзадача {task}', max:'из {cap}', rubric:'Критерии для {task}', blank:'Заполнено: {count} из 8. Итог появится после заполнения всех полей.', partial:'Заполнено: {count} из 8. По заполненным полям: {sum} из {max}.', total:'Учебный итог: {sum} из 100.', invalid:'В отмеченных полях укажите целое число от 0 до указанного максимума.', local:'Ведомость сохраняется в этом браузере для данной попытки.', temporary:'Ведомость не сохранится после закрытия этой страницы.', stale:'Черновик изменился в другой вкладке. Обновите страницу, чтобы продолжить.'},
  en: {title:'Manual self-assessment', guide:'Compare your answers with the rubric and award yourself marks for each requirement. This is a practice score, not an official CIMA result.', task:'Requirement {task}', max:'of {cap}', rubric:'Rubric for {task}', blank:'Completed: {count} of 8. Fill all fields to see the total.', partial:'Completed: {count} of 8. Entered marks: {sum} of {max}.', total:'Practice total: {sum} out of 100.', invalid:'In each marked field, enter a whole number from 0 to the stated maximum.', local:'This sheet is saved in this browser for this attempt.', temporary:'This sheet will not be saved after you close this page.', stale:'The draft changed in another tab. Reload this page to continue.'},
  zh: {title:'手动自评', guide:'对照评分细则，为每道小题填写得分。这是练习自评，不是 CIMA 官方成绩。', task:'小题 {task}', max:'满分 {cap}', rubric:'查看 {task} 的评分细则', blank:'已填 {count} 项，共 8 项。填完后显示总分。', partial:'已填 {count} 项，共 8 项。已填项目得分：{sum} / {max}。', total:'练习总分：{sum} / 100。', invalid:'请在标记的输入框中填写从 0 到该项满分的整数。', local:'本次练习的自评表仅保存在此浏览器。', temporary:'关闭此页面后，自评表不会保留。', stale:'草稿已在另一标签页更改。请刷新此页面后继续。'},
  vi: {title:'Tự chấm điểm', guide:'Đối chiếu bài làm với tiêu chí và tự cho điểm từng yêu cầu. Đây là điểm luyện tập, không phải kết quả chính thức của CIMA.', task:'Yêu cầu {task}', max:'trên {cap}', rubric:'Tiêu chí cho {task}', blank:'Đã điền {count} trên 8 ô. Điền đủ để xem tổng điểm.', partial:'Đã điền {count} trên 8 ô. Điểm các ô đã điền: {sum} trên {max}.', total:'Tổng điểm luyện tập: {sum} trên 100.', invalid:'Trong ô được đánh dấu, nhập số nguyên từ 0 đến điểm tối đa của ô.', local:'Phiếu tự chấm của lượt này chỉ lưu trong trình duyệt này.', temporary:'Phiếu tự chấm không được lưu sau khi đóng trang này.', stale:'Bản nháp đã thay đổi ở thẻ khác. Hãy tải lại trang để tiếp tục.'}
};
const t = strings[lang];
if (!t) return;
const key = review.dataset.mcsAttemptKey;
const sheetKey = 'cima-mcs-manual-score-v1:' + key;
const fmt = (text, values) => text.replace(/\{(\w+)\}/g, (_, k) => values[k]);
const get = id => document.getElementById(id);
const roots = [1,2,3,4].map(i => get('model-' + i));
if (roots.some(el => !el)) return;
let storage;
try { storage = window.localStorage; } catch {}
let panel, active, draftHidden = review.hidden;
const state = () => {
  if (!storage) return null;
  try { return JSON.parse(storage.getItem(key)); } catch { return null; }
};
const writable = () => !review.hidden && (get('draft-conflict')?.hidden ?? true);
const session = () => {
  const s = state();
  if (s?.phase === 5 && Number.isSafeInteger(s.began) && s.began > 0) return String(s.began);
  return null;
};
function rubric() {
  const schema = [];
  roots.forEach((root, i) => {
    const nodes = [...root.querySelectorAll('h4[data-mcs-requirement][data-mcs-cap][data-mcs-rubric-revision]')];
    if (nodes.length !== 2) return;
    nodes.forEach((h, j) => {
      const task = (i+1)+'.'+(j+1), cap = Number(h.dataset.mcsCap), revision = h.dataset.mcsRubricRevision;
      if (h.dataset.mcsRequirement === task && h.id === 'mcs-rubric-'+(i+1)+'-'+(j+1) && Number.isInteger(cap) && cap > 0 && /^[a-f0-9]{16}$/.test(revision)) schema.push({task,cap,revision,anchor:h.id});
    });
  });
  return schema.length === 8 && schema.reduce((a,k)=>a+k.cap,0) === 100 ? schema : null;
}
function readSheet(a) {
  if (!storage || !a.token) return null;
  try {
    const d = JSON.parse(storage.getItem(sheetKey));
    if (d?.attempt !== a.token || d.schema !== a.schema || !Array.isArray(d.entries) || d.entries.length !== 8) return null;
    return d.entries.map((v,i) => Number.isInteger(v) && v >= 0 && v <= a.rubric[i].cap ? v : null);
  } catch { return null; }
}
function writeSheet(a, index, value) {
  if (!storage || !a.token) return;
  const apply = () => {
    if (active !== a || !writable() || session() !== a.token) return;
    try {
      // Merge the field the student edited rather than overwriting the whole sheet from a stale view.
      const entries = readSheet(a) || Array(8).fill(null);
      entries[index] = value;
      storage.setItem(sheetKey, JSON.stringify({attempt:a.token,schema:a.schema,entries}));
    } catch { a.persistence.textContent = t.temporary; }
  };
  if (navigator.locks?.request) {
    void navigator.locks.request(sheetKey, apply).catch(apply);
  } else apply();
}
function amount(input, cap) {
  if (input.validity.badInput) return {invalid:true,value:null};
  if (!input.value) return {invalid:false,value:null};
  if (!/^\d+$/.test(input.value) || !Number.isSafeInteger(Number(input.value)) || +input.value > cap) return {invalid:true,value:null};
  return {invalid:false,value:Number(input.value)};
}
function summary(a) {
  let n=0, total=0, max=0, invalid=false;
  a.inputs.forEach((input,i) => {
    const x = amount(input,a.rubric[i].cap);
    input.setAttribute('aria-invalid',String(x.invalid));
    invalid ||= x.invalid;
    if (x.value !== null) { n++; total+=x.value; max+=a.rubric[i].cap; }
  });
  a.result.textContent = fmt(n===8 ? t.total : n ? t.partial : t.blank,{count:n,sum:total,max});
  a.error.textContent = invalid ? t.invalid : '';
}
const el = (name, text) => {
  const x = document.createElement(name);
  if (text) x.textContent = text;
  return x;
};
function mount(schema, token) {
  const a = {token,rubric:schema, schema:schema.map(x=>x.revision+':'+x.cap).join('|'),inputs:[]};
  const saved = readSheet(a) || Array(8).fill(null);
  panel = el('section');
  panel.id = 'mcs-self-mark';
  panel.setAttribute('aria-labelledby','mcs-self-mark-title');
  const title = el('h3',t.title);
  title.id = 'mcs-self-mark-title';
  const guide = el('p',t.guide); guide.id = 'mcs-self-mark-help';
  const grid = el('div'); grid.className = 'mcs-mark-grid';
  a.error = el('p'); a.error.id = 'mcs-self-mark-error'; a.error.setAttribute('role','status');
  a.result = el('output'); a.result.id = 'mcs-self-mark-result'; a.result.setAttribute('role','status'); a.result.setAttribute('aria-atomic','true');
  a.persistence = el('p',a.token ? t.local : t.temporary); a.persistence.className='mcs-mark-note';
  schema.forEach((r,i) => {
    const box=el('div'); box.className='mcs-mark-field';
    const label=el('label',fmt(t.task,r)); const id='mcs-mark-'+r.task.replace('.','-'); label.htmlFor=id;
    const input=el('input'); input.id=id; input.type='number'; input.min='0'; input.max=String(r.cap); input.step='1'; input.inputMode='numeric'; input.autocomplete='off';
    input.setAttribute('aria-describedby',id+'-limit mcs-self-mark-error');
    input.value=saved[i]===null?'':String(saved[i]);
    const limit=el('span',fmt(t.max,r)); limit.id=id+'-limit';
    const row=el('div'); row.className='mcs-mark-row'; row.append(input,limit);
    const link=el('a',fmt(t.rubric,r)); link.href='#'+r.anchor;
    box.append(label,row,link); grid.append(box); a.inputs.push(input);
    input.addEventListener('input', () => {
      if (!writable() || (a.token && session() !== a.token)) { sync(); return; }
      summary(a);
      writeSheet(a,i,amount(input,r.cap).value);
    });
  });
  panel.append(title,guide,grid,a.error,a.result,a.persistence);
  get('models-status').after(panel);
  active = a;
  summary(a);
}
function disable(a) {
  a.inputs.forEach(input => { input.readOnly = true; });
  a.persistence.textContent = t.stale;
}
function sync() {
  const visible = !review.hidden;
  if (!visible) {
    if (!draftHidden && active?.token && storage) {
      const s = state();
      try {
        // Reset affects only the same finished attempt's separate score sheet.
        if (s?.phase===0 && s.began===0 && readSheet(active)) storage.removeItem(sheetKey);
      } catch {}
    }
    panel?.remove(); panel = undefined; active = undefined; draftHidden = true; return;
  }
  draftHidden = false;
  if (!writable()) { if (active) disable(active); return; }
  const token = session();
  if (!token && storage && get('storage-note')?.hidden === true) { if (active) disable(active); return; }
  if (active) {
    if (token !== active.token) disable(active);
    return;
  }
  const schema = rubric();
  if (schema) mount(schema,token);
}
const observed = new MutationObserver(sync);
observed.observe(review,{attributes:true,attributeFilter:['hidden']});
roots.forEach(root => observed.observe(root,{childList:true}));
const conflict=get('draft-conflict');
if (conflict) observed.observe(conflict,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('storage', event => {
  if (event.key===key || event.key===null) sync();
  if (event.key!==sheetKey || !active || !writable() || session()!==active.token) return;
  const values=readSheet(active) || Array(8).fill(null);
  active.inputs.forEach((input,i)=>{ if (document.activeElement!==input) input.value=values[i]===null?'':String(values[i]); });
  summary(active);
});
sync();
})();

(() => {
'use strict';
const $ = id => document.getElementById(id);
const settings = document.documentElement.dataset;
const locale = settings.practiceLocale, variant = settings.practiceVariant;
const config = {"ru": {"lang": "ru", "name": "Русский", "heading": "Письменная тренировка MCS: LoopLine Packaging Ltd", "variant": "Вариант", "skip": "К содержанию", "nav": "Разделы курса", "home": "Практикум CIMA", "hub": "Обзор MCS", "unit": "Учебный модуль MCS", "bank": "Сборник кейсов MCS", "tag": "Управленческий уровень · Management Case Study", "lead": "Четыре последовательных блока по 45 минут. Каждый блок содержит новые вводные и две письменные подзадачи.", "storage": "Браузер не сохраняет черновик. Оставьте вкладку открытой и при необходимости скачайте черновик.", "noscript": "Для таймера, заданий и разбора необходим JavaScript.", "seen": "Предварительные материалы", "startTitle": "Перед началом", "entry": "Сначала прочитайте предварительные материалы. Они остаются доступными во время тренировки. После перехода вперед или истечения времени вернуться к предыдущему блоку нельзя. Таймер продолжает идти, если закрыть вкладку. Укажите номера обеих подзадач в поле ответа.", "scoring": "Разбор и критерии откроются после четвертого блока. Время по подзадачам и 100 учебных баллов даны для самопроверки. Тренировку подготовили авторы курса. Учебные баллы не переводятся в официальную шкалу CIMA и не предсказывают результат экзамена. Ответы сохраняются только в этом браузере и никому не отправляются. Не вводите персональные данные.", "language": "Язык этой тренировки (новая вкладка)", "languageNote": "При переходе на другой язык прежний черновик сохраняется, а запущенный таймер продолжает идти. У каждого языка и варианта свой черновик.", "start": "Начать тренировку", "current": "Текущий блок", "clock": "Оставшееся время", "response": "Ваши письменные ответы", "label": "Пометьте ответ на каждую подзадачу ее номером. После завершения блока изменить ответ нельзя.", "finishBlock": "Завершить блок", "review": "Разбор и самопроверка", "reviewNote": "Сопоставьте свои ответы с примерами и критериями. Возможны другие обоснованные решения, если они опираются на материалы кейса.", "block": "Блок", "your": "Ваш ответ", "exhibits": "Показать вводные и задания", "download": "Скачать ответы", "reset": "Начать новую попытку", "official": "Официальный ориентир", "source": "Официальная спецификация Management Level 2026/27: формат ситуационного экзамена", "disclaimer": "Эта тренировка, задания и критерии составлены авторами курса и не воспроизводят официальные материалы.", "back": "К письменной тренировке", "reviewGate": "Разбор открывается на странице тренировки после последнего блока.", "footer": "Независимый учебный сайт.", "launch": "Письменная тренировка LoopLine", "sectionFmt": "Блок {i} из {n}. ", "reviewLoading": "Загружаются примеры ответов и критерии.", "reviewReady": "Примеры ответов и критерии доступны.", "reviewError": "Разбор не удалось загрузить. Ваши ответы доступны для просмотра.", "retry": "Повторить загрузку разбора", "conflict": "Черновик изменился в другой вкладке. Эта вкладка больше не может менять ответы и таймер. Скачайте текущий текст или откройте актуальный черновик.", "reload": "Открыть актуальный черновик", "draft": "Скачать черновик", "tab": "Скачать текст этой вкладки", "expired": "Время истекло. Разбор доступен.", "earlier": "Время предыдущих блоков истекло. ", "nextOpen": "Время предыдущего блока истекло. Открыт следующий: ", "one": "Осталось не больше минуты.", "five": "Осталось не больше пяти минут.", "finishReview": "Завершить и открыть разбор", "empty": "Ответ не введен.", "nextConfirm": "Перейти дальше? Вернуться к этому блоку нельзя.", "resetConfirm": "Удалить ответы этой попытки и начать заново?", "export": "Практикум CIMA. Письменная тренировка MCS, вариант", "draftPrefix": "Черновик", "answerFile": "ответы"}, "zh": {"lang": "zh-Hans", "name": "简体中文", "heading": "LoopLine Packaging Ltd：MCS 限时笔试练习", "variant": "版本", "skip": "跳到正文", "nav": "课程导航", "home": "CIMA 实训", "hub": "MCS 概览", "unit": "MCS 学习单元", "bank": "MCS 案例库", "tag": "管理级 · Management Case Study", "lead": "共四个连续部分，每部分 45 分钟，提供新的案例资料和两道书面作答题。", "storage": "此浏览器无法保存草稿。请保持页面开启，必要时下载草稿。", "noscript": "计时、答题和查看解析需要启用 JavaScript。", "seen": "预读资料", "startTitle": "开始前", "entry": "请先阅读预读资料；答题期间仍可查阅。进入下一部分或时间耗尽后，不能返回上一部分。关闭标签页不会暂停计时。请在同一答题框内注明两道题的题号。", "scoring": "完成第四部分后才能查看示范答案和评分细则。各题建议用时和总计 100 分均只用于自评，不代表官方用时或评分标准，也不用于预测考试结果。这是由课程作者编写的独立练习。答案仅保存在此浏览器，不会提交给任何人。请勿填写个人信息。", "language": "练习语言（在新标签页打开）", "languageNote": "切换语言不会删除旧草稿，也不会暂停已开始的计时。各语言、各版本分别保存草稿。", "start": "开始练习", "current": "当前部分", "clock": "剩余时间", "response": "你的书面答案", "label": "请标明每道题的题号。离开本部分后不能修改答案。", "finishBlock": "结束本部分", "review": "解析与自我评估", "reviewNote": "对照示范答案和评分细则检查作答。只要得到案例证据支持，其他合理答案也可以得分。", "block": "部分", "your": "你的答案", "exhibits": "查看本部分资料和题目", "download": "下载答案", "reset": "开始新一轮练习", "official": "官方参考资料", "source": "2026/27 年管理级考试大纲：情境考试的结构", "disclaimer": "本练习、题目和评分细则由课程作者编写，并非官方材料。", "back": "返回限时练习", "reviewGate": "完成最后一部分后，可在限时练习页面查看解析。", "footer": "独立教学网站。", "launch": "LoopLine MCS 限时练习", "sectionFmt": "第 {i} 部分（共 {n} 部分）：", "reviewLoading": "正在加载示范答案和评分细则。", "reviewReady": "示范答案和评分细则已加载。", "reviewError": "无法加载解析。你仍可查看自己的答案。", "retry": "重新加载解析", "conflict": "另一标签页修改了草稿。本标签页无法更改答案或计时。可下载当前文字，或重新打开最新草稿。", "reload": "重新打开最新草稿", "draft": "下载草稿", "tab": "下载本标签页的文字", "expired": "时间已到，可以查看解析。", "earlier": "前面各部分已超时。", "nextOpen": "上一部分时间已到。现在进入：", "one": "剩余不到一分钟。", "five": "剩余不到五分钟。", "finishReview": "结束练习并查看解析", "empty": "未填写答案。", "nextConfirm": "进入下一部分？离开后不能返回本部分。", "resetConfirm": "删除本次答案并重新开始？", "export": "CIMA 实训。Management Case Study，版本", "draftPrefix": "草稿", "answerFile": "答案"}, "vi": {"lang": "vi", "name": "Tiếng Việt", "heading": "LoopLine Packaging Ltd: bài luyện viết MCS", "variant": "Phiên bản", "skip": "Chuyển đến nội dung", "nav": "Điều hướng khóa học", "home": "Thực hành CIMA", "hub": "Tổng quan MCS", "unit": "Bài học MCS", "bank": "Kho tình huống MCS", "tag": "Cấp độ quản lý · Management Case Study", "lead": "Bốn phần làm theo thứ tự, mỗi phần 45 phút, có thông tin mới và hai câu hỏi tự luận.", "storage": "Trình duyệt không thể lưu bản nháp. Hãy giữ trang này mở và tải bản nháp xuống nếu cần.", "noscript": "Cần bật JavaScript để làm bài, sử dụng bộ đếm giờ và xem lời giải.", "seen": "Tài liệu đọc trước", "startTitle": "Trước khi bắt đầu", "entry": "Hãy đọc tài liệu trước khi bắt đầu. Bạn vẫn có thể xem tài liệu trong lúc làm bài. Khi chuyển sang phần sau hoặc hết giờ, bạn không thể quay lại. Đồng hồ vẫn chạy khi đóng thẻ. Ghi rõ số câu cho cả hai câu trả lời trong ô làm bài.", "scoring": "Đáp án mẫu và hướng dẫn chấm chỉ mở sau phần thứ tư. Thời lượng gợi ý và 100 điểm luyện tập dùng để tự đánh giá, không phải thời lượng chính thức, điểm chuẩn hóa hay dự báo đỗ. Đây là bài luyện tập do tác giả biên soạn, không phải đề thi chính thức. Câu trả lời chỉ được lưu trong trình duyệt này và không gửi cho ai. Không nhập thông tin cá nhân.", "language": "Ngôn ngữ làm bài (mở trong thẻ mới)", "languageNote": "Chuyển ngôn ngữ không xóa bản nháp cũ hoặc dừng đồng hồ đang chạy. Mỗi ngôn ngữ và mỗi phiên bản lưu bản nháp riêng.", "start": "Bắt đầu làm bài", "current": "Phần hiện tại", "clock": "Thời gian còn lại", "response": "Câu trả lời của bạn", "label": "Ghi số câu trước mỗi phần trả lời. Bạn không thể sửa sau khi rời phần này.", "finishBlock": "Kết thúc phần", "review": "Xem lời giải và tự đánh giá", "reviewNote": "Đối chiếu bài làm với đáp án mẫu và hướng dẫn chấm. Có thể chấp nhận cách giải khác nếu lập luận dựa trên dữ liệu tình huống.", "block": "Phần", "your": "Câu trả lời của bạn", "exhibits": "Xem dữ liệu và câu hỏi của phần này", "download": "Tải bài làm", "reset": "Bắt đầu lượt mới", "official": "Tài liệu tham khảo chính thức", "source": "Đề cương thi cấp độ quản lý 2026/27: cấu trúc bài thi tình huống", "disclaimer": "Bài tập, câu hỏi và hướng dẫn chấm này do tác giả khóa học biên soạn, không phải tài liệu chính thức.", "back": "Trở lại bài luyện có tính giờ", "reviewGate": "Bạn có thể xem lời giải trên trang làm bài sau khi hoàn thành phần cuối.", "footer": "Trang học tập độc lập.", "launch": "Bài luyện viết MCS LoopLine", "sectionFmt": "Phần {i} trên {n}. ", "reviewLoading": "Đang tải đáp án mẫu và hướng dẫn chấm.", "reviewReady": "Đã tải đáp án mẫu và hướng dẫn chấm.", "reviewError": "Không thể tải lời giải. Bạn vẫn có thể xem bài làm của mình.", "retry": "Tải lại lời giải", "conflict": "Bản nháp đã thay đổi ở thẻ khác. Thẻ này không còn có thể sửa câu trả lời hoặc bộ đếm giờ. Hãy tải văn bản hiện tại hoặc mở lại bản nháp mới nhất.", "reload": "Mở lại bản nháp mới nhất", "draft": "Tải bản nháp", "tab": "Tải văn bản trong thẻ này", "expired": "Đã hết giờ. Có thể xem lời giải.", "earlier": "Các phần trước đã hết giờ. ", "nextOpen": "Phần trước đã hết giờ. Đang mở: ", "one": "Còn không quá một phút.", "five": "Còn không quá năm phút.", "finishReview": "Hoàn thành và xem lời giải", "empty": "Chưa nhập câu trả lời.", "nextConfirm": "Chuyển sang phần sau? Bạn không thể quay lại phần này.", "resetConfirm": "Xóa bài làm trong lượt này và bắt đầu lại?", "export": "Thực hành CIMA. Management Case Study, phiên bản", "draftPrefix": "Ban-nhap", "answerFile": "bai-lam"}};
if (!config[locale] || !/^[ab]$/.test(variant)) return;
const t = config[locale];
const key = 'cima-mcs-loopline-' + locale + '-' + variant + '-v1';
const sectionLabel = (i,n) => t.sectionFmt.replace('{i}',i).replace('{n}',n);
const slot = 45 * 60000;
const titles = Array.from(document.querySelectorAll('[data-section-title]'), x => x.dataset.sectionTitle);
let modelPromise;
function prepareReview() {
  if (modelPromise) return;
  const started = st.began;
  const status = $('models-status');
  status.textContent = t.reviewLoading;
  modelPromise = fetch('./mcs-loopline-'+variant+'-review.html', {credentials: 'same-origin'})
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
      status.textContent = t.reviewReady;
    }).catch(() => {
      modelPromise = undefined;
      status.textContent = t.reviewError;
      if (st.phase === review && !stale) {
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = t.retry;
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
info.textContent = t.conflict;
const refresh = document.createElement('button');
refresh.type = 'button';
refresh.textContent = t.reload;
refresh.addEventListener('click', () => location.reload());
conflict.append(info, refresh);
$('storage-note').before(conflict);
const backup = document.createElement('button');
backup.type = 'button';
backup.id = 'backup-draft';
backup.textContent = t.draft;
$('next').after(backup);

// Keep forward confirmation in the training page. Native browser dialogs can
// be suppressed, and an open native dialog pauses the on-screen timer.
const confirmLabels = {
  ru: ['Остаться в блоке', 'Перейти дальше'],
  en: ['Stay on this section', 'Continue'],
  zh: ['留在本部分', '继续'],
  vi: ['Ở lại phần này', 'Tiếp tục']
}[locale];
const blockPrompt = document.createElement('dialog');
blockPrompt.setAttribute('aria-labelledby', 'loopline-confirm-message');
Object.assign(blockPrompt.style, {
  maxInlineSize: 'min(34rem, calc(100% - 2rem))', boxSizing: 'border-box',
  margin: 'auto', padding: '1rem', border: '1px solid #d9d1c3',
  borderRadius: '.65rem', background: '#fffdf8', color: '#282720'
});
const blockMessage = document.createElement('p');
blockMessage.id = 'loopline-confirm-message';
blockMessage.textContent = t.nextConfirm;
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
      backup.textContent = t.tab;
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
  $('update').textContent = st.phase === review ? t.expired :
    (jumped > 1 ? t.earlier : t.nextOpen) + $('stage-name').textContent;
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
    $('update').textContent = threshold === 1 ? t.one : t.five;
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
    $('stage-name').textContent =  sectionLabel(st.phase,n) + titles[st.phase - 1];
    $('answer').value = st.answers[st.phase - 1];
    $('next').textContent = st.phase === n ? t.finishReview : t.finishBlock;
    showClock();
  }
  if (st.phase === review) {
    for (let i = 1; i <= n; i++) {
      const target = $('revisit-' + i);
      if (!target.hasChildNodes()) target.append(...Array.from($('task-' + i).childNodes, x => x.cloneNode(true)));
    }
    prepareReview();
    for (let i = 1; i <= n; i++) $('response-' + i).textContent = st.answers[i - 1] || t.empty;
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
  continueBlock.textContent = phase === n ? t.finishReview : confirmLabels[1];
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
  if (!window.confirm(t.resetConfirm)) return;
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
  const content = [t.export+' '+variant.toUpperCase(),
    ...answers.map((x,i) =>  sectionLabel(i+1,n) + titles[i] + '\n' + (x || t.empty))].join('\n\n');
  const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
  const el = document.createElement('a');
  el.href = url; el.download = (draft ? t.draftPrefix+'-' : '')+'MCS-LoopLine-'+variant.toUpperCase()+'-'+t.answerFile+'.txt'; document.body.append(el); el.click(); el.remove();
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

(() => {
  'use strict';
  const make = (name, prompt, result, worked, opts = null, unit = "rúp") => ({name, prompt, result, worked, opts, unit});
  const topics = {
    costs: ["Kế toán chi phí", [
      make("Định giá hàng tồn kho cuối kỳ", "Doanh nghiệp sản xuất 1 200 sản phẩm và bán 900 sản phẩm. Không có tồn kho đầu kỳ. Chi phí sản xuất biến đổi là 250 rúp mỗi sản phẩm. Chi phí sản xuất chung cố định thực tế bằng dự toán, đều là 180 000 rúp; mức phân bổ được tính trên 1 200 sản phẩm. Hàng tồn kho cuối kỳ có giá trị bao nhiêu nếu tính theo giá thành sản xuất toàn bộ?", 120000, "Mức phân bổ chi phí cố định: 180 000 ÷ 1 200 = 150 rúp mỗi sản phẩm. Giá thành sản xuất toàn bộ: 250 + 150 = 400 rúp. Tồn kho còn 300 sản phẩm. Giá trị tồn kho: 300 × 400 = 120 000 rúp."),
      make("Tiêu thức phân bổ chi phí trong ABC", "Ngân sách chi phí thiết lập máy là 240 000 rúp cho 60 lần thiết lập. Sản phẩm A cần 15 lần thiết lập; trong kỳ sản xuất được 600 sản phẩm A. Chi phí thiết lập trên mỗi sản phẩm A là bao nhiêu?", 100, "Mỗi lần thiết lập tốn 240 000 ÷ 60 = 4 000 rúp. Chi phí tính cho sản phẩm A là 15 × 4 000 = 60 000 rúp. Tính trên mỗi sản phẩm: 60 000 ÷ 600 = 100 rúp."),
      make("Cách ứng xử của chi phí", "Theo hợp đồng, kho thu 30 000 rúp mỗi tháng cộng 40 rúp cho mỗi thùng hàng được nhận. Hợp đồng mô tả loại chi phí nào?", 2, "Phí hằng tháng không phụ thuộc vào số thùng; phần còn lại tăng 40 rúp với mỗi thùng. Vì vậy, đây là chi phí hỗn hợp.", ["Chỉ có chi phí cố định", "Chỉ có chi phí biến đổi", "Chi phí hỗn hợp: có phần cố định và phần biến đổi", "Chi phí cố định theo bậc"]),
      make("Phân bổ thiếu chi phí sản xuất chung", "Nhà máy phân bổ chi phí sản xuất chung theo mức 600 rúp mỗi giờ máy. Trong tháng, máy chạy 480 giờ; chi phí sản xuất chung thực tế là 303 000 rúp. Chi phí phân bổ thiếu là bao nhiêu?", 15000, "Chi phí đã phân bổ cho sản phẩm là 480 × 600 = 288 000 rúp, thấp hơn chi phí thực tế 303 000 − 288 000 = 15 000 rúp.")
    ]],
    budgets: ["Lập ngân sách và kiểm soát ngân sách", [
      make("Ngân sách sản xuất", "Kế hoạch bán hàng tháng là 4 100 sản phẩm. Tồn kho thành phẩm mục tiêu cuối tháng là 720 sản phẩm. Đầu tháng có 580 sản phẩm trong kho. Cần sản xuất bao nhiêu?", 4240, "Sản lượng = lượng bán + tồn kho mục tiêu cuối kỳ − tồn kho đầu kỳ = 4 100 + 720 − 580 = 4 240 sản phẩm.", null, "sản phẩm"),
      make("Ngân sách chi phí linh hoạt", "Ngân sách gồm 70 000 rúp chi phí cố định và 160 rúp chi phí trên mỗi đơn vị sản xuất. Thực tế sản xuất 1 100 đơn vị với tổng chi phí 255 000 rúp. Chi phí cố định không thay đổi trong phạm vi đang xét. Chi phí thực tế vượt ngân sách linh hoạt bao nhiêu?", 9000, "Ngân sách linh hoạt theo sản lượng thực tế: 70 000 + 160 × 1 100 = 246 000 rúp. Mức vượt: 255 000 − 246 000 = 9 000 rúp."),
      make("Chênh lệch giá nguyên vật liệu", "Giá định mức nguyên vật liệu là 80 rúp/kg. Doanh nghiệp mua và sử dụng ngay 1 600 kg với giá 84 rúp/kg. Chênh lệch giá nguyên vật liệu là bao nhiêu?", 1, "Doanh nghiệp trả cao hơn 4 rúp mỗi ki-lô-gam. Với lượng mua thực tế 1 600 kg, chênh lệch bất lợi là 6 400 rúp. Chênh lệch lượng nguyên vật liệu sử dụng được tính riêng.", ["6 400 rúp thuận lợi", "6 400 rúp bất lợi", "4 000 rúp bất lợi", "Không có chênh lệch"]),
      make("Tiền thu từ khách hàng", "Doanh số tháng Ba là 280 000 rúp, kế hoạch tháng Tư là 320 000 rúp. Khách hàng thanh toán 65% doanh số trong tháng giao hàng, phần còn lại trong tháng sau. Không có khoản thu nào khác. Tháng Tư sẽ thu được bao nhiêu tiền từ khách hàng?", 306000, "Thu từ doanh số tháng Ba: 280 000 × 35% = 98 000 rúp; từ doanh số tháng Tư: 320 000 × 65% = 208 000 rúp. Tổng cộng 306 000 rúp.")
    ]],
    decisions: ["Quyết định ngắn hạn", [
      make("Điểm hòa vốn", "Giá bán là 850 rúp mỗi sản phẩm, chi phí biến đổi là 490 rúp mỗi đơn vị và chi phí cố định là 252 000 rúp mỗi tháng. Tại mức bán bao nhiêu sản phẩm thì lợi nhuận bằng không? Trong phạm vi đang xét, giá bán, chi phí biến đổi đơn vị và tổng chi phí cố định không thay đổi.", 700, "Số dư đảm phí: 850 − 490 = 360 rúp mỗi sản phẩm. 252 000 ÷ 360 = 700 sản phẩm.", null, "sản phẩm"),
      make("Đơn hàng một lần", "Nhà máy có thể nhận thêm một đơn hàng trên dây chuyền đang nhàn rỗi. Nguyên vật liệu cho đơn hàng tốn 54 000 rúp, tiền công trả thêm là 22 000 rúp. Kế toán cũng phân bổ 13 000 rúp chi phí cố định hiện hữu không thay đổi cho đơn hàng. Không có thay đổi nào khác. Tổng giá tối thiểu của đơn hàng là bao nhiêu để không làm xấu đi kết quả tài chính?", 76000, "Chỉ các chi phí tăng thêm ảnh hưởng đến quyết định: 54 000 + 22 000 = 76 000 rúp. Khoản chi phí cố định được phân bổ không thay đổi nếu nhận đơn hàng."),
      make("Một giờ của nguồn lực bị giới hạn", "Số dư đảm phí của sản phẩm X là 520 rúp, mỗi đơn vị cần 4 giờ máy. Sản phẩm Y có số dư đảm phí 450 rúp và cần 3 giờ máy. Giờ máy là yếu tố giới hạn duy nhất; cả hai sản phẩm đều có thể bán với mọi mức sản lượng. Nên ưu tiên sản phẩm nào để tối đa hóa kết quả tài chính ngắn hạn?", 1, "So sánh số dư đảm phí trên mỗi giờ của nguồn lực bị giới hạn. X cho 520 ÷ 4 = 130 rúp/giờ; Y cho 450 ÷ 3 = 150 rúp/giờ. Ưu tiên Y.", ["Ưu tiên X vì số dư đảm phí trên mỗi sản phẩm cao hơn", "Ưu tiên Y vì số dư đảm phí trên mỗi giờ máy cao hơn", "Sản xuất hai loại theo tỷ lệ bằng nhau", "Cần biết tổng chi phí cố định"]),
      make("Biên độ an toàn", "Doanh số thực tế là 1 000 sản phẩm, còn điểm hòa vốn là 750 sản phẩm. Biên độ an toàn tính theo phần trăm doanh số thực tế là bao nhiêu?", 25, "Doanh số có thể giảm 1 000 − 750 = 250 sản phẩm trước khi chạm điểm hòa vốn, tức 250 ÷ 1 000 × 100% = 25%.", null, '%')
    ]],
    risk: ["Rủi ro và sự không chắc chắn", [
      make("Lợi nhuận kỳ vọng", "Chương trình thử nghiệm có xác suất 30% lỗ 40 000 rúp, xác suất 50% lãi 80 000 rúp và xác suất 20% lãi 200 000 rúp. Lợi nhuận kỳ vọng là bao nhiêu?", 68000, "−40 000 × 0,30 + 80 000 × 0,50 + 200 000 × 0,20 = −12 000 + 40 000 + 40 000 = 68 000 rúp. Đây là trung bình tính theo xác suất, không phải kết quả được bảo đảm của cuộc thử nghiệm."),
      make("Ra quyết định khi chưa biết xác suất", "Ở mức nhu cầu thấp và cao, phương án A lần lượt cho lợi nhuận 20 000 và 90 000 rúp; phương án B cho 35 000 và 65 000 rúp. Chưa biết xác suất. Theo tiêu chí maximin, người quản lý nên chọn phương án nào?", 1, "Maximin chọn kết quả tốt nhất trong các kết quả xấu nhất: giá trị thấp nhất của A là 20 000 rúp, của B là 35 000 rúp. Chọn B. Đây là tiêu chí thận trọng chứ không phải phép tính lợi nhuận kỳ vọng.", ["Phương án A", "Phương án B", "Hai phương án ngang nhau", "Không thể áp dụng tiêu chí khi chưa biết xác suất"]),
      make("Giá trị của thông tin hoàn hảo", "Khi nhu cầu cao (40%), dự án A đem lại 100 000 rúp, dự án B đem lại 60 000 rúp. Khi nhu cầu thấp (60%), A đem lại 20 000 rúp, B đem lại 50 000 rúp. Nếu chỉ được chọn một dự án, giá trị kỳ vọng của thông tin hoàn hảo về nhu cầu là bao nhiêu?", 16000, "Không có thông tin, kết quả kỳ vọng: A = 52 000 rúp, B = 54 000 rúp; chọn B. Có thông tin hoàn hảo, chọn A khi nhu cầu cao và B khi nhu cầu thấp: 0,4 × 100 000 + 0,6 × 50 000 = 70 000 rúp. Chênh lệch: 16 000 rúp."),
      make("Độ nhạy với giá bán", "Kế hoạch bán 2 000 sản phẩm với giá 500 rúp mỗi sản phẩm. Chi phí biến đổi là 300 rúp mỗi sản phẩm, chi phí cố định là 320 000 rúp. Với sản lượng và chi phí không đổi, giá mỗi sản phẩm có thể giảm bao nhiêu rúp trước khi lợi nhuận bằng không?", 40, "Lợi nhuận kế hoạch: 2 000 × (500 − 300) − 320 000 = 80 000 rúp. Khoảng giảm giá cho phép trên mỗi sản phẩm là 80 000 ÷ 2 000 = 40 rúp.")
    ]]
  };
  const key = 'cima-p1-practice-v1';
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const val = (s) => {
    const trimmed = String(s).trim();
    if (/^[+−-]?\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(trimmed)) return Number(trimmed.replaceAll('.', '').replace('−', '-').replace(',', '.'));
    if (!/^[+−-]?(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.]\d+)?$/.test(trimmed)) return NaN;
    return Number(trimmed.replace(/[ \u00a0\u202f]/g, '').replace('−', '-').replace(',', '.'));
  };
  const format = (n) => new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 20}).format(n);
  const root = document.getElementById('trainer');
  if (!root) return;
  const requested = new URLSearchParams(location.search).get('topic');
  const topicLink = Object.prototype.hasOwnProperty.call(topics, requested);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch {}
  if (typeof saved !== 'object' || Array.isArray(saved)) saved = {};
  const def = (slug) => {
    const prior = saved[slug];
    if (!Array.isArray(prior)) return [];
    return prior.slice(0, topics[slug][1].length).map(item =>
      item && typeof item.ok === 'boolean' && (typeof item.value === 'string' || typeof item.value === 'number') ? item : null);
  };
  let active = topicLink ? requested : Object.keys(topics)[0];
  let index = -1;
  const persist = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch {} };
  const step = () => {
    const [title, bank] = topics[active];
    const answers = def(active);
    if (index < 0) {
      index = answers.findIndex(a => a?.pending === true);
      if (index === -1) index = bank.findIndex((_, i) => !answers[i]);
      if (index === -1) index = bank.length;
    }
    const done = answers.filter(Boolean).length;
    const good = answers.filter(a => a && a.ok).length;
    const current = bank[index];
    const switcher = `<label for="practice-topic"><strong>Chủ đề</strong></label><br><select id="practice-topic" class="practice-select">${Object.keys(topics).map(slug=>`<option value="${slug}"${active===slug?' selected':''}>${esc(topics[slug][0])}</option>`).join('')}</select>`;
    const status = `<p class="practice-progress"><strong>${done} / ${bank.length}</strong> đã hoàn thành · đúng: ${good}</p>`;
    let body;
    if (!current) {
      body = `<h2 id="practice-question" tabindex="-1">Đã hoàn thành chủ đề</h2><p>Đúng ngay lần đầu: <strong>${good} / ${bank.length}</strong>. Xem lại lời giải trước khi thử lại.</p><ul>${bank.map((q,i)=>`<li><details><summary>${esc(q.name)} · ${answers[i]?.ok?'đúng':'cần ôn lại'}</summary><p>${esc(q.worked)}</p></details></li>`).join('')}</ul><button data-restart class="button primary" type="button">Làm lại chủ đề</button>`;
    } else {
      const a = answers[index];
      const inputs = current.opts ? `<fieldset><legend>Chọn một đáp án</legend>${current.opts.map((o,i)=>`<label class="practice-choice"><input type="radio" name="answer" value="${i}"${a&&a.value===i?' checked':''}${a?' disabled':''}> ${esc(o)}</label>`).join('')}</fieldset>` : `<label for="practice-number">Đáp án, ${esc(current.unit)}</label><br><input id="practice-number" name="answer" inputmode="decimal" autocomplete="off" class="practice-select" placeholder="Nhập số"${a?' value="'+esc(a.value)+'" readonly':''}>`;
      const correct = current.opts ? current.opts[current.result] : format(current.result) + ' ' + current.unit;
      const feedback = a ? `<div class="practice-feedback" role="status" tabindex="-1"><strong>${a.ok?'Chính xác.':'Đáp án chưa đúng.'} Đáp án đúng: ${esc(correct)}</strong><p>${esc(current.worked)}</p></div>` : '<p class="practice-error" role="alert"></p>';
      body = `<p class="kicker">Câu ${index+1} / ${bank.length}</p><h2 id="practice-question" tabindex="-1">${esc(current.name)}</h2><p>${esc(current.prompt)}</p><form>${inputs}${feedback}<div class="actions">${a ? `<button type="button" data-next class="button primary">${index+1===bank.length?'Xem kết quả':'Câu tiếp theo'}</button>` : '<button type="submit" class="button primary">Kiểm tra đáp án</button>'}</div></form>`;
    }
    root.innerHTML = `<div class="practice-meta">${switcher}${status}</div><section class="box" aria-label="${esc(title)}">${body}</section>`;
  };
  root.addEventListener('change', (e) => {
    if (e.target.id !== 'practice-topic') return;
    active = e.target.value;
    const nextURL = new URL(location.href);
    nextURL.searchParams.set('topic', active);
    history.replaceState(null, '', nextURL);
    index = -1; step();
    root.querySelector('#practice-topic')?.focus();
  });
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const question = topics[active][1][index];
    if (!question || def(active)[index]) return;
    const raw = new FormData(e.target).get('answer');
    const response = raw===null||String(raw).trim()==='' ? NaN : question.opts ? Number(raw) : val(raw);
    if (!Number.isFinite(response)) {
      root.querySelector('.practice-error').textContent = question.opts ? 'Hãy chọn một phương án.' : 'Chỉ nhập số, không kèm đơn vị.';
      return;
    }
    const answers = def(active);
    answers[index] = {ok: response === question.result, value: question.opts ? response : format(response), pending: true};
    saved[active] = answers; persist(); step();
    root.querySelector('.practice-feedback')?.focus();
  });
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-next]')) {
      const answers = def(active);
      if (!answers[index]) return;
      delete answers[index].pending;
      saved[active] = answers; persist();
      index++; step(); root.querySelector('#practice-question')?.focus();
    }
    if (e.target.closest('[data-restart]')) { saved[active]=[]; persist(); index=0; step(); root.querySelector('#practice-question')?.focus(); }
  });
  step();
})();

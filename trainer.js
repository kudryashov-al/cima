(() => {
  'use strict';
  const make = (name, prompt, result, worked, opts = null, unit = 'руб.') => ({name, prompt, result, worked, opts, unit});
  const topics = {
    costs: ['Учет затрат', [
      make('Оценка конечных запасов', 'Выпущено 1 200 изделий, продано 900. Начального запаса нет. Переменные производственные затраты составили 250 руб. на изделие. Фактические и бюджетные постоянные производственные расходы совпали и составили 180 000 руб.; ставка их распределения рассчитана на 1 200 изделий. Чему равна стоимость конечного запаса при калькулировании полной производственной себестоимости?', 120000, 'Ставка распределения постоянных расходов: 180 000 ÷ 1 200 = 150 руб. на изделие. Полная производственная себестоимость: 250 + 150 = 400 руб. В остатке 300 изделий. Стоимость запаса: 300 × 400 = 120 000 руб.'),
      make('Фактор распределения затрат при калькулировании по видам деятельности (ABC)', 'Бюджет затрат участка наладки составляет 240 000 руб. на 60 переналадок. Для выпуска продукта A потребовалось 15 переналадок. За период изготовили 600 изделий A. Какова сумма затрат на наладку на одно изделие A?', 100, 'Переналадка стоит 240 000 ÷ 60 = 4 000 руб. На продукт A отнесут 15 × 4 000 = 60 000 руб. В расчете на одно изделие это 60 000 ÷ 600 = 100 руб.'),
      make('Поведение затрат', 'По договору склад берет 30 000 руб. в месяц плюс 40 руб. за каждую принятую коробку. Какие затраты описывает договор?', 2, 'Ежемесячная плата не зависит от количества коробок. За каждую коробку дополнительно начисляется 40 руб. Поэтому затраты смешанные.', ['Только постоянные', 'Только переменные', 'Смешанные: постоянные и переменные', 'Ступенчатые постоянные']),
      make('Недораспределение накладных расходов', 'Завод начисляет производственные накладные по ставке 600 руб. за машино-час. За месяц оборудование отработало 480 часов; фактические накладные составили 303 000 руб. Какая сумма накладных расходов осталась нераспределенной?', 15000, 'На продукцию отнесено 480 × 600 = 288 000 руб. Это на 303 000 − 288 000 = 15 000 руб. меньше фактических расходов.')
    ]],
    budgets: ['Бюджетирование и бюджетный контроль', [
      make('Бюджет выпуска', 'План продаж на месяц: 4 100 изделий. Желаемый остаток готовой продукции на конец месяца: 720 изделий. В начале месяца на складе 580 изделий. Сколько нужно произвести?', 4240, 'Выпуск = продажи + целевой конечный запас − начальный запас = 4 100 + 720 − 580 = 4 240 изделий.', null, 'изделий'),
      make('Гибкий бюджет затрат', 'По бюджету затраты состоят из 70 000 руб. постоянных расходов и 160 руб. на единицу выпуска. Фактически изготовлено 1 100 единиц, потрачено 255 000 руб. Постоянные расходы в рассматриваемом диапазоне не меняются. На сколько фактические затраты превысили гибкий бюджет?', 9000, 'Гибкий бюджет на фактический объем: 70 000 + 160 × 1 100 = 246 000 руб. Превышение: 255 000 − 246 000 = 9 000 руб.'),
      make('Отклонение по цене материала', 'Нормативная цена сырья 80 руб./кг. Компания закупила и сразу использовала 1 600 кг по 84 руб./кг. Каково отклонение фактических затрат на материал от нормативных из-за изменения цены?', 1, 'Переплата составила 4 руб. на килограмм. При фактической закупке 1 600 кг это 6 400 руб. неблагоприятного отклонения. Отклонение по расходу сырья считается отдельно.', ['6 400 руб. благоприятное', '6 400 руб. неблагоприятное', '4 000 руб. неблагоприятное', 'Отклонения нет']),
      make('Оплата покупателями', 'В марте продажи составили 280 000 руб., в апреле запланировано 320 000 руб. В месяц отгрузки клиенты оплачивают 65% стоимости продаж, а остаток перечисляют в следующем месяце. Других поступлений нет. Сколько денег поступит от клиентов в апреле?', 306000, 'Из продаж марта поступит 280 000 × 35% = 98 000 руб., а из продаж апреля поступит 320 000 × 65% = 208 000 руб. Всего 306 000 руб.')
    ]],
    decisions: ['Краткосрочные решения', [
      make('Точка безубыточности', 'Цена изделия 850 руб., переменные затраты на единицу 490 руб., постоянные затраты 252 000 руб. в месяц. При каком объеме реализации прибыль равна нулю? В рассматриваемом диапазоне цена, переменные затраты на единицу и общая сумма постоянных затрат не меняются.', 700, 'Маржинальный доход: 850 − 490 = 360 руб. на изделие. 252 000 ÷ 360 = 700 изделий.', null, 'изделий'),
      make('Разовый заказ', 'Завод может принять дополнительный заказ на свободной линии. Материалы для заказа обойдутся в 54 000 руб. Рабочим потребуется доплатить 22 000 руб. Бухгалтерия также распределила на заказ 13 000 руб. уже существующих постоянных расходов, которые не изменятся. Других изменений нет. Какова минимальная общая цена заказа, при которой он не ухудшит финансовый результат?', 76000, 'Для решения важны только дополнительные затраты: 54 000 + 22 000 = 76 000 руб. Распределенные постоянные расходы не изменятся при принятии заказа.'),
      make('Час дефицитной мощности', 'Маржинальный доход от продажи изделия X составляет 520 руб., а его изготовление занимает 4 часа работы станка. Для изделия Y эти показатели составляют 450 руб. и 3 часа. Единственное ограничение связано со временем работы станка. Спрос на оба изделия не ограничен. С чего начать производство, чтобы максимизировать краткосрочный финансовый результат?', 1, 'Сравните маржинальный доход за час работы станка. X приносит 520 ÷ 4 = 130 руб./ч, а Y приносит 450 ÷ 3 = 150 руб./ч. Сначала Y.', ['С X, потому что он дает больше на изделие', 'С Y, потому что он дает больше на час станка', 'В равной пропорции', 'Нужно знать общие постоянные расходы']),
      make('Запас финансовой прочности', 'Фактический объем продаж составил 1 000 изделий, точка безубыточности соответствует объему продаж 750 изделий. Чему равен запас финансовой прочности в процентах от фактического объема?', 25, 'До точки безубыточности продажи могут сократиться на 1 000 − 750 = 250 изделий, то есть 250 ÷ 1 000 × 100% = 25%.', null, '%')
    ]],
    risk: ['Риск и неопределенность', [
      make('Ожидаемая прибыль', 'С вероятностью 30% пилот принесет убыток 40 000 руб., с вероятностью 50% — прибыль 80 000 руб., с вероятностью 20% — прибыль 200 000 руб. Какова ожидаемая прибыль?', 68000, '−40 000 × 0,30 + 80 000 × 0,50 + 200 000 × 0,20 = −12 000 + 40 000 + 40 000 = 68 000 руб. Это средневзвешенный результат с учетом вероятности каждого исхода, а не гарантированный результат пробного запуска.'),
      make('Решение без вероятностей', 'При низком и высоком спросе вариант А дает 20 000 и 90 000 руб. прибыли, вариант Б — 35 000 и 65 000 руб. Вероятности неизвестны. Какой вариант выберет руководитель по критерию максимина?', 1, 'По критерию максимина сравнивают худшие результаты вариантов. Для А это 20 000 руб., для Б это 35 000 руб. Поэтому выбирают Б. Это консервативный критерий, не расчет ожидаемой прибыли.', ['Вариант А', 'Вариант Б', 'Они равноценны', 'Без вероятностей применить критерий нельзя']),
      make('Ценность совершенной информации', 'При высоком спросе (40%) проект А дает 100 000 руб., проект Б дает 60 000 руб. При низком спросе (60%) А дает 20 000 руб., Б дает 50 000 руб. Какова ожидаемая ценность совершенной информации о спросе, если проекты взаимоисключающие?', 16000, 'Без информации ожидаемые результаты: А = 52 000 руб., Б = 54 000 руб.; выбираем Б. С совершенной информацией выберем А при высоком и Б при низком спросе: 0,4 × 100 000 + 0,6 × 50 000 = 70 000 руб. Разница: 16 000 руб.'),
      make('Чувствительность к цене', 'Планируется продать 2 000 изделий по 500 руб. каждое. Переменные затраты составят 300 руб. на изделие, постоянные затраты составят 320 000 руб. На сколько рублей может снизиться цена изделия, прежде чем прибыль станет нулевой, если объем и затраты не меняются?', 40, 'Плановая прибыль: 2 000 × (500 − 300) − 320 000 = 80 000 руб. На каждое изделие приходится 80 000 ÷ 2 000 = 40 руб. запаса по цене.')
    ]]
  };
  const key = 'cima-p1-practice-v1';
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const val = (s) => {
    const trimmed = String(s).trim();
    if (!/^[+−-]?(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.]\d+)?$/.test(trimmed)) return NaN;
    return Number(trimmed.replace(/[ \u00a0\u202f]/g, '').replace('−', '-').replace(',', '.'));
  };
  const format = (n) => new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 20}).format(n);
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
    const switcher = `<label for="practice-topic"><strong>Тема</strong></label><br><select id="practice-topic" class="practice-select">${Object.keys(topics).map(slug=>`<option value="${slug}"${active===slug?' selected':''}>${esc(topics[slug][0])}</option>`).join('')}</select>`;
    const status = `<p class="practice-progress"><strong>${done} из ${bank.length}</strong> выполнено · верно: ${good}</p>`;
    let body;
    if (!current) {
      body = `<h2 id="practice-question" tabindex="-1">Тема завершена</h2><p>Правильных ответов с первой попытки: <strong>${good} из ${bank.length}</strong>. Сверьте решения перед повторной попыткой.</p><ul>${bank.map((q,i)=>`<li><details><summary>${esc(q.name)} · ${answers[i]?.ok?'верно':'нужно повторить'}</summary><p>${esc(q.worked)}</p></details></li>`).join('')}</ul><button data-restart class="button primary" type="button">Начать тему заново</button>`;
    } else {
      const a = answers[index];
      const inputs = current.opts ? `<fieldset><legend>Выберите один ответ</legend>${current.opts.map((o,i)=>`<label class="practice-choice"><input type="radio" name="answer" value="${i}"${a&&a.value===i?' checked':''}${a?' disabled':''}> ${esc(o)}</label>`).join('')}</fieldset>` : `<label for="practice-number">Ответ, ${esc(current.unit)}</label><br><input id="practice-number" name="answer" inputmode="decimal" autocomplete="off" class="practice-select" placeholder="Введите число"${a?' value="'+esc(a.value)+'" readonly':''}>`;
      const correct = current.opts ? current.opts[current.result] : format(current.result) + ' ' + current.unit;
      const feedback = a ? `<div class="practice-feedback" role="status" tabindex="-1"><strong>${a.ok?'Верно.':'Ответ не совпал.'} Правильный ответ: ${esc(correct)}</strong><p>${esc(current.worked)}</p></div>` : '<p class="practice-error" role="alert"></p>';
      body = `<p class="kicker">Задание ${index+1} из ${bank.length}</p><h2 id="practice-question" tabindex="-1">${esc(current.name)}</h2><p>${esc(current.prompt)}</p><form>${inputs}${feedback}<div class="actions">${a ? `<button type="button" data-next class="button primary">${index+1===bank.length?'Посмотреть итог':'Следующее задание'}</button>` : '<button type="submit" class="button primary">Проверить ответ</button>'}</div></form>`;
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
      root.querySelector('.practice-error').textContent = question.opts ? 'Выберите один вариант.' : 'Введите число без единицы измерения.';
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

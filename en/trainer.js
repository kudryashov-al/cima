(() => {
  'use strict';
  const make = (name, prompt, result, worked, opts = null, unit = "RUB") => ({name, prompt, result, worked, opts, unit});
  const topics = {
    costs: ["Cost accounting", [
      make("Valuing closing inventory", "A company produced 1 200 units and sold 900. It had no opening inventory. Variable production costs were RUB 250 per unit. Actual and budgeted fixed production overhead were both RUB 180 000, and the absorption rate was based on 1 200 units. What is the value of closing inventory under absorption costing?", 120000, "Fixed overhead absorption rate: 180 000 ÷ 1 200 = RUB 150 per unit. Full production cost: 250 + 150 = RUB 400 per unit. Closing inventory is 300 units. Inventory value: 300 × 400 = RUB 120 000."),
      make("Cost driver in ABC", "The setup department has a budget of RUB 240 000 for 60 setups. Product A requires 15 setups, and 600 units of A are produced during the period. How much setup cost is charged to each unit of A?", 100, "Cost per setup: 240 000 ÷ 60 = RUB 4 000. Product A is allocated 15 × 4 000 = RUB 60 000. Per unit, that is 60 000 ÷ 600 = RUB 100."),
      make("Cost behaviour", "A warehouse contract charges RUB 30 000 per month plus RUB 40 for every box received. What type of cost does this describe?", 2, "The monthly charge does not depend on the number of boxes, but the second component increases by RUB 40 per box. It is therefore a mixed cost.", ["Fixed costs only", "Variable costs only", "Mixed costs: fixed and variable", "Stepped fixed costs"]),
      make("Under-absorbed overhead", "A factory absorbs production overhead at RUB 600 per machine hour. The machines ran for 480 hours during the month, and actual overhead was RUB 303 000. By how much was overhead under-absorbed?", 15000, "Overhead charged to production was 480 × 600 = RUB 288 000. This is 303 000 − 288 000 = RUB 15 000 below the actual cost.")
    ]],
    budgets: ["Budgeting and budgetary control", [
      make("Production budget", "Budgeted sales for the month are 4 100 units. The target closing inventory of finished goods is 720 units. Opening inventory is 580 units. How many units should the company produce?", 4240, "Production = sales + target closing inventory − opening inventory = 4 100 + 720 − 580 = 4 240 units.", null, "units"),
      make("Flexible cost budget", "Budgeted costs consist of RUB 70 000 in fixed costs and RUB 160 per unit produced. Actual output was 1 100 units, at an actual cost of RUB 255 000. Fixed costs do not change within the relevant range. By how much did actual costs exceed the flexed budget?", 9000, "Flexed budget for actual output: 70 000 + 160 × 1 100 = RUB 246 000. Excess cost: 255 000 − 246 000 = RUB 9 000."),
      make("Material price variance", "The standard material price is RUB 80 per kg. The company bought and immediately used 1 600 kg at RUB 84 per kg. What was the material price variance?", 1, "The company paid RUB 4 more per kilogram. On an actual purchase of 1 600 kg, that is an adverse variance of RUB 6 400. The material usage variance is calculated separately.", ["RUB 6 400 favourable", "RUB 6 400 adverse", "RUB 4 000 adverse", "No variance"]),
      make("Receipts from customers", "March sales were RUB 280 000, and April sales are budgeted at RUB 320 000. Customers pay 65% in the month of dispatch and the balance in the following month. There are no other receipts. How much cash will customers pay in April?", 306000, "Receipts from March sales are 280 000 × 35% = RUB 98 000, and receipts from April sales are 320 000 × 65% = RUB 208 000. Total: RUB 306 000.")
    ]],
    decisions: ["Short-term decisions", [
      make("Break-even point", "The selling price is RUB 850 per unit, variable cost is RUB 490 per unit and fixed costs are RUB 252 000 per month. At what sales volume is profit zero? The selling price, variable cost per unit and total fixed costs do not change within the relevant range.", 700, "Contribution: 850 − 490 = RUB 360 per unit. 252 000 ÷ 360 = 700 units.", null, "units"),
      make("One-off order", "A factory can take an additional order using a spare production line. Materials for the order will cost RUB 54 000, and additional pay for workers will be RUB 22 000. Accounting has also allocated RUB 13 000 in existing fixed costs to the order, but these costs will not change. Nothing else changes. What minimum total order price would leave the financial result no worse than before?", 76000, "Only additional costs are relevant: 54 000 + 22 000 = RUB 76 000. The allocated fixed costs will not change if the company accepts the order."),
      make("Contribution per hour of scarce capacity", "Product X gives a contribution of RUB 520 per unit and takes 4 machine hours per unit. For product Y, the figures are RUB 450 and 3 hours. Machine time is the only limiting factor, and any quantity of either product can be sold. Which product should the company make first to maximise the short-term financial result?", 1, "Compare contribution per hour of the scarce resource. X gives 520 ÷ 4 = RUB 130 per hour; Y gives 450 ÷ 3 = RUB 150 per hour. Start with Y.", ["X, because it gives more contribution per unit", "Y, because it gives more contribution per machine hour", "Produce them in equal proportions", "You need to know total fixed costs"]),
      make("Margin of safety", "Actual sales were 1 000 units and break-even sales were 750 units. What is the margin of safety as a percentage of actual sales volume?", 25, "Sales could fall by 1 000 − 750 = 250 units before reaching break-even. As a percentage, that is 250 ÷ 1 000 × 100% = 25%.", null, '%')
    ]],
    risk: ["Risk and uncertainty", [
      make("Expected profit", "There is a 30% chance that the pilot makes a loss of RUB 40 000, a 50% chance of a profit of RUB 80 000 and a 20% chance of a profit of RUB 200 000. What is the expected profit?", 68000, "−40 000 × 0.30 + 80 000 × 0.50 + 200 000 × 0.20 = −12 000 + 40 000 + 40 000 = RUB 68 000. This is a probability-weighted average, not a guaranteed outcome for the pilot."),
      make("Decision without probabilities", "Under low and high demand, option A earns RUB 20 000 and RUB 90 000 respectively, while option B earns RUB 35 000 and RUB 65 000. The probabilities are unknown. Which option would management choose using the maximin rule?", 1, "Maximin selects the best of the worst outcomes: the minimum for A is RUB 20 000 and the minimum for B is RUB 35 000. Choose B. This is a conservative rule, not an expected profit calculation.", ["Option A", "Option B", "They are equivalent", "The rule cannot be applied without probabilities"]),
      make("Value of perfect information", "With high demand (40%), project A earns RUB 100 000 and project B earns RUB 60 000. With low demand (60%), A earns RUB 20 000 and B earns RUB 50 000. What is the expected value of perfect information about demand if the projects are mutually exclusive?", 16000, "Without the information, expected outcomes are A = RUB 52 000 and B = RUB 54 000, so choose B. With perfect information, choose A if demand is high and B if it is low: 0.4 × 100 000 + 0.6 × 50 000 = RUB 70 000. Difference: RUB 16 000."),
      make("Sensitivity to price", "The company plans to sell 2 000 units at RUB 500 each. Variable costs will be RUB 300 per unit, and fixed costs will be RUB 320 000. By how many roubles can the selling price per unit fall before profit reaches zero, if volume and costs stay the same?", 40, "Budgeted profit: 2 000 × (500 − 300) − 320 000 = RUB 80 000. The selling price can fall by 80 000 ÷ 2 000 = RUB 40 per unit.")
    ]]
  };
  const key = 'cima-p1-practice-v1';
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const val = (s) => {
    const trimmed = String(s).trim();
    if (/^[+−-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed.replaceAll(',', '').replace('−', '-'));
    if (!/^[+−-]?(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[,.]\d+)?$/.test(trimmed)) return NaN;
    return Number(trimmed.replace(/[ \u00a0\u202f]/g, '').replace('−', '-').replace(',', '.'));
  };
  const format = (n) => new Intl.NumberFormat('en', {maximumFractionDigits: 20}).format(n);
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
    const switcher = `<label for="practice-topic"><strong>Topic</strong></label><br><select id="practice-topic" class="practice-select">${Object.keys(topics).map(slug=>`<option value="${slug}"${active===slug?' selected':''}>${esc(topics[slug][0])}</option>`).join('')}</select>`;
    const status = `<p class="practice-progress"><strong>${done} of ${bank.length}</strong> completed · correct: ${good}</p>`;
    let body;
    if (!current) {
      body = `<h2 id="practice-question" tabindex="-1">Topic complete</h2><p>Correct on first attempt: <strong>${good} of ${bank.length}</strong>. Review the solutions before trying again.</p><ul>${bank.map((q,i)=>`<li><details><summary>${esc(q.name)} · ${answers[i]?.ok?'correct':'review needed'}</summary><p>${esc(q.worked)}</p></details></li>`).join('')}</ul><button data-restart class="button primary" type="button">Restart this topic</button>`;
    } else {
      const a = answers[index];
      const inputs = current.opts ? `<fieldset><legend>Select one answer</legend>${current.opts.map((o,i)=>`<label class="practice-choice"><input type="radio" name="answer" value="${i}"${a&&a.value===i?' checked':''}${a?' disabled':''}> ${esc(o)}</label>`).join('')}</fieldset>` : `<label for="practice-number">Answer, ${esc(current.unit)}</label><br><input id="practice-number" name="answer" inputmode="decimal" autocomplete="off" class="practice-select" placeholder="Enter a number"${a?' value="'+esc(a.value)+'" readonly':''}>`;
      const correct = current.opts ? current.opts[current.result] : format(current.result) + ' ' + current.unit;
      const feedback = a ? `<div class="practice-feedback" role="status" tabindex="-1"><strong>${a.ok?'Correct.':'That answer does not match.'} Correct answer: ${esc(correct)}</strong><p>${esc(current.worked)}</p></div>` : '<p class="practice-error" role="alert"></p>';
      body = `<p class="kicker">Question ${index+1} of ${bank.length}</p><h2 id="practice-question" tabindex="-1">${esc(current.name)}</h2><p>${esc(current.prompt)}</p><form>${inputs}${feedback}<div class="actions">${a ? `<button type="button" data-next class="button primary">${index+1===bank.length?'See results':'Next question'}</button>` : '<button type="submit" class="button primary">Check answer</button>'}</div></form>`;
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
      root.querySelector('.practice-error').textContent = question.opts ? 'Choose one option.' : 'Enter just a number, without the unit.';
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

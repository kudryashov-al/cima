(() => {
  'use strict';
  const make = (name, prompt, result, worked, opts = null, unit = "卢布") => ({name, prompt, result, worked, opts, unit});
  const topics = {
    costs: ["成本核算", [
      make("期末存货计价", "生产1 200件，售出900件。没有期初存货。单位变动生产成本为250卢布。实际和预算固定制造费用相同，均为180 000卢布；分配率按1 200件计算。采用完全成本法（吸收成本法）时，期末存货价值是多少？", 120000, "固定制造费用分配率：180 000 ÷ 1 200 = 150卢布/件。单位完全生产成本：250 + 150 = 400卢布。结存300件。存货价值：300 × 400 = 120 000卢布。"),
      make("作业成本法中的成本动因", "调试工序的预算费用为240 000卢布，共60次换线调试。产品A需要15次调试，本期生产600件A。每件A应分配多少调试费用？", 100, "每次调试成本为240 000 ÷ 60 = 4 000卢布。产品A分摊15 × 4 000 = 60 000卢布。单位成本为60 000 ÷ 600 = 100卢布。"),
      make("成本性态", "按合同，仓库每月收取30 000卢布，每接收一箱再收40卢布。该合同收费属于哪类成本？", 2, "月费不随箱数变化，另一部分每增加一箱增加40卢布，因此属于混合成本。", ["只有固定成本", "只有变动成本", "混合成本，包括固定和变动部分", "阶梯式固定成本"]),
      make("制造费用分配不足", "工厂按每机器工时600卢布分配制造费用。当月设备运行480小时，实际制造费用为303 000卢布。制造费用少分配了多少？", 15000, "分配给产品的制造费用为480 × 600 = 288 000卢布。比实际费用少303 000 − 288 000 = 15 000卢布。")
    ]],
    budgets: ["预算编制与预算控制", [
      make("生产预算", "月度计划销售4 100件，月末目标成品库存720件，月初成品库存580件。需生产多少件？", 4240, "产量 = 销量 + 目标期末存货 − 期初存货 = 4 100 + 720 − 580 = 4 240件。", null, "件"),
      make("弹性成本预算", "预算固定成本为70 000卢布，单位变动成本为160卢布。实际生产1 100件，实际成本为255 000卢布。固定成本在相关范围内不变。实际成本比按实际产量重算的预算高多少？", 9000, "按实际产量重算的预算：70 000 + 160 × 1 100 = 246 000卢布。超支：255 000 − 246 000 = 9 000卢布。"),
      make("材料价格差异", "原材料标准单价为80卢布/公斤。公司购入并立即使用1 600公斤，实际单价84卢布/公斤。材料价格差异是多少？", 1, "每公斤多付4卢布。实际购买1 600公斤，因此产生6 400卢布不利差异。材料耗用量差异另行计算。", ["6 400卢布有利差异", "6 400卢布不利差异", "4 000卢布不利差异", "无差异"]),
      make("客户回款", "三月销售额为280 000卢布，四月计划销售320 000卢布。客户在发货当月支付65%，其余在次月支付。没有其他回款。四月将从客户处收到多少钱？", 306000, "三月销售回款为280 000 × 35% = 98 000卢布，四月销售回款为320 000 × 65% = 208 000卢布，合计306 000卢布。")
    ]],
    decisions: ["短期决策", [
      make("盈亏平衡点", "售价每件850卢布，单位变动成本490卢布，月固定成本252 000卢布。销量达到多少时利润为零？在相关范围内，售价、单位变动成本和固定成本总额不变。", 700, "单位边际贡献：850 − 490 = 360卢布/件。252 000 ÷ 360 = 700件。", null, "件"),
      make("一次性订单", "工厂可利用闲置生产线承接追加订单。订单材料费为54 000卢布，工人额外工资为22 000卢布。会计还分配了13 000卢布已有固定费用，接单后实际金额不变。其他条件都不变。要使利润不降低，整笔订单的最低价格是多少？", 76000, "只考虑新增成本：54 000 + 22 000 = 76 000卢布。是否接单并不改变已分配的固定费用。"),
      make("按受限资源的单位边际贡献选择产品", "X的单位边际贡献为520卢布，每件需占用机器4小时。Y的单位边际贡献为450卢布，每件需占用机器3小时。唯一约束是机器工时，两种产品均不限销量。应优先生产哪种产品，才能使短期边际贡献最大化？", 1, "应比较单位受限资源（机器工时）的边际贡献。X为520 ÷ 4 = 130卢布/小时；Y为450 ÷ 3 = 150卢布/小时。优先生产Y。", ["先生产X，因为它的单位产品边际贡献较高", "先生产Y，因为它每机器工时的边际贡献较高", "按相同比例生产", "还需知道固定成本总额"]),
      make("安全边际", "实际销量为1 000件，盈亏平衡销量为750件。安全边际占实际销量的百分比是多少？", 25, "达到盈亏平衡前，销量可减少1 000 − 750 = 250件，即250 ÷ 1 000 × 100% = 25%。", null, '%')
    ]],
    risk: ["风险与不确定性", [
      make("期望利润", "试点有30%的概率亏损40 000卢布，50%的概率盈利80 000卢布，20%的概率盈利200 000卢布。期望利润是多少？", 68000, "−40 000 × 0,30 + 80 000 × 0,50 + 200 000 × 0,20 = −12 000 + 40 000 + 40 000 = 68 000卢布。这是按概率加权的平均值，不是试点必然获得的利润。"),
      make("概率未知时的决策", "在低需求和高需求下，方案A分别盈利20 000和90 000卢布，方案B分别盈利35 000和65 000卢布。概率未知。按最大最小值准则（maximin），经理会选哪个方案？", 1, "最大最小值准则从最坏结果中选更好的一个：A的最低利润为20 000卢布，B的最低利润为35 000卢布。应选择B。这是保守决策准则，并非期望利润计算。", ["方案A", "方案B", "两个方案等效", "没有概率，无法应用该准则"]),
      make("完全信息价值", "在高需求情形下（40%），项目A收益100 000卢布，项目B收益60 000卢布。在低需求情形下（60%），A收益20 000卢布，B收益50 000卢布。如果两个项目互斥，准确获知需求状态的完全信息价值是多少？", 16000, "没有额外信息时，期望收益为A = 52 000卢布、B = 54 000卢布，应选B。有完全信息时，高需求选A、低需求选B：0,4 × 100 000 + 0,6 × 50 000 = 70 000卢布。差额为16 000卢布。"),
      make("价格敏感性", "计划销售2 000件，每件售价500卢布。单位变动成本为300卢布，固定成本为320 000卢布。在销量和成本不变时，每件产品的价格可以降低多少卢布，才会使利润降至零？", 40, "计划利润：2 000 × (500 − 300) − 320 000 = 80 000卢布。每件产品可降价80 000 ÷ 2 000 = 40卢布。")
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
  const format = (n) => new Intl.NumberFormat('zh-CN', {maximumFractionDigits: 20}).format(n);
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
    const switcher = `<label for="practice-topic"><strong>主题</strong></label><br><select id="practice-topic" class="practice-select">${Object.keys(topics).map(slug=>`<option value="${slug}"${active===slug?' selected':''}>${esc(topics[slug][0])}</option>`).join('')}</select>`;
    const status = `<p class="practice-progress"><strong>${done} / ${bank.length}</strong> 已完成 · 答对：${good}</p>`;
    let body;
    if (!current) {
      body = `<h2 id="practice-question" tabindex="-1">本主题已完成</h2><p>首次答对：<strong>${good} / ${bank.length}</strong>。重新练习之前，请阅读各题解析。</p><ul>${bank.map((q,i)=>`<li><details><summary>${esc(q.name)} · ${answers[i]?.ok?'正确':'需要复习'}</summary><p>${esc(q.worked)}</p></details></li>`).join('')}</ul><button data-restart class="button primary" type="button">重新练习本主题</button>`;
    } else {
      const a = answers[index];
      const inputs = current.opts ? `<fieldset><legend>请选择一个答案</legend>${current.opts.map((o,i)=>`<label class="practice-choice"><input type="radio" name="answer" value="${i}"${a&&a.value===i?' checked':''}${a?' disabled':''}> ${esc(o)}</label>`).join('')}</fieldset>` : `<label for="practice-number">答案（单位：${esc(current.unit)}）</label><br><input id="practice-number" name="answer" inputmode="decimal" autocomplete="off" class="practice-select" placeholder="输入数字"${a?' value="'+esc(a.value)+'" readonly':''}>`;
      const correct = current.opts ? current.opts[current.result] : format(current.result) + ' ' + current.unit;
      const feedback = a ? `<div class="practice-feedback" role="status" tabindex="-1"><strong>${a.ok?'正确。':'答案不正确。'} 正确答案：${esc(correct)}</strong><p>${esc(current.worked)}</p></div>` : '<p class="practice-error" role="alert"></p>';
      body = `<p class="kicker">题目 ${index+1} / ${bank.length}</p><h2 id="practice-question" tabindex="-1">${esc(current.name)}</h2><p>${esc(current.prompt)}</p><form>${inputs}${feedback}<div class="actions">${a ? `<button type="button" data-next class="button primary">${index+1===bank.length?'查看结果':'下一题'}</button>` : '<button type="submit" class="button primary">检查答案</button>'}</div></form>`;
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
      root.querySelector('.practice-error').textContent = question.opts ? '请选择一个选项。' : '仅输入数字，不要输入单位。';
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

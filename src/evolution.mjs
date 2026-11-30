const source = 'https://yishimengjue.github.io/charging-load-history-fusion/';
const groups = [
  {
    title: '01 / 点预测与会话分解',
    rows: [
      ['直接点预测', 'MAE <b>9.0748 kW</b>', 'ACN Caltech · 早期共同样本 · 会话估算功率', '用过去的负荷，直接预测明天各时段的总负荷。', 'research/evidence/report-01.html'],
      ['会话分解后合成负荷', '直接预测 <b>9.0748</b><br>会话合成 <b>12.9739 kW</b>', 'ACN Caltech · 同上', '先预测充电会话的组成，再把各会话对应的功率叠加成负荷曲线。', 'research/evidence/report-01.html'],
      ['会话特征辅助点预测', 'MAE <b>9.0748 → 8.8552 kW</b>', 'ACN Caltech · 同上', '把历史会话整理成辅助特征，与负荷历史一起输入，直接预测总负荷。', 'research/evidence/report-01.html'],
      ['一次充电分四段再相加', '直接预测 <b>7.8512</b><br>四段相加 <b>8.1365 kW</b>', 'ACN Caltech · 2020年5月 · 记录功率', '把一次充电拆成四段，分别预测四段对目标时段的功率贡献，再相加。', 'research/evidence/report-05.html'],
    ],
  },
  {
    title: '02 / 历史特征与预测模型',
    rows: [
      ['树模型加入长短期统计', 'MAE <b>4.9882 → 4.7765 kW</b>', 'OP · 2022年1—3月', '预测18点时，加入近7／28／84天同类时段的统计量，供树模型使用。', 'research/evidence/report-06.html'],
      ['多条序列共享训练', '独立统计树 <b>3.4806</b><br>共享树 <b>3.6009 kW</b>', 'OP · 2022年7月', '把多个计量序列的训练样本放在一起，训练同一个树模型。', 'research/evidence/report-09.html'],
      ['预训练模型预测', 'TiRex-2 <b>4.3050</b><br>Chronos-2 <b>4.2773 kW</b>', 'OP · 2022年7月 · MAE', '把近期负荷曲线交给已预训练的时序模型，由模型续写未来曲线。', 'methods.html#sequence'],
      ['TimeXer近期序列预测', 'MAE <b>3.9973 kW</b>', 'OP · 2022年7月 · 初始配置', '将最近一周的负荷按时间顺序输入网络，学习启停和连续变化。', 'research/evidence/report-13.html'],
    ],
  },
  {
    title: '03 / 历史融合与结构尝试',
    rows: [
      ['近期序列＋历史统计摘要', '无摘要 <b>4.9382</b><br>有摘要 <b>4.6600 kW</b>', 'OP · 2022年1—3月 · 匹配消融', 'TimeXer读取一周曲线，再拼接目标时段的历史统计，由同一网络预测。', 'research/METHODS_AND_RESULTS_v0.5.md'],
      ['树与神经网络预测取平均', '统计树 <b>4.7765</b> / 神经 <b>4.6600</b><br>等权平均 <b>4.5283 kW</b>', 'OP · 2022年1—3月', '同一个未来小时分别得到树模型和神经网络预测，将两者相加后除以2。', 'research/METHODS_AND_RESULTS_v0.5.md'],
      ['细分历史片段并动态合并', '1—3月 <b>4.6600 → 4.5286</b><br>7月 <b>3.5556 → 3.6207 kW</b>', 'OP · 2022年 · MAE · 各3个种子', '将一个12小时片段拆成两个6小时片段，分别编码，再由网络学习合并比例。', 'research/POOLING_JULY_FINDINGS_2026-11-18.md'],
    ],
  },
  {
    title: '04 / 当前方法',
    current: true,
    rows: [
      ['近期序列＋逐条同小时历史', '仅近期 <b>4.9382</b><br>近远期融合 <b>4.5652 kW</b><br><strong>MAE下降7.55%</strong>', 'OP · 2022年1—3月 · 各3个种子', '预测18点时，保留一周曲线，并列出前1—7天及前14、21、…、84天的18点负荷，共18个历史值，交给网络融合。', 'research/CURRENT_RESULTS.md'],
    ],
  },
];

export const evolutionPage = {
  file: 'evolution.html', label: '路线演进', caption: '查看方法尝试与简单举例',
  title: '从会话分解，<br>到历史信息融合。',
  lead: '按研究路线展示代表方法、预测误差与简单举例。MAE是平均绝对误差，数值越小，预测越接近实际负荷。',
  body: `
    <ol class="evolution-path" aria-label="研究路线">
      <li><span>01</span><b>会话与点预测</b><small>分解负荷、辅助输入</small></li>
      <li><span>02</span><b>特征与模型</b><small>统计树、时序网络</small></li>
      <li><span>03</span><b>历史融合</b><small>统计摘要、预测组合</small></li>
      <li class="current"><span>04 / 当前</span><b>同小时历史融合</b><small>近期曲线＋逐条历史</small></li>
    </ol>
    <section class="evolution-section" aria-labelledby="attempts-title">
      <div class="section-head"><span class="chapter">方法尝试</span><h2 id="attempts-title">方法、结果与简单举例</h2><p class="small">每行标明评价数据；箭头表示该组对照的变化。OP为Optimise Prime充电负荷数据。</p></div>
      <div class="table-scroll evolution-scroll" tabindex="0" role="region" aria-label="方法尝试表">
        <table class="evolution-table"><thead><tr><th scope="col">方法</th><th scope="col">结果</th><th scope="col">简单举例</th></tr></thead>
        ${groups.map(group => `<tbody><tr class="evolution-group${group.current ? ' current' : ''}"><th colspan="3" scope="rowgroup">${group.title}</th></tr>${group.rows.map(([method, result, scope, example, evidence]) => `<tr class="evolution-row${group.current ? ' current' : ''}"><th scope="row">${method}</th><td><div class="result-values">${result}</div><small class="data-scope">${scope}</small><a class="evidence-link" href="${source}${evidence}">结果记录 ↗</a></td><td>${example}</td></tr>`).join('')}</tbody>`).join('')}
        </table>
      </div>
    </section>
    <section class="transfer-results" aria-labelledby="transfer-title"><div class="section-head"><span class="chapter">当前方法 / 其他评价范围</span><h2 id="transfer-title">近远期融合与仅近期输入的比较</h2></div>
      <div class="brief-grid">
        <article><span class="label">OP · 2022年7月1—25日</span><h3>MAE下降2.00%</h3><p>3.5972 → 3.5254 kW</p></article>
        <article><span class="label">LCL · 2014年2—4月</span><h3>MAE下降1.03%</h3><p>0.146403 → 0.144900<br>来源原始单位</p></article>
        <article><span class="label">SOFIE · 2026年4—6月</span><h3>MAE增加2.09%</h3><p>0.312088 → 0.318600 kW</p></article>
      </div><p class="small footnote">各范围取3个种子的误差均值。<a href="${source}research/CURRENT_RESULTS.md">查看数据与结果记录 ↗</a></p>
    </section>`,
};

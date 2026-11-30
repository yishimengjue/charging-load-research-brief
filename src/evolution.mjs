const source = 'https://yishimengjue.github.io/charging-load-history-fusion/';
const groups = [
  {
    title: '01 / 点预测与会话分解',
    rows: [
      ['直接点预测', '建立总负荷预测基线。', 'ACN Caltech · 早期共同样本 · 会话估算功率', '用过去的负荷，直接预测明天各时段的总负荷。', 'research/evidence/report-01.html'],
      ['会话分解后合成负荷', '该组对照中，合成负荷的误差高于直接预测。', 'ACN Caltech · 同上', '先预测充电会话的组成，再把各会话对应的功率叠加成负荷曲线。', 'research/evidence/report-01.html'],
      ['会话特征辅助点预测', '加入会话特征后，直接预测的误差下降。', 'ACN Caltech · 同上', '把历史会话整理成辅助特征，与负荷历史一起输入，直接预测总负荷。', 'research/evidence/report-01.html'],
      ['一次充电分四段再相加', '四段相加未优于直接预测。', 'ACN Caltech · 2020年5月 · 记录功率', '把一次充电拆成四段，分别预测四段对目标时段的功率贡献，再相加。', 'research/evidence/report-05.html'],
    ],
  },
  {
    title: '02 / 历史特征与预测模型',
    rows: [
      ['树模型加入长短期统计', '长短期统计特征降低了树模型的误差。', 'OP · 2022年1—3月', '预测18点时，加入近7／28／84天同类时段的统计量，供树模型使用。', 'research/evidence/report-06.html'],
      ['多条序列共享训练', '该组共享树未优于独立统计树。', 'OP · 2022年7月', '把多个计量序列的训练样本放在一起，训练同一个树模型。', 'research/evidence/report-09.html'],
      ['预训练模型预测', '完成TiRex-2与Chronos-2的预测对照。', 'OP · 2022年7月', '把近期负荷曲线交给已预训练的时序模型，由模型续写未来曲线。', 'methods.html#sequence'],
      ['TimeXer近期序列预测', '建立近期序列预测器，作为历史融合的起点。', 'OP · 2022年7月 · 初始配置', '将最近一周的负荷按时间顺序输入网络，学习启停和连续变化。', 'research/evidence/report-13.html'],
    ],
  },
  {
    title: '03 / 历史融合与结构尝试',
    rows: [
      ['近期序列＋历史统计摘要', '加入历史摘要后，网络预测误差下降。', 'OP · 2022年1—3月 · 匹配消融', 'TimeXer读取一周曲线，再拼接目标时段的历史统计，由同一网络预测。', 'research/METHODS_AND_RESULTS_v0.5.md'],
      ['树与神经网络预测取平均', '该范围内，等权平均优于两个单模型；保留为强参照。', 'OP · 2022年1—3月', '同一个未来小时分别得到树模型和神经网络预测，将两者相加后除以2。', 'research/METHODS_AND_RESULTS_v0.5.md'],
      ['细分历史片段并动态合并', '不同评价时期的误差变化方向不一致。', 'OP · 2022年 · 各3个种子', '将一个12小时片段拆成两个6小时片段，分别编码，再由网络学习合并比例。', 'research/POOLING_JULY_FINDINGS_2026-11-18.md'],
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
  lead: '按研究路线展示方法尝试与简单举例，当前方法保留一组预测误差对照。MAE是平均绝对误差，数值越小，预测越接近实际负荷。',
  body: `
    <ol class="evolution-path" aria-label="研究路线">
      <li><span>01</span><b>会话与点预测</b><small>分解负荷、辅助输入</small></li>
      <li><span>02</span><b>特征与模型</b><small>统计树、时序网络</small></li>
      <li><span>03</span><b>历史融合</b><small>统计摘要、预测组合</small></li>
      <li class="current"><span>04 / 当前</span><b>同小时历史融合</b><small>近期曲线＋逐条历史</small></li>
    </ol>
    <section class="evolution-section" aria-labelledby="attempts-title">
      <div class="section-head"><span class="chapter">方法尝试</span><h2 id="attempts-title">方法、结果与简单举例</h2><p class="small">历史尝试用文字概括结果；当前方法展示OP 2022年1—3月的一组数值对照。OP为Optimise Prime充电负荷数据。</p></div>
      <div class="table-scroll evolution-scroll" tabindex="0" role="region" aria-label="方法尝试表">
        <table class="evolution-table"><thead><tr><th scope="col">方法</th><th scope="col">结果</th><th scope="col">简单举例</th></tr></thead>
        ${groups.map(group => `<tbody><tr class="evolution-group${group.current ? ' current' : ''}"><th colspan="3" scope="rowgroup">${group.title}</th></tr>${group.rows.map(([method, result, scope, example, evidence]) => `<tr class="evolution-row${group.current ? ' current' : ''}"><th scope="row">${method}</th><td><div class="result-values">${result}</div><small class="data-scope">${scope}</small><a class="evidence-link" href="${source}${evidence}">结果记录 ↗</a></td><td>${example}</td></tr>`).join('')}</tbody>`).join('')}
        </table>
      </div>
    </section>`,
};

export const pages = [
  {
    file: 'index.html', label: '研究概览', caption: '先看问题与主线',
    title: '按预测时刻组织历史，<br>预测未来一天的充电负荷。',
    lead: '研究重点是历史信息如何进入预测器：既保留最近一周的连续变化，也为每个未来小时提供对应时段的历史参照。',
    body: `
      <section class="brief-grid" aria-label="研究范围">
        <article><span class="label">研究对象</span><h2>充电负荷时间序列</h2><p>以同一计量序列为单位，利用起报时刻之前的记录进行预测。</p></article>
        <article><span class="label">预测任务</span><h2>未来24小时</h2><p>每个小时输出一个负荷值，连成未来一天的预测曲线。</p></article>
        <article><span class="label">直接目标</span><h2>降低负荷预测误差</h2><p>为后续功率安排提供预测输入；本研究当前聚焦预测环节。</p></article>
      </section>
      <section class="argument"><div><span class="chapter">01 / 研究问题</span><h2>同一段历史，<br>可以从两个角度读取。</h2></div><div class="argument-copy"><p>连续序列描述<strong>最近发生了什么</strong>，例如充电启停、持续时间和相邻小时的变化。</p><p>同小时记录提供<strong>目标时段的历史参照</strong>。预测今天18点时，可单独列出过去若干天18点的负荷。</p><p class="key-line">本研究将这两种表示放入同一个预测器，研究历史组织方式对预测的作用。</p></div></section>
      <section class="route-block" aria-labelledby="route-title"><div class="section-head"><span class="chapter">02 / 当前主线</span><h2 id="route-title">从已知历史，到未来负荷</h2></div><ol class="route"><li><span>01</span><b>组织历史</b><p>连续168小时<br>＋目标同小时记录</p></li><li><span>02</span><b>融合表示</b><p>近期序列编码<br>＋逐条历史特征</p></li><li><span>03</span><b>联合预测</b><p>计量序列输出头<br>→未来24小时</p></li></ol></section>
      <aside class="takeaway"><span>向老师汇报的一句话</span><p>我希望研究的不只是换一个预测模型，而是<strong>如何按预测目标组织历史，并让近期变化与时段参照共同参与预测</strong>。</p></aside>`
  },
  {
    file: 'method.html', label: '方法图解', caption: '看清输入怎样变成预测',
    title: '两路历史输入，<br>在同一个预测器中融合。',
    lead: '连续历史保留时间顺序，同小时参照保留逐条负荷值。模型学习两种表示的关系，而不是把历史功率直接求平均。',
    body: `
      <section class="architecture" aria-label="两路历史融合流程图">
        <div class="input-lanes">
          <article class="lane recent"><span class="label">路径一 / 近期变化</span><h2>过去168小时连续记录</h2><p>负荷值＋观测标记</p><div class="step">TimeXer序列编码</div><p class="small">把最近一周的变化顺序转成模型可用的表示。</p></article>
          <article class="lane history"><span class="label">路径二 / 时段参照</span><h2>目标小时的历史记录</h2><p>前1—7天＋第2—12周同小时值</p><div class="step">逐条负荷＋启用与观测标记</div><p class="small">保留各次历史值，并区分零负荷、缺失和未启用。</p></article>
        </div>
        <div class="merge-arrow" aria-hidden="true">↓ <span>同一预测小时的两路表示</span> ↓</div>
        <div class="fusion"><span class="label">特征融合</span><h2>拼接 → 映射 → 预测修正</h2><p>近期编码与历史特征在网络内部连接，由训练学习融合关系。</p></div>
        <div class="merge-arrow" aria-hidden="true">↓</div>
        <div class="output"><span class="label">预测输出</span><h2>基础预测＋历史融合修正</h2><p>通过各计量序列的输出头，给出未来24个小时的负荷。</p></div>
      </section>
      <section class="example"><div class="section-head"><span class="chapter">取数示意 / 非实测曲线</span><h2>今天0点，预测今天18点</h2></div><div class="example-grid"><div><b>连续输入</b><p>读取截至起报时刻的168个小时位置，保持先后顺序。</p></div><div><b>近7天参照</b><div class="day-chips"><span>前7天<br><b>18时</b></span><span>…</span><span>前2天<br><b>18时</b></span><span>前1天<br><b>18时</b></span></div><p>共7个值，本来就在近期序列中；这里将它们单独列出。</p></div><div><b>更早历史</b><p>取前14、21、…、84天的18点，共11个值，扩展近期窗口之外的参照。</p></div></div><p class="key-line">同样的过程用于每个待预测小时。所有输入在起报时刻冻结，随后输出整段24小时预测。</p></section>
      <details class="technical"><summary>模型与数据各自承担的作用</summary><div class="details-body"><dl><div><dt>TimeXer</dt><dd>采用已有时序架构编码近期数据，承担连续变化的表示学习。</dd></div><div><dt>共享编码与独立输出头</dt><dd>计量序列共用编码器学习，再由各自的输出头适配负荷尺度与模式。</dd></div><div><dt>OP、LCL、SOFIE</dt><dd>提供不同来源的充电负荷序列，用于研究方法在不同数据条件下的表现。计量口径与单位按来源分别处理。</dd></div></dl></div></details>`
  },
  {
    file: 'outline.html', label: '论文思路', caption: '明确贡献落点与汇报重点',
    title: '将历史的组织方式，<br>作为论文的研究主问题。',
    lead: '当前输入构造和模型流程已经形成。论文围绕“组织哪些历史、怎样融合、为什么产生不同表现”展开，而不按模型尝试的时间顺序展开。',
    body: `
      <section class="hypotheses"><span class="chapter">01 / 研究假设</span><h2>分开讨论两种作用</h2><div class="hypothesis-grid"><article><span class="big-number">A</span><h3>把已有信息重新组织</h3><p>近7天同小时值已在168小时序列中。单独列出这些值，研究的是<strong>信息组织方式</strong>。</p></article><article><span class="big-number">B</span><h3>把更早信息引入预测</h3><p>第2—12周同小时值位于近期窗口之外。增加这些值，研究的是<strong>历史范围扩展</strong>。</p></article></div></section>
      <section class="comparison"><div class="section-head"><span class="chapter">02 / 方法定位</span><h2>区别落在输入表示与融合方式</h2></div><div class="table-scroll"><table><thead><tr><th scope="col">常见处理</th><th scope="col">主要做法</th><th scope="col">本研究的切入点</th></tr></thead><tbody><tr><th scope="row">延长输入窗口</th><td>把更长的连续序列交给模型</td><td>保留近期连续序列，额外按目标小时组织历史</td></tr><tr><th scope="row">同小时历史均值</th><td>将多次观测压缩成一个数值</td><td>保留逐条历史值与观测状态，再由模型学习</td></tr><tr><th scope="row">相似日</th><td>选择历史日期或日曲线作为参照</td><td>为每个未来小时构造自己的同小时参照</td></tr></tbody></table></div><p class="small footnote">上述是具体方法设计上的区别。论文贡献定位为目标时段历史的组织与融合，TimeXer作为序列编码基础。</p></section>
      <section class="paper-map"><div class="section-head"><span class="chapter">03 / 论文结构</span><h2>按问题建立逻辑，而不是罗列工作</h2></div><ol><li><span>一</span><div><h3>研究问题与相关工作</h3><p>明确充电负荷预测任务，梳理近期时序、周期参照与历史融合。</p></div></li><li><span>二</span><div><h3>目标时段历史表示</h3><p>定义连续输入、同小时记录、可用性表达及取数时间边界。</p></div></li><li><span>三</span><div><h3>双路历史融合预测</h3><p>说明序列编码、特征拼接、输出适配及24小时预测流程。</p></div></li><li><span>四</span><div><h3>验证与讨论</h3><p>围绕输入作用、不同数据条件和负荷状态组织证据。</p></div></li></ol></section>
      <aside class="meeting-note"><div><span class="label">本次请老师重点指导</span><h2>主问题与贡献定位</h2><p>是否以目标时段历史的组织与融合为主线；方法章节的重点如何取舍。</p></div><div><span class="label">后续汇报</span><h2>再展示实验依据</h2><p>补充对照结果、预测曲线与跨数据差异，将每个结论对应到证据。</p></div></aside>`
  }
];

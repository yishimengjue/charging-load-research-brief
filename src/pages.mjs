import {evolutionPage} from './evolution.mjs';

export const pages = [
  {
    file: 'index.html', label: '研究概览', caption: '先看问题与主线',
    title: '按预测时刻组织历史，<br>预测未来一天的充电负荷。',
    lead: '研究重点是历史信息如何进入预测器：既保留最近一周的连续变化，也为每个未来小时提供对应时段的历史参照。',
    body: `
      <section class="brief-grid" aria-label="研究范围">
        <article><span class="label">研究对象</span><h2>充电负荷时间序列</h2><p>以同一计量序列为单位，利用起报时刻之前的记录进行预测。</p></article>
        <article><span class="label">预测任务</span><h2>未来24小时</h2><p>每个小时输出一个负荷值，连成未来一天的预测曲线。</p></article>
        <article><span class="label">直接目标</span><h2>降低负荷预测误差</h2><p>为后续功率安排提供负荷预测输入。</p></article>
      </section>
      <section class="argument"><div><span class="chapter">01 / 研究问题</span><h2>同一段历史，<br>可以从两个角度读取。</h2></div><div class="argument-copy"><p>连续序列描述<strong>最近发生了什么</strong>，例如充电启停、持续时间和相邻小时的变化。</p><p>同小时记录提供<strong>目标时段的历史参照</strong>。预测今天18点时，可单独列出过去若干天18点的负荷。</p><p class="key-line">本研究将这两种表示放入同一个预测器，研究历史组织方式对预测的作用。</p></div></section>
      <section id="innovations" class="innovations" aria-labelledby="innovations-title">
        <div class="section-head"><span class="chapter">02 / 创新点</span><h2 id="innovations-title">历史怎样表示、融合和训练</h2><p>围绕目标时刻对齐的双路历史融合，形成三项方法设计。</p></div>
        <div class="innovation-grid">
          <article><span class="innovation-number">01 / 历史表示</span><h3>构建多尺度历史表示</h3><p>为未来每个小时提取近7天和第2—12周的<strong>18条同小时记录</strong>，保留逐条负荷与观测状态，让模型读取近期波动和跨周变化。</p><div class="innovation-summary">逐条保留，而不是压成一个均值。</div></article>
          <article><span class="innovation-number">02 / 信息融合</span><h3>设计历史融合修正</h3><p>TimeXer编码近期168小时的连续变化，再与目标同小时记录拼接，学习该小时的修正量，与<strong>近期基础预测相加</strong>。</p><div class="innovation-summary">近期给出判断，历史参照参与修正。</div></article>
          <article><span class="innovation-number">03 / 模型训练</span><h3>引入双条件联合训练</h3><p>同一个模型在<strong>有历史参照、无历史参照</strong>两种条件下接受预测监督，同时训练近期预测和历史增强预测。</p><div class="innovation-summary">两种输入条件，共同训练一个模型。</div></article>
        </div>
      </section>
      <section class="route-block" aria-labelledby="route-title"><div class="section-head"><span class="chapter">03 / 当前主线</span><h2 id="route-title">从已知历史，到未来负荷</h2></div><ol class="route"><li><span>01</span><b>组织历史</b><p>连续168小时<br>＋目标同小时记录</p></li><li><span>02</span><b>融合表示</b><p>近期序列编码<br>＋逐条历史特征</p></li><li><span>03</span><b>联合预测</b><p>计量序列输出头<br>→未来24小时</p></li></ol></section>
      <section id="walkthrough" class="walkthrough" aria-labelledby="walkthrough-title">
        <div class="section-head"><span class="chapter">04 / 一个例子读懂整条链路</span><h2 id="walkthrough-title">今天0点，预测今天18点的充电负荷</h2><p>可以把模型理解成一个看记录做判断的预测员：一份记录按时间排，另一份按“每天同一时刻”排。</p></div>
        <ol class="walkthrough-steps">
          <li><span class="step-number">1</span><div><span class="label">准备输入</span><h3>先看过去一周发生了什么</h3><p>第一份是<strong>168小时的流水账</strong>，记着什么时候开始充电、什么时候结束、负荷怎样变化。TimeXer负责读懂前后顺序。</p></div></li>
          <li><span class="step-number">2</span><div><span class="label">整理参照</span><h3>再做一张“18点记录卡”</h3><p>从流水账中取出过去7天的<strong>7个18点记录</strong>，再补上前2—12周的<strong>11个18点记录</strong>。得到18个参照值，不先求平均。</p></div></li>
          <li class="training-step"><span class="step-number">3</span><div><span class="label">模型训练 · 使用已经过去的日期</span><h3>用有答案的旧题，做两种练习</h3><p>第一种只给流水账；第二种再给同小时记录卡。用过去某天的<strong>真实负荷</strong>核对两种预测，把两种误差共同用于调整同一个模型。出题时只给那个起报时刻已知的记录。</p></div></li>
          <li><span class="step-number">4</span><div><span class="label">实际预测 · 今天0点</span><h3>把基础预测和融合修正合起来</h3><p>训练好的模型读取今天0点以前的两份记录，形成<strong>基础预测＋融合修正</strong>，给出18点的预测。修正同时利用近期变化与记录卡，可向上，也可向下。</p></div></li>
          <li class="forecast-step"><span class="step-number">5</span><div><span class="label">输出与评价</span><h3>一次预测24个小时，再与实际对照</h3><p>对未来每个小时都整理对应的记录卡，在今天0点一次输出<strong>24个预测值</strong>，连成一天的曲线。等实际负荷出现后，计算预测值与真实值的差，比较加入历史参照前后的误差。</p></div></li>
        </ol>
        <aside class="source-note"><b>同小时参照的依据</b><p>LSTNet联合近期变化与历史同小时信息<a href="method.html#ref-lstnet">[1]</a>；充电负荷研究也使用同星期、同时刻的历史观测<a href="method.html#ref-ev-history">[2]</a>。</p><a href="method.html#fusion-mechanism">查看两路信息怎样融合、怎样修正 →</a></aside>
        <div class="walkthrough-end"><b>看一周变化 → 找同小时参照 → 联合训练 → 预测一天 → 检查误差</b><a href="evolution.html">查看当前方法的结果 →</a></div>
      </section>
      <aside class="takeaway"><span>研究主线</span><p><strong>按预测目标组织历史，将近期变化与时段参照融合</strong>，用于未来24小时负荷预测。</p></aside>`
  },
  evolutionPage,
  {
    file: 'method.html', label: '方法图解', caption: '看清输入怎样变成预测',
    title: '两路历史输入，<br>在同一个预测器中融合。',
    lead: '连续历史保留时间顺序，同小时参照保留逐条负荷值。两种表示在网络内部拼接，由训练学习其与未来负荷的关系。',
    body: `
      <section class="architecture" aria-label="两路历史融合流程图">
        <div class="input-lanes">
          <article class="lane recent"><span class="label">路径一 / 近期变化</span><h2>过去168小时连续记录</h2><p>负荷值＋观测标记</p><div class="step">TimeXer序列编码</div><p class="small">把最近一周的变化顺序转成模型可用的表示。</p></article>
          <article class="lane history"><span class="label">路径二 / 时段参照</span><h2>目标小时的历史记录</h2><p>前1—7天＋第2—12周同小时值</p><div class="step">逐条负荷＋启用与观测标记</div><p class="small">保留各次历史值，并区分零负荷、缺失和未启用。</p></article>
        </div>
        <div class="merge-arrow" aria-hidden="true">↓ <span>同一预测小时的两路表示</span> ↓</div>
        <div class="fusion"><span class="label">特征融合</span><h2>拼接 → 映射 → 预测修正</h2><p>64维近期表示＋54维记录卡 → 64维融合表示 → 一个修正量。</p></div>
        <div class="merge-arrow" aria-hidden="true">↓</div>
        <div class="output"><span class="label">预测输出</span><h2>基础预测＋历史融合修正</h2><p>通过各计量序列的输出头，给出未来24个小时的负荷。</p></div>
      </section>
      <section id="fusion-mechanism" class="mechanism" aria-labelledby="fusion-title">
        <div class="section-head"><span class="chapter">融合机制</span><h2 id="fusion-title">先连接两份信息，再学出预测修正量</h2><p>以今天18点为例，每个预测小时都有自己的近期表示和记录卡。</p></div>
        <ol class="mechanism-steps">
          <li><span class="label">01 / 拼接 · 把信息放在一起</span><h3>64＋54＝118</h3><p><strong>64维近期表示</strong>来自TimeXer编码，并加入日历、计量序列和预测步长信息。<strong>54维记录卡</strong>包含18条记录的负荷、启用标记与观测标记。</p><b class="mechanism-caption">首尾连接，不求平均。</b></li>
          <li><span class="label">02 / 融合 · 学习怎样共同使用</span><h3>118 → 64</h3><p>线性层将两路输入映射为<strong>64维融合表示</strong>，再做层归一化。映射参数由预测误差训练得到。</p><b class="mechanism-caption">不是给历史记录分配一组总和为1的权重。</b></li>
          <li><span class="label">03 / 输出头 · 生成修正量</span><h3>64 → 32 → 1</h3><p>融合表示经过两层小型神经网络，中间使用<strong>GELU非线性变换</strong>。各计量序列的输出头给出该小时的修正量。</p><b class="mechanism-caption">修正同时读取近期信息与记录卡。</b></li>
        </ol>
        <div class="correction-example"><div><span class="label">算术示意 · 不是实验结果</span><h3>10 kW ＋（−2 kW）＝ 8 kW</h3><p>基础预测为10 kW，融合修正为−2 kW，得到8 kW。数值表示恢复功率单位后的加法关系。</p></div><div><b>修正来自训练，不是人工规则</b><p>用过去日期的最终预测与真实负荷计算误差，训练网络参数。记录卡的收益通过有卡、无卡对照评价。</p></div></div>
        <details id="fusion-math" class="technical"><summary>展开公式与训练细节</summary><div class="details-body">
          <p>令q为64维近期表示，m为54维记录卡，z为64维融合表示。</p>
          <p class="formula">z = LayerNorm(W<sub>q</sub>q ＋ W<sub>m</sub>m)</p>
          <p>W<sub>q</sub>与W<sub>m</sub>是同一无偏置线性层的两个参数块。拼接后的映射负责混合信息；LayerNorm调整表示的数值尺度。</p>
          <p class="formula">Δ = W<sub>2</sub> GELU(W<sub>1</sub>z ＋ a<sub>1</sub>) ＋ a<sub>2</sub></p>
          <p class="formula">预测负荷 = max(0, s × (b ＋ Δ))</p>
          <p>b为不读取记录卡的近期基础预测，Δ为融合修正，s为训练数据确定的功率缩放尺度。训练时不截断输出，推理时将负值归零。真实零负荷保留，缺失记录通过观测标记区分。</p>
          <p>先训练共享编码器和解码器，再固定表征，将解码器复制为各计量序列的输出头并适配。有卡、空卡两种条件的误差按95%与5%联合训练；空卡时仍保留近期输入与修正网络。</p>
        </div></details>
      </section>
      <section class="example"><div class="section-head"><span class="chapter">取数示意</span><h2>今天0点，预测今天18点</h2></div><div class="example-grid"><div><b>连续输入</b><p>读取截至起报时刻的168个小时位置，保持先后顺序。</p></div><div><b>近7天参照</b><div class="day-chips"><span>前7天<br><b>18时</b></span><span>…</span><span>前2天<br><b>18时</b></span><span>前1天<br><b>18时</b></span></div><p>共7个值，本来就在近期序列中；这里将它们单独列出。</p></div><div><b>更早历史</b><p>取前14、21、…、84天的18点，共11个值，扩展近期窗口之外的参照。</p></div></div><p class="key-line">同样的过程用于每个待预测小时。所有输入在起报时刻冻结，随后输出整段24小时预测。</p></section>
      <section id="history-evidence" class="history-evidence" aria-labelledby="history-evidence-title">
        <div class="section-head"><span class="chapter">方法参考 · 5篇</span><h2 id="history-evidence-title">从历史取数，到序列编码与信息融合</h2><p><strong>编码来源</strong>标明当前采用的骨干；<strong>相关方法</strong>说明对应思路。点击文献查看原文。</p></div>
        <div class="table-scroll reference-scroll"><table class="reference-table"><thead><tr><th scope="col">文献</th><th scope="col">对应环节</th><th scope="col">与本研究的关系</th></tr></thead><tbody>
          <tr id="ref-lstnet"><th scope="row"><a href="https://arxiv.org/html/1703.07015v3#S3.SS4">[1] LSTNet · 2018 ↗</a><span class="reference-tag">相关方法</span></th><td data-label="对应环节">日周期参照</td><td data-label="与本研究的关系">联合近期变化与历史同小时信息，为<strong>近7天记录卡</strong>提供取数依据。</td></tr>
          <tr id="ref-ev-history"><th scope="row"><a href="https://doi.org/10.3390/wevj16020088">[2] Amara-Ouali等 · 2025 ↗</a><span class="reference-tag">相关方法</span></th><td data-label="对应环节">充电负荷周周期参照</td><td data-label="与本研究的关系">用过去9次同星期、同时刻观测计算分位数，支持<strong>按星期与时刻选择历史</strong>。</td></tr>
          <tr id="ref-timexer"><th scope="row"><a href="https://arxiv.org/abs/2402.19072">[3] TimeXer · 2024 ↗</a><span class="reference-tag adopted">编码来源</span></th><td data-label="对应环节">近期序列编码</td><td data-label="与本研究的关系">当前编码骨干的来源，将<strong>168小时序列转为模型表示</strong>。</td></tr>
          <tr id="ref-patchtst"><th scope="row"><a href="https://arxiv.org/abs/2211.14730">[4] PatchTST · 2023 ↗</a><span class="reference-tag">相关方法</span></th><td data-label="对应环节">连续序列分片</td><td data-label="与本研究的关系">将连续记录分成片段，说明<strong>分片编码局部变化</strong>的思路。</td></tr>
          <tr id="ref-tft"><th scope="row"><a href="https://doi.org/10.1016/j.ijforecast.2021.03.012">[5] TFT · 2021 ↗</a><span class="reference-tag">相关方法</span></th><td data-label="对应环节">多类信息融合</td><td data-label="与本研究的关系">联合历史观测、已知日历等输入，提供<strong>多输入、多步预测</strong>的建模参考。</td></tr>
        </tbody></table></div>
        <p class="key-line"><strong>周期取数有文献依据，窗口长度属于本研究配置。</strong>近7天和第2—12周是当前窗口配置；文献不指定这组长度，输入对照用于检验其预测收益。</p>
        <details class="technical"><summary>展开5篇完整题录</summary><div class="details-body reference-titles"><p>[1] Lai G, Chang W C, Yang Y, Liu H. <cite>Modeling Long- and Short-Term Temporal Patterns with Deep Neural Networks.</cite> SIGIR, 2018. 第3.4节。</p><p>[2] Amara-Ouali Y, Hamrouche B, Principato G, Goude Y. <cite>Quantifying the Uncertainty of Electric Vehicle Charging with Probabilistic Load Forecasting.</cite> World Electric Vehicle Journal, 2025, 16(2): 88. 第3.2节。</p><p>[3] Wang Y, Wu H, Dong J, et al. <cite>TimeXer: Empowering Transformers for Time Series Forecasting with Exogenous Variables.</cite> NeurIPS, 2024. 第3节。</p><p>[4] Nie Y, Nguyen N H, Sinthong P, Kalagnanam J. <cite>A Time Series is Worth 64 Words: Long-term Forecasting with Transformers.</cite> ICLR, 2023.</p><p>[5] Lim B, Arik S O, Loeff N, Pfister T. <cite>Temporal Fusion Transformers for interpretable multi-horizon time series forecasting.</cite> International Journal of Forecasting, 2021, 37(4): 1748–1764.</p></div></details>
      </section>
      <details class="technical"><summary>模型与数据各自承担的作用</summary><div class="details-body"><dl><div><dt>TimeXer</dt><dd>采用已有时序架构编码近期数据，承担连续变化的表示学习。</dd></div><div><dt>共享编码与独立输出头</dt><dd>计量序列共用编码器学习，再由各自的输出头适配负荷尺度与模式。</dd></div><div><dt>OP、LCL、SOFIE</dt><dd>提供不同来源的充电负荷序列，用于研究方法在不同数据条件下的表现。计量口径与单位按来源分别处理。</dd></div></dl></div></details>`
  },
  {
    file: 'outline.html', label: '论文思路', caption: '明确研究问题与论文结构',
    title: '将历史的组织方式，<br>作为论文的研究主问题。',
    lead: '论文围绕历史组织、特征融合与预测表现展开，分别检验信息组织方式和历史范围扩展的作用。',
    body: `
      <section class="hypotheses"><span class="chapter">01 / 研究假设</span><h2>分开讨论两种作用</h2><div class="hypothesis-grid"><article><span class="big-number">A</span><h3>把已有信息重新组织</h3><p>近7天同小时值已在168小时序列中。单独列出这些值，研究的是<strong>信息组织方式</strong>。</p></article><article><span class="big-number">B</span><h3>把更早信息引入预测</h3><p>第2—12周同小时值位于近期窗口之外。增加这些值，研究的是<strong>历史范围扩展</strong>。</p></article></div></section>
      <section class="comparison"><div class="section-head"><span class="chapter">02 / 方法定位</span><h2>区别落在输入表示与融合方式</h2></div><div class="table-scroll"><table><thead><tr><th scope="col">常见处理</th><th scope="col">主要做法</th><th scope="col">本研究的切入点</th></tr></thead><tbody><tr><th scope="row">延长输入窗口</th><td>把更长的连续序列交给模型</td><td>保留近期连续序列，额外按目标小时组织历史</td></tr><tr><th scope="row">同小时历史均值</th><td>将多次观测压缩成一个数值</td><td>保留逐条历史值与观测状态，再由模型学习</td></tr><tr><th scope="row">相似日</th><td>选择历史日期或日曲线作为参照</td><td>为每个未来小时构造自己的同小时参照</td></tr></tbody></table></div><p class="small footnote">研究重点是目标时段历史的组织与融合，TimeXer承担近期序列编码。</p></section>
      <section class="paper-map"><div class="section-head"><span class="chapter">03 / 论文结构</span><h2>从研究问题到方法验证</h2></div><ol><li><span>一</span><div><h3>研究问题与相关工作</h3><p>明确充电负荷预测任务，梳理近期时序、周期参照与历史融合。</p></div></li><li><span>二</span><div><h3>目标时段历史表示</h3><p>定义连续输入、同小时记录、可用性表达及取数时间边界。</p></div></li><li><span>三</span><div><h3>双路历史融合预测</h3><p>说明序列编码、特征拼接、输出适配及24小时预测流程。</p></div></li><li><span>四</span><div><h3>验证与讨论</h3><p>围绕输入作用、不同数据条件和负荷状态组织证据。</p></div></li></ol></section>
      <aside class="meeting-note"><div><span class="label">研究重点</span><h2>历史组织与融合</h2><p>按目标时段提取历史记录，与近期连续变化共同用于预测。</p></div><div><span class="label">验证内容</span><h2>输入作用与数据差异</h2><p>通过对照结果、预测曲线与跨数据分析检验研究假设。</p></div></aside>`
  }
];

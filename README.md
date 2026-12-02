# 充电负荷预测研究

介绍充电负荷预测的研究问题、历史融合方法与论文思路。方法将近期168小时连续序列与目标同小时的历史记录融合，输出未来24小时的负荷预测。

## 阅读入口

- 网页：https://yishimengjue.github.io/charging-load-research-brief/
- 阅读顺序：研究概览 → 路线演进 → 方法图解 → 论文思路。
- 研究概览介绍问题、三项方法创新与主线，并用“今天0点预测18点”的例子说明取数、训练、预测和评价。路线演进展示方法、结果与简单举例，方法图解说明输入与预测流程，论文思路梳理研究假设与章节结构。

## 仓库内容

- `index.html`、`evolution.html`、`method.html`、`outline.html`：四个静态页面。
- `src/`、`build.mjs`：页面文案、样式与构建脚本。
- `tests/`、`scripts/`：内容、链接与浏览器检查脚本。

## 修改与构建

编辑`src/pages.mjs`中的文案，编辑`src/styles.css`中的样式，然后运行：

```sh
node build.mjs
node --test tests/site.test.mjs
```

提交生成的四个HTML文件及`styles.css`，GitHub Pages从`main`分支根目录发布。运行不依赖JavaScript、外部字体或分析服务；网页支持手机阅读与打印。

## 内容来源

方法说明与实验资料见[研究仓库](https://github.com/yishimengjue/charging-load-history-fusion)。页面依据2026年11月30日读取的方法文档整理，源文档更新日期为2026年11月26日。当前方法保留逐条同小时历史值，并在网络内部与近期序列表示融合。

路线演进保留12项代表尝试及简单举例，历史尝试用文字概括结果。页面仅展示当前方法在OP 2022年1—3月的一组定量对照：MAE从4.9382降至4.5652 kW，下降7.55%。其他数据的数值暂不展示，完整实验记录保留在原研究网站及各行来源链接中。

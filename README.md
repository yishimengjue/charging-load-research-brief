# 充电负荷预测研究

介绍充电负荷预测的研究问题、历史融合方法与论文思路。方法将近期168小时连续序列与目标同小时的历史记录融合，输出未来24小时的负荷预测。

## 阅读入口

- 网页：https://yishimengjue.github.io/charging-load-research-brief/
- 阅读顺序：研究概览 → 路线演进 → 方法图解 → 论文思路。
- 研究概览介绍问题与主线，路线演进展示方法、结果与简单举例，方法图解说明输入与预测流程，论文思路梳理研究假设与章节结构。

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

路线演进选取12项代表尝试，各行标注评价数据并链接结果记录；早期会话实验与后续数据分别展示。该页包含结果摘要和方法示例，完整实验资料由来源链接提供。

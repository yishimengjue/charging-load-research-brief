import {writeFileSync,copyFileSync} from 'node:fs';
import {pages} from './src/pages.mjs';
const root=new URL('./',import.meta.url);
copyFileSync(new URL('src/styles.css',root),new URL('styles.css',root));
for(const [i,page] of pages.entries()){
  const nav=pages.map((p,n)=>`<a href="${p.file}"${page.file===p.file?' aria-current="page"':''}><span>0${n+1}</span>${p.label}</a>`).join('');
  const previous=pages[i-1],next=pages[i+1];
  const pager=`<nav class="pager" aria-label="翻页">${previous?`<a href="${previous.file}"><small>上一页</small><b>← ${previous.label}</b></a>`:'<span></span>'}${next?`<a href="${next.file}"><small>下一页 · ${next.caption}</small><b>${next.label} →</b></a>`:'<a href="index.html"><small>返回</small><b>研究概览 →</b></a>'}</nav>`;
  writeFileSync(new URL(page.file,root),`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="充电负荷预测研究阶段汇报：研究问题、历史融合方法与论文思路。"><title>${page.label} · 充电负荷预测研究</title><link rel="stylesheet" href="styles.css"></head>
<body><a class="skip" href="#main">跳到正文</a><header class="site-header"><a class="brand" href="index.html"><span class="brand-icon" aria-hidden="true">∿</span><span>充电负荷预测研究<small>阶段汇报</small></span></a><nav aria-label="阅读顺序">${nav}</nav></header>
<main id="main"><header class="hero"><div class="eyebrow"><span>0${i+1} / ${page.label}</span><span>2026.11.30</span></div><h1>${page.title}</h1><p class="lead">${page.lead}</p></header>${page.body}${pager}</main>
<footer><span>研究主题：目标时段历史与近期序列融合</span><span>本次汇报 · 问题与方法</span></footer></body></html>\n`,'utf8');
}
console.log(`Built ${pages.length} briefing pages.`);

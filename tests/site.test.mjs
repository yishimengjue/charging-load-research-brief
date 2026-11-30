import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const order=['index.html','evolution.html','method.html','outline.html'];
const read=p=>readFileSync(new URL(p,root),'utf8');

test('four pages share the reading order with results on the evolution page',()=>{
  for(const [i,file] of order.entries()){
    assert(existsSync(new URL(file,root)),`${file} is generated`);
    const html=read(file);
    assert(html.includes('charset="utf-8"'));
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    const nav=html.split('aria-label="阅读顺序"')[1].split('</nav>')[0];
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),order);
    assert(nav.includes(`href="${file}" aria-current="page"`));
    const pager=html.split('aria-label="翻页"')[1].split('</nav>')[0];
    assert.deepEqual([...pager.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),[...(i?[order[i-1]]:[]),order[i+1]||order[0]]);
    assert(!/<iframe|<script/i.test(html));
    if(file!=='evolution.html')assert(!/7\.55|4\.938/.test(html));
  }
});

test('every local link exists and HTML ids are unique',()=>{
  for(const file of order){
    const html=read(file);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,file);
    for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      if(/^https:\/\//.test(link))continue;
      const [path,anchor]=link.split('#');
      const target=path||file;
      assert(existsSync(new URL(target,root)),`${file}: ${target}`);
      if(anchor)assert(read(target).includes(`id="${anchor}"`));
    }
  }
});

test('evolution explains methods with examples and scoped, sourced results',()=>{
  assert(existsSync(new URL('evolution.html',root)),'evolution page is generated');
  const html=read('evolution.html');
  const headings=[...html.matchAll(/<th scope="col">([^<]+)<\/th>/g)].map(m=>m[1]);
  assert.deepEqual(headings,['方法','结果','简单举例']);
  assert(!html.includes('结论'));
  for(const term of ['会话分解','TiRex-2','Chronos-2','TimeXer','4.9382','4.5652','7.55%','2022年1—3月'])assert(html.includes(term),term);
  for(const row of html.matchAll(/<tr class="evolution-row[^"]*">([\s\S]*?)<\/tr>/g)){
    assert.equal((row[1].match(/<td\b/g)||[]).length,2);
    assert(row[1].includes('class="data-scope"'),'result scope');
    assert(row[1].includes('https://'),'evidence link');
  }
  assert.equal((html.match(/<tr class="evolution-row/g)||[]).length,12);
});
test('brief keeps only one quantitative result while retaining the research route',()=>{
  const html=read('evolution.html');
  assert(!html.includes('transfer-results'));
  assert(!/LCL|SOFIE|来源原始单位/.test(html));
  const rows=[...html.matchAll(/<tr class="evolution-row([^"]*)">([\s\S]*?)<\/tr>/g)];
  for(const [,kind,row] of rows){
    const result=row.split('class="result-values">')[1].split('</div>')[0];
    if(kind.includes('current')){
      for(const value of ['4.9382','4.5652','7.55%'])assert(result.includes(value),value);
    }else assert(!/\d+\.\d+|%|kW/.test(result),'historical rows use qualitative summaries');
  }
});

test('method distinguishes raw aligned history, learned fusion and an illustrative example',()=>{
  const html=read('method.html');
  for(const term of ['168小时','TimeXer','逐条','7个','11个','拼接','示意','零负荷','基础预测'])assert(html.includes(term),term);
  const outline=read('outline.html');
  for(const term of ['延长输入窗口','同小时历史均值','相似日','研究假设','验证内容'])assert(outline.includes(term),term);
});

test('public copy describes the research without audience-specific framing',()=>{
  for(const file of [...order,'README.md','src/pages.mjs','src/evolution.mjs','build.mjs']){
    assert.doesNotMatch(read(file),/导师|老师|汇报|请您|请指导/,file);
  }
});

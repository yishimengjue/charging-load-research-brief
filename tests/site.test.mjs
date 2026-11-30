import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const order=['index.html','method.html','outline.html'];
const read=p=>readFileSync(new URL(p,root),'utf8');

test('three short pages share the reading order and focus on research methods',()=>{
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
    assert(!/6\.17|7\.55|4\.938|9\.92|4\.60|<iframe|<script/i.test(html));
  }
});

test('every local link exists and HTML ids are unique',()=>{
  for(const file of order){
    const html=read(file);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,file);
    for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
      const [path,anchor]=link.split('#');
      const target=path||file;
      assert(existsSync(new URL(target,root)),`${file}: ${target}`);
      if(anchor)assert(read(target).includes(`id="${anchor}"`));
    }
  }
});

test('method distinguishes raw aligned history, learned fusion and an illustrative example',()=>{
  const html=read('method.html');
  for(const term of ['168小时','TimeXer','逐条','7个','11个','拼接','示意','零负荷','基础预测'])assert(html.includes(term),term);
  const outline=read('outline.html');
  for(const term of ['延长输入窗口','同小时历史均值','相似日','研究假设','验证内容'])assert(outline.includes(term),term);
});

test('public copy describes the research without audience-specific framing',()=>{
  for(const file of [...order,'README.md','src/pages.mjs','build.mjs']){
    assert.doesNotMatch(read(file),/导师|老师|汇报|请您|请指导/,file);
  }
});

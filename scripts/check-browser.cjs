const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
  const base=process.env.SITE_URL||pathToFileURL(path.resolve(__dirname,'..')+'/').href;
  const directory='/private/tmp/research-brief-qa';
  fs.mkdirSync(directory,{recursive:true});
  const order=['index.html','evolution.html','method.html','outline.html'],report=[],errors=[];
  for(const width of [1440,768,390]){
    const page=await browser.newPage({viewport:{width,height:1000},javaScriptEnabled:false});
    page.on('pageerror',error=>errors.push(error.message));
    for(const [i,file] of order.entries()){
      await page.goto(base+file);await page.waitForLoadState('load');
      const size=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
      assert(size.scroll<=size.client+1,`${file} ${width} overflow`);
      assert.deepEqual(await page.locator('[aria-label="阅读顺序"] a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),order);
      assert.deepEqual(await page.locator('[aria-label="翻页"] a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),[...(i?[order[i-1]]:[]),order[i+1]||order[0]]);
      assert(await page.locator('h1').isVisible());
      if(file==='index.html'){
        assert.equal(await page.locator('#innovations article').count(),3);
        assert.equal(await page.locator('#walkthrough li').count(),5);
        assert.equal(await page.locator('#walkthrough .walkthrough-end a').getAttribute('href'),'evolution.html');
        assert.equal(await page.locator('.source-note p a').count(),2);
      }
      if(file==='evolution.html'){
        assert.equal(await page.locator('.evolution-row').count(),12);
        assert.deepEqual(await page.locator('.evolution-table thead th').allTextContents(),['方法','结果','简单举例']);
        assert(await page.locator('.evolution-row.current').isVisible());
      }
      if(file==='method.html'){
        assert.equal(await page.locator('.mechanism-steps li').count(),3);
        assert.equal(await page.locator('.reference-table tbody tr').count(),5);
        assert.equal(await page.locator('.reference-tag.adopted').count(),1);
        for(const details of await page.locator('details').all()){
          await details.locator('summary').click();
          assert(await details.locator('.details-body').isVisible());
          await details.locator('summary').click();
        }
      }
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:`${directory}/${width}-${file}.png`,fullPage:true});
      report.push({file,width,passed:true});
    }
    await page.close();
  }
  await browser.close();
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({passed:true,checks:'responsive layout, navigation, page turns, no-JS details',pages:report},null,2));
})().catch(error=>{console.error(error);process.exit(1)});

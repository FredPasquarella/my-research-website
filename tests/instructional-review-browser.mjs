// Integration test for the rendered site. Chrome is available on the CI runner.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium} from 'playwright-core';
import {questions} from '../assets/interactive/cumulative-review.mjs';
import {scenarios} from '../assets/interactive/method-selector.mjs';
import {reportingCases} from '../assets/interactive/reporting-lesson.mjs';
const root=resolve('docs');
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(p!==root&&!p.startsWith(root+sep))throw Error('outside root');if((await stat(p)).isDirectory())p=resolve(p,'index.html');const b=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(b);}catch{res.writeHead(404);res.end('Not found');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/courses/elementary-statistics/lessons/';
const order=['sampling-bias','distributions-and-variability','normal-probability','conditional-probability','sampling-distributions','confidence-intervals','hypothesis-testing','statistical-power','t-tests','anova','assumptions','chi-square','correlation','regression','method-selection','interpretation-review','cumulative-review'];
let browser;
try{
 browser=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--no-sandbox','--disable-dev-shm-usage'],headless:true});
 const page=await browser.newPage({viewport:{width:1280,height:900}});page.setDefaultTimeout(8000);
 let errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Network access outside the local site is not needed for lesson controls.
 await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:')?route.continue():route.abort());
 async function visit(slug){errors=[];const response=await page.goto(base+slug+'.html',{waitUntil:'domcontentloaded'});assert.equal(response.status(),200,slug);await page.waitForLoadState('load');assert.deepEqual(errors,[],slug+' module initialization');}
 async function text(sel){return (await page.locator(sel).innerText()).trim();}
 async function radioCheckAll(slug){const fs=page.locator('fieldset.clt-question[data-question]');const n=await fs.count();assert.equal(n,slug==='method-selection'?1:5,slug+' question count');for(let i=0;i<n;i++){const q=fs.nth(i),radios=q.locator('input[type=radio]'),button=q.locator('button'),out=q.locator('.clt-feedback'),messages=[],status=[];for(let j=0;j<await radios.count();j++){await radios.nth(j).check();await button.click();const txt=(await out.innerText()).trim();assert.match(txt,/^(Correct|Incorrect)\./,slug+' question '+i);messages.push(txt);status.push(await out.getAttribute('data-result'));}assert.equal(new Set(messages).size,messages.length,slug+' distinct feedback');assert.equal(status.filter(s=>s==='correct').length,1,slug+' exactly one correct choice');}}
 for(const slug of order.slice(0,-1)){await visit(slug);await radioCheckAll(slug);assert.deepEqual(errors,[],slug+' answer feedback');console.log('All radio feedback checked:',slug);}
 await visit('chi-square');assert.equal(await text('#gof-stat'),'16.250');await page.click('#gof-equal');assert.equal(await text('#gof-stat'),'0.000');assert.equal(await text('#gof-p'),'1.000');await page.click('#gof-reset');assert.equal(await text('#gof-stat'),'16.250');await page.click('#ind-equal');assert.match(await text('#ind-rate-text'),/50\.0% of attendees versus 50\.0%/);assert.equal(await text('#ind-stat'),'0.000');await page.click('#ind-reset');assert.match(await text('#ind-rate-text'),/75\.0%.*33\.3%/);assert.deepEqual(errors,[]);
 await visit('method-selection');const keys=['goal','outcome','structure'];for(let j=0;j<3;j++)await page.selectOption('#explorer-'+keys[j],['compare','quant','paired'][j]);assert.match(await text('#method-result'),/Paired-samples t-test/);await page.selectOption('#explorer-structure','other');assert.match(await text('#method-result'),/No single course method/);
 for(let i=0;i<scenarios.length;i++){for(let j=0;j<3;j++)await page.selectOption('#scenario-'+i+'-'+keys[j],scenarios[i][1][j]);const s=page.locator('[data-scenario="'+i+'"]');await s.locator('[data-check-scenario]').click();assert.equal(await s.locator('[data-result=correct]').count(),3);assert.equal(await s.locator('.result-panel').count(),1);}
 await page.selectOption('#scenario-3-structure','independent');const s=page.locator('[data-scenario="3"]');await s.locator('[data-check-scenario]').click();assert.equal(await s.locator('[data-result=incorrect]').count(),1);assert.match(await s.locator('[data-result=incorrect]').innerText(),/same clients/);assert.deepEqual(errors,[]);
 await visit('interpretation-review');for(let i=0;i<reportingCases.length;i++){await page.selectOption('#report-case',String(i));for(let j=0;j<reportingCases[i].items.length;j++)await page.selectOption('#report-response-'+j,String(reportingCases[i].items[j][2]));await page.click('#report-check');assert.equal(await page.locator('#report-feedback [data-result=correct]').count(),3);}
 await page.selectOption('#report-response-0',String((reportingCases.at(-1).items[0][2]+1)%3));await page.click('#report-check');assert.equal(await page.locator('#report-feedback [data-result=incorrect]').count(),1);
 await page.selectOption('#graph-kind','dots');await page.selectOption('#graph-scale','narrow');assert.match(await text('#graph-summary'),/observations lie outside/);await page.selectOption('#graph-scale','full');await page.click('#graph-check');assert.equal(await page.locator('#graph-feedback [data-result=correct]').count(),4);assert.deepEqual(errors,[]);
 await visit('cumulative-review');let q=page.locator('#review-question');await q.locator('input').nth((questions[0][3]+1)%3).check();await q.locator('button').click();assert.match(await q.locator('.clt-feedback').innerText(),/^Incorrect/);await q.locator('input').nth(questions[0][3]).check();await q.locator('button').click();assert.match(await q.locator('.clt-feedback').innerText(),/^Correct/);
 await page.click('#review-next');await q.locator('input').nth(questions[1][3]).check();await q.locator('button').click();await page.click('#review-summary');assert.match(await text('#review-summary-content'),/1 of 2 first attempts correct; 36 questions not yet checked/);assert.match(await text('#review-summary-content'),/Coverage/);assert.ok(await page.locator('#review-summary-content a[href="sampling-bias.html"]').count());await page.getByRole('button',{name:'Return to question 1',exact:true}).click();assert.match(await text('#review-progress'),/Question 1 of 38/);page.once('dialog',d=>d.accept());await page.click('#review-reset');assert.match(await text('#review-progress'),/0 first attempts checked/);assert.deepEqual(errors,[]);
 await page.setViewportSize({width:390,height:844});
 for(const slug of ['chi-square','method-selection','interpretation-review','cumulative-review']){await visit(slug);const overflowing=await page.locator('.workshop-lesson').evaluateAll(els=>els.some(e=>e.scrollWidth>e.clientWidth+3));assert.equal(overflowing,false,slug+' mobile horizontal overflow');assert.deepEqual(errors,[]);console.log('Mobile layout:',slug);}
 await page.setViewportSize({width:1280,height:900});
 errors=[];
 const lecture=base.replace('/lessons/','/lectures/')+'central-tendency.html';
 const response=await page.goto(lecture);assert.ok(response.ok(),'lecture loads');
 await page.waitForFunction(()=>window.Reveal?.isReady());
 assert.equal(await page.evaluate(()=>Reveal.getTotalSlides()),39);
 const ids=await page.evaluate(()=>Reveal.getSlides().map(s=>s.id));
 assert.equal(ids[0],'title');assert.equal(ids.at(-1),'takeaways');
 const goLecture=async id=>{await page.evaluate(id=>{const s=document.getElementById(id);if(!s)throw Error('Missing slide '+id);const i=Reveal.getIndices(s);Reveal.slide(i.h,i.v);},id);await page.locator('#'+id+'.present').waitFor({state:'visible'});};
 await goLecture('extreme-values');
 await page.locator('#largest').evaluate(e=>{e.value=100;e.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(await page.locator('[data-explorer] [data-mean]').textContent(),'34.0');
 assert.equal(await page.locator('[data-explorer] [data-median]').textContent(),'20.0');
 await page.locator('[data-explorer] [data-reset]').click();
 assert.equal(await page.locator('[data-explorer] [data-mean]').textContent(),'20.0');
 await page.locator('#middle').evaluate(e=>{e.value=25;e.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(await page.locator('[data-explorer] [data-mean]').textContent(),'21.0');
 assert.equal(await page.locator('[data-explorer] [data-median]').textContent(),'25.0');
 await page.locator('[data-explorer] [data-extra]').check();
 assert.equal(await page.locator('[data-explorer] [data-median]').textContent(),'20.0');
 await page.locator('[data-explorer] [data-reset]').click();
 await goLecture('length-of-stay');
 await page.locator('[data-cohort="follow"]').click();
 assert.match(await page.locator('[data-cohort-plot] svg').getAttribute('aria-label'),/Follow-up: 20, 25, 30, 35, 35, 40, 45$/);
 await goLecture('research-distribution');
 await page.locator('[data-view="groups"]').click();
 assert.equal(await page.locator('[data-panel="groups"]').isVisible(),true);
 assert.equal(await page.locator('[data-panel="overall"]').isVisible(),false);
 await goLecture('knowledge-check');
 const lectureQuestion=page.locator('#knowledge-check [data-question]').first();
 await lectureQuestion.locator('input[value="'+await lectureQuestion.getAttribute('data-answer')+'"]').check();
 await lectureQuestion.locator('[data-submit]').click();
 assert.match(await lectureQuestion.locator('.feedback').innerText(),/^Correct/);
 await page.locator('[data-qnext]').click();
 assert.equal(await page.locator('[data-qcount]').textContent(),'2 / 5');
 await goLecture('wait-times');
 await page.locator('input[name="wait-quiz"][value="b"]').check();
 await page.locator('[data-quiz] [data-check]').click();
 assert.match(await page.locator('[data-quiz] [data-feedback]').innerText(),/^Correct/);
 assert.deepEqual(errors,[]);
 console.log('Central tendency browser checks passed.');
 errors=[];
 const variabilityResponse=await page.goto(base.replace('/lessons/','/lectures/')+'variability.html');assert.ok(variabilityResponse.ok(),'variability lecture loads');
 await page.waitForFunction(()=>window.Reveal?.isReady()&&window.VariabilityTeaching);
 assert.equal(await page.evaluate(()=>Reveal.getTotalSlides()),42);
 await goLecture('spread-explorer');
 const spread=page.locator('[data-var="spread"]');
 const setRange=async(root,value)=>root.locator('input[type=range]').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},value);
 await setRange(spread,0);assert.match(await spread.locator('[data-results]').innerText(),/B sample SD\s*0\.00/);
 await setRange(spread,25);assert.match(await spread.locator('[data-results]').innerText(),/B range\s*100/);
 await spread.locator('[data-reset]').click();assert.match(await spread.locator('[data-results]').innerText(),/B sample SD\s*3\.16/);
 await goLecture('overlap');const overlap=page.locator('[data-var="overlap"]');await setRange(overlap,20);assert.match(await overlap.locator('[data-results]').innerText(),/Standardized difference\s*1\.00/);
 await goLecture('model-fitting');const regression=page.locator('[data-var="regression"]');await setRange(regression,0);assert.match(await regression.locator('[data-results]').innerText(),/R²\s*1\.00/);
 await setRange(regression,8);assert.match(await regression.locator('[data-results]').innerText(),/Residual SS\s*640\.00/);assert.match(await regression.locator('[data-results]').innerText(),/R²\s*0\.41/);
 await regression.locator('[data-model="mean"]').click();assert.match(await regression.locator('[data-results]').innerText(),/Residual SS\s*1088\.00/);assert.match(await regression.locator('[data-results]').innerText(),/R²\s*0\.00/);
 await regression.locator('[data-reset]').click();assert.match(await regression.locator('[data-results]').innerText(),/Residual SS\s*90\.00/);
 await goLecture('knowledge-check');const vq=page.locator('#knowledge-check [data-question]').first();await vq.locator('input[value="0"]').check();await vq.locator('[data-submit]').click();assert.match(await vq.locator('.feedback').innerText(),/^Not quite/);await vq.locator('input[value="2"]').check();await vq.locator('[data-submit]').click();assert.match(await vq.locator('.feedback').innerText(),/^Correct/);
 await page.locator('#knowledge-check [data-qnext]').click();assert.equal(await page.locator('#knowledge-check [data-qcount]').textContent(),'2 / 5');
 await goLecture('applied');const aq=page.locator('#applied [data-question]').first();await aq.locator('input[value="1"]').check();await aq.locator('[data-submit]').click();assert.match(await aq.locator('.feedback').innerText(),/8\.28/);
 assert.deepEqual(errors,[]);
 console.log('All instructional browser checks passed, including both native lectures.');
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}

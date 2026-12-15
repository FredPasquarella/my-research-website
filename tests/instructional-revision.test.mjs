import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bindInlineFeedback} from '../assets/interactive/lesson-feedback.mjs';
import {serviceFit,serviceCounts,workshopRates} from '../assets/interactive/chi-square-lesson.mjs';
import {dimensions,scenarios,classify,scenarioFeedback,methods} from '../assets/interactive/method-selector.mjs';
import {reportingCases,groupSummaries,reportFeedback} from '../assets/interactive/reporting-lesson.mjs';
import {questions,lessonTitles,diagnose} from '../assets/interactive/cumulative-review.mjs';
const order=['sampling-bias','distributions-and-variability','normal-probability','conditional-probability','sampling-distributions','confidence-intervals','hypothesis-testing','statistical-power','t-tests','anova','assumptions','chi-square','correlation','regression','method-selection','interpretation-review','cumulative-review'];
const page=s=>readFileSync(new URL('../courses/elementary-statistics/lessons/'+s+'.qmd',import.meta.url),'utf8');
const pilots=new Set(['sampling-bias','distributions-and-variability','hypothesis-testing']);
const index=readFileSync(new URL('../courses/elementary-statistics/index.qmd',import.meta.url),'utf8');
test('17 linked resources in syllabus order',()=>{
 let previous=-1;order.forEach((slug,i)=>{const p=page(slug),j=index.indexOf('lessons/'+slug+'.qmd');assert.ok(j>previous,slug);previous=j;assert.ok(p.includes('**Lesson '+(i+1)+' of 17**'),slug);if(i>0)assert.ok(p.includes(']('+order[i-1]+'.qmd)'),slug);if(i<16)assert.ok(p.includes(']('+order[i+1]+'.qmd)'),slug);});
});
test('each teaching lesson has consistent section sequence and specific feedback',()=>{
 const headings=['Learning Goals','The Problem','Check Your Intuition','Interpret What You Find','What Is It Telling Us?','Check Your Understanding','Key Takeaway'];
 for(const slug of order.slice(0,-1)){
  const p=page(slug);let prev=-1;for(const h of headings){const match=p.indexOf('## '+h),raw=p.indexOf('>'+h+'</h2>'),i=Math.max(match,raw);assert.ok(i>prev,slug+' '+h);prev=i;}
  if(pilots.has(slug))continue;
  const fs=[...p.matchAll(/<fieldset[^>]*data-question="[^"]+"[^>]*>([\s\S]*?)<\/fieldset>/g)];
  assert.equal(fs.length,slug==='method-selection'?1:5,slug);
  for(const [block] of fs){const correct=block.match(/data-correct="([^"]+)"/)?.[1],options=[...block.matchAll(/<input[^>]*value="([^"]+)"[^>]*data-reason="([^"]+)"/g)];assert.equal(options.length,3,slug);assert.ok(options.some(m=>m[1]===correct),slug);assert.equal(new Set(options.map(m=>m[2])).size,3,slug);assert.ok(options.every(m=>m[2].length>25),slug);}
 }
});
test('inline feedback selection and clearing',()=>{
 let checked=null;const handlers={};const f={dataset:{},textContent:'',removeAttribute(){delete this.dataset.result}};
 const inputs=['0','1','2'].map(value=>({value,dataset:{reason:'Explanation '+value},addEventListener(_,fn){handlers[value]=fn;}}));
 const q={dataset:{correct:'1',question:'test'},querySelector(s){if(s==='button')return {addEventListener(_,fn){handlers.click=fn}};if(s==='input:checked')return checked;return f},querySelectorAll(){return inputs}};
 bindInlineFeedback('.test',{querySelectorAll(){return [q]}});
 handlers.click();assert.equal(f.dataset.result,'pending');
 for(const i of inputs){checked=i;handlers[i.value]();assert.equal(f.textContent,'');handlers.click();assert.equal(f.textContent,(i.value==='1'?'Correct. ':'Incorrect. ')+'Explanation '+i.value);}
});
test('chi-square goodness of fit, all 7,381 feasible allocations',()=>{
 let count=0;for(let a=0;a<=120;a++)for(let b=0;b<=120-a;b++){const x=serviceFit(a,b);assert.equal(x.observed.reduce((s,v)=>s+v,0),120);assert.equal(x.df,2);assert.ok(Math.abs(x.stat-x.observed.reduce((s,v)=>s+(v-40)**2/40,0))<1e-10);assert.ok(Math.abs(x.p-Math.exp(-x.stat/2))<1e-12);count++;}
 assert.equal(count,7381);assert.deepEqual(serviceCounts(60,35),[60,35,25]);assert.equal(serviceFit(40,40).stat,0);assert.equal(serviceFit(40,40).p,1);assert.equal(serviceFit(60,35).stat,16.25);assert.throws(()=>serviceFit(121,0));assert.throws(()=>serviceFit(1.5,3));
});
test('all 41 independence states preserve margins and expected counts',()=>{
 for(let k=0;k<=40;k++){const r=workshopRates(k),o=r.observed;assert.equal(o[0]+o[1],40);assert.equal(o[0]+o[2],50);assert.deepEqual(r.expected,[20,20,30,30]);assert.equal(r.attended,k/40);assert.equal(r.other,(50-k)/60);assert.ok(Math.abs(r.stat-workshopRates(40-k).stat)<1e-10);assert.ok(r.p>=0&&r.p<=1);}
 assert.equal(workshopRates(20).stat,0);assert.equal(workshopRates(20).p,1);assert.throws(()=>workshopRates(41));
});
test('method selector and all scenario classifications',()=>{
 for(const s of scenarios){assert.ok(classify(s[1]));assert.ok(scenarioFeedback(scenarios.indexOf(s),s[1]).every(x=>x.ok));for(let j=0;j<3;j++)for(const v of Object.keys(Object.values(dimensions)[j].options)){const a=[...s[1]];a[j]=v;const f=scenarioFeedback(scenarios.indexOf(s),a);assert.equal(f[j].ok,v===s[1][j]);assert.ok(f[j].text.length>20);}}
 const [g,o,d]=Object.values(dimensions).map(x=>Object.keys(x.options));let matches=0;for(const a of g)for(const b of o)for(const c of d){const m=classify([a,b,c]);if(m){matches++;assert.ok(order.includes(m[3]));}}
 assert.equal(matches,Object.keys(methods).length);assert.equal(classify(['estimate','','one']),null);assert.equal(classify(['predict','cat','twoCat']),null);
});
test('reporting exercises have complete per-option explanations and graph summaries',()=>{
 for(let i=0;i<reportingCases.length;i++){const c=reportingCases[i];const choices=c.items.map(x=>String(x[2]));assert.ok(reportFeedback(i,choices).every(x=>x.ok));for(let j=0;j<c.items.length;j++)for(let v=0;v<c.items[j][1].length;v++){const a=[...choices];a[j]=String(v);const f=reportFeedback(i,a)[j];assert.equal(f.ok,v===c.items[j][2]);assert.ok(f.text.length>20);}}
 const [a,b]=groupSummaries();assert.equal(a.mean,50);assert.equal(b.mean,50);assert.ok(a.sd<b.sd);assert.ok(a.lower>b.lower&&a.upper<b.upper);
});
test('38-question review covers all 16 topics, distinct reasons and first-attempt diagnosis',()=>{
 assert.equal(questions.length,38);assert.equal(Object.keys(lessonTitles).length,16);assert.equal(new Set(questions.map(q=>q[0])).size,16);for(const [slug,concept,prompt,key,opts,reasons] of questions){assert.ok(lessonTitles[slug]&&concept&&prompt);assert.ok(key>=0&&key<3);assert.equal(opts.length,3);assert.equal(new Set(reasons).size,3);}
 const first=questions.map(q=>q[3]);assert.equal(diagnose(first).correct,38);first[0]=(questions[0][3]+1)%3;first[2]=null;const d=diagnose(first);assert.equal(d.attempted,37);assert.equal(d.correct,36);assert.equal(d.topics[questions[0][0]].missed.length,1);assert.equal(d.topics[questions[2][0]].unattempted.length,1);assert.equal(diagnose([]).attempted,0);
});

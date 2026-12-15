import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lessonFeedback,bindLessonFeedback} from '../assets/interactive/lesson-feedback.mjs';
const pages={'sampling-bias':'sampling-bias','descriptive':'distributions-and-variability','hypothesis-testing':'hypothesis-testing'};
for (const [key,slug] of Object.entries(pages)) {
  const qmd=readFileSync(new URL('../courses/elementary-statistics/lessons/'+slug+'.qmd',import.meta.url),'utf8');
  test(slug+' has distinct feedback for each answer choice',()=>{
    const sets=[...qmd.matchAll(/<fieldset[^>]*data-question="([^"]+)"[^>]*>([\s\S]*?)<\/fieldset>/g)];
    assert.equal(sets.length,Object.keys(lessonFeedback[key]).length);
    for (const [,id,body] of sets) {
      const item=lessonFeedback[key][id]; assert.ok(item,id);
      const options=[...body.matchAll(/<input[^>]*value="([^"]+)"/g)].map(m=>m[1]);
      assert.deepEqual(Object.keys(item.messages).sort(),options.sort());
      assert.ok(options.includes(item.correct));
      assert.equal(new Set(Object.values(item.messages)).size,options.length);
      assert.ok(Object.values(item.messages).every(v=>v.length>35));
    }
  });
  test(slug+' keeps the shared section order',()=>{
    const heads=['## Learning Goals','## The Problem','## Check Your Intuition','## Interpret What You Find','## What Is It Telling Us?','## Check Your Understanding','## Key Takeaway'];
    let last=-1;for(const h of heads){const i=qmd.indexOf(h);assert.ok(i>last,h);last=i;}
    assert.equal((qmd.match(/Check intuition/g)||[]).length,1);
  });
}
test('feedback rendering, no choice, and reset',()=>{
 const message={dataset:{},textContent:'',removeAttribute(){delete this.dataset.result}};
 let selected=null;const clicks={};const inputs=['a','b','c'].map(value=>({value,addEventListener(_,fn){clicks[value]=fn;}}));
 const q={dataset:{question:'q'},querySelector(s){if(s==='button')return {addEventListener(_,fn){clicks.button=fn;}};if(s==='input:checked')return selected;return message;},querySelectorAll(){return inputs;}};
 const doc={querySelectorAll(){return [q];}};
 bindLessonFeedback('.test',{q:{correct:'b',messages:{a:'Reason A',b:'Reason B',c:'Reason C'}}},doc);
 clicks.button();assert.equal(message.dataset.result,'pending');
 for(const i of inputs){selected=i;clicks[i.value]();assert.equal(message.textContent,'');clicks.button();assert.equal(message.textContent,(i.value==='b'?'Correct. ':'Incorrect. ')+'Reason '+i.value.toUpperCase());}
});

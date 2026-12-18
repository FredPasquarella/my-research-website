import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('complete approved lecture and notes retained',()=>{const q=file('courses/elementary-statistics/lectures/central-tendency.qmd');assert.equal((q.match(/^## /gm)||[]).length,39);assert.equal((q.match(/^::: \{\.notes\}/gm)||[]).length,39);assert.equal((q.match(/\.dark-slide background-color/g)||[]).length,4);for(const name of ['extreme-values','length-of-stay','research-distribution','knowledge-check','wait-times'])assert.ok(q.includes('{#'+name));});
test('lecture component JavaScript parses',()=>{for(const p of ['lecture-components.js','central-tendency.js'])assert.doesNotThrow(()=>new vm.Script(file('assets/lectures/'+p)));});
test('case study arithmetic',()=>{const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;const follow=[20,25,30,35,35,40,45],base=[...follow,180,220];assert.equal(mean(base),70);assert.equal(mean(follow).toFixed(1),'32.9');assert.equal(((mean(follow)/mean(base)-1)*100).toFixed(1),'-53.1');assert.equal(mean([-8,-4,0,0,2,6,25,35]),7);assert.equal(mean([2,3,4,4,5,6,7,21,38]),10);});

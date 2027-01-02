import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx={window:{},document:{readyState:'loading',addEventListener(){}}};vm.runInNewContext(read('assets/labs/lab.js'),ctx);
const {selectRows}=ctx.window.LabTeaching;
test('Lab 01 pacing and notes',()=>{const q=read('courses/elementary-statistics/labs/lab-01-slides.qmd');assert.equal((q.match(/^## /gm)||[]).length,18);assert.equal((q.match(/^::: \{\.notes\}/gm)||[]).length,18);assert.equal([...q.matchAll(/\((\d+) min\)/g)].reduce((a,m)=>a+Number(m[1]),0),75);});
test('Lab 01 dataset, denominators and all filter settings',()=>{const data=read('courses/elementary-statistics/labs/downloads/student_wellbeing.csv').trim().split('\n').slice(1).map(s=>s.split(',').map(Number));assert.equal(data.length,10);assert.equal(new Set(data.map(r=>r[0])).size,10);const sleep=data.map(r=>r[1]),study=data.map(r=>r[2]);assert.equal(sleep.reduce((a,b)=>a+b,0)/10,7);assert.equal(study.reduce((a,b)=>a+b,0)/10,1.9);assert.equal(study.filter(v=>v>=2).length,6);for(let t=5;t<=9;t++)for(const op of ['>=','>','<','<=','==','!=']){const r=selectRows(sleep,op,t);const expected=sleep.filter(x=>({'>=':x>=t,'>':x>t,'<':x<t,'<=':x<=t,'==':x===t,'!=':x!==t})[op]).length;assert.equal(r.filter(x=>x.kept).length,expected);}assert.equal(selectRows(sleep,'>=',7).filter(x=>x.kept).length,7);});

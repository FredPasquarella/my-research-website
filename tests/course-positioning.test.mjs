import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const courseDir=new URL('../courses/elementary-statistics/',import.meta.url);
const lessons=readdirSync(new URL('lessons/',courseDir)).filter(p=>p.endsWith('.qmd'));
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('public teaching pages use institution-neutral course positioning',()=>{
 const pages=['index.qmd','about.qmd','teaching.qmd','courses/elementary-statistics/index.qmd',...lessons.map(p=>'courses/elementary-statistics/lessons/'+p)];
 for(const path of pages){
  const source=read(path);
  assert.doesNotMatch(source,/Cerritos College|PSYC\s*210|sample syllabus|working draft|proposed Elementary Statistics|interactive prototype|development prototype|officially adopted class|departmental decisions/i,path);
  assert.match(source,/Elementary Statistics for Psychology/,path);
 }
 assert.equal(lessons.length,17);
});
test('course overview presents the published collection and independent learning pathway',()=>{
 const course=read('courses/elementary-statistics/index.qmd');
 assert.match(course,/title: "Elementary Statistics for Psychology"/);
 assert.match(course,/18-week learning pathway/);
 assert.match(course,/All 17 interactive resources/);
 assert.match(course,/Suggested applied practice and research project/);
 assert.match(course,/OpenStax/);
 for(const name of lessons)assert.ok(course.includes('lessons/'+name),name);
 assert.doesNotMatch(course,/graded laboratory reports|currently running course|institution's approved course outline|remain in Canvas/i);
 const teaching=read('teaching.qmd');
 assert.match(teaching,/17 browser-based resources/);
 assert.match(teaching,/View all 17 interactive resources/);
 assert.match(teaching,/not a formal college teaching appointment/);
});

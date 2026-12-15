import {bindInlineFeedback} from './lesson-feedback.mjs';
import {makeTable,evaluate,isIndependent,drawCategory,QUERIES} from './conditional-probability-math.mjs';
const root=document.getElementById('cp-lesson');
const percent=p=>p===null?'Undefined':(p*100).toFixed(1)+'%';
const decimal=p=>p===null?'Undefined':p.toFixed(3);
const labels=['Attended and passed test','Attended and did not pass test','Did not attend and passed test','Did not attend and did not pass test'];
if(root){
 const $=s=>root.querySelector(s),out=(k,v)=>{$(`[data-output="${k}"]`).textContent=v;};
 const overlap=$('#cp-overlap'),query=$('#cp-query');let observed=[0,0,0,0],latest=null;const limit=20000;
 function role(i,q){return q.num.includes(i)?'numerator':q.den.includes(i)?'denominator':'excluded';}
 function render(){const t=makeTable(Number(overlap.value)),q=QUERIES[query.value],r=evaluate(t,query.value),emp=evaluate(observed,query.value),total=observed.reduce((a,b)=>a+b,0);
  out('overlap',overlap.value);out('query',q.label);out('fraction',`${r.numerator} / ${r.denominator}`);out('probability',`${decimal(r.probability)} (${percent(r.probability)})`);out('denominator',r.denominator);out('numerator',r.numerator);out('outside',100-r.denominator);
  t.forEach((n,i)=>{const cell=$(`[data-cell="${i}"]`),type=role(i,q);cell.dataset.role=type;cell.querySelector('strong').textContent=n;cell.querySelector('.cp-cell-role').textContent=type==='numerator'?'Counted':type==='denominator'?'Eligible':'Outside';});
  const grid=$('[data-grid]');const fragment=document.createDocumentFragment();t.forEach((n,i)=>{for(let j=0;j<n;j++){const el=document.createElement('span');el.className='cp-person';el.dataset.role=role(i,q);fragment.append(el);}});grid.replaceChildren(fragment);
  out('grid-summary',`${r.numerator} counted out of ${r.denominator} eligible students; ${100-r.denominator} outside the denominator. Each square represents one student.`);
  for(const [key,id] of [['b','marginal'],['bGivenA','attended'],['bGivenNotA','not-attended']]){const p=evaluate(t,key).probability;out(id,percent(p));$(`[data-bar="${id}"]`).style.width=`${p*100}%`;}
  const independent=isIndependent(t);out('independence',independent?'Independent in this constructed population.':'Dependent in this constructed population.');out('independence-detail',`P(B | A) = ${percent(evaluate(t,'bGivenA').probability)}; P(B) = 50.0%. P(A and B) = ${percent(t[0]/100)}; P(A) × P(B) = 20.0%. ${t[0]===0?'The events are mutually exclusive, but not independent.':'The events overlap, so they are not mutually exclusive.'}`);
  out('total',total.toLocaleString());out('eligible',emp.denominator.toLocaleString());out('counted',emp.numerator.toLocaleString());out('empirical',total?percent(emp.probability):'—');out('latest',latest===null?'No draws yet.':labels[latest]+'.');observed.forEach((n,i)=>out(`observed-${i}`,n.toLocaleString()));
 }
 function clear(message){observed=[0,0,0,0];latest=null;render();out('status',message||'Simulation reset. Ready to draw.');}
 function draw(requested){const t=makeTable(Number(overlap.value)),total=observed.reduce((a,b)=>a+b,0),n=Math.min(requested,limit-total);for(let i=0;i<n;i++){latest=drawCategory(t);observed[latest]++;}render();out('status',n?`Added ${n.toLocaleString()} draws. ${(total+n).toLocaleString()} total.`:'20,000 draw limit reached. Reset to begin again.');}
 overlap.addEventListener('input',()=>clear('Overlap changed. Previous draws cleared to match the new population.'));query.addEventListener('change',()=>{render();out('status','Probability question changed. Existing draws reclassified.');});
 root.querySelectorAll('[data-overlap]').forEach(b=>b.addEventListener('click',()=>{overlap.value=b.dataset.overlap;clear('Population scenario changed. Previous draws cleared.');}));root.querySelectorAll('[data-draw]').forEach(b=>b.addEventListener('click',()=>draw(Number(b.dataset.draw))));$('[data-action="reset"]').addEventListener('click',()=>clear());render();
}
bindInlineFeedback('.cp-lesson [data-question]');

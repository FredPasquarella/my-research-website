import {chiSquare,contingency} from './batch-review-math.mjs';
import {bindInlineFeedback} from './lesson-feedback.mjs';
export function serviceCounts(a,b){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a+b>120)throw new RangeError('Counts must be nonnegative integers totaling at most 120');
 return [a,b,120-a-b];
}
export function serviceFit(a,b){const observed=serviceCounts(a,b),expected=[40,40,40];return {observed,expected,...chiSquare(observed,expected,2)};}
export function workshopRates(k){if(!Number.isInteger(k)||k<0||k>40)throw new RangeError('Invalid count');return {attended:k/40,other:(50-k)/60,...contingency(k)};}
if(typeof document!=='undefined'){
const root=document.querySelector('[data-workshop="chi"]');
if(root){
const $=id=>document.getElementById(id),put=(id,x)=>{$(id).textContent=x},fmt=x=>x.toFixed(3),pFmt=p=>p<.001?'< .001':p.toFixed(3),pct=p=>(p*100).toFixed(1)+'%';
function table(id,rows){$(id).replaceChildren(...rows.map(row=>{const tr=document.createElement('tr');row.forEach((v,i)=>{const td=document.createElement(i?'td':'th');if(!i)td.scope='row';td.textContent=v;tr.append(td)});return tr}));}
function bars(id,rows,max,dual){$(id).replaceChildren(...rows.map(row=>{const box=document.createElement('div'),label=document.createElement('strong');label.textContent=row[0];box.append(label);for(let j=1;j<row.length;j++){const line=document.createElement('div'),track=document.createElement('div'),fill=document.createElement('span'),num=document.createElement('span');line.className='workshop-bar-row';track.className='workshop-track';fill.className=j===2?'expected':'observed';fill.style.width=(100*row[j]/max)+'%';track.append(fill);num.textContent=(dual?(j===1?'Observed ':'Expected '):'')+(dual?row[j]:pct(row[j]));line.append(track,num);box.append(line);}return box}));}
function result(prefix,r){put(prefix+'-stat',fmt(r.stat));put(prefix+'-p',pFmt(r.p));put(prefix+'-result',r.p<=.05?'At α = .05, reject the null model: the counts differ more than expected under the null.':'At α = .05, fail to reject: the discrepancy does not provide sufficient evidence against the null.');}
function gofRender(){const a=Number($('gof-a').value),b=Math.min(Number($('gof-b').value),120-a);$('gof-b').max=120-a;$('gof-b').value=b;const r=serviceFit(a,b),labels=['Tutoring','Academic advising','Study workshops'];['a','b','c'].forEach((k,i)=>put('gof-'+k+'-value',r.observed[i]));bars('gof-bars',labels.map((s,i)=>[s,r.observed[i],r.expected[i]]),120,true);table('gof-table',labels.map((s,i)=>[s,r.observed[i],r.expected[i],fmt(r.parts[i])]));result('gof',r);}
function gofSet(a,b){$('gof-a').value=a;$('gof-b').max=120-a;$('gof-b').value=b;gofRender();}
function indRender(){const k=Number($('ind-both').value),r=workshopRates(k),o=r.observed,e=r.expected;put('ind-both-value',k);bars('ind-rates',[['Workshop attendees',r.attended],['Non-attendees',r.other]],1,false);put('ind-rate-text','Passed: '+pct(r.attended)+' of attendees versus '+pct(r.other)+' of non-attendees. If unrelated, both expected rates are 50%.');table('ind-table',[['Attended',o[0]+' ('+e[0]+')',o[1]+' ('+e[1]+')',40],['Did not attend',o[2]+' ('+e[2]+')',o[3]+' ('+e[3]+')',60],['Total',50,50,100]]);table('ind-parts',['Attended / passed','Attended / did not pass','Not attended / passed','Not attended / did not pass'].map((s,i)=>[s,o[i],e[i],fmt(r.parts[i])]));result('ind',r);}
for(const id of ['gof-a','gof-b'])$(id).addEventListener('input',gofRender);$('gof-equal').addEventListener('click',()=>gofSet(40,40));$('gof-reset').addEventListener('click',()=>gofSet(60,35));$('ind-both').addEventListener('input',indRender);$('ind-equal').addEventListener('click',()=>{$('ind-both').value=20;indRender()});$('ind-reset').addEventListener('click',()=>{$('ind-both').value=30;indRender()});gofRender();indRender();
}
bindInlineFeedback('.workshop-lesson [data-correct]');
}

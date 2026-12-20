/* Reusable browser-only components; safe to initialize more than once. */
(function(){
  'use strict';
  const mean = xs => xs.reduce((a,b)=>a+b,0)/xs.length;
  const median = xs => { const s=[...xs].sort((a,b)=>a-b), m=Math.floor(s.length/2); return s.length%2?s[m]:(s[m-1]+s[m])/2; };
  const svgNS='http://www.w3.org/2000/svg';
  const node=(tag,attrs,text)=>{const e=document.createElementNS(svgNS,tag); Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v)); if(text!==undefined)e.textContent=text; return e;};
  function mountExplorer(el){
    if(el.dataset.mounted)return; el.dataset.mounted='yes';
    const slider=el.querySelector('#largest'), chart=el.querySelector('svg'), middle=el.querySelector('#middle'), extra=el.querySelector('[data-extra]'), remove=el.querySelector('[data-remove]');
    function render(){
      const v=Number(slider.value), mid=Number(middle.value), xs=[...(remove.checked?[]:[10]),15,mid,25,v,...(extra.checked?[10]:[])], m=mean(xs), md=median(xs); el.querySelector("[data-middle]").textContent=mid;el.querySelector("[data-middle-text]").textContent=mid;
      el.querySelector('[data-value]').textContent=v;
      el.querySelector('[data-mean]').textContent=m.toFixed(1);
      el.querySelector('[data-median]').textContent=md.toFixed(1);
      el.querySelector('[data-summary]').textContent=`The mean is ${m.toFixed(1)} (change from the starting mean: ${(m-20).toFixed(1)}); the median is ${md}.`;
      chart.replaceChildren(); const x=n=>45+n*4.3, y=170;
      chart.append(node('title',{},`Dot plot of ${xs.join(', ')}. Mean ${m.toFixed(1)}; median ${md}.`));
      for(let n=0;n<=150;n+=25){chart.append(node('line',{x1:x(n),x2:x(n),y1:24,y2:y,stroke:'#e2e8f0'}),node('text',{x:x(n),y:196,'text-anchor':'middle','font-size':17,fill:'#475569'},n));}
      chart.append(node('line',{x1:x(0),x2:x(150),y1:y,y2:y,stroke:'#94a3b8','stroke-width':1.5}));
      xs.forEach((n,i)=>chart.append(node('circle',{cx:x(n),cy:y-11-xs.slice(0,i).filter(a=>a===n).length*17,r:8,fill:n===v?'#966016':'#7b8a9b',stroke:'#fff','stroke-width':1.5})));
      chart.append(node('line',{x1:x(m),x2:x(m),y1:36,y2:y,stroke:'#176b70','stroke-width':3,'stroke-dasharray':'7 5'}),node('text',{x:x(m)+7,y:27,'font-size':19,fill:'#176b70','font-weight':600},'Mean'),node('line',{x1:x(md),x2:x(md),y1:87,y2:y,stroke:'#53649a','stroke-width':3}),node('text',{x:x(md)+7,y:79,'font-size':19,fill:'#53649a','font-weight':600},'Median'),node('text',{x:367,y:228,'font-size':18,'text-anchor':'middle',fill:'#475569'},'Observation value'));
    }
    [slider,middle,extra,remove].forEach(c=>c.addEventListener('input',render)); el.querySelector('[data-reset]').addEventListener('click',()=>{slider.value=30;middle.value=20;extra.checked=false;remove.checked=false;render();});render();
  }
  function mountQuiz(el){
    if(el.dataset.mounted)return;el.dataset.mounted='yes';
    const feedback=el.querySelector('[data-feedback]');
    const clear=()=>{feedback.textContent='';delete feedback.dataset.status;};
    el.querySelectorAll('input').forEach(i=>i.addEventListener('change',clear));
    el.querySelector('[data-check]').addEventListener('click',()=>{
      const selected=el.querySelector('input:checked');
      if(!selected){feedback.textContent='Select an answer first.';return;}
      const explanations={a:'Not quite. The mean is affected by the long waits and may not represent a typical student.',b:'Correct. The median describes the middle wait, while the distribution and the long waits show the access problems it can conceal.',c:'Not quite. Long waits may be valid and important observations. Do not remove them solely because they are unusual.',d:'Not quite. The mode identifies the most common value, but it does not describe the middle of this distribution.'};
      feedback.dataset.status=selected.value==='b'?'correct':'incorrect';feedback.textContent=explanations[selected.value];
    });
    el.querySelector('[data-quiz-reset]').addEventListener('click',()=>{el.querySelectorAll('input').forEach(i=>i.checked=false);clear();});
  }
  function init(){document.querySelectorAll('[data-explorer]').forEach(mountExplorer);document.querySelectorAll('[data-quiz]').forEach(mountQuiz);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.StatsTeaching={mean,median,init};
})();


(()=>{document.querySelectorAll('[data-question]').forEach(el=>{const fb=el.querySelector('.feedback');const clear=()=>{fb.textContent='';delete fb.dataset.status};el.querySelectorAll('input').forEach(i=>i.onchange=clear);el.querySelector('[data-submit]').onclick=()=>{const chosen=el.querySelector('input:checked');if(!chosen){fb.textContent='Select an answer first.';return}const ok=chosen.value===el.dataset.answer;fb.dataset.status=ok?'correct':'incorrect';fb.textContent=(ok?'Correct. ':'Not quite. ')+el.dataset.explanation;};el.querySelector('[data-clear]').onclick=()=>{el.querySelectorAll('input').forEach(i=>i.checked=false);clear()}});document.querySelectorAll('[data-question-set]').forEach(el=>{let i=0;const pages=[...el.querySelectorAll('[data-qpage]')],prev=el.querySelector('[data-qprev]'),next=el.querySelector('[data-qnext]');function render(){pages.forEach((p,j)=>p.hidden=j!==i);el.querySelector('[data-qcount]').textContent=`${i+1} / ${pages.length}`;prev.disabled=i===0;next.disabled=i===pages.length-1;}prev.onclick=()=>{i--;render()};next.onclick=()=>{i++;render()};render()});document.querySelectorAll('[data-switch]').forEach(el=>el.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));el.querySelectorAll('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==b.dataset.view)}));})();

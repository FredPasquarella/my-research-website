import {PRESETS,summarize} from '../interactive/descriptive-math.mjs';
export function lectureScores(highest){
 if(!Number.isInteger(highest)||highest<58||highest>100)throw new RangeError('Choose a score from 58 to 100');
 return [...PRESETS.symmetric.slice(0,-1),highest];
}
export function lectureCenter(highest){return summarize(lectureScores(highest));}
if(typeof document!=='undefined'){
 const root=document.querySelector('[data-center-explorer]');
 if(root){
  const $=id=>document.getElementById(id),slider=$('center-high'),plot=$('center-plot');
  function render(){
   const h=Number(slider.value),scores=lectureScores(h),s=lectureCenter(h),x=v=>36+8.8*v;
   $('center-high-value').textContent=h;$('center-mean').textContent=s.mean.toFixed(2);$('center-median').textContent=s.median.toFixed(2);
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 960 184');svg.setAttribute('aria-hidden','true');
   function node(tag,attrs,txt){const e=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!=null)e.textContent=txt;svg.append(e);}
   node('line',{x1:36,x2:916,y1:118,y2:118,stroke:'#53656c'});
   for(let v=0;v<=100;v+=20){node('line',{x1:x(v),x2:x(v),y1:114,y2:123,stroke:'#53656c'});node('text',{x:x(v),y:143,'text-anchor':'middle','font-size':15,fill:'#53656c'},v);}
   const counts={};scores.forEach((v,i)=>{const c=counts[v]||0;counts[v]=c+1;node('circle',{cx:x(v),cy:94-15*c,r:6,fill:i===10?'#8a4a21':'#456f76'});});
   node('line',{x1:x(s.mean),x2:x(s.mean),y1:18,y2:115,stroke:'#30545b','stroke-width':3});
   node('line',{x1:x(s.median),x2:x(s.median),y1:38,y2:115,stroke:'#8a4a21','stroke-width':2,'stroke-dasharray':'5 4'});
   node('text',{x:36,y:17,'font-size':15,fill:'#30545b'},'Solid: mean');node('text',{x:36,y:37,'font-size':15,fill:'#8a4a21'},'Dashed: median');
   node('text',{x:476,y:173,'text-anchor':'middle','font-size':15,fill:'#53656c'},'Attention-test score');
   plot.replaceChildren(svg);
   $('center-summary').textContent='Scores: '+scores.join(', ')+'. Mean '+s.mean.toFixed(2)+'; median '+s.median.toFixed(2)+'. Only the highest score varies.';
  }
  slider.addEventListener('input',render);$('center-reset').addEventListener('click',()=>{slider.value=62;render();});render();
 }
}

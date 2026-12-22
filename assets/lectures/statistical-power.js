(()=>{'use strict';
// Known-SD normal model follows the existing interactive lesson.
function twoSidedP(z) {
  if (!Number.isFinite(z)) throw new RangeError('z must be finite');
  if (z === 0) return 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.5 * x);
  const erfc = t * Math.exp(-x*x - 1.26551223 + t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));
  return Math.max(0, Math.min(1, erfc));
}

/** Exact normal sampling model, two-sided one-sample z-test. */
const NULL_MEAN=50;
const critical=Object.freeze({0.01:2.5758293035489004,0.05:1.959963984540054,0.1:1.6448536269514722});
function normalCDF(z){if(!Number.isFinite(z))throw new RangeError('z must be finite');return z<0?twoSidedP(z)/2:1-twoSidedP(z)/2;}
function powerModel(n,delta,sd,alpha){
 if(!Number.isInteger(n)||n<1||!Number.isFinite(delta)||delta<=0||!Number.isFinite(sd)||sd<=0||!Object.hasOwn(critical,alpha))throw new RangeError('Invalid model settings');
 const se=sd/Math.sqrt(n), c=critical[alpha], shift=delta/se, lower=NULL_MEAN-c*se,upper=NULL_MEAN+c*se;
 const beta=Math.max(0,normalCDF(c-shift)-normalCDF(-c-shift));
 const power=Math.min(1,normalCDF(-c-shift)+normalCDF(shift-c));
 return {n,delta,sd,alpha,se,c,shift,lower,upper,beta,power,d:delta/sd,alternativeMean:NULL_MEAN+delta};
}
function drawMean(mean,se,rng=Math.random){
 const u=rng(),v=rng();if(!(u>=0&&u<1&&v>=0&&v<1))throw new RangeError('Invalid random source');
 return mean+se*Math.sqrt(-2*Math.log(1-u))*Math.cos(2*Math.PI*v);
}
function rejects(mean,model){return mean<=model.lower||mean>=model.upper;}
function drawStudy(model,truth,rng=Math.random){if(truth!=='null'&&truth!=='alternative')throw new RangeError('Unknown truth');const mean=drawMean(truth==='null'?NULL_MEAN:model.alternativeMean,model.se,rng);return {mean,reject:rejects(mean,model)};}

const targetZ={0.8:.8416212335729143,0.9:1.2815515655446004,0.95:1.6448536269514722};
function plan(d,target,alpha){
 if(!Number.isFinite(d)||d<=0||d>10||!Object.hasOwn(targetZ,target)||!Object.hasOwn(critical,alpha))throw RangeError('Invalid planning setting');
 const approximate=Math.ceil(((critical[alpha]+targetZ[target])/d)**2);
 if(approximate>1e7)throw RangeError('Requested design exceeds planning limit');
 let lo=1,hi=Math.max(1,approximate);
 while(powerModel(hi,d,1,alpha).power<target)hi*=2;
 while(lo<hi){const mid=Math.floor((lo+hi)/2);if(powerModel(mid,d,1,alpha).power>=target)hi=mid;else lo=mid+1;}
 return {approximate,n:lo,achieved:powerModel(lo,d,1,alpha).power,previous:lo>1?powerModel(lo-1,d,1,alpha).power:null};
}
const overlap=d=>2*normalCDF(-Math.abs(d)/2);
const fmt=v=>v.toFixed(2),pct=v=>(100*v).toFixed(2)+'%',metric=items=>items.map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
const tx=(x,y,t,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="17" fill="#475569" '+extra+'>'+t+'</text>';
const ln=(a,b,c,d,col='#94a3b8',extra='')=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" '+extra+'/>';
function curve(lo,hi,m,s,X,y,height){return Array.from({length:201},(_,i)=>{const x=lo+(hi-lo)*i/200;return(i?'L':'M')+X(x).toFixed(2)+' '+(y-height*Math.exp(-.5*((x-m)/s)**2)).toFixed(2)}).join(' ');}
function region(lo,hi,m,s,X,y,height,col){return '<path d="M'+X(lo)+' '+y+' '+curve(lo,hi,m,s,X,y,height).replace(/^M/,'L')+' L'+X(hi)+' '+y+' Z" fill="'+col+'" fill-opacity=".32"/>';}
function inputs(el,prefix){const a=['n','delta','sd','alpha'].map(k=>el.querySelector('#'+prefix+'-'+k));return {a,model:()=>powerModel(...a.map(i=>+i.value)),labels:()=>a.slice(0,3).forEach(i=>el.querySelector('[data-out="'+i.id+'"]').textContent=i.value),reset:()=>['25','4','10','0.05'].forEach((v,j)=>a[j].value=v)};}
function mountEffect(el){
 const i=el.querySelector('input'),svg=el.querySelector('svg');
 function draw(){
  const d=+i.value,X=v=>55+(v+4)/10*790,y=170;let h='';
  for(const [m,c] of [[0,'#53649a'],[d,'#176b70']]){h+=region(-4,6,m,1,X,y,133,c)+'<path d="'+curve(-4,6,m,1,X,y,133)+'" fill="none" stroke="'+c+'" stroke-width="2.5"/>'+ln(X(m),25,X(m),y,c,'stroke-dasharray="4 3"');}
  h+=ln(55,y,845,y);for(let v=-4;v<=6;v+=2)h+=tx(X(v),192,v,'text-anchor="middle"');h+=tx(450,212,'Individual scores in SD units','text-anchor="middle"');
  svg.innerHTML=h;svg.setAttribute('aria-label','Reference mean 0, comparison mean '+fmt(d)+', common SD 1; overlap '+pct(overlap(d)));el.querySelector('[data-out="effect-d"]').textContent=fmt(d);
  el.querySelector('[data-effect-result]').innerHTML=metric([['Standardized difference',fmt(d)],['Raw difference (SD 10)',fmt(10*d)],['Shared density area',pct(overlap(d))]]);
 }
 i.oninput=draw;el.querySelector('[data-reset]').onclick=()=>{i.value=.5;draw();};draw();
}
function powerChart(svg,m){
 const lo=Math.min(35,50-4.5*m.se,m.lower-2*m.se),hi=Math.max(70,m.alternativeMean+4.5*m.se,m.upper+2*m.se),X=v=>65+(v-lo)/(hi-lo)*770,good='#176b70',err='#966016';let h='';
 for(const [mu,y,label,colors] of [[50,105,'Null is true',[err,good,err]],[m.alternativeMean,222,'Specified alternative is true',[good,err,good]]]){
  h+=tx(65,y-87,label,'font-weight="600"');
  [[lo,m.lower],[m.lower,m.upper],[m.upper,hi]].forEach(([a,b],j)=>{h+=region(a,b,mu,m.se,X,y,70,colors[j]);});
  h+='<path d="'+curve(lo,hi,mu,m.se,X,y,70)+'" fill="none" stroke="#183247" stroke-width="2"/>'+ln(65,y,835,y);
  for(const v of [m.lower,m.upper])h+=ln(X(v),y-75,X(v),y,'#64748b','stroke-dasharray="5 4"');
  h+=tx(X(mu),y+17,'μ = '+Number(mu.toFixed(2)),'text-anchor="middle"');
 }
 h+=tx(450,261,'Sample means · common horizontal scale','text-anchor="middle"');svg.innerHTML=h;
 svg.setAttribute('aria-label','Null mean 50, alternative mean '+m.alternativeMean+', SE '+fmt(m.se)+', reject at or below '+fmt(m.lower)+' or at or above '+fmt(m.upper)+', Type I error '+pct(m.alpha)+', Type II error '+pct(m.beta)+', power '+pct(m.power));
}
function mountExplorer(el){const i=inputs(el,'power');function draw(){i.labels();const m=i.model();powerChart(el.querySelector('svg'),m);el.querySelector('[data-power-result]').innerHTML=metric([['Type I error',pct(m.alpha)],['Type II error',pct(m.beta)],['Power',pct(m.power)],['SE',fmt(m.se)],['d',fmt(m.d)]]);el.querySelector('[data-power-detail]').textContent='Teal = correct decisions; amber = decision errors. Reject at or beyond '+fmt(m.lower)+' or '+fmt(m.upper)+' (unrounded in calculations).';}i.a.forEach(x=>{x.oninput=draw;x.onchange=draw;});el.querySelector('[data-reset]').onclick=()=>{i.reset();draw();};draw();}
function mountSimulation(el){
 const i=inputs(el,'study');let total=0,fp=0,tp=0;
 function render(){
  i.labels();const m=i.model();
  const row=(label,correct,error,theory,observed,cn,en)=>'<div class="pwl-studyrow"><strong>'+label+'</strong><div class="pwl-studybar"><span style="width:'+(total?100*correct/total:0)+'%;background:#176b70"></span><span style="width:'+(total?100*error/total:0)+'%;background:#966016"></span></div><p>'+cn+': '+correct.toLocaleString('en-US')+' · '+en+': '+error.toLocaleString('en-US')+'</p><p>'+theory+' · '+observed+'</p></div>';
  el.querySelector('[data-study-results]').innerHTML=row('Null true',total-fp,fp,'Theoretical Type I error '+pct(m.alpha),'Observed '+(total?pct(fp/total):'—'),'Correct non-rejections','Type I errors')+row('Specified alternative true',tp,total-tp,'Theoretical power '+pct(m.power),'Observed '+(total?pct(tp/total):'—'),'Correct detections','Type II errors');
  el.querySelector('[data-study-summary]').innerHTML=metric([['Studies per world',total.toLocaleString('en-US')],['Theoretical β',pct(m.beta)],['Observed β',total?pct((total-tp)/total):'—']]);
  el.querySelectorAll('[data-draw]').forEach(b=>b.disabled=total+(+b.dataset.draw)>20000);
 }
 function clear(){total=fp=tp=0;render();}
 i.a.forEach(x=>{x.oninput=clear;x.onchange=clear;});el.querySelector('[data-reset]').onclick=()=>{i.reset();clear();};el.querySelector('[data-clear-sim]').onclick=clear;
 el.querySelectorAll('[data-draw]').forEach(b=>b.onclick=()=>{let m=i.model();for(let j=0;j<+b.dataset.draw&&total<20000;j++){fp+=Number(drawStudy(m,'null').reject);tp+=Number(drawStudy(m,'alternative').reject);total++;}render();});render();
}
function mountPlanner(el){const d=el.querySelector('#plan-d'),t=el.querySelector('#plan-target'),a=el.querySelector('#plan-alpha');function draw(){el.querySelector('[data-out="plan-d"]').textContent=fmt(+d.value);const r=plan(+d.value,+t.value,+a.value);el.querySelector('[data-plan-result]').innerHTML=metric([['Minimum n (model)',r.n.toLocaleString('en-US')],['Achieved power',pct(r.achieved)],['Target',pct(+t.value)]]);el.querySelector('[data-plan-comparison]').innerHTML='<table class="data-table"><tbody><tr><th scope="row">Approximate formula, rounded up</th><td>'+r.approximate.toLocaleString('en-US')+'</td></tr><tr><th scope="row">Power at n − 1</th><td>'+(r.previous===null?'Not applicable':pct(r.previous))+'</td></tr></tbody></table>';}d.oninput=draw;t.onchange=a.onchange=draw;el.querySelector('[data-reset]').onclick=()=>{d.value=.4;t.value=.8;a.value=.05;draw();};draw();}
function mountBars(el){const type=el.dataset.powerBars,items=type==='n'?[10,25,50,100].map(n=>['n = '+n,powerModel(n,4,10,.05).power]):type==='delta'?[1,2,4,6,8].map(d=>['Difference = '+d,powerModel(25,d,10,.05).power]):[5,10,15,20].map(s=>['SD = '+s,powerModel(25,4,s,.05).power]);el.innerHTML='<div class="pwl-bars">'+items.map(([label,v])=>'<div class="pwl-barrow"><span>'+label+'</span><div class="pwl-track"><div style="width:'+100*v+'%"></div></div><strong>'+(100*v).toFixed(1)+'%</strong></div>').join('')+'</div>';}
function mountAlpha(el){el.innerHTML='<table class="data-table"><thead><tr><th scope="col">α</th><th scope="col">Power</th><th scope="col">β</th></tr></thead><tbody>'+[.01,.05,.1].map(a=>{const m=powerModel(25,4,10,a);return '<tr><th scope="row">'+a.toFixed(2)+'</th><td>'+pct(m.power)+'</td><td>'+pct(m.beta)+'</td></tr>';}).join('')+'</tbody></table>';}
function init(){for(const [s,f] of [['[data-pwl-effect]',mountEffect],['[data-pwl-explorer]',mountExplorer],['[data-pwl-sim]',mountSimulation],['[data-pwl-planner]',mountPlanner],['[data-power-bars]',mountBars],['[data-alpha-table]',mountAlpha]])document.querySelectorAll(s).forEach(el=>{if(!el.dataset.pwlMounted){el.dataset.pwlMounted='1';f(el);}});}
window.PowerTeaching={powerModel,drawStudy,rejects,normalCDF,plan,overlap,init};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
(()=>{'use strict';
// Numerical routines shared in source with the existing t-tests lesson; tested against that module.
// Numerical routines for Student's t distribution and introductory t tests.
// Regularized incomplete beta via a continued fraction; log-gamma via Lanczos.
function logGamma(z){const c=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];if(z<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);z-=1;let x=.99999999999980993;for(let i=0;i<c.length;i++)x+=c[i]/(z+i+1);let t=z+c.length-.5;return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(x);}
function fraction(a,b,x){const tiny=1e-300;let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<tiny)d=tiny;d=1/d;let h=d;for(let m=1;m<=300;m++){let m2=2*m,aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<tiny)d=tiny;c=1+aa/c;if(Math.abs(c)<tiny)c=tiny;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<tiny)d=tiny;c=1+aa/c;if(Math.abs(c)<tiny)c=tiny;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<3e-14)return h;}throw new Error('Beta fraction did not converge');}
function beta(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const f=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));return x<(a+1)/(a+b+2)?f*fraction(a,b,x)/a:1-f*fraction(b,a,1-x)/b;}
function checkDf(df){if(!Number.isFinite(df)||df<=0)throw new RangeError('Degrees of freedom must be positive');}
function tDensity(t,df){checkDf(df);return Math.exp(logGamma((df+1)/2)-logGamma(df/2)-.5*Math.log(df*Math.PI)-(df+1)/2*Math.log1p(t*t/df));}
function tP(t,df){checkDf(df);if(!Number.isFinite(t))throw new RangeError('t must be finite');return Math.max(0,Math.min(1,beta(df/(df+t*t),df/2,.5)));}
function tCritical(df,alpha=.05){checkDf(df);if(!(alpha>0&&alpha<1))throw new RangeError('Invalid alpha');let lo=0,hi=1;while(tP(hi,df)>alpha)hi*=2;for(let i=0;i<70;i++){const mid=(lo+hi)/2;if(tP(mid,df)>alpha)lo=mid;else hi=mid;}return (lo+hi)/2;}
function describe(data){if(data.length<2||data.some(v=>!Number.isFinite(v)))throw new RangeError('Two or more finite values required');const n=data.length,mean=data.reduce((s,v)=>s+v,0)/n,variance=data.reduce((s,v)=>s+(v-mean)**2,0)/(n-1);return {n,mean,variance,sd:Math.sqrt(variance)};}
function result(estimate,se,df,alpha){if(!Number.isFinite(se)||se<=0)throw new RangeError('Positive standard error required');const t=estimate/se,p=tP(t,df),critical=tCritical(df,alpha);return {estimate,se,df,t,p,critical,lower:estimate-critical*se,upper:estimate+critical*se,reject:p<=alpha};}
function oneSample(data,reference=50,alpha=.05){const s=describe(data);return result(s.mean-reference,s.sd/Math.sqrt(s.n),s.n-1,alpha);}
function paired(a,b,alpha=.05){if(a.length!==b.length)throw new RangeError('Pairs must be complete');return oneSample(b.map((v,i)=>v-a[i]),0,alpha);}
function welch(a,b,alpha=.05){const A=describe(a),B=describe(b),u=A.variance/A.n,v=B.variance/B.n;const df=(u+v)**2/(u*u/(A.n-1)+v*v/(B.n-1));return result(B.mean-A.mean,Math.sqrt(u+v),df,alpha);}
const BASE=Object.freeze([42,45,46,48,49,51,52,54,55,58]);
const NOISE=[-2,1,0,2,-1,1,-2,0,2,-1];
function example(delta,pattern='aligned'){if(!Number.isFinite(delta)||delta<-6||delta>8||!['aligned','reversed'].includes(pattern))throw new RangeError('Invalid example');const a=[...BASE],b=a.map((v,i)=>v+delta+NOISE[i]);if(pattern==='reversed')b.reverse();return {a,b};}

function fromSummary(mean,sd,n,reference=50,alpha=.05){
 if(!Number.isFinite(mean)||!Number.isFinite(sd)||sd<=0||!Number.isInteger(n)||n<2||!Number.isFinite(reference))throw RangeError('Invalid summary');
 const r=result(mean-reference,sd/Math.sqrt(n),n-1,alpha);
 return {...r,mean,sd,n,reference,d:(mean-reference)/sd,meanLower:r.lower+reference,meanUpper:r.upper+reference};
}
const SCORES=Object.freeze(example(3).b);
function fromData(data,ref=50,a=.05){const s=describe(data);return fromSummary(s.mean,s.sd,s.n,ref,a);}
const normal=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),fmt=(x,k=2)=>x.toFixed(k),pFmt=x=>x<.0001?'&lt; .0001':x.toFixed(4),ci=(a,b)=>'['+fmt(a)+', '+fmt(b)+']';
const metric=a=>a.map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('');
const tx=(x,y,t,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="17" fill="#475569" '+extra+'>'+t+'</text>',ln=(a,b,c,d,col='#94a3b8',extra='')=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" '+extra+'/>';
function chart(svg,df,cut,compare,observed=null){
 const lim=Math.max(5,Math.abs(cut)+1),X=v=>60+(v+lim)/(2*lim)*780,Y=v=>165-340*v;
 function path(fn,a,b){return Array.from({length:401},(_,i)=>{const v=a+(b-a)*i/400;return(i?'L':'M')+X(v).toFixed(2)+' '+Y(fn(v)).toFixed(2)}).join(' ');}
 const t=v=>tDensity(v,df),c=Math.abs(cut);let h='';
 for(const [a,b] of [[-lim,-c],[c,lim]])h+='<path d="M'+X(a)+' 165 '+path(t,a,b).replace(/^M/,'L')+' L'+X(b)+' 165 Z" fill="#176b70" fill-opacity=".32"/>';
 if(compare)h+='<path d="'+path(normal,-lim,lim)+'" stroke="#53649a" stroke-width="2.5" stroke-dasharray="6 4" fill="none"/>';
 h+='<path d="'+path(t,-lim,lim)+'" stroke="#176b70" stroke-width="3" fill="none"/>'+ln(60,165,840,165);
 for(const v of c===0?[0]:[-c,c])h+=ln(X(v),Y(t(v)),X(v),165,'#966016','stroke-dasharray="4 3"')+tx(X(v),185,fmt(v),'text-anchor="middle"');
 if(c>.3)h+=tx(X(0),185,'0','text-anchor="middle"');
 if(observed!==null)h+='<circle cx="'+X(observed)+'" cy="165" r="5" fill="#966016"/>';
 h+=tx(450,207,'Standardized test statistic','text-anchor="middle"');svg.innerHTML=h;
 svg.setAttribute('aria-label','t distribution, df '+df+', two-sided tail area '+tP(c,df).toFixed(6)+', cutoff '+fmt(c)+(compare?', standard normal shown':'')+(observed===null?'':', observed t '+fmt(observed)));
}
function drawScores(svg,data,r,showCI,changed=false){
 const lo=Math.min(35,...data,r.meanLower,r.reference),hi=Math.max(showCI?105:65,...data,r.meanUpper,r.reference),X=v=>70+(v-lo)/(hi-lo)*760;
 let h=ln(X(r.reference),12,X(r.reference),155,'#966016','stroke-dasharray="4 3"')+tx(X(r.reference),12,'Reference '+r.reference,'text-anchor="middle"');
 const seen={};data.forEach((v,i)=>{const k=String(v),c=seen[k]||0;seen[k]=c+1;h+='<circle cx="'+X(v)+'" cy="'+(64-c*13)+'" r="5.5" fill="'+(changed&&i===data.length-1?'#966016':'#176b70')+'" stroke="white"/>';});
 h+=tx(70,88,'Observed scores');
 if(showCI){h+=ln(X(r.meanLower),112,X(r.meanUpper),112,'#53649a','stroke-width="4"');for(const v of [r.meanLower,r.meanUpper])h+=ln(X(v),105,X(v),119,'#53649a','stroke-width="2"');h+='<circle cx="'+X(r.mean)+'" cy="112" r="6" fill="#53649a"/>'+tx(70,139,'Mean and 95% CI');}
 h+=ln(70,155,830,155);for(let v=Math.ceil(lo/10)*10;v<=hi;v+=10)h+=tx(X(v),180,v,'text-anchor="middle"');svg.innerHTML=h;
 svg.setAttribute('aria-label','Scores '+data.join(', ')+', reference '+r.reference+', mean '+fmt(r.mean)+(showCI?', mean confidence interval '+ci(r.meanLower,r.meanUpper):''));
}
function mountDist(el){const df=el.querySelector('#ost-df'),a=el.querySelector('#ost-dist-alpha');function draw(){let d=+df.value,alpha=+a.value,t=tCritical(d,alpha),z={0.01:2.5758293035,0.05:1.9599639845,0.1:1.644853627}[alpha];chart(el.querySelector('svg'),d,t,true);el.querySelector('[data-dist-result]').innerHTML=metric([['df',d],['t critical',fmt(t,3)],['Normal critical',fmt(z,3)],['Combined t tails',(100*alpha).toFixed(0)+'%']]);}df.onchange=a.onchange=draw;el.querySelector('[data-reset]').onclick=()=>{df.value=5;a.value=.05;draw();};draw();}
function mountTest(el){const ids=['ost-mean','ost-sd','ost-n','ost-reference','ost-test-alpha'],inputs=ids.map(id=>el.querySelector('#'+id));function draw(){inputs.filter(i=>i.type==='range').forEach(i=>el.querySelector('[data-out="'+i.id+'"]').textContent=i.value);const r=fromSummary(...inputs.map(i=>+i.value));chart(el.querySelector('svg'),r.df,r.t,false,r.t);el.querySelector('[data-test-result]').innerHTML=metric([['Difference',fmt(r.estimate)],['SE',fmt(r.se)],['t',fmt(r.t,3)],['df',r.df],['Two-sided p',pFmt(r.p)],['Estimated d',fmt(r.d)],[(100*(1-(+inputs[4].value))).toFixed(0)+'% CI for difference',ci(r.lower,r.upper)]]);el.querySelector('[data-test-detail]').textContent=(r.reject?'Reject H₀':'Fail to reject H₀')+' · Shaded area = p under H₀. Alpha changes decision and interval level, not p.';}inputs.forEach(i=>{i.oninput=draw;i.onchange=draw;});el.querySelector('[data-reset]').onclick=()=>{[53,5.3,10,50,.05].forEach((v,i)=>inputs[i].value=v);draw();};draw();}
function mountOutlier(el){const i=el.querySelector('#ost-last');function draw(){const a=[...SCORES.slice(0,-1),+i.value],r=fromData(a);el.querySelector('[data-out="ost-last"]').textContent=i.value;drawScores(el.querySelector('svg'),a,r,true,true);el.querySelector('[data-outlier-result]').innerHTML=metric([['Mean',fmt(r.mean)],['SD',fmt(r.sd)],['SE',fmt(r.se)],['t',fmt(r.t,3)],['Two-sided p',pFmt(r.p)],['95% CI for mean',ci(r.meanLower,r.meanUpper)]]);el.querySelector('[data-outlier-detail]').textContent='Amber dot = adjusted observation. Calculated interval assumes the t model; extreme observations may challenge those assumptions.';}i.oninput=draw;el.querySelector('[data-reset]').onclick=()=>{i.value=60;draw();};draw();}
function mountClinical(el){const r=fromSummary(6,10,100,0),X=v=>75+v/10*750;let h='';for(const [v,l] of [[0,'Zero'],[5,'Meaningful mean = 5']])h+=ln(X(v),24,X(v),116,'#966016','stroke-dasharray="5 4"')+tx(X(v),18,l,'text-anchor="'+(v===0?'start':'middle')+'"');h+=ln(X(r.meanLower),65,X(r.meanUpper),65,'#176b70','stroke-width="4"');for(const v of [r.meanLower,r.meanUpper])h+=ln(X(v),56,X(v),74,'#176b70','stroke-width="2"');h+='<circle cx="'+X(6)+'" cy="65" r="6" fill="#176b70"/>'+ln(75,116,825,116);for(let v=0;v<=10;v+=2)h+=tx(X(v),138,v,'text-anchor="middle"');el.querySelector('svg').innerHTML=h+tx(450,161,'Population mean improvement','text-anchor="middle"');}
function init(){for(const [sel,fn] of [['[data-ost-dist]',mountDist],['[data-ost-test]',mountTest],['[data-ost-outlier]',mountOutlier],['[data-ost-static]',el=>drawScores(el.querySelector('svg'),SCORES,fromData(SCORES),false)],['[data-ost-static-p]',el=>chart(el.querySelector('svg'),9,fromData(SCORES).t,false,fromData(SCORES).t)],['[data-ost-clinical]',mountClinical]])document.querySelectorAll(sel).forEach(el=>{if(!el.dataset.ostMounted){el.dataset.ostMounted='1';fn(el);}});}
window.OneSampleTeaching={fromSummary,fromData,tDensity,tP,tCritical,SCORES,init};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
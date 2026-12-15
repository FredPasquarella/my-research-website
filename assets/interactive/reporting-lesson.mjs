import {describe,tCritical} from './batch-review-math.mjs';
import {bindInlineFeedback} from './lesson-feedback.mjs';
export const reportingCases=[
  {
    "title": "Independent-samples t-test",
    "context": "A voluntary study-skills workshop evaluation compares scores from two separate groups. Participation was not randomly assigned.",
    "output": [
      [
        "Workshop group mean",
        54.2
      ],
      [
        "Comparison group mean",
        50
      ],
      [
        "Mean difference (workshop − comparison)",
        4.2
      ],
      [
        "95% CI for difference",
        "[0.8, 7.6]"
      ],
      [
        "Welch t",
        "2.50"
      ],
      [
        "df",
        48
      ],
      [
        "p",
        ".016"
      ]
    ],
    "items": [
      [
        "Formal report: The workshop group scored an estimated ___ points higher than the comparison group.",
        [
          "54.2",
          "4.2",
          "2.50"
        ],
        1,
        [
          "54.2 is the workshop group mean, not the difference between groups.",
          "4.2 is the observed difference in group means, measured in attention-score points.",
          "2.50 is the standardized test statistic, not a raw score difference."
        ]
      ],
      [
        "Formal report: The result was t(48) = 2.50, ___, 95% CI [0.8, 7.6].",
        [
          "p = .016",
          "p = .95",
          "p = 4.2"
        ],
        0,
        [
          "This is the reported probability of a statistic at least as extreme under the null model.",
          "95% is the interval's confidence level, not the p-value.",
          "4.2 is a raw mean difference, not a probability."
        ]
      ],
      [
        "Plain-language interpretation:",
        [
          "The workshop caused a 4.2-point increase for each student.",
          "Attendees averaged about four points higher; the estimated difference is uncertain and voluntary participation limits causal conclusions.",
          "There is a 98.4% probability the workshop works."
        ],
        1,
        [
          "The groups are voluntary and different individuals; the test does not establish causation or individual improvement.",
          "This communicates magnitude, uncertainty and the design limitation without relying on statistical jargon.",
          "One minus the p-value is not the probability the workshop works."
        ]
      ]
    ]
  },
  {
    "title": "One-way ANOVA",
    "context": "Three separate study-strategy groups of eight students each take a numerical attention test. The output summarizes an omnibus comparison.",
    "output": [
      [
        "Group means (A, B, C)",
        "46, 50, 54"
      ],
      [
        "F",
        "6.00"
      ],
      [
        "df between, within",
        "2, 21"
      ],
      [
        "p",
        ".009"
      ],
      [
        "η²",
        ".36"
      ]
    ],
    "items": [
      [
        "Formal report: The omnibus comparison was F(___) = 6.00, p = .009.",
        [
          "2, 21",
          "21, 2",
          "8, 24"
        ],
        0,
        [
          "The numerator degrees of freedom are groups minus one; the denominator is total n minus groups.",
          "The order is numerator (between) then denominator (within), not the reverse.",
          "Eight is group size and 24 is total n, neither is the pair of degrees of freedom."
        ]
      ],
      [
        "Formal report: η² = .36 describes:",
        [
          "36% of the observed total score variation accounted for by group membership",
          "36% probability all means differ",
          "A mean difference of 36 points"
        ],
        0,
        [
          "Eta squared is the ratio of between-group to total sum of squares.",
          "Eta squared measures explained sample variation, not the probability of a hypothesis.",
          "Eta squared is dimensionless, not a raw score difference."
        ]
      ],
      [
        "Plain-language interpretation:",
        [
          "Every group differs significantly from every other group.",
          "There is evidence that not all population averages are equal; follow-up comparisons are needed to identify differences.",
          "Strategy C is necessarily the best."
        ],
        1,
        [
          "An omnibus test does not identify specific pairwise differences.",
          "This accurately communicates the omnibus finding and the need for follow-up.",
          "The highest observed mean does not establish that the strategy is best or that the difference matters."
        ]
      ]
    ]
  },
  {
    "title": "Chi-square test of independence",
    "context": "A survey records workshop attendance and passing a hypothetical attention test. Of 40 attendees, 30 pass; of 60 non-attendees, 20 pass.",
    "output": [
      [
        "Attendee passing rate",
        "75%"
      ],
      [
        "Non-attendee passing rate",
        "33.3%"
      ],
      [
        "χ²",
        "16.67"
      ],
      [
        "df",
        1
      ],
      [
        "n",
        100
      ],
      [
        "p",
        "< .001"
      ]
    ],
    "items": [
      [
        "Formal report: χ²(1, N = 100) = ___, p < .001.",
        [
          "41.7",
          "16.67",
          "75"
        ],
        1,
        [
          "41.7 is the difference in passing rates in percentage points, not the test statistic.",
          "16.67 is the chi-square statistic obtained by summing cell discrepancies.",
          "75 is the percentage passing among attendees, not the chi-square statistic."
        ]
      ],
      [
        "Plain-language magnitude: Passing rates were ___ percentage points apart.",
        [
          "41.7",
          "75",
          "16.67"
        ],
        0,
        [
          "75 minus 33.3 is approximately 41.7 percentage points.",
          "75% is the passing rate in one group, not the difference between rates.",
          "16.67 is the chi-square statistic, not the difference in rates."
        ]
      ],
      [
        "Plain-language interpretation:",
        [
          "Attendance and passing appear associated; other explanations may account for the difference.",
          "Attendance proves students will pass.",
          "The data establish independence."
        ],
        0,
        [
          "This reports the observed relationship without converting association into causation.",
          "Neither the test nor the observed rates guarantee passing or show a causal effect.",
          "The small p-value provides evidence against independence under the assumptions."
        ]
      ]
    ]
  },
  {
    "title": "Pearson correlation",
    "context": "Study hours and numerical attention scores are recorded from 25 students. The study is observational.",
    "output": [
      [
        "n",
        25
      ],
      [
        "Pearson r",
        ".62"
      ],
      [
        "df",
        23
      ],
      [
        "Two-sided p",
        ".001"
      ]
    ],
    "items": [
      [
        "Formal report: The variables showed a positive linear association, r(___) = .62, p = .001.",
        [
          "25",
          "23",
          "62"
        ],
        1,
        [
          "25 is the sample size. Correlation test degrees of freedom are n − 2.",
          "23 is n − 2 for testing the Pearson correlation.",
          "62 is not a degrees-of-freedom value; .62 is the correlation."
        ]
      ],
      [
        "Plain-language description:",
        [
          "Students who studied more tended to have higher scores.",
          "62% of students improved.",
          "Every additional study hour raised scores by .62 points."
        ],
        0,
        [
          "Positive correlation means larger values of one variable tend to accompany larger values of the other.",
          "Correlation is a standardized measure of linear association, not a percentage of students.",
          "The correlation coefficient is unitless and is not a regression slope."
        ]
      ],
      [
        "Limitation:",
        [
          "The study proves study time caused the differences.",
          "Other factors, such as prior preparation, could contribute to the relationship.",
          "A positive correlation rules out confounding."
        ],
        1,
        [
          "An observational association alone does not establish causality.",
          "Prior preparation is a plausible third variable that could relate to both study time and performance.",
          "The magnitude or sign of a correlation does not rule out confounding."
        ]
      ]
    ]
  },
  {
    "title": "Simple linear regression",
    "context": "A fitted linear model predicts attention score from study hours. Twenty-five students reported between one and ten study hours.",
    "output": [
      [
        "Intercept",
        40
      ],
      [
        "Slope (points per hour)",
        2.5
      ],
      [
        "95% CI for slope",
        "[1.4, 3.6]"
      ],
      [
        "R²",
        ".49"
      ],
      [
        "p for slope",
        "< .001"
      ]
    ],
    "items": [
      [
        "Formal report: The fitted slope was ___ points per hour, 95% CI [1.4, 3.6].",
        [
          "40",
          "2.5",
          ".49"
        ],
        1,
        [
          "40 is the fitted intercept, not the slope.",
          "2.5 is the estimated change in fitted score per hour.",
          ".49 is the proportion of observed outcome variation accounted for by the fitted model."
        ]
      ],
      [
        "Plain-language description: The model accounts for ___ of observed score variation.",
        [
          "49%",
          "2.5%",
          "100%"
        ],
        0,
        [
          "R² = .49 corresponds to 49% of observed variation.",
          "2.5 is the slope in score points per hour, not a percentage.",
          "The remaining 51% of variation is not accounted for by this fitted line."
        ]
      ],
      [
        "Prediction for a student who studies 14 hours:",
        [
          "The prediction must be exactly 75.",
          "The prediction is outside the observed range and may be unreliable.",
          "The fitted relationship guarantees a causal improvement."
        ],
        1,
        [
          "Although the fitted equation gives 75, individual scores vary and 14 is beyond the observed range.",
          "This is extrapolation: the pattern outside one to ten hours is not established by these data.",
          "A fitted prediction does not establish that changing study time would cause an improvement."
        ]
      ]
    ]
  }
];
export const groups=[[46,47,49,50,51,53,54],[20,30,40,50,60,70,80]];
export function groupSummaries(){return groups.map(g=>{const d=describe(g),margin=tCritical(d.n-1)*d.sd/Math.sqrt(d.n);return {...d,lower:d.mean-margin,upper:d.mean+margin}});}
export function reportFeedback(i,choices){return reportingCases[i].items.map((item,j)=>({ok:Number(choices[j])===item[2]&&choices[j]!=='',text:choices[j]===''?'Choose a response first.':item[3][Number(choices[j])]}));}
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id),add=(host,tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;host.append(e);return e;},feedback=(host,ok,txt)=>{const e=add(host,'p',(ok?'Correct. ':'Incorrect. ')+txt,'response-note');e.dataset.result=ok?'correct':'incorrect';};
const caseSelect=$('report-case'),host=$('report-example'),out=$('report-feedback');
function renderCase(){host.replaceChildren();out.replaceChildren();const c=reportingCases[+caseSelect.value];add(host,'h3',c.title);add(host,'p',c.context);const table=add(host,'table','','data-table');add(table,'caption','Statistical software-style output');const body=add(table,'tbody','');c.output.forEach(([k,v])=>{const r=add(body,'tr','');const h=add(r,'th',k);h.scope='row';add(r,'td',String(v));});const grid=add(host,'div','','response-grid');c.items.forEach((item,i)=>{const label=add(grid,'label',item[0]);label.htmlFor='report-response-'+i;const sel=add(grid,'select','');sel.id=label.htmlFor;sel.dataset.response=i;const placeholder=add(sel,'option','Choose a response');placeholder.value='';item[1].forEach((o,j)=>{const e=add(sel,'option',o);e.value=String(j);});sel.addEventListener('change',()=>out.replaceChildren());});}
caseSelect.addEventListener('change',renderCase);renderCase();
$('report-check').addEventListener('click',()=>{out.replaceChildren();const choices=[...host.querySelectorAll('[data-response]')].map(e=>e.value);if(choices.some(v=>v==='')){add(out,'p','Complete all three selections first.');return;}reportFeedback(+caseSelect.value,choices).forEach((f,i)=>feedback(out,f.ok,'Response '+(i+1)+': '+f.text));});
const controls=['graph-kind','graph-scale','graph-label','graph-heading'],graph=$('graph-preview'),graphOut=$('graph-feedback');
const titleMap={specific:'Attention scores by study group',vague:'Results',causal:'Study group causes improvement'},labels={score:'Attention-test score (points)',result:'Results',percent:'Percentage improved'};
function graphRender(){const kind=$('graph-kind').value,full=$('graph-scale').value==='full',lo=full?0:40,hi=full?100:60,summary=groupSummaries(),W=360,H=300,L=56,R=18,T=48,B=254,ys=v=>B-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*(B-T);const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('aria-hidden','true');function node(tag,attrs,text){const e=document.createElementNS(svg.namespaceURI,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!=null)e.textContent=text;svg.append(e);}
node('rect',{width:W,height:H,fill:'#fcfcfb'});node('text',{x:W/2,y:22,'text-anchor':'middle','font-size':13,fill:'#26363e'},titleMap[$('graph-heading').value]);for(let v=lo;v<=hi;v+=full?20:5){node('line',{x1:L,x2:W-R,y1:ys(v),y2:ys(v),stroke:'#dfe5e1'});node('text',{x:L-7,y:ys(v)+4,'text-anchor':'end','font-size':11,fill:'#53656c'},v);}
node('line',{x1:L,x2:L,y1:T,y2:B,stroke:'#53656c'});node('line',{x1:L,x2:W-R,y1:B,y2:B,stroke:'#53656c'});node('text',{x:15,y:(T+B)/2,transform:'rotate(-90 15 '+((T+B)/2)+')','text-anchor':'middle','font-size':11,fill:'#26363e'},labels[$('graph-label').value]);
let omitted=0;summary.forEach((d,i)=>{const x=L+(W-L-R)*(i+.5)/2;node('text',{x,y:B+20,'text-anchor':'middle','font-size':12,fill:'#26363e'},'Group '+(i?'B':'A'));if(kind==='bars'){node('rect',{x:x-30,y:ys(d.mean),width:60,height:B-ys(d.mean),fill:'#456f76'});}else if(kind==='dots'){groups[i].forEach((v,j)=>{if(v<lo||v>hi){omitted++;return;}node('circle',{cx:x+(j%3-1)*10,cy:ys(v),r:4,fill:'#456f76'});});node('line',{x1:x-32,x2:x+32,y1:ys(d.mean),y2:ys(d.mean),stroke:'#8a4a21','stroke-width':2.5});}else{node('line',{x1:x,x2:x,y1:ys(d.lower),y2:ys(d.upper),stroke:'#456f76','stroke-width':2});for(const v of [d.lower,d.upper]){node('line',{x1:x-11,x2:x+11,y1:ys(v),y2:ys(v),stroke:'#456f76','stroke-width':2});if(v<lo||v>hi)omitted++;}node('circle',{cx:x,cy:ys(d.mean),r:5,fill:'#8a4a21'});}});
graph.replaceChildren(svg);$('graph-summary').textContent='Graph summary: both means = 50. '+(kind==='dots'?'Individual scores shown; sample SD A = '+summary[0].sd.toFixed(2)+', B = '+summary[1].sd.toFixed(2)+'.':kind==='interval'?'95% CI A ['+summary[0].lower.toFixed(1)+', '+summary[0].upper.toFixed(1)+']; B ['+summary[1].lower.toFixed(1)+', '+summary[1].upper.toFixed(1)+'].':'Mean bars alone show no individual variation.')+(omitted?' Warning: '+omitted+' '+(kind==='dots'?'observations lie outside the visible scale.':'interval endpoints are clipped by the scale.'):'')+(!full&&kind==='bars'?' Warning: bar baseline is truncated at 40.':'');graphOut.replaceChildren();}
controls.forEach(id=>$(id).addEventListener('change',graphRender));graphRender();
$('graph-check').addEventListener('click',()=>{graphOut.replaceChildren();const k=$('graph-kind').value,s=$('graph-scale').value,l=$('graph-label').value,t=$('graph-heading').value;feedback(graphOut,k==='dots',k==='dots'?'Individual observations reveal the different spreads around identical means.':k==='bars'?'Mean bars hide the very feature the audience needs to see: individual variability.':'Confidence intervals communicate uncertainty in means, not the distribution of individual scores.');feedback(graphOut,s==='full',s==='full'?'The full scale includes all scores and supports a fair comparison.':'The restricted range can conceal individual values or clip intervals and creates a nonzero bar baseline.');feedback(graphOut,l==='score',l==='score'?'This label identifies the measured variable and units.':l==='result'?'Results is too vague to tell readers what was measured.':'The values are test-score points, not percentages improved.');feedback(graphOut,t==='specific',t==='specific'?'The title describes the outcome and groups without overclaiming.':t==='vague'?'The title does not identify the variable or comparison.':'The title implies causation and improvement that these descriptive data do not establish.');});
bindInlineFeedback('.workshop-lesson [data-correct]');
}

const bank=[
  [
    "sampling-bias",
    "Coverage",
    "To estimate the college-wide average, a researcher recruits only in morning classes. What is the primary concern?",
    1,
    [
      "The mean cannot be calculated.",
      "Evening-only students cannot be selected.",
      "Random assignment is missing."
    ],
    [
      "The mean can be calculated; the concern is which students are excluded.",
      "The sampling frame excludes part of the target population.",
      "Assignment allocates participants to conditions, rather than selecting a representative sample."
    ]
  ],
  [
    "sampling-bias",
    "Bias and precision",
    "A restricted sampling method systematically underestimates the population mean. What can doubling sample size accomplish?",
    2,
    [
      "Eliminate bias automatically.",
      "Guarantee the true mean.",
      "Reduce sampling variation without removing bias."
    ],
    [
      "Collecting more observations within a restricted frame does not include omitted groups.",
      "A random estimate need not equal the population value.",
      "Larger samples can stabilize estimates around the wrong expected value."
    ]
  ],
  [
    "distributions-and-variability",
    "Median and extreme scores",
    "The highest of eleven scores increases by 33 points. What happens to the median?",
    0,
    [
      "It stays the same.",
      "It increases by three.",
      "It increases by 33."
    ],
    [
      "The middle ordered score is unchanged.",
      "Three is the change in the mean, not the median.",
      "The changed score is the highest, not the middle observation."
    ]
  ],
  [
    "distributions-and-variability",
    "Summarizing distributions",
    "Two groups have the same mean. What additional evidence best supports comparing their scores?",
    1,
    [
      "Only the difference between means.",
      "Their distributions and measures of variability.",
      "Only their sample sizes."
    ],
    [
      "The difference is zero even if the distributions look quite different.",
      "Shape and spread reveal patterns an average can conceal.",
      "Sample size affects estimation precision but does not describe the distribution."
    ]
  ],
  [
    "distributions-and-variability",
    "Standardized scores",
    "A score of 60 is compared with a mean of 50 and SD of 5. What is its z-score?",
    2,
    [
      "10",
      "−2",
      "+2"
    ],
    [
      "Ten is the raw difference; divide by SD to standardize.",
      "The score is above the mean, so the sign is positive.",
      "(60 − 50)/5 = 2 standard deviations above the mean."
    ]
  ],
  [
    "normal-probability",
    "Normal probabilities",
    "For a normal population with mean 50, which event is more likely?",
    0,
    [
      "A score below 50.",
      "A score above 65.",
      "Both equally likely."
    ],
    [
      "Half the distribution lies below 50, more than the upper tail beyond 65.",
      "The area above 65 is only part of the upper half.",
      "Symmetry equates reflected tails, not these two regions."
    ]
  ],
  [
    "normal-probability",
    "Long-run frequency",
    "A model predicts 16% above a cutoff. In 100 simulated observations, 20% exceed it. What does this establish?",
    1,
    [
      "The model is disproven.",
      "A finite run can differ from its theoretical probability.",
      "The next batch must compensate exactly."
    ],
    [
      "Finite samples can fluctuate even when drawn from the correct model.",
      "The observed proportion varies across repetitions; the theoretical probability is a long-run value.",
      "Independent draws do not have to offset earlier results."
    ]
  ],
  [
    "conditional-probability",
    "Reference group",
    "Thirty of 40 workshop attendees passed; 50 of 100 students passed overall. What proportion of attendees passed?",
    2,
    [
      "30%",
      "60%",
      "75%"
    ],
    [
      "30/100 is the joint probability, not the conditional proportion among attendees.",
      "30/50 answers the reverse conditional question.",
      "The relevant denominator is 40 attendees, so 30/40 = 75%."
    ]
  ],
  [
    "conditional-probability",
    "Independence",
    "Two events have positive probability but cannot occur together. Are they independent?",
    0,
    [
      "No.",
      "Yes, because they do not overlap.",
      "Yes, if both probabilities are below .50."
    ],
    [
      "Knowing one occurred rules out the other, changing its probability.",
      "Mutual exclusion with positive marginal probabilities implies dependence.",
      "The product of positive probabilities is positive; their joint probability is zero."
    ]
  ],
  [
    "sampling-distributions",
    "Sampling distribution",
    "A simulation takes 1,000 samples of size 30 and plots one statistic per sample. What are the plotted values if it plots a sampling distribution of means?",
    1,
    [
      "The 30,000 individual observations.",
      "The 1,000 sample means.",
      "A record of sampling errors."
    ],
    [
      "Individual scores form a different distribution.",
      "Each sample contributes one mean.",
      "Variation in correctly collected random samples is not evidence of mistakes."
    ]
  ],
  [
    "sampling-distributions",
    "Standard error",
    "Independent sample size quadruples, holding population SD fixed. What happens to the standard error of the mean?",
    2,
    [
      "It doubles.",
      "It is unchanged.",
      "It halves."
    ],
    [
      "SE decreases with the square root of sample size.",
      "Population spread stays fixed but the spread of averages depends on n.",
      "The square root of four is two, so SE is divided by two."
    ]
  ],
  [
    "confidence-intervals",
    "Coverage",
    "What does 95% confidence describe for repeated confidence intervals under the model?",
    0,
    [
      "Long-run proportion containing the fixed population mean.",
      "Percentage of individual scores in each interval.",
      "Probability that the population mean changes."
    ],
    [
      "Confidence describes the coverage probability of the procedure.",
      "An interval for a mean is not a range designed to contain individual scores.",
      "The population mean is fixed; the intervals vary."
    ]
  ],
  [
    "confidence-intervals",
    "Confidence and width",
    "Using the same sample and known SD, which interval is wider?",
    1,
    [
      "90% confidence interval.",
      "99% confidence interval.",
      "They have the same width."
    ],
    [
      "Lower confidence uses a smaller critical multiplier.",
      "Higher coverage requires a larger critical multiplier and wider interval.",
      "The SE is unchanged, but the confidence multiplier differs."
    ]
  ],
  [
    "confidence-intervals",
    "Interpretation",
    "A mean difference is estimated as +3, 95% CI [−1, 7]. What is a careful interpretation?",
    2,
    [
      "The true difference is proven zero.",
      "Every individual improves by three.",
      "The estimate is positive, but negative and positive population differences remain compatible with the data and model."
    ],
    [
      "Including zero is not proof that zero is the true value.",
      "A mean difference does not specify each person's change.",
      "The interval reflects imprecision around the estimated population difference."
    ]
  ],
  [
    "hypothesis-testing",
    "Evidence under the null",
    "For equally sized samples with the same population SD, which mean is more unusual under a null mean of 50?",
    0,
    [
      "54",
      "51",
      "Equally unusual"
    ],
    [
      "54 is farther from 50 under the same sampling distribution.",
      "51 is closer to the null mean and less extreme.",
      "Their distances from the hypothesized mean are different."
    ]
  ],
  [
    "hypothesis-testing",
    "Meaning of p",
    "A two-sided p-value is .03. What does it mean?",
    1,
    [
      "There is a 3% probability the null is true.",
      "Assuming the null model, a statistic at least as extreme as observed has probability .03.",
      "There is a 97% probability the treatment works."
    ],
    [
      "The null is assumed for the calculation, not assigned a probability.",
      "This is the conditional tail probability under the null model.",
      "One minus p is not a probability of treatment effectiveness or causality."
    ]
  ],
  [
    "hypothesis-testing",
    "Decision threshold",
    "The p-value is .04. Changing alpha from .05 to .01 changes what?",
    2,
    [
      "The p-value to .01.",
      "Nothing.",
      "The decision, not the p-value."
    ],
    [
      "Alpha is a threshold; it does not change the observed evidence.",
      "The stricter threshold changes reject to fail to reject.",
      "The same p-value meets .05 but not .01."
    ]
  ],
  [
    "statistical-power",
    "Type II error",
    "A real difference exists, but a study fails to reject the null of no difference. What occurred?",
    0,
    [
      "Type II error.",
      "Type I error.",
      "Correct non-rejection."
    ],
    [
      "Missing a real difference is a false negative.",
      "Type I is rejecting a true null; here the null is false.",
      "Non-rejection is correct only when the null is true."
    ]
  ],
  [
    "statistical-power",
    "Power trade-off",
    "At fixed n, effect and SD, alpha decreases from .05 to .01. What generally happens?",
    1,
    [
      "Power increases.",
      "Type I error probability and power decrease.",
      "The true effect decreases."
    ],
    [
      "A stricter threshold makes a real effect harder to detect.",
      "The smaller rejection region reduces both false positives and correct detections.",
      "A decision rule cannot change the population effect."
    ]
  ],
  [
    "t-tests",
    "Estimated variability",
    "Why use a t reference when population SD is estimated from a small normal sample?",
    2,
    [
      "t always gives smaller p-values.",
      "The sample mean must be zero.",
      "Estimated variability adds uncertainty, reflected in heavier tails."
    ],
    [
      "Heavier tails generally give larger, not smaller, two-sided p-values for the same statistic.",
      "The original-scale sample mean is not required to be zero.",
      "The t distribution incorporates uncertainty from estimating SD."
    ]
  ],
  [
    "t-tests",
    "Paired design",
    "The same clients complete a distress questionnaire at enrollment and follow-up. Which method fits the goal of average change?",
    0,
    [
      "Paired t-test on individual differences.",
      "Independent t-test treating scores as unrelated.",
      "One-sample test on follow-up scores alone."
    ],
    [
      "Each client contributes a within-person difference.",
      "The measurements from the same clients are dependent.",
      "Discarding baseline measurements prevents estimation of within-client change."
    ]
  ],
  [
    "t-tests",
    "Pairing and precision",
    "Two before/after datasets have the same marginal means and SDs but different matching. Can their paired t-statistics differ?",
    1,
    [
      "No, only means matter.",
      "Yes, the variability of paired differences can change.",
      "Only if the number of pairs changes."
    ],
    [
      "A paired statistic also depends on the estimated SE of the differences.",
      "Matching can change difference SD despite identical marginal summaries.",
      "The number of pairs can stay fixed while difference SD changes."
    ]
  ],
  [
    "anova",
    "Between and within variation",
    "Two studies have the same group mean separation and sample sizes. Which generally produces the larger F?",
    2,
    [
      "The one with greater within-group spread.",
      "They must have equal F.",
      "The one with smaller within-group spread."
    ],
    [
      "More within-group variation increases the denominator, reducing F.",
      "F depends on both between-group and within-group variation.",
      "The same mean separation stands out more against smaller within-group variation."
    ]
  ],
  [
    "anova",
    "Omnibus test",
    "A one-way ANOVA produces p = .009 under its assumptions. What does this support?",
    0,
    [
      "Evidence that not all population means are equal.",
      "Every pair differs significantly.",
      "The highest sample mean is necessarily best."
    ],
    [
      "The omnibus test evaluates the joint null of equal means.",
      "Specific pairs require appropriate follow-up comparisons.",
      "The test does not establish practical superiority or identify specific pairs."
    ]
  ],
  [
    "assumptions",
    "Outlier sensitivity",
    "An unusual score changes a t-test decision. What should happen first?",
    1,
    [
      "Remove it to get the desired result.",
      "Check validity and examine sensitivity using defensible analyses.",
      "Abandon every statistical method."
    ],
    [
      "Selecting exclusions by significance distorts analysis.",
      "Investigate data quality and transparently assess reasonable alternatives.",
      "Sensitivity warrants investigation rather than wholesale rejection of methods."
    ]
  ],
  [
    "assumptions",
    "Different estimands",
    "A rank-based analysis and Welch t-test disagree in a skewed sample. What should the researcher do?",
    2,
    [
      "Report the smaller p-value.",
      "Treat every rank test as a median test.",
      "Explain the different targets, assumptions and sensitivity."
    ],
    [
      "Choosing the favorable p-value conceals uncertainty.",
      "Rank tests do not universally test equal medians.",
      "The methods may answer different questions; document the implications."
    ]
  ],
  [
    "chi-square",
    "Goodness of fit",
    "A survey of 120 students tests equal preferences for three services. What is each expected count?",
    0,
    [
      "40",
      "120",
      "The observed count"
    ],
    [
      "120 divided by three equals 40 under the null.",
      "120 is the total across all services.",
      "Expected counts follow from the specified null proportions, not the observed counts."
    ]
  ],
  [
    "chi-square",
    "Independence",
    "Of 100 students, 40 attended a workshop and 50 passed. Under independence, how many are expected to both attend and pass?",
    1,
    [
      "50",
      "20",
      "40"
    ],
    [
      "50 is the total who passed, not the expected intersection.",
      "40 × 50 / 100 = 20.",
      "40 is the total who attended, including those who did not pass."
    ]
  ],
  [
    "correlation",
    "Nonlinear relationships",
    "A scatterplot is clearly U-shaped, but Pearson r is near zero. What is a good interpretation?",
    2,
    [
      "No relationship exists.",
      "The data must be wrong.",
      "Linear association is weak, but a nonlinear relationship can be strong."
    ],
    [
      "Pearson r measures linear association; curvature may yield r near zero.",
      "The pattern can be real even when the linear correlation is small.",
      "The scatterplot reveals a pattern not captured by the linear summary."
    ]
  ],
  [
    "correlation",
    "Association",
    "An observational study reports r = .80 between study hours and attention scores. What does that support?",
    0,
    [
      "A strong positive linear association.",
      "Each hour causes a .80-point increase.",
      "80% of students improve."
    ],
    [
      "The sign is positive and magnitude indicates strong linear association in these data.",
      "r is unitless, not a slope, and the study does not establish causality.",
      "r is not a percentage of participants."
    ]
  ],
  [
    "regression",
    "Residual",
    "The actual score is 55 and the fitted score is 52. What is the residual?",
    1,
    [
      "−3",
      "+3",
      "107"
    ],
    [
      "Residual = actual minus fitted, not the reverse.",
      "55 − 52 = +3 score points.",
      "Adding observed and fitted scores does not measure prediction error."
    ]
  ],
  [
    "regression",
    "Extrapolation",
    "Study times in a dataset range from 1 to 10 hours. The fitted line predicts a score at 14 hours. What matters?",
    2,
    [
      "The prediction is exact.",
      "The slope must reverse.",
      "It is extrapolation and requires caution."
    ],
    [
      "A fitted prediction is not an exact individual outcome.",
      "Predicting outside the range does not mechanically reverse the slope.",
      "The observed data do not establish that the pattern persists past ten hours."
    ]
  ],
  [
    "method-selection",
    "Categorical methods",
    "An evaluator asks whether tutoring attendance and pass/fail status are associated. Which method fits?",
    0,
    [
      "Chi-square independence, subject to assumptions.",
      "Welch mean comparison.",
      "Pearson r on arbitrary category codes."
    ],
    [
      "The question concerns two categorical variables.",
      "Welch compares numerical means, not two category memberships.",
      "Arbitrary numerical codes do not create meaningful quantitative scales."
    ]
  ],
  [
    "method-selection",
    "Prediction objective",
    "A researcher wants to predict numerical attention score from study hours. Which core method fits?",
    1,
    [
      "Chi-square goodness of fit.",
      "Simple linear regression, with appropriate checks.",
      "Paired t-test."
    ],
    [
      "Goodness of fit compares categorical counts.",
      "Regression models a quantitative outcome using a predictor.",
      "The paired test estimates mean within-pair differences."
    ]
  ],
  [
    "interpretation-review",
    "Practical importance",
    "A statistically significant improvement is one point on a 100-point scale. What should be reported?",
    2,
    [
      "Proof that the effect is important.",
      "Only the p-value.",
      "Magnitude, uncertainty, context and limitations."
    ],
    [
      "Statistical significance does not establish that one point matters.",
      "A p-value does not convey effect magnitude, precision or design.",
      "Readers need information to judge statistical evidence and practical importance separately."
    ]
  ],
  [
    "interpretation-review",
    "Graph selection",
    "Two groups share the same mean but have different spreads. Which graph best communicates individual variability?",
    0,
    [
      "Individual observations on the same scale with means.",
      "Two bars showing means alone.",
      "A pie chart of means."
    ],
    [
      "The original distributions reveal the variability hidden by the means.",
      "Equal mean bars conceal differences in spread.",
      "Group means are not parts of a meaningful whole."
    ]
  ],
  [
    "sampling-bias",
    "Random assignment and generalization",
    "Volunteers are randomly assigned to two conditions. Which conclusion is most defensible?",
    1,
    [
      "Assignment makes volunteers representative of everyone.",
      "Assignment can support causal comparison, but recruitment may limit generalization.",
      "Volunteering prevents any valid randomized comparison."
    ],
    [
      "Assignment occurs after recruitment and does not correct an unrepresentative sample.",
      "Internal causal comparisons and generalizability address different design concerns.",
      "Random assignment can support comparisons within the recruited sample under suitable conditions."
    ]
  ],
  [
    "sampling-distributions",
    "Central limit theorem",
    "A population is right-skewed. What can happen as the independent sample size grows?",
    2,
    [
      "The original population becomes normal.",
      "The averages necessarily become more skewed.",
      "The sampling distribution of means can approach normality."
    ],
    [
      "Sampling and averaging do not change the population shape.",
      "Averaging can reduce skewness of the sampling distribution.",
      "The CLT concerns the distribution of averages under its conditions."
    ]
  ]
];
// Deterministic non-cyclic answer order. Explanations and keys travel with the option.
let orderSeed=1729;
export const questions=bank.map(q=>{
 const order=[0,1,2];for(let i=2;i>0;i--){orderSeed=(Math.imul(orderSeed,1664525)+1013904223)>>>0;const j=orderSeed%(i+1);[order[i],order[j]]=[order[j],order[i]];}
 return [q[0],q[1],q[2],order.indexOf(q[3]),order.map(i=>q[4][i]),order.map(i=>q[5][i])];
});
export const lessonTitles={
  "sampling-bias": "Sampling Methods and Bias",
  "distributions-and-variability": "Distributions, Center, and Variability",
  "normal-probability": "Probability and the Normal Distribution",
  "conditional-probability": "Conditional Probability and Independence",
  "sampling-distributions": "Sampling Distributions and CLT",
  "confidence-intervals": "Confidence Intervals and Coverage",
  "hypothesis-testing": "Hypothesis Testing and P-values",
  "statistical-power": "Statistical Power and Decision Errors",
  "t-tests": "The t-Distribution and Comparing Means",
  "anova": "One-Way ANOVA",
  "assumptions": "Assumptions and Analysis Sensitivity",
  "chi-square": "Chi-Square Tests",
  "correlation": "Correlation and Scatterplots",
  "regression": "Simple Linear Regression",
  "method-selection": "Choosing a Statistical Method",
  "interpretation-review": "Communicating Results"
};
export function diagnose(first){
 const topics={};let attempted=0,correct=0;
 questions.forEach((q,i)=>{const slug=q[0],concept=q[1];if(!topics[slug])topics[slug]={total:0,attempted:0,correct:0,missed:[],unattempted:[]};const t=topics[slug];t.total++;const a=first[i];if(a==null){t.unattempted.push({i,concept});return;}attempted++;t.attempted++;if(a===q[3]){correct++;t.correct++;}else t.missed.push({i,concept});});
 return {attempted,correct,total:questions.length,topics};
}
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id),root=$('diagnostic-review');
if(root){
let index=0,first=Array(questions.length).fill(null),selected=Array(questions.length).fill(null),checked=Array(questions.length).fill(null);
const host=$('review-question'),summary=$('review-summary-content');
function add(parent,tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e;}
function showQuestion(focus=false){
 const q=questions[index],i=index;host.replaceChildren();const d=diagnose(first);$('review-progress').textContent='Question '+(i+1)+' of '+questions.length+' · '+d.attempted+' first attempts checked';$('review-prev').disabled=i===0;$('review-next').textContent=i===questions.length-1?'View results':'Next';
 const fs=add(host,'fieldset','','clt-question'),legend=add(fs,'legend',q[2]);legend.tabIndex=-1;
 q[4].forEach((choice,j)=>{const label=add(fs,'label','','clt-choice'),input=document.createElement('input');input.type='radio';input.name='diagnostic-'+i;input.value=String(j);input.checked=selected[i]===j;label.append(input,document.createTextNode(' '+choice));input.addEventListener('change',()=>{selected[i]=j;checked[i]=null;f.textContent='';delete f.dataset.result;});});
 const button=add(fs,'button','Check answer','clt-btn clt-secondary');button.type='button';const f=add(fs,'p','','clt-feedback');f.setAttribute('role','status');f.setAttribute('aria-live','polite');
 function feedback(a){const ok=a===q[3];f.dataset.result=ok?'correct':'incorrect';f.textContent=(ok?'Correct. ':'Incorrect. ')+q[5][a];}
 if(checked[i]!==null)feedback(checked[i]);
 button.addEventListener('click',()=>{if(selected[i]===null){f.dataset.result='pending';f.textContent='Choose an answer first.';return;}const a=selected[i];if(first[i]===null)first[i]=a;checked[i]=a;feedback(a);const d=diagnose(first);$('review-progress').textContent='Question '+(i+1)+' of '+questions.length+' · '+d.attempted+' first attempts checked';if(!$('review-results').hidden)showSummary(false);});
 if(focus)legend.focus();
}
function showSummary(focus=true){
 const d=diagnose(first);summary.replaceChildren();$('review-results').hidden=false;add(summary,'p',d.correct+' of '+d.attempted+' first attempts correct; '+(d.total-d.attempted)+' questions not yet checked.','progress');
 add(summary,'p',d.attempted?'Use missed concepts as study priorities. A few questions per topic do not establish mastery.':'Answer and check questions to obtain targeted recommendations.');
 const entries=Object.entries(d.topics).sort((a,b)=>b[1].missed.length-a[1].missed.length||b[1].unattempted.length-a[1].unattempted.length);
 for(const [slug,t] of entries){const section=add(summary,'div','','review-topic');add(section,'h3',lessonTitles[slug]);add(section,'p',t.correct+' / '+t.attempted+' first attempts correct; '+t.unattempted.length+' not yet checked.');if(t.missed.length){add(section,'strong','Revisit these concepts:');const list=add(section,'ul','');for(const m of t.missed){const li=add(list,'li',m.concept+' — ');const link=add(li,'button','Return to question '+(m.i+1),'clt-btn clt-secondary');link.type='button';link.addEventListener('click',()=>{index=m.i;showQuestion(true);});}const link=add(section,'a','Open '+lessonTitles[slug]);link.href=slug+'.html';}
 else if(t.unattempted.length)add(section,'p','Complete the remaining questions before assessing this topic.');else add(section,'p','All first attempts correct for this topic; keep applying it in new contexts.');}
 if(focus){$('results-title').focus();$('review-results').scrollIntoView({block:'start'});}
}
$('review-prev').addEventListener('click',()=>{if(index>0){index--;showQuestion(true);}});$('review-next').addEventListener('click',()=>{if(index<questions.length-1){index++;showQuestion(true);}else showSummary();});$('review-summary').addEventListener('click',()=>showSummary());
$('review-reset').addEventListener('click',()=>{if(first.some(v=>v!==null)&&!window.confirm('Restart and clear all checked responses?'))return;index=0;first.fill(null);selected.fill(null);checked.fill(null);$('review-results').hidden=true;summary.replaceChildren();showQuestion(true);});
showQuestion();
}}

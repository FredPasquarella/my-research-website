import {bindInlineFeedback} from './lesson-feedback.mjs';
export const dimensions={
  "goal": {
    "label": "Research objective",
    "options": {
      "estimate": "Estimate a population characteristic",
      "compare": "Compare a population value or groups",
      "association": "Describe association",
      "predict": "Predict a quantitative outcome"
    }
  },
  "outcome": {
    "label": "Type of outcome",
    "options": {
      "quant": "Quantitative measurement",
      "cat": "Categorical outcome"
    }
  },
  "structure": {
    "label": "Data structure",
    "options": {
      "one": "One sample, no comparison groups",
      "reference": "One sample against a fixed reference mean",
      "independent": "Two separate groups",
      "paired": "Two related measurements per participant",
      "many": "Three or more independent groups",
      "distribution": "One categorical variable against specified proportions",
      "twoCat": "Two categorical variables from independent observations",
      "twoQuant": "Two quantitative variables measured on each unit",
      "other": "Other or more complex design"
    }
  }
};
export const methods={
  "estimate|quant|one": [
    "Confidence interval for a mean",
    "Quantifies uncertainty around an estimated population average. Use a t-based interval when population SD is unknown and conditions are appropriate.",
    "Independent observations; consider distribution shape, sample size and sampling design.",
    "confidence-intervals"
  ],
  "compare|quant|reference": [
    "One-sample t-test",
    "Compares one population mean with a specified reference.",
    "Independent observations; assess distribution and outliers, especially for small samples.",
    "t-tests"
  ],
  "compare|quant|independent": [
    "Welch independent-samples t-test",
    "Compares means from two independent groups without requiring equal population variances.",
    "Independent observations within and between groups; inspect distributions and unusual values.",
    "t-tests"
  ],
  "compare|quant|paired": [
    "Paired-samples t-test",
    "Compares the mean of within-pair differences against zero.",
    "Preserve actual pairing; assess independence across pairs and the distribution of differences.",
    "t-tests"
  ],
  "compare|quant|many": [
    "One-way ANOVA",
    "Tests whether all population means are equal among several independent groups.",
    "Classical ANOVA assumes independent observations, equal population variances and normally distributed errors; plan follow-ups.",
    "anova"
  ],
  "compare|cat|distribution": [
    "Chi-square goodness of fit",
    "Compares category frequencies with specified proportions.",
    "Independent observations, mutually exclusive categories, sufficiently large expected counts.",
    "chi-square"
  ],
  "association|cat|twoCat": [
    "Chi-square test of independence",
    "Tests association between two categorical variables.",
    "Independent observations and sufficiently large expected cell counts.",
    "chi-square"
  ],
  "association|quant|twoQuant": [
    "Pearson correlation",
    "Describes direction and strength of a linear relationship.",
    "Two quantitative measures per independent unit; inspect linearity and influential points.",
    "correlation"
  ],
  "predict|quant|twoQuant": [
    "Simple linear regression",
    "Fits a quantitative outcome as a function of a quantitative predictor.",
    "Assess linearity, residuals, influential values and predictor range; distinguish prediction from causation.",
    "regression"
  ]
};
export const scenarios=[
  [
    "A campus researcher records the number of hours each of 80 students sleeps on a typical weeknight. She wants to report a range of plausible values for the population average.",
    [
      "estimate",
      "quant",
      "one"
    ],
    [
      "A range of plausible values is an estimation goal, not a test against a reference.",
      "Hours of sleep are numerical measurements with meaningful differences.",
      "One measurement per student is collected, with no comparison group."
    ]
  ],
  [
    "The established average on an attention test is 50. An evaluator administers it to 28 students and wants to know whether the average for their population differs from the established score.",
    [
      "compare",
      "quant",
      "reference"
    ],
    [
      "The evaluator asks whether the mean differs from a specified benchmark.",
      "Attention scores are numerical measurements.",
      "One group is compared with a fixed reference mean, not a second sample."
    ]
  ],
  [
    "An evaluator recruits clients from two different services. Each client reports a distress score once. The evaluator wants to determine whether average distress differs between services.",
    [
      "compare",
      "quant",
      "independent"
    ],
    [
      "The question concerns a difference between group averages.",
      "Distress scores are quantitative outcomes.",
      "Clients belong to separate service groups and are measured once."
    ]
  ],
  [
    "At enrollment and again three months later, clients in a behavioral health program complete the same distress questionnaire. The evaluator wants to determine whether average distress has changed.",
    [
      "compare",
      "quant",
      "paired"
    ],
    [
      "The question concerns average change between two measurements.",
      "The questionnaire score is quantitative.",
      "The same clients provide both measurements, so differences are linked within clients."
    ]
  ],
  [
    "Students are assigned to one of three study strategies and complete the same numerical attention test. The researcher asks whether their population averages differ.",
    [
      "compare",
      "quant",
      "many"
    ],
    [
      "The question compares group averages.",
      "The test yields numerical scores.",
      "Three distinct study-strategy groups are compared."
    ]
  ],
  [
    "A college expected preferences for three support services to be equally common. A survey asks each student to select one service. The researcher wants to evaluate the original expectation.",
    [
      "compare",
      "cat",
      "distribution"
    ],
    [
      "The goal is to compare the observed distribution with specified proportions.",
      "Service choice is a category, not a numerical score.",
      "Each student contributes one categorical response; the null specifies the category probabilities."
    ]
  ],
  [
    "An evaluator records whether each student attended a workshop and whether each passed an assessment. She wants to know whether the two statuses are related.",
    [
      "association",
      "cat",
      "twoCat"
    ],
    [
      "The objective is to examine a relationship between two characteristics.",
      "Passing is categorical, as is attendance.",
      "Each student contributes one combination of two categorical variables; students are independent."
    ]
  ],
  [
    "A researcher records each student's weekly study hours and attention score. The goal is to describe the strength and direction of the linear relationship without assigning a prediction role.",
    [
      "association",
      "quant",
      "twoQuant"
    ],
    [
      "The goal is symmetric description of linear association, not prediction.",
      "Both measurements are quantitative.",
      "Both measurements are obtained on the same student; this is a bivariate association, not a comparison of paired means."
    ]
  ],
  [
    "A researcher wants to use hours of studying to estimate a future student's numerical attention score.",
    [
      "predict",
      "quant",
      "twoQuant"
    ],
    [
      "The objective explicitly assigns study hours a prediction role.",
      "The predicted attention score is numerical.",
      "The model uses two quantitative variables, one as predictor and the other as outcome."
    ]
  ]
];
export const classify=(choices)=>choices.every(Boolean)?methods[choices.join('|')]||null:null;
const reasons={
goal:{estimate:'Estimation is about reporting a population characteristic and its uncertainty rather than comparing it to a null value.',compare:'Comparison asks whether values or distributions differ from a reference or between groups.',association:'Association asks whether two characteristics are related, without designating a prediction target.',predict:'Prediction uses one variable to estimate another outcome.'},
outcome:{quant:'Quantitative measurements have meaningful numerical magnitudes and differences.',cat:'Categorical outcomes record membership in categories rather than numerical magnitudes.'},
structure:{one:'One sample describes a population without a reference comparison.',reference:'A fixed reference is a specified number, not a second group of observations.',independent:'Independent groups contain different observational units, not repeated measurements on the same person.',paired:'Paired observations are meaningful matches or repeated measurements used to compare within-pair changes.',many:'This structure compares several independent group means.',distribution:'This design compares one categorical variable to specified category probabilities.',twoCat:'This structure records two categorical variables on each independent unit.',twoQuant:'This structure records two quantitative variables on each unit, with the research goal distinguishing association from prediction.',other:'A complex design requires more information rather than one of the standard structures.'}};
export function scenarioFeedback(i,choices){const scenario=scenarios[i];return Object.keys(dimensions).map((k,j)=>{const selected=choices[j],correct=scenario[1][j],ok=selected===correct;return {ok,text:ok?scenario[2][j]:'You selected '+(dimensions[k].options[selected]||'no answer')+'. '+(reasons[k][selected]||'Choose a characteristic first.')+' In this scenario, '+scenario[2][j].charAt(0).toLowerCase()+scenario[2][j].slice(1)};});}
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id),getChoices=host=>[...host.querySelectorAll('[data-dimension]')].map(el=>el.value);
function add(host,tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;host.append(el);return el;}
function showMethod(host,m){add(host,'h3',m[0]);add(host,'p',m[1]);add(host,'p','Check: '+m[2]);const link=add(host,'a','Revisit the relevant lesson');link.href=m[3]+'.html';}
const selector=$('selector'),result=$('method-result');
function render(){const values=getChoices(selector);result.replaceChildren();if(!values.every(Boolean)){add(result,'p','Select all three characteristics to see a recommendation.');return;}const m=classify(values);if(m)showMethod(result,m);else add(result,'p','No single course method matches this combination. Check whether the objective, outcome and structure fit one another. Some valid combinations require methods beyond the course.');}
selector.addEventListener('change',render);render();
document.querySelectorAll('[data-scenario]').forEach(host=>{const out=host.querySelector('.response-feedback');host.addEventListener('change',()=>out.replaceChildren());host.querySelector('[data-check-scenario]').addEventListener('click',()=>{out.replaceChildren();const values=getChoices(host);if(!values.every(Boolean)){add(out,'p','Choose all three characteristics first.');return;}const i=Number(host.dataset.scenario);scenarioFeedback(i,values).forEach((f,j)=>{const p=add(out,'p',Object.values(dimensions)[j].label+': '+(f.ok?'Correct. ':'Incorrect. ')+f.text,'response-note');p.dataset.result=f.ok?'correct':'incorrect';});if(values.every((v,j)=>v===scenarios[i][1][j])){const box=add(out,'div','','result-panel');showMethod(box,classify(values));}else add(out,'p','Reconsider the selections marked incorrect, then check again to reveal the method.');});});
bindInlineFeedback('.workshop-lesson [data-correct]');
}

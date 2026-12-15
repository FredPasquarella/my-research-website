// Reusable answer-specific feedback. No responses leave the browser.
export function bindLessonFeedback(selector, questions, doc=document) {
  for (const q of doc.querySelectorAll(selector)) {
    const item=questions[q.dataset.question];
    const f=q.querySelector('[data-output="feedback"]');
    if (!item || !f) throw new Error('Missing feedback definition: '+q.dataset.question);
    const inputs=[...q.querySelectorAll('input[type="radio"]')];
    if (!inputs.some(i=>i.value===item.correct) || inputs.some(i=>!Object.hasOwn(item.messages,i.value))) {
      throw new Error('Incomplete feedback for '+q.dataset.question);
    }
    for (const i of inputs) i.addEventListener('change',()=>{f.textContent='';f.removeAttribute('data-result');});
    q.querySelector('button').addEventListener('click',()=>{
      const chosen=q.querySelector('input:checked');
      if(!chosen){f.dataset.result='pending';f.textContent='Choose an answer first.';return;}
      const ok=chosen.value===item.correct;
      f.dataset.result=ok?'correct':'incorrect';
      f.textContent=(ok?'Correct. ':'Incorrect. ')+item.messages[chosen.value];
    });
  }
}
export const lessonFeedback = {
  "sampling-bias": {
    "prediction": {
      "correct": "no",
      "messages": {
        "yes": "A larger sample can reduce random variation, but it still leaves evening students out. Collecting more morning scores does not make the sampling method representative of the whole college.",
        "no": "Increasing the number of morning students does not give evening students a chance to participate. A larger sample can be more consistent without being closer to the college-wide average.",
        "unknown": "A sample average that happens to match the true college-wide average is accurate on that occasion. It does not establish that the sampling method is dependable or unbiased across repeated samples."
      }
    },
    "frame": {
      "correct": "excluded",
      "messages": {
        "small": "The morning group contains enough students to calculate an average. Undercoverage is about who cannot be selected, not whether an average can be calculated.",
        "excluded": "Evening students belong to the target population but have no chance of being selected through the morning-only frame.",
        "random": "Random selection within the morning group does not extend the selection process to evening students. Their probability of inclusion remains zero."
      }
    },
    "size": {
      "correct": "precise",
      "messages": {
        "remove": "The morning group still averages 42 rather than the college-wide 50. Increasing the sample size does not change that eight-point theoretical bias.",
        "precise": "A larger sample can make repeated estimates less variable while leaving their expected value eight points below the true population mean.",
        "perfect": "A larger sample is not a guarantee of an accurate estimate. This restricted sampling frame continues to exclude evening students."
      }
    },
    "strata": {
      "correct": "within",
      "messages": {
        "within": "Proportionate stratification samples randomly from both groups using their population proportions, so both are represented by design.",
        "one": "Selecting everyone from just one randomly chosen group describes a form of cluster sampling, not proportionate stratification, which selects within each group.",
        "same": "Matching group proportions ensures representation by design, but the particular scores drawn within each group can vary. Individual sample means need not equal 50."
      }
    },
    "assignment": {
      "correct": "different",
      "messages": {
        "same": "These are different stages of research. Sampling determines who enters a study; assignment determines which conditions recruited participants enter.",
        "different": "Random sampling concerns selection into the study; random assignment concerns allocation to conditions. They address different research design problems.",
        "cause": "Random sampling can support population generalization under suitable conditions, but it does not control competing explanations for treatment differences. A causal conclusion requires an appropriate design."
      }
    }
  },
  "descriptive": {
    "prediction": {
      "correct": "mean",
      "messages": {
        "mean": "The arithmetic mean uses every value. Changing one high score from 62 to 95 increases the sum and therefore the mean; the middle ordered score remains the same.",
        "median": "The highest observation remains the highest after the change, so the middle ordered score does not move. The arithmetic mean changes because it uses every score.",
        "same": "The two summaries use different information. The arithmetic mean responds to the increased total, whereas the median is unchanged because the middle score stays in the same position."
      }
    },
    "shape": {
      "correct": "hist",
      "messages": {
        "bar": "A categorical bar chart compares counts or summaries for distinct categories. A histogram instead groups numerical observations into adjoining intervals.",
        "hist": "A histogram groups quantitative observations into contiguous intervals. The height of each bar here represents the frequency in that interval.",
        "scatter": "A scatterplot shows the relationship between two quantitative variables. Here we need to display the frequencies of one quantitative variable across intervals."
      }
    },
    "center": {
      "correct": "median",
      "messages": {
        "mean": "The arithmetic mean incorporates every score, so one extremely high observation can pull it upward substantially.",
        "median": "The median depends on the middle position of ordered observations, making it generally more resistant to an isolated extreme value.",
        "sd": "Standard deviation describes spread, not center, and can itself increase substantially when an extreme score is present."
      }
    },
    "spread": {
      "correct": "different",
      "messages": {
        "same": "Equal averages do not establish equal distances of individual scores from the mean. The two distributions may be much more or less spread out.",
        "zero": "Zero standard deviation means every observation is identical. A mean of 50 does not imply every observation equals 50.",
        "different": "The mean describes center; the standard deviation describes spread. Two samples can share the same mean while having very different variability."
      }
    },
    "z": {
      "correct": "closer",
      "messages": {
        "farther": "The six-point numerator stays fixed while the standard deviation in the denominator increases. The standardized distance therefore becomes smaller, not larger.",
        "same": "The raw distance is the same, but a z-score measures distance in standard deviation units. A larger unit means the same raw difference spans fewer units.",
        "closer": "The same six-point distance is fewer standard deviations when SD is larger. The raw score does not change."
      }
    }
  },
  "hypothesis-testing": {
    "prediction": {
      "correct": "54",
      "messages": {
        "51": "An average of 51 is closer to the historical average of 50. With the same sampling conditions, such a small difference is easier to explain by ordinary sampling variation.",
        "54": "An average of 54 is farther from 50. Under the same sampling conditions, it would be more unusual if the population mean were still 50. This is the intuition we will quantify with a p-value.",
        "equal": "Both averages differ from 50, but the distances are not equal. With the same sampling conditions, the larger difference provides stronger evidence against the historical average."
      }
    },
    "meaning": {
      "correct": "extreme",
      "messages": {
        "null": "A p-value assumes the null model for the calculation. It does not assign a probability to whether that hypothesis is true.",
        "extreme": "A p-value is the probability of a test statistic at least as extreme as observed, assuming the null model.",
        "effect": "Subtracting the p-value from one does not give the probability that an intervention works. A p-value measures extremeness under the null, not the probability of an effect or a causal conclusion."
      }
    },
    "distance": {
      "correct": "smaller",
      "messages": {
        "same": "With sample size and SD fixed, moving farther from 50 changes the absolute standardized statistic. The tail area therefore changes.",
        "larger": "Moving farther from 50 places the statistic deeper in the null distribution's tails. Fewer outcomes are at least as extreme, so the p-value becomes smaller.",
        "smaller": "Holding sample size and variability fixed, greater distance from 50 produces a larger absolute z-statistic and smaller two-sided tail probability."
      }
    },
    "alpha": {
      "correct": "unchanged",
      "messages": {
        "unchanged": "The p-value describes the observed evidence under the null. Alpha sets the decision threshold. A p-value of .04 is below .05 but above .01.",
        "smaller": "Changing the decision threshold does not change the data or the null-model tail probability. The p-value remains .04.",
        "same": "The p-value is unchanged, but the decision is not: .04 meets the .05 threshold and does not meet the stricter .01 threshold."
      }
    },
    "decision": {
      "correct": "insufficient",
      "messages": {
        "true": "Not finding sufficient evidence against a hypothesis does not prove it is true. A real difference may be difficult to detect.",
        "insufficient": "Failing to reject means the observed evidence is insufficient to reject the null at the chosen significance level.",
        "equal": "The sample mean can differ from 50 without the difference being unusual enough to reject the null. Exact equality is not required."
      }
    }
  }
};

/** Bind a question with a correct option and an explanation on each radio. */
export function bindInlineFeedback(selector,doc=document) {
  for (const q of doc.querySelectorAll(selector)) {
    const f=q.querySelector('.clt-feedback'),correct=q.dataset.correct;
    const inputs=[...q.querySelectorAll('input[type="radio"]')];
    if (!f || !inputs.some(i=>i.value===correct) || inputs.some(i=>!i.dataset.reason)) throw new Error('Incomplete inline feedback: '+q.dataset.question);
    for(const i of inputs)i.addEventListener('change',()=>{f.textContent='';f.removeAttribute('data-result');});
    q.querySelector('button').addEventListener('click',()=>{
      const chosen=q.querySelector('input:checked');
      if(!chosen){f.dataset.result='pending';f.textContent='Choose an answer first.';return;}
      const ok=chosen.value===correct;f.dataset.result=ok?'correct':'incorrect';
      f.textContent=(ok?'Correct. ':'Incorrect. ')+chosen.dataset.reason;
    });
  }
}

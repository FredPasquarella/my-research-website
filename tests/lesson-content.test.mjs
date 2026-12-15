import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const lesson = readFileSync(
  new URL("../courses/elementary-statistics/lessons/sampling-distributions.qmd", import.meta.url),
  "utf8"
);
const controller = readFileSync(
  new URL("../assets/interactive/sampling-distributions.mjs", import.meta.url),
  "utf8"
);

const questionIds = ["distribution", "sample-size", "standard-error", "clt"];

test("four independent end-of-lesson checks align with four learning objectives", () => {
  const goals = lesson.match(/^\d\. /gm) ?? [];
  // There are also numbered interpretation steps. Scope objectives to their own section.
  const goalsText = lesson.split("## Learning Goals")[1]?.split("**Before starting:**")[0] ?? "";
  const goalCount = (goalsText.match(/^\d\. /gm) ?? []).length;
  assert.equal(goalCount, 4);

  const reviewSection = lesson.slice(lesson.indexOf("## Check Your Understanding"));
  const ids = [...reviewSection.matchAll(/<fieldset class="clt-question" data-question="([^"]+)"/g)]
    .map((match) => match[1]);

  assert.deepEqual(ids, questionIds);
  assert.equal((reviewSection.match(/data-action="knowledge-check"/g) ?? []).length, 4);
  assert.equal((reviewSection.match(/data-output="check-feedback"/g) ?? []).length, 4);

  assert.match(controller, /bindInlineFeedback\(/);
  const fields = [...reviewSection.matchAll(/<fieldset[^>]+data-question="([^"]+)"[^>]+data-correct="([^"]+)"[^>]*>([\s\S]*?)<\/fieldset>/g)];
  assert.equal(fields.length, 4);
  for (const [, id, key, body] of fields) {
    const options = [...body.matchAll(/value="([^"]+)" data-reason="([^"]+)"/g)];
    assert.equal(options.length, 3, id);
    assert.ok(options.some(o => o[1] === key), id);
    assert.equal(new Set(options.map(o => o[2])).size, 3, id);
  }
});

test("checks come after the technical explanation and the Lab 3 subsection is removed", () => {
  const technicalSection = lesson.indexOf("## What Is It Telling Us?");
  const practiceExplanation = lesson.indexOf("**Why this makes sense:**");
  const reviewSection = lesson.indexOf("## Check Your Understanding");
  const returnLink = lesson.indexOf("[Back to Elementary Statistics for Psychology]");
  assert.ok(technicalSection !== -1 && practiceExplanation > technicalSection);
  assert.ok(reviewSection > practiceExplanation);
  assert.ok(returnLink > reviewSection);
  assert.equal(lesson.includes("## How this supports Lab 3"), false);
  assert.ok(lesson.includes("This does not guarantee that every larger sample"));
});

test("each answer has its own radio group and a live feedback region", () => {
  for (const id of questionIds) {
    assert.ok(lesson.includes('name="clt-check-' + id + '"'));
  }
  assert.equal(
    (lesson.slice(lesson.indexOf("## Check Your Understanding"))
      .match(/role="status" aria-live="polite"/g) ?? []).length,
    4
  );
  const feedback=readFileSync(new URL("../assets/interactive/lesson-feedback.mjs",import.meta.url),"utf8");
  assert.match(controller,/bindInlineFeedback\(/);
  assert.match(feedback,/q\.querySelector\('button'\)\.addEventListener\('click'/);
  assert.match(feedback,/i\.addEventListener\('change'/);
});

test("answer feedback explicitly labels both outcomes with thematic, accessible colors", () => {
  const feedback=readFileSync(new URL("../assets/interactive/lesson-feedback.mjs",import.meta.url),"utf8");
  assert.match(controller,/bindInlineFeedback\(/);
  assert.match(feedback,/'Correct\. '/);
  assert.match(feedback,/'Incorrect\. '/);
  assert.match(feedback,/chosen\.dataset\.reason/);
  assert.match(feedback,/chosen\.value===correct/);

  const css = readFileSync(
    new URL("../assets/interactive/interactive-lessons.css", import.meta.url),
    "utf8"
  );
  assert.match(css, /\.clt-feedback\[data-result="correct"\]/);
  assert.match(css, /\.clt-feedback\[data-result="incorrect"\]/);
  assert.match(css, /background: #edf3f6;/);
  assert.match(css, /background: #fbf2e9;/);
});

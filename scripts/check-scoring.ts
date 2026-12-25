import { analyzingSteps, cycleChangeCount, insightLines, loudestArea } from "../lib/quiz/insights";
import { highlightDelayMs, questions } from "../lib/quiz/questions";
import { noticedChanges, scoreQuiz } from "../lib/quiz/scoring";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

const quiet = {
  q1: "q1-no",
  q2: "q2-no",
  q3: "q3-no",
  q4: "q4-no",
  q5: "q5-no",
  q6: "q6-no",
  q7: "q7-no",
  q8: "q8-no",
  q9: "q9-no",
  q10: "q10-no",
  q11: "q11-no",
  q12: "q12-no",
  q13: "q13-pattern",
};

const unsure = scoreQuiz(quiet);
assert(unsure.pattern === "unsure", `expected unsure, got ${unsure.pattern}`);
assert(unsure.load === "Light", `expected light, got ${unsure.load}`);

const early = scoreQuiz({ ...quiet, q1: "q1-yes", q2: "q2-yes", q7: "q7-yes" });
assert(early.pattern === "early", `expected early, got ${early.pattern}`);

const late = scoreQuiz({ ...quiet, q1: "q1-yes", q4: "q4-yes", q8: "q8-sometimes" });
assert(late.pattern === "late", `expected late, got ${late.pattern}`);
assert(
  noticedChanges({ ...quiet, q8: "q8-sometimes" }).includes("It happens, but not often enough to plan my day around it."),
  "expected the detailed heat answer",
);

const post = scoreQuiz({ ...quiet, q5: "q5-yes" });
assert(post.pattern === "post", `expected post, got ${post.pattern}`);

const surgical = scoreQuiz({ ...quiet, q5: "q5-yes", q6: "q6-yes" });
assert(surgical.pattern === "surgical", `expected surgical to win, got ${surgical.pattern}`);

const mixed = scoreQuiz({ ...quiet, q1: "q1-unsure" });
assert(mixed.pattern === "mixed", `expected mixed, got ${mixed.pattern}`);

const heavy = scoreQuiz({
  ...quiet,
  q1: "q1-yes",
  q4: "q4-yes",
  q7: "q7-yes",
  q8: "q8-yes",
  q9: "q9-yes",
  q10: "q10-yes",
  q11: "q11-yes",
  q12: "q12-yes",
});
assert(heavy.load === "Heavy", `expected heavy, got ${heavy.load}`);
assert(heavy.score >= 0 && heavy.score <= 100, "score must stay within 0 to 100");

const bareAnswer = /^(yes|no|sometimes)\b/i;
for (const question of questions) {
  assert(Boolean(question.helper), `${question.id} is missing a highlighted helper`);
  for (const option of question.options) {
    assert(!bareAnswer.test(option.label), `${question.id} still uses a bare answer: ${option.label}`);
  }
}

const insightAnswers = { ...quiet, q1: "q1-yes", q2: "q2-yes", q7: "q7-yes", q8: "q8-sometimes", q13: "q13-sleep" };
const insightScore = scoreQuiz(insightAnswers);
assert(cycleChangeCount(insightAnswers) === 2, "expected two cycle changes");
assert(loudestArea(insightAnswers)?.label === "Sleep", "expected sleep to be the loudest area");
assert(
  insightLines(insightAnswers, insightScore.pattern, insightScore.load).some((line) => line.includes("Sleep stood out")),
  "expected the insight to name sleep",
);
assert(analyzingSteps(insightAnswers, "Nauin")[0].includes("analyzing your answers"), "expected the analyzing line");
assert(highlightDelayMs("And the longer waits?") === 2000, "short questions should wait 2 seconds");
assert(
  highlightDelayMs("Nauin, what has your period been doing lately?") > highlightDelayMs("And the longer waits?"),
  "longer questions should wait longer",
);
assert(highlightDelayMs("Nauin, what has your period been doing lately?") >= 2000, "highlight delay must stay at least 2 seconds");

console.log("Scoring checks passed.");

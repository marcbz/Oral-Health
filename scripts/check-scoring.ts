import { scoreQuiz } from "../lib/quiz/scoring";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

const patternA = scoreQuiz({
  q1: "q1-a",
  q2: "q2-a",
  q3: "q3-d",
  q4: "q4-b",
  q5: "q5-b",
  q6: "q6-b",
  q7: "q7-b",
  q8: "q8-b",
  q9: "q9-a",
});
assert(patternA.rawScore === 7, `expected raw 7, got ${patternA.rawScore}`);
assert(patternA.score === 16, `expected normalized 16, got ${patternA.score}`);
assert(patternA.gumTagScore === 0, `expected gum score 0, got ${patternA.gumTagScore}`);
assert(patternA.pattern === "A", `expected pattern A, got ${patternA.pattern}`);

const patternB = scoreQuiz({
  q1: "q1-a",
  q2: "q2-a",
  q3: "q3-a",
  q4: "q4-d",
  q5: "q5-a",
  q6: "q6-a",
  q7: "q7-a",
  q8: "q8-b",
  q9: "q9-a",
});
assert(patternB.rawScore === 8, `expected raw 8, got ${patternB.rawScore}`);
assert(patternB.score === 18, `expected normalized 18, got ${patternB.score}`);
assert(patternB.gumTagScore === 0, `expected gum score 0, got ${patternB.gumTagScore}`);
assert(patternB.pattern === "B", `expected pattern B from normalized score, got ${patternB.pattern}`);

const gumOverride = scoreQuiz({
  q1: "q1-b",
  q2: "q2-b",
  q3: "q3-b",
  q4: "q4-a",
  q5: "q5-c",
  q6: "q6-a",
  q7: "q7-c",
  q8: "q8-a",
  q9: "q9-a",
});
assert(gumOverride.gumTagScore >= 8, "expected gum-tag score of at least 8");
assert(gumOverride.pattern === "B", `expected pattern B from gum score, got ${gumOverride.pattern}`);

const redFlag = scoreQuiz({
  q1: "q1-a",
  q2: "q2-a",
  q3: "q3-a",
  q4: "q4-a",
  q5: "q5-a",
  q6: "q6-a",
  q7: "q7-c",
  q8: "q8-a",
  q9: "q9-c",
});
assert(redFlag.pattern === "C", `expected red flag to force pattern C, got ${redFlag.pattern}`);

const bleeding = scoreQuiz({
  q1: "q1-a",
  q2: "q2-a",
  q3: "q3-a",
  q4: "q4-a",
  q5: "q5-a",
  q6: "q6-a",
  q7: "q7-c",
  q8: "q8-a",
  q9: "q9-d",
});
assert(bleeding.pattern === "C", `expected bleeding red flag to force pattern C, got ${bleeding.pattern}`);

console.log("Scoring checks passed.");

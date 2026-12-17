import { scoreQuiz, scoreRating } from "../lib/quiz/scoring";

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
assert(patternA.normalizedScore === 16, `expected normalized 16, got ${patternA.normalizedScore}`);
assert(patternA.score === 55, `expected display score 55, got ${patternA.score}`);
assert(patternA.score >= 47, "display score must be at least 47");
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
assert(patternB.normalizedScore === 18, `expected normalized 18, got ${patternB.normalizedScore}`);
assert(patternB.score === 57, `expected display score 57, got ${patternB.score}`);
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

const lowest = scoreQuiz({
  q1: "q1-a",
  q2: "q2-a",
  q3: "q3-a",
  q4: "q4-a",
  q5: "q5-a",
  q6: "q6-a",
  q7: "q7-c",
  q8: "q8-a",
  q9: "q9-a",
});
assert(lowest.rawScore === 0, `expected raw 0, got ${lowest.rawScore}`);
assert(lowest.score === 47, `expected minimum display score 47, got ${lowest.score}`);
assert(lowest.pattern === "A", `expected lowest answers to stay pattern A, got ${lowest.pattern}`);
assert(scoreRating(lowest.score) === "Raised", `expected lowest rating Raised, got ${scoreRating(lowest.score)}`);
assert(scoreRating(patternA.score) === "Raised", `expected pattern A rating Raised, got ${scoreRating(patternA.score)}`);
assert(scoreRating(59) === "Raised", `expected 59 to stay Raised, got ${scoreRating(59)}`);
assert(scoreRating(60) === "Bad", `expected 60 to be Bad, got ${scoreRating(60)}`);
assert(scoreRating(74) === "Bad", `expected 74 to stay Bad, got ${scoreRating(74)}`);
assert(scoreRating(75) === "Worse", `expected 75 to be Worse, got ${scoreRating(75)}`);
assert(scoreRating(89) === "Worse", `expected 89 to stay Worse, got ${scoreRating(89)}`);
assert(scoreRating(90) === "Worst", `expected 90 to be Worst, got ${scoreRating(90)}`);
assert(scoreRating(100) === "Worst", `expected 100 to be Worst, got ${scoreRating(100)}`);

const highest = scoreQuiz({
  q1: "q1-d",
  q2: "q2-d",
  q3: "q3-c",
  q4: "q4-d",
  q5: "q5-d",
  q6: "q6-d",
  q7: "q7-d",
  q8: "q8-d",
  q9: "q9-d",
});
assert(highest.rawScore === 43, `expected highest raw 43, got ${highest.rawScore}`);
assert(scoreRating(highest.score) === "Worst", `expected highest rating Worst, got ${scoreRating(highest.score)}`);

console.log("Scoring checks passed.");

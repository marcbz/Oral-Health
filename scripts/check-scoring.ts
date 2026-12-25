import { scoreQuiz } from "../lib/quiz/scoring";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

const base = {
  q1: "q1-b",
  q3: "q3-a",
  q4: "q4-d",
  q5: "q5-b",
  q6: "q6-a",
};

const early = scoreQuiz({ ...base, q2: "q2-b" });
assert(early.pattern === "early", `expected early, got ${early.pattern}`);
assert(early.load === "Noticeable" || early.load === "Heavy" || early.load === "Light", "load label missing");

const late = scoreQuiz({ ...base, q2: "q2-d" });
assert(late.pattern === "late", `expected late, got ${late.pattern}`);

const post = scoreQuiz({ ...base, q2: "q2-e" });
assert(post.pattern === "post", `expected post, got ${post.pattern}`);

const surgical = scoreQuiz({ ...base, q2: "q2-f" });
assert(surgical.pattern === "surgical", `expected surgical, got ${surgical.pattern}`);

const mixed = scoreQuiz({ ...base, q2: "q2-g" });
assert(mixed.pattern === "mixed", `expected mixed, got ${mixed.pattern}`);

const unsure = scoreQuiz({
  q1: "q1-a",
  q2: "q2-a",
  q3: "q3-f",
  q4: "q4-e",
  q5: "q5-a",
  q6: "q6-f",
});
assert(unsure.pattern === "unsure", `expected unsure, got ${unsure.pattern}`);
assert(unsure.load === "Light", `expected light load, got ${unsure.load}`);
assert(unsure.score >= 0 && unsure.score <= 100, "score must stay within 0 to 100");

const heavy = scoreQuiz({
  q1: "q1-b",
  q2: "q2-g",
  q3: "q3-a",
  q4: "q4-a",
  q5: "q5-c",
  q6: "q6-e",
});
assert(heavy.load === "Heavy", `expected heavy load, got ${heavy.load}`);

console.log("Scoring checks passed.");

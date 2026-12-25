import { getOption, questions } from "./questions";
import type { PatternId } from "./patterns";

export type QuizAnswers = Record<string, string>;

export type LoadLabel = "Light" | "Noticeable" | "Heavy";

export type QuizScore = {
  rawScore: number;
  score: number;
  pattern: PatternId;
  load: LoadLabel;
};

const symptomQuestions = [
  { id: "q7", label: "Sleep" },
  { id: "q8", label: "Heat or night sweats" },
  { id: "q9", label: "Mood" },
  { id: "q10", label: "Focus" },
  { id: "q11", label: "Joints or hands" },
] as const;

export const MAX_RAW_SCORE = questions.reduce(
  (total, question) => total + Math.max(...question.options.map((option) => option.score)),
  0,
);

export function loadLabel(rawScore: number): LoadLabel {
  if (rawScore >= 12) return "Heavy";
  if (rawScore >= 6) return "Noticeable";
  return "Light";
}

export function answersAreComplete(answers: QuizAnswers): boolean {
  return questions.every((question) => Boolean(getOption(question.id, answers[question.id] ?? "")));
}

export function noticedChanges(answers: QuizAnswers): string[] {
  return symptomQuestions
    .filter((item) => {
      const answer = answers[item.id];
      return answer === `${item.id}-yes` || answer === `${item.id}-sometimes`;
    })
    .map((item) => {
      const answer = answers[item.id];
      return answer === `${item.id}-sometimes` ? `${item.label}, sometimes` : item.label;
    });
}

export function priorityLabel(answers: QuizAnswers): string {
  const option = getOption("q13", answers.q13 ?? "");
  return option?.label ?? "The pattern";
}

function stageFromAnswers(answers: QuizAnswers): PatternId {
  if (answers.q6 === "q6-yes") return "surgical";
  if (answers.q5 === "q5-yes") return "post";
  if (answers.q4 === "q4-yes") return "late";
  if (answers.q1 === "q1-unsure") return "mixed";
  if (answers.q2 === "q2-yes" || answers.q3 === "q3-yes") return "early";
  if (answers.q1 === "q1-yes") return "mixed";
  return "unsure";
}

export function scoreQuiz(answers: QuizAnswers): QuizScore {
  if (!answersAreComplete(answers)) {
    throw new Error("Quiz answers are incomplete.");
  }

  let rawScore = 0;
  for (const question of questions) {
    const option = getOption(question.id, answers[question.id]);
    if (!option) {
      throw new Error("Quiz answers are incomplete.");
    }
    rawScore += option.score;
  }

  const score = Math.min(100, Math.round((rawScore / MAX_RAW_SCORE) * 100));
  return { rawScore, score, pattern: stageFromAnswers(answers), load: loadLabel(rawScore) };
}

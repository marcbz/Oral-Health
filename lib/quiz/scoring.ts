import { getOption, questions } from "./questions";
import type { PatternId } from "./patterns";

export const MAX_RAW_SCORE = 17;

export type QuizAnswers = Record<string, string>;

export type LoadLabel = "Light" | "Noticeable" | "Heavy";

export type QuizScore = {
  rawScore: number;
  score: number;
  pattern: PatternId;
  load: LoadLabel;
};

const stageByCycle: Record<string, PatternId> = {
  "q2-a": "unsure",
  "q2-b": "early",
  "q2-c": "early",
  "q2-d": "late",
  "q2-e": "post",
  "q2-f": "surgical",
  "q2-g": "mixed",
};

export function loadLabel(rawScore: number): LoadLabel {
  if (rawScore >= 13) return "Heavy";
  if (rawScore >= 8) return "Noticeable";
  return "Light";
}

export function answersAreComplete(answers: QuizAnswers): boolean {
  return questions.every((question) => Boolean(getOption(question.id, answers[question.id] ?? "")));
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

  const pattern = stageByCycle[answers.q2];
  if (!pattern) {
    throw new Error("The cycle answer is not valid.");
  }

  const score = Math.min(100, Math.round((rawScore / MAX_RAW_SCORE) * 100));
  return { rawScore, score, pattern, load: loadLabel(rawScore) };
}

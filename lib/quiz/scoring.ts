import { getOption, questions } from "./questions";
import type { PatternId } from "./patterns";

export const MAX_RAW_SCORE = 44;

export type QuizAnswers = Record<string, string>;

export type QuizScore = {
  rawScore: number;
  gumTagScore: number;
  score: number;
  pattern: PatternId;
  redFlag: boolean;
};

export function answersAreComplete(answers: QuizAnswers): boolean {
  return questions.every((question) => Boolean(getOption(question.id, answers[question.id] ?? "")));
}

export function scoreQuiz(answers: QuizAnswers): QuizScore {
  if (!answersAreComplete(answers)) {
    throw new Error("Quiz answers are incomplete.");
  }

  let rawScore = 0;
  let gumTagScore = 0;
  let redFlag = false;

  for (const question of questions) {
    const option = getOption(question.id, answers[question.id]);
    if (!option) {
      throw new Error("Quiz answers are incomplete.");
    }
    rawScore += option.score;
    if (option.tag === "gum") {
      gumTagScore += option.score;
    }
    if (option.redFlag) {
      redFlag = true;
    }
  }

  const score = Math.round((rawScore / MAX_RAW_SCORE) * 100);

  let pattern: PatternId = "A";
  if (redFlag) {
    pattern = "C";
  } else if (gumTagScore >= 8 || score >= 18) {
    pattern = "B";
  }

  return { rawScore, gumTagScore, score, pattern, redFlag };
}

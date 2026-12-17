import { getOption, questions } from "./questions";
import type { PatternId } from "./patterns";

export const MAX_RAW_SCORE = 44;
export const MIN_DISPLAY_SCORE = 47;

export type QuizAnswers = Record<string, string>;

export type QuizScore = {
  rawScore: number;
  gumTagScore: number;
  normalizedScore: number;
  score: number;
  pattern: PatternId;
  redFlag: boolean;
};

export function toDisplayScore(rawScore: number): number {
  const scaled = MIN_DISPLAY_SCORE + Math.round((rawScore / MAX_RAW_SCORE) * (100 - MIN_DISPLAY_SCORE));
  return Math.min(100, Math.max(MIN_DISPLAY_SCORE, scaled));
}

export const SCORE_RATINGS = ["Raised", "Bad", "Worse", "Worst"] as const;

export type ScoreRatingLabel = (typeof SCORE_RATINGS)[number];

export function scoreRating(score: number): ScoreRatingLabel {
  if (score >= 90) return "Worst";
  if (score >= 75) return "Worse";
  if (score >= 60) return "Bad";
  return "Raised";
}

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

  const normalizedScore = Math.round((rawScore / MAX_RAW_SCORE) * 100);
  const score = toDisplayScore(rawScore);

  let pattern: PatternId = "A";
  if (redFlag) {
    pattern = "C";
  } else if (gumTagScore >= 8 || normalizedScore >= 18) {
    pattern = "B";
  }

  return { rawScore, gumTagScore, normalizedScore, score, pattern, redFlag };
}

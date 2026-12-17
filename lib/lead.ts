import { isPatternId, type PatternId } from "./quiz/patterns";
import { answersAreComplete, scoreQuiz, type QuizAnswers } from "./quiz/scoring";
import { questions } from "./quiz/questions";

export type LeadInput = {
  name: string;
  email: string;
  answers: QuizAnswers;
  pattern: PatternId;
  score: number;
  consent: true;
  source: string;
  createdAt: string;
};

export type LeadErrors = {
  name?: string;
  email?: string;
  consent?: string;
  form?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}

function readAnswers(value: unknown): QuizAnswers | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  const answers: QuizAnswers = {};
  for (const question of questions) {
    const optionId = record[question.id];
    if (typeof optionId !== "string") return null;
    answers[question.id] = optionId;
  }
  return answersAreComplete(answers) ? answers : null;
}

export function validateLead(body: unknown): { data?: LeadInput; errors: LeadErrors } {
  const errors: LeadErrors = {};
  if (!body || typeof body !== "object") {
    return { errors: { form: "The request could not be read." } };
  }

  const input = body as Record<string, unknown>;
  const name = cleanText(input.name, 80);
  const email = cleanText(input.email, 254).toLowerCase();
  const consent = input.consent === true;
  const answers = readAnswers(input.answers);
  const pattern = input.pattern;
  const score = input.score;
  const source = cleanText(input.source, 60) || "bad_breath_quiz";
  const createdAtRaw = cleanText(input.createdAt, 40);
  const createdAtDate = createdAtRaw ? new Date(createdAtRaw) : new Date();

  if (name.length < 2) errors.name = "Enter your first name, at least 2 characters.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address.";
  if (!consent) errors.consent = "Please agree to receive your quiz result and oral health tips.";
  if (!answers) errors.form = "Quiz answers are incomplete.";
  if (!isPatternId(pattern)) errors.form = "The quiz pattern is not valid.";
  if (typeof score !== "number" || !Number.isFinite(score) || score < 47 || score > 100) {
    errors.form = "The quiz score is not valid.";
  }
  if (Number.isNaN(createdAtDate.getTime())) {
    errors.form = "The submission time is not valid.";
  }

  if (Object.keys(errors).length > 0 || !answers || !isPatternId(pattern) || typeof score !== "number") {
    return { errors };
  }

  const computed = scoreQuiz(answers);
  if (computed.pattern !== pattern || computed.score !== Math.round(score)) {
    return { errors: { form: "The quiz result does not match the answers." } };
  }

  return {
    errors: {},
    data: {
      name,
      email,
      answers,
      pattern: computed.pattern,
      score: computed.score,
      consent: true,
      source,
      createdAt: createdAtDate.toISOString(),
    },
  };
}

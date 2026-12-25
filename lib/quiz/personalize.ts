import { getOption, type Question } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";

const prompts: Record<string, string> = {
  q1: "where are you right now?",
  q2: "in the last 6 months, how has your period changed?",
  q3: "which change has been hardest to ignore lately?",
  q4: "what has care felt like so far?",
  q5: "if you had a short appointment tomorrow, what would happen?",
  q6: "what do you want clearer first?",
};

export function personalizedPrompt(question: Question, firstName: string): string {
  const name = firstName.trim();
  const prompt = prompts[question.id] ?? question.prompt;
  if (!name) return question.prompt;
  return `${name}, ${prompt}`;
}

export function guideLine(firstName: string, currentIndex: number, answers: QuizAnswers): string {
  const name = firstName.trim() || "there";
  if (currentIndex === 0) {
    return `Hi ${name}. We’ll take this one question at a time. Your reading is built only from what you choose.`;
  }

  const previous = getOption(`q${currentIndex}`, answers[`q${currentIndex}`] ?? "");
  if (currentIndex === 1 && previous) {
    return `Noted. The next question is the main clue: what your cycle has been doing.`;
  }
  if (currentIndex === 2 && previous) {
    return `Thank you. Cycle: ${previous.label.replace(/\.$/, "").toLowerCase()}. The next answer is about the change that has been hardest to ignore.`;
  }
  if (currentIndex === 3) {
    return `${name}, the pattern is starting to have a shape. This next question is about how care has felt.`;
  }
  if (currentIndex === 4) {
    return "A short visit can go badly in a very specific way. This question is about that.";
  }
  return "Last question. It tells the reading what you want made clearer first.";
}

import { getOption } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";

const bridges: Record<string, string> = {
  q1: "That timing matters. The next question looks at what happens when you brush.",
  q2: "Gums can tell a different story than breath. Keep going.",
  q3: "Tongue coating is one of the clues people usually skip.",
  q4: "Dry mouth can change the whole pattern. A few answers left.",
  q5: "Breath is not always only about the mouth. Stay with it.",
  q6: "The gap since your last cleaning can shift the result.",
  q7: "What you already tried is part of the picture.",
  q8: "This last stretch is about how much it is costing you day to day.",
};

export function curiosityLine(answers: QuizAnswers, nextIndex: number): string {
  if (nextIndex <= 0) {
    return "One question at a time. Your result gets clearer as you go.";
  }
  const previousId = `q${nextIndex}`;
  const option = getOption(previousId, answers[previousId] ?? "");
  const bridge = bridges[previousId] ?? "The next answer can change which pattern shows up.";
  if (!option) return bridge;
  return `${bridge}`;
}

export function progressWhisper(answered: number, total: number): string {
  if (answered <= 0) return "Start with the moment you notice it most.";
  if (answered < 3) return "A pattern is starting to form.";
  if (answered < 6) return "Halfway. The next answers usually sharpen the result.";
  if (answered < total) return "Almost there. Your result is close.";
  return "Your answers are ready to become a pattern.";
}

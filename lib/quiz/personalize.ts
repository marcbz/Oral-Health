import { getOption, type Question } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";

const prompts: Record<string, string> = {
  q1: "when does your breath feel worst?",
  q2: "do your gums bleed when you brush or floss?",
  q3: "do you notice a coating on your tongue?",
  q4: "does your mouth feel dry?",
  q5: "do sinus issues or allergies show up for you?",
  q6: "when was your last dental cleaning?",
  q7: "which routine are you using right now?",
  q8: "how much is this affecting your confidence?",
  q9: "are any of these symptoms happening right now?",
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
    return `Hi ${name}. I’ll stay with you through each question. Your result gets clearer as you answer.`;
  }

  const previous = getOption(`q${currentIndex}`, answers[`q${currentIndex}`] ?? "");
  if (currentIndex === 1 && previous) {
    return `You said it is worst: ${previous.label.replace(/\.$/, "").toLowerCase()}. The next clue is what your gums do when you brush.`;
  }
  if (currentIndex === 2 && previous) {
    return `Noted. Bleeding: ${previous.label.replace(/\.$/, "").toLowerCase()}. A lot of people skip the tongue, so this next one matters.`;
  }
  if (currentIndex === 3) {
    return `${name}, dryness can change the whole pattern. Keep going — your result is starting to take shape.`;
  }
  if (currentIndex === 4) {
    return "Breath is not always only about the mouth. This answer can shift which pattern shows up.";
  }
  if (currentIndex === 5) {
    return "The gap since your last cleaning often explains why the same worry keeps returning.";
  }
  if (currentIndex === 6) {
    return "What you already tried is part of the picture. The next answer is about that routine.";
  }
  if (currentIndex === 7) {
    return `${name}, the pattern is close. This question is about how much it is costing you day to day.`;
  }
  return "Last question. It looks for symptoms a dentist should check, so the result does not skip something important.";
}

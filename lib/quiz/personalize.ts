import type { Question } from "@/lib/quiz/questions";

export function personalizedPrompt(question: Question, firstName: string): string {
  const name = firstName.trim();
  if (!name) return question.prompt;
  const prompt = question.prompt.charAt(0).toLowerCase() + question.prompt.slice(1);
  return `${name}, ${prompt}`;
}

export function guideLine(firstName: string, currentIndex: number): string {
  const name = firstName.trim() || "there";
  if (currentIndex === 0) return `${name}, one short question at a time.`;
  if (currentIndex < 6) return "The cycle answers decide the stage pattern.";
  if (currentIndex < 11) return "These answers shape what the reading asks you to track.";
  return "Last stretch. This tells the reading where to start.";
}

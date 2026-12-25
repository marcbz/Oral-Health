export function progressWhisper(answered: number, total: number): string {
  if (answered <= 0) return "Start with where you are right now.";
  if (answered < 3) return "The cycle answer is the main clue. Keep going.";
  if (answered < total) return "Your reading is getting more personal.";
  return "Your answers are ready to become a reading.";
}

export function progressWhisper(answered: number, total: number): string {
  if (answered <= 0) return "Choose the line that sounds most like you.";
  if (answered < 6) return "The cycle picture is filling in.";
  if (answered < total) return "The reading is getting more specific.";
  return "Your answers are ready.";
}

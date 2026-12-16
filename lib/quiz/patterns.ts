export type PatternId = "A" | "B" | "C";

export type Pattern = {
  id: PatternId;
  name: string;
  tone: "green" | "amber" | "red";
  summary: string;
  contributors: [string, string, string];
  freeNextStep: string;
  productBridge: string;
};

export const patterns: Record<PatternId, Pattern> = {
  A: {
    id: "A",
    name: "Habit & Dry Mouth Pattern",
    tone: "green",
    summary:
      "Your answers point more toward habits, dryness, and consistency than active gum symptoms.",
    contributors: [
      "Inconsistent brushing or flossing.",
      "Dry mouth from caffeine, alcohol, medications, or mouth breathing.",
      "Morning breath that builds overnight.",
    ],
    freeNextStep: "Use the 7-Day Bad Breath Detective Checklist tonight.",
    productBridge:
      "If you want the full 30-day system, the Gum Health Reset helps you track the habits and see what actually changes.",
  },
  B: {
    id: "B",
    name: "Gum & Tongue Pattern",
    tone: "amber",
    summary:
      "Your answers suggest that gum health, tongue coating, and missed dental care may be playing a role.",
    contributors: [
      "Bleeding along the gumline.",
      "Plaque or tongue coating.",
      "A routine that is not consistent enough to show whether it is working.",
    ],
    freeNextStep: "Start with the 7-Day Bad Breath Detective Checklist.",
    productBridge:
      "The 30-Day Gum Health Reset was built for this pattern. It helps you track bleeding, breath, and daily habits, and prepare for a dentist visit.",
  },
  C: {
    id: "C",
    name: "Dentist Check Recommended",
    tone: "red",
    summary:
      "Your answers include symptoms that should be checked by a dentist. This quiz cannot diagnose you.",
    contributors: [
      "Pain, swelling, or bleeding that should be examined.",
      "Possible gum inflammation or infection.",
      "A long gap since your last dental visit.",
    ],
    freeNextStep:
      "Book a dental appointment. Use the checklist to track your symptoms while you wait.",
    productBridge:
      "The tracker can help you organize your symptoms for the appointment, but it is not a substitute for professional care.",
  },
};

export function isPatternId(value: unknown): value is PatternId {
  return value === "A" || value === "B" || value === "C";
}

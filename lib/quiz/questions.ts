export type AnswerTag = "habit" | "gum";

export type AnswerOption = {
  id: string;
  label: string;
  score: number;
  tag?: AnswerTag;
  redFlag?: boolean;
};

export type Question = {
  id: string;
  prompt: string;
  helper?: string;
  options: AnswerOption[];
};

export const questions: Question[] = [
  {
    id: "q1",
    prompt: "When is your breath usually worst?",
    options: [
      { id: "q1-a", label: "Morning only.", score: 0, tag: "habit" },
      { id: "q1-b", label: "All day.", score: 2, tag: "gum" },
      { id: "q1-c", label: "After eating or drinking.", score: 1, tag: "habit" },
      { id: "q1-d", label: "It changes randomly.", score: 2, tag: "gum" },
    ],
  },
  {
    id: "q2",
    prompt: "Do your gums bleed when you brush or floss?",
    options: [
      { id: "q2-a", label: "Never.", score: 0, tag: "habit" },
      { id: "q2-b", label: "Sometimes.", score: 2, tag: "gum" },
      { id: "q2-c", label: "Often.", score: 4, tag: "gum" },
      { id: "q2-d", label: "Almost every time.", score: 5, tag: "gum" },
    ],
  },
  {
    id: "q3",
    prompt: "Do you notice a white or yellow coating on your tongue?",
    options: [
      { id: "q3-a", label: "No.", score: 0, tag: "habit" },
      { id: "q3-b", label: "Sometimes.", score: 2, tag: "gum" },
      { id: "q3-c", label: "Yes, most days.", score: 4, tag: "gum" },
      { id: "q3-d", label: "I have not checked.", score: 1, tag: "habit" },
    ],
  },
  {
    id: "q4",
    prompt: "Does your mouth feel dry during the day or at night?",
    options: [
      { id: "q4-a", label: "Rarely.", score: 0, tag: "habit" },
      { id: "q4-b", label: "Sometimes.", score: 2, tag: "habit" },
      { id: "q4-c", label: "Often.", score: 4, tag: "habit" },
      { id: "q4-d", label: "I wake up with a dry mouth.", score: 5, tag: "habit" },
    ],
  },
  {
    id: "q5",
    prompt: "Do you have sinus issues, allergies, or post-nasal drip?",
    options: [
      { id: "q5-a", label: "No.", score: 0, tag: "habit" },
      { id: "q5-b", label: "Occasionally.", score: 1, tag: "habit" },
      { id: "q5-c", label: "Often.", score: 3, tag: "gum" },
      { id: "q5-d", label: "Yes, most days.", score: 4, tag: "gum" },
    ],
  },
  {
    id: "q6",
    prompt: "When was your last dental cleaning?",
    options: [
      { id: "q6-a", label: "Within 6 months.", score: 0, tag: "habit" },
      { id: "q6-b", label: "6–12 months ago.", score: 1, tag: "habit" },
      { id: "q6-c", label: "1–3 years ago.", score: 3, tag: "gum" },
      { id: "q6-d", label: "More than 3 years ago.", score: 5, tag: "gum" },
    ],
  },
  {
    id: "q7",
    prompt: "Which best describes your current routine?",
    options: [
      { id: "q7-a", label: "Brush only.", score: 2, tag: "habit" },
      { id: "q7-b", label: "Brush and floss.", score: 1, tag: "habit" },
      { id: "q7-c", label: "Brush, floss, and mouthwash.", score: 0, tag: "habit" },
      { id: "q7-d", label: "I use several products but still have the problem.", score: 4, tag: "gum" },
    ],
  },
  {
    id: "q8",
    prompt: "How much does this affect your confidence?",
    options: [
      { id: "q8-a", label: "Not much.", score: 0, tag: "habit" },
      { id: "q8-b", label: "A little.", score: 1, tag: "habit" },
      { id: "q8-c", label: "A lot.", score: 3, tag: "gum" },
      { id: "q8-d", label: "I avoid close conversations because of it.", score: 4, tag: "gum" },
    ],
  },
  {
    id: "q9",
    prompt: "Are you currently experiencing any of these?",
    helper: "This last question looks for symptoms that should be checked by a dentist. It does not diagnose a condition.",
    options: [
      { id: "q9-a", label: "No.", score: 0 },
      { id: "q9-b", label: "Mild sensitivity only.", score: 1 },
      { id: "q9-c", label: "Pain or swelling in the gums.", score: 8, redFlag: true },
      { id: "q9-d", label: "A loose tooth or bleeding that will not stop.", score: 10, redFlag: true },
    ],
  },
];

export const QUESTION_COUNT = questions.length;

export function getQuestion(id: string): Question | undefined {
  return questions.find((question) => question.id === id);
}

export function getOption(questionId: string, optionId: string): AnswerOption | undefined {
  return getQuestion(questionId)?.options.find((option) => option.id === optionId);
}

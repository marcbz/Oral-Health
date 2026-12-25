export type AnswerOption = {
  id: string;
  label: string;
  score: number;
};

export type Question = {
  id: string;
  prompt: string;
  thought: string;
  helper?: string;
  options: AnswerOption[];
};

const yesNo = (id: string, yesScore: number): AnswerOption[] => [
  { id: `${id}-yes`, label: "Yes", score: yesScore },
  { id: `${id}-no`, label: "No", score: 0 },
];

const often = (id: string): AnswerOption[] => [
  { id: `${id}-yes`, label: "Yes", score: 2 },
  { id: `${id}-sometimes`, label: "Sometimes", score: 1 },
  { id: `${id}-no`, label: "No", score: 0 },
];

export const questions: Question[] = [
  {
    id: "q1",
    prompt: "Has your period changed lately?",
    thought: "It used to arrive like clockwork.",
    helper: "Think about the last 6 months.",
    options: [
      { id: "q1-yes", label: "Yes", score: 1 },
      { id: "q1-no", label: "No", score: 0 },
      { id: "q1-unsure", label: "Hard to tell", score: 1 },
    ],
  },
  {
    id: "q2",
    prompt: "Are your cycles getting shorter?",
    thought: "The next one came sooner than I expected.",
    options: yesNo("q2", 1),
  },
  {
    id: "q3",
    prompt: "Are your cycles getting longer?",
    thought: "I keep waiting for a period that is late.",
    options: yesNo("q3", 1),
  },
  {
    id: "q4",
    prompt: "Have you skipped a period?",
    thought: "A month went by, and nothing came.",
    options: yesNo("q4", 2),
  },
  {
    id: "q5",
    prompt: "Has it been 12 months since your last period?",
    thought: "I cannot remember the last date anymore.",
    options: yesNo("q5", 1),
  },
  {
    id: "q6",
    prompt: "Did surgery, treatment, or an IUD change your periods?",
    thought: "The usual timeline does not fit what happened to me.",
    options: yesNo("q6", 1),
  },
  {
    id: "q7",
    prompt: "Is sleep harder than it used to be?",
    thought: "I wake at 3am, and my mind will not switch off.",
    options: often("q7"),
  },
  {
    id: "q8",
    prompt: "Do you get sudden heat or night sweats?",
    thought: "I am fine, then suddenly I am not.",
    options: often("q8"),
  },
  {
    id: "q9",
    prompt: "Is your mood swinging faster?",
    thought: "Small things hit harder than they should.",
    options: often("q9"),
  },
  {
    id: "q10",
    prompt: "Are words or focus dropping?",
    thought: "I walk into a room and forget why.",
    options: often("q10"),
  },
  {
    id: "q11",
    prompt: "Do your joints or hands ache more?",
    thought: "My body feels older than it did last year.",
    options: often("q11"),
  },
  {
    id: "q12",
    prompt: "Were you told your labs are normal?",
    thought: "The numbers looked fine. I still do not feel fine.",
    options: [
      { id: "q12-yes", label: "Yes", score: 2 },
      { id: "q12-no", label: "No", score: 0 },
      { id: "q12-unchecked", label: "Not checked", score: 1 },
    ],
  },
  {
    id: "q13",
    prompt: "What should this reading make clearer first?",
    thought: "I just want one clear place to start.",
    options: [
      { id: "q13-sleep", label: "Sleep", score: 1 },
      { id: "q13-mood", label: "Mood", score: 1 },
      { id: "q13-cycle", label: "My cycle", score: 1 },
      { id: "q13-pattern", label: "The pattern", score: 1 },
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

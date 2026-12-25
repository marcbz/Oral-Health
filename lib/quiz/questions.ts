export type AnswerOption = {
  id: string;
  label: string;
  score: number;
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
    prompt: "Where are you right now?",
    helper: "Age is only context. The stage pattern comes from the next answers.",
    options: [
      { id: "q1-a", label: "In my 30s, and something feels different.", score: 1 },
      { id: "q1-b", label: "40 to 44.", score: 2 },
      { id: "q1-c", label: "45 to 49.", score: 2 },
      { id: "q1-d", label: "50 or older.", score: 1 },
    ],
  },
  {
    id: "q2",
    prompt: "In the last 6 months, how has your period changed?",
    helper: "Choose the closest answer. This is the main clue for the stage pattern.",
    options: [
      { id: "q2-a", label: "It is still regular, like clockwork.", score: 0 },
      { id: "q2-b", label: "Cycles are shorter, or closer together than they used to be.", score: 2 },
      { id: "q2-c", label: "Cycles are longer, or further apart, and I am still getting them.", score: 3 },
      { id: "q2-d", label: "I have skipped one or more periods, but not 12 months in a row.", score: 4 },
      { id: "q2-e", label: "It has been 12 months or more since my last period.", score: 3 },
      { id: "q2-f", label: "My periods stopped because of surgery, treatment, or a hormonal IUD.", score: 2 },
      { id: "q2-g", label: "I cannot tell. It has been all over the place.", score: 4 },
    ],
  },
  {
    id: "q3",
    prompt: "Which change has been hardest to ignore lately?",
    options: [
      { id: "q3-a", label: "Sleep. I wake at night, or I cannot stay asleep.", score: 3 },
      { id: "q3-b", label: "Heat, chills, or night sweats.", score: 3 },
      { id: "q3-c", label: "Mood, anxiety, or a shorter fuse than usual.", score: 3 },
      { id: "q3-d", label: "Focus. Words go missing, or my train of thought drops.", score: 3 },
      { id: "q3-e", label: "Body pain. Joints, shoulders, or hands feel different.", score: 3 },
      { id: "q3-f", label: "Nothing has stood out yet.", score: 0 },
    ],
  },
  {
    id: "q4",
    prompt: "What has care felt like so far?",
    options: [
      { id: "q4-a", label: "I was told my labs are normal, so nothing is wrong.", score: 3 },
      { id: "q4-b", label: "I was offered the pill, and the visit moved on.", score: 3 },
      { id: "q4-c", label: "I was told I am too young for this.", score: 3 },
      { id: "q4-d", label: "I have not brought it up with anyone yet.", score: 2 },
      { id: "q4-e", label: "I am working with someone who actually listens.", score: 1 },
    ],
  },
  {
    id: "q5",
    prompt: "If you had a short appointment tomorrow, what would happen?",
    options: [
      { id: "q5-a", label: "I would freeze and forget half of what I meant to say.", score: 2 },
      { id: "q5-b", label: "I would get through two symptoms and run out of time.", score: 2 },
      { id: "q5-c", label: "I would leave feeling dismissed again.", score: 3 },
      { id: "q5-d", label: "I would get a plan without a real explanation.", score: 2 },
      { id: "q5-e", label: "I would not bother booking it.", score: 2 },
    ],
  },
  {
    id: "q6",
    prompt: "What do you want clearer first?",
    options: [
      { id: "q6-a", label: "Sleep.", score: 1 },
      { id: "q6-b", label: "Energy.", score: 1 },
      { id: "q6-c", label: "Mood.", score: 1 },
      { id: "q6-d", label: "Focus.", score: 1 },
      { id: "q6-e", label: "Bleeding and cycle changes.", score: 2 },
      { id: "q6-f", label: "I just want to know what this pattern is.", score: 1 },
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

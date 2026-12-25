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

export const questions: Question[] = [
  {
    id: "q1",
    prompt: "What has your period been doing lately?",
    thought: "It used to arrive like clockwork.",
    helper: "Think about the last 6 months.",
    options: [
      { id: "q1-no", label: "It still arrives on the dates I expect.", score: 0 },
      { id: "q1-yes", label: "The timing has started to slip, even if I cannot name how.", score: 1 },
      { id: "q1-unsure", label: "I no longer know when it will show up.", score: 1 },
    ],
  },
  {
    id: "q2",
    prompt: "What has the wait between periods been doing?",
    thought: "The next one came sooner than I expected.",
    helper: "Think about whether the wait got shorter.",
    options: [
      { id: "q2-yes", label: "The next period has been arriving sooner than the cycle I know.", score: 1 },
      { id: "q2-no", label: "The wait has stayed about the same. It has not gotten shorter.", score: 0 },
    ],
  },
  {
    id: "q3",
    prompt: "And the longer waits?",
    thought: "I keep waiting for a period that is late.",
    helper: "Think about the longer gaps between periods.",
    options: [
      { id: "q3-yes", label: "I have been counting more days than I used to before the next period.", score: 1 },
      { id: "q3-no", label: "I have not been seeing a longer wait between periods.", score: 0 },
    ],
  },
  {
    id: "q4",
    prompt: "What happened when a period was due?",
    thought: "A month went by, and nothing came.",
    helper: "Think about a month when the period did not arrive.",
    options: [
      { id: "q4-yes", label: "At least one period never came, and then the cycle started again.", score: 2 },
      { id: "q4-no", label: "The dates moved, and a period still arrived.", score: 0 },
    ],
  },
  {
    id: "q5",
    prompt: "How long has it been since your last period?",
    thought: "I cannot remember the last date anymore.",
    helper: "Think about the date of your last period.",
    options: [
      { id: "q5-yes", label: "12 months or more. I have not had a period in that whole stretch.", score: 1 },
      { id: "q5-no", label: "Less than 12 months. I have had a period more recently than that.", score: 0 },
    ],
  },
  {
    id: "q6",
    prompt: "What changed your periods, besides time?",
    thought: "The usual timeline does not fit what happened to me.",
    helper: "Think about surgery, treatment, or a hormonal IUD.",
    options: [
      { id: "q6-yes", label: "Surgery, treatment, or a hormonal IUD changed or stopped them.", score: 1 },
      { id: "q6-no", label: "The cycle changed on its own. Nothing like that happened.", score: 0 },
    ],
  },
  {
    id: "q7",
    prompt: "What has sleep been like?",
    thought: "I wake at 3am, and my mind will not switch off.",
    helper: "Think about the last few weeks of nights.",
    options: [
      { id: "q7-yes", label: "I wake in the night, and getting back to sleep is a fight.", score: 2 },
      { id: "q7-sometimes", label: "Some nights are broken. Other nights are still fine.", score: 1 },
      { id: "q7-no", label: "Sleep still feels like mine.", score: 0 },
    ],
  },
  {
    id: "q8",
    prompt: "What happens with heat?",
    thought: "I am fine, then suddenly I am not.",
    helper: "Think about heat that arrived without a warm room.",
    options: [
      { id: "q8-yes", label: "Heat, chills, or night sweats arrive suddenly, and they are hard to ignore.", score: 2 },
      { id: "q8-sometimes", label: "It happens, but not often enough to plan my day around it.", score: 1 },
      { id: "q8-no", label: "I have not noticed sudden heat or night sweats.", score: 0 },
    ],
  },
  {
    id: "q9",
    prompt: "What has your mood been doing?",
    thought: "Small things hit harder than they should.",
    helper: "Think about how quickly your mood has been turning.",
    options: [
      { id: "q9-yes", label: "My mood turns faster, and small things hit harder than they used to.", score: 2 },
      { id: "q9-sometimes", label: "Some days feel sharper. Other days feel like my usual self.", score: 1 },
      { id: "q9-no", label: "My mood has stayed close to what I know.", score: 0 },
    ],
  },
  {
    id: "q10",
    prompt: "What happens when you need to focus?",
    thought: "I walk into a room and forget why.",
    helper: "Think about the last time you lost the thread.",
    options: [
      { id: "q10-yes", label: "Words drop, or I lose the thread in the middle of a thought.", score: 2 },
      { id: "q10-sometimes", label: "Focus slips on some days, then comes back.", score: 1 },
      { id: "q10-no", label: "Focus still feels steady.", score: 0 },
    ],
  },
  {
    id: "q11",
    prompt: "What has your body been telling you?",
    thought: "My body feels older than it did last year.",
    helper: "Think about aches that feel new.",
    options: [
      { id: "q11-yes", label: "Joints, shoulders, or hands ache in a way that feels new.", score: 2 },
      { id: "q11-sometimes", label: "The ache shows up, then eases, then shows up again.", score: 1 },
      { id: "q11-no", label: "I have not noticed a new ache in my joints or hands.", score: 0 },
    ],
  },
  {
    id: "q12",
    prompt: "What happened the last time someone checked?",
    thought: "The numbers looked fine. I still do not feel fine.",
    helper: "Think about the last time someone checked.",
    options: [
      { id: "q12-yes", label: "I was told the labs are normal, and the visit moved on.", score: 2 },
      { id: "q12-no", label: "The visit did not end with a clean “everything is normal.”", score: 0 },
      { id: "q12-unchecked", label: "Nobody has checked this yet.", score: 1 },
    ],
  },
  {
    id: "q13",
    prompt: "Where should this reading start?",
    thought: "I just want one clear place to start.",
    helper: "Choose the place you want this reading to start.",
    options: [
      { id: "q13-sleep", label: "Sleep. I want the nights to make sense first.", score: 1 },
      { id: "q13-mood", label: "Mood. The short fuse is the loudest part.", score: 1 },
      { id: "q13-cycle", label: "My cycle. I need the dates to make sense again.", score: 1 },
      { id: "q13-pattern", label: "The whole pattern. I want it named, not listed.", score: 1 },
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

/** Wait long enough to read the question, never less than 2 seconds. Longer questions wait longer. */
export function highlightDelayMs(questionText: string): number {
  const text = questionText.trim();
  const words = text ? text.split(/\s+/).length : 0;
  const extra = Math.max(0, words - 5) * 160 + Math.max(0, text.length - 28) * 10;
  return Math.min(4500, Math.round(2000 + extra));
}

import { getOption } from "./questions";
import { patterns, type PatternId } from "./patterns";
import { priorityLabel, type LoadLabel, type QuizAnswers } from "./scoring";

export type AreaScore = {
  id: string;
  label: string;
  score: 0 | 1 | 2;
  line: string;
};

const areas = [
  { id: "q7", label: "Sleep" },
  { id: "q8", label: "Heat" },
  { id: "q9", label: "Mood" },
  { id: "q10", label: "Focus" },
  { id: "q11", label: "Aches" },
] as const;

const cycleIds = ["q1", "q2", "q3", "q4", "q5", "q6"] as const;

function areaScore(questionId: string, answers: QuizAnswers): 0 | 1 | 2 {
  const answer = answers[questionId];
  if (answer === `${questionId}-yes`) return 2;
  if (answer === `${questionId}-sometimes`) return 1;
  return 0;
}

export function symptomAreas(answers: QuizAnswers): AreaScore[] {
  return areas.map((area) => ({
    id: area.id,
    label: area.label,
    score: areaScore(area.id, answers),
    line: getOption(area.id, answers[area.id] ?? "")?.label ?? area.label,
  }));
}

export function cycleChangeCount(answers: QuizAnswers): number {
  return cycleIds.filter((id) => {
    const answer = answers[id];
    if (id === "q1") return answer === "q1-yes" || answer === "q1-unsure";
    return answer === `${id}-yes`;
  }).length;
}

export function loudestArea(answers: QuizAnswers): AreaScore | null {
  const ranked = [...symptomAreas(answers)].sort((a, b) => b.score - a.score);
  return ranked[0]?.score ? ranked[0] : null;
}

export function startArea(answers: QuizAnswers): string {
  if (answers.q13 === "q13-sleep") return "Sleep";
  if (answers.q13 === "q13-mood") return "Mood";
  if (answers.q13 === "q13-cycle") return "Cycle";
  return "The whole pattern";
}

export function insightLines(answers: QuizAnswers, pattern: PatternId, load: LoadLabel): string[] {
  const areasNow = symptomAreas(answers);
  const standing = areasNow.filter((area) => area.score === 2).map((area) => area.label.toLowerCase());
  const sometimes = areasNow.filter((area) => area.score === 1).map((area) => area.label.toLowerCase());
  const loudest = loudestArea(answers);
  const start = startArea(answers);
  const cycleChanges = cycleChangeCount(answers);
  const lines: string[] = [];

  lines.push(
    cycleChanges === 0
      ? "The cycle answers stayed close to the rhythm you know. That is useful information on its own."
      : `The cycle answers show a change in ${cycleChanges} of the 6 cycle questions.`,
  );

  if (standing.length > 0) {
    const named =
      standing.length === 1 ? standing[0] : `${standing.slice(0, -1).join(", ")} and ${standing[standing.length - 1]}`;
    lines.push(`${named.charAt(0).toUpperCase()}${named.slice(1)} stood out clearly in these answers.`);
  } else if (sometimes.length > 0) {
    lines.push(`${sometimes[0].charAt(0).toUpperCase()}${sometimes[0].slice(1)} showed up on some days, without staying there every day.`);
  } else {
    lines.push("Sleep, heat, mood, focus, and aches did not stand out in these answers.");
  }

  if (loudest && start !== "The whole pattern" && start !== "Cycle" && loudest.label !== start) {
    lines.push(`You asked the reading to start with ${start.toLowerCase()}. ${loudest.label} scored at least as high in the answers.`);
  } else if (loudest) {
    lines.push(`The change that scored highest beside the cycle is ${loudest.label.toLowerCase()}.`);
  } else {
    lines.push(`You asked the reading to start here: ${priorityLabel(answers)}`);
  }

  lines.push(`Taken together, the symptom load from these answers is ${load.toLowerCase()}. ${patterns[pattern].trackNext}`);
  return lines;
}

export function analyzingSteps(answers: QuizAnswers, firstName: string): string[] {
  const name = firstName.trim();
  const start = startArea(answers);
  const startPhrase = start === "The whole pattern" ? "the whole pattern" : start.toLowerCase();
  return [
    name ? `${name}, analyzing your answers` : "Analyzing your answers",
    `Finding the best place to start for ${startPhrase}`,
    "Comparing your cycle answers with sleep, heat, mood, focus, and aches",
    "Preparing the chart and the note that go with this reading",
  ];
}

import type { PatternId } from "@/lib/quiz/patterns";

/**
 * Fictional women, generated for the site. They illustrate a thought or a sign.
 * Never present them as customers, reviewers, or clinicians.
 */
export type CharacterId = "dates" | "skipped" | "night" | "heat" | "fuse" | "words" | "aches";

export type Character = {
  id: CharacterId;
  nickname: string;
  thought: string;
  portrait: string;
  face: string;
  alt: string;
  tint: string;
};

function character(
  id: CharacterId,
  nickname: string,
  thought: string,
  alt: string,
  tint: string,
): Character {
  return {
    id,
    nickname,
    thought,
    alt,
    tint,
    portrait: `/images/woman-${id}.webp`,
    face: `/images/face-${id}.webp`,
  };
}

export const characters: Record<CharacterId, Character> = {
  dates: character(
    "dates",
    "The date counter",
    "It used to arrive like clockwork.",
    "Woman in her forties with wavy dark hair and a terracotta sweater, half smiling",
    "bg-petal",
  ),
  skipped: character(
    "skipped",
    "The one told it is fine",
    "The numbers looked fine. I still do not feel fine.",
    "Woman around fifty with dark curls and a silver streak, looking unconvinced",
    "bg-mauve",
  ),
  night: character(
    "night",
    "The 3 a.m. thinker",
    "I wake at 3am, and my mind will not switch off.",
    "Woman in her early fifties with short grey-flecked curls, resting her cheek on her hand",
    "bg-lilac",
  ),
  heat: character(
    "heat",
    "The window opener",
    "I am fine, then suddenly I am not.",
    "Woman in her mid fifties with a silver bob, laughing and fanning herself with paper",
    "bg-apricot",
  ),
  fuse: character(
    "fuse",
    "The short fuse",
    "Small things hit harder than they should.",
    "Woman in her mid forties with dark hair tied back, arms crossed, looking candid",
    "bg-butter",
  ),
  words: character(
    "words",
    "The word searcher",
    "I walk into a room and forget why.",
    "Woman in her late forties with glasses and grey-streaked hair, searching for a word",
    "bg-sage",
  ),
  aches: character(
    "aches",
    "The stiff shoulder",
    "My body feels older than it did last year.",
    "Woman in her late fifties with auburn and grey hair, a hand on her shoulder, smiling",
    "bg-sand",
  ),
};

export const cast: Character[] = [
  characters.night,
  characters.heat,
  characters.dates,
  characters.words,
  characters.fuse,
  characters.skipped,
  characters.aches,
];

const questionCharacters: Record<string, CharacterId> = {
  q1: "dates",
  q2: "dates",
  q3: "skipped",
  q4: "skipped",
  q5: "aches",
  q6: "fuse",
  q7: "night",
  q8: "heat",
  q9: "fuse",
  q10: "words",
  q11: "aches",
  q12: "skipped",
  q13: "dates",
};

export function characterForQuestion(questionId: string): Character {
  return characters[questionCharacters[questionId] ?? "dates"];
}

export const patternCharacters: Record<PatternId, { character: Character; thought: string }> = {
  unsure: { character: characters.words, thought: "The dates are steady. Something else is not." },
  early: { character: characters.dates, thought: "It used to arrive like clockwork." },
  late: { character: characters.skipped, thought: "A month went by, and nothing came." },
  post: { character: characters.aches, thought: "I cannot remember the last date anymore." },
  surgical: { character: characters.fuse, thought: "The usual timeline does not fit what happened to me." },
  mixed: { character: characters.heat, thought: "I no longer know when it will show up." },
};

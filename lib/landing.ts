import { characters, type Character } from "@/lib/characters";

export type Sign = {
  character: Character;
  title: string;
  mistakenFor: string;
  body: string;
  /** Higher means the sign disrupts daily life more often. */
  pain: number;
};

export const signs: Sign[] = [
  {
    character: characters.night,
    title: "The 3 a.m. wake-up",
    mistakenFor: "too much coffee",
    body: "Falling asleep is fine. Getting back to sleep is the fight.",
    pain: 96,
  },
  {
    character: characters.heat,
    title: "Sudden heat",
    mistakenFor: "a warm room",
    body: "Heat, chills or night sweats that arrive without warning.",
    pain: 92,
  },
  {
    character: characters.skipped,
    title: "A month that goes missing",
    mistakenFor: "stress or travel",
    body: "One period never comes, then the cycle starts again.",
    pain: 88,
  },
  {
    character: characters.fuse,
    title: "A shorter fuse",
    mistakenFor: "a bad week",
    body: "Your mood turns faster, and small things land harder.",
    pain: 84,
  },
  {
    character: characters.dates,
    title: "Periods that shift",
    mistakenFor: "a busy month",
    body: "Cycles that run shorter or longer than the one you know.",
    pain: 76,
  },
  {
    character: characters.words,
    title: "Lost words",
    mistakenFor: "being tired",
    body: "The word, the name, the reason you walked into the room.",
    pain: 72,
  },
  {
    character: characters.aches,
    title: "New aches",
    mistakenFor: "getting older",
    body: "Joints, shoulders or hands that are sore in a way that feels new.",
    pain: 68,
  },
];

export const featuredSigns = [...signs].sort((a, b) => b.pain - a.pain).slice(0, 4);
export const moreSigns = signs.filter((sign) => !featuredSigns.includes(sign));

export type Moment = {
  id: string;
  time: string;
  title: string;
  body: string;
  complaint: string;
  highlight: string;
  pain: string;
  asks: string;
  image: string;
  alt: string;
};

export const moments: Moment[] = [
  {
    id: "night",
    time: "3:07 am",
    title: "Awake again, with nothing to blame.",
    body: "The house is quiet. Your mind has already started on tomorrow, and the alarm is hours away.",
    complaint: "I fall asleep, then I am awake at 3 a.m. and cannot get back down.",
    highlight: "cannot get back down",
    pain: "The broken night is one of the hardest parts to carry into the next day.",
    asks: "What has sleep been like?",
    image: "/images/scene-3am.webp",
    alt: "Woman sitting awake in bed at night beside a small lamp",
  },
  {
    id: "meeting",
    time: "10:40 am",
    title: "The word was right there.",
    body: "You know exactly what you mean. The room waits while you go looking for it.",
    complaint: "The word was right there, and I still could not say it.",
    highlight: "could not say it",
    pain: "Losing the thread in front of other people is the part that stays with you.",
    asks: "What happens when you need to focus?",
    image: "/images/scene-meeting.webp",
    alt: "Woman in a plum blazer pausing mid-sentence in a meeting",
  },
  {
    id: "visit",
    time: "2:15 pm",
    title: "“Everything looks normal.”",
    body: "You came with a list in your head and a short slot to say it. You leave with the same questions.",
    complaint: "Everything looks normal, and I still do not feel like myself.",
    highlight: "do not feel like myself",
    pain: "A normal result can end the visit while the hard part is still there.",
    asks: "What happened the last time someone checked?",
    image: "/images/scene-waiting-room.webp",
    alt: "Woman in a clinic waiting area with a notebook, thinking about what to ask",
  },
  {
    id: "kitchen",
    time: "6:30 pm",
    title: "Suddenly the kitchen is too hot.",
    body: "The window is open and the cardigan is off. Nobody else has noticed a thing.",
    complaint: "The heat arrives suddenly, and nobody else in the room feels it.",
    highlight: "nobody else in the room feels it",
    pain: "Sudden heat or a night sweat is hard to ignore and easy for others to miss.",
    asks: "What happens with heat?",
    image: "/images/scene-heat.webp",
    alt: "Woman cooling down at an open kitchen window with a glass of water",
  },
];

export const faqs = [
  {
    question: "Is this quiz a diagnosis?",
    answer:
      "No. This quiz is for educational purposes only. It sorts answers into a stage pattern. It does not diagnose or treat perimenopause or any other condition.",
  },
  {
    question: "How long does the quiz take?",
    answer:
      "The quiz takes about 2 minutes. It has 13 questions, and each choice describes what happened. After a short analysis, you enter your name and email to see the pattern, what showed up, and a note for an appointment.",
  },
  {
    question: "What happens to my answers?",
    answer:
      "They are saved on your device so you can finish the check and reopen your reading. When you ask for your reading, your answers are sent with your name and email so we can prepare it.",
  },
  {
    question: "My periods are still coming. Can this still be perimenopause?",
    answer:
      "It can. Sleep, heat, mood, focus and aches can change while the dates still look familiar, which is why it is so often brushed off as stress. The check asks about the cycle and about those other changes. It cannot tell you whether you are in perimenopause.",
  },
  {
    question: "The labs came back normal. Why do I still feel unlike myself?",
    answer:
      "A result called normal can end the visit while the nights, the heat, or the mood are still the hard part. That gap is the pain. This check cannot read a lab result. It only helps you name what changed, so the next conversation has something specific to start from.",
  },
  {
    question: "Why is this so easy to miss?",
    answer:
      "Each sign has an ordinary explanation: a busy month, a warm room, a bad week, getting older. Seen one at a time, none of them looks like a pattern. The check puts the cycle, sleep, heat, mood, focus and aches next to each other.",
  },
  {
    question: "When should I talk to a clinician?",
    answer:
      "If a change is disrupting sleep, work, or daily life, or if you want the pattern explained, a clinician is the person to ask. Heavy bleeding, fainting, chest pain, or pain that feels severe should be checked promptly. This quiz does not replace that conversation.",
  },
];

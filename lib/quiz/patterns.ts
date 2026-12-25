export type PatternId = "unsure" | "early" | "late" | "post" | "surgical" | "mixed";

export type Pattern = {
  id: PatternId;
  name: string;
  tone: "green" | "amber" | "red";
  summary: string;
  painHeadline: string;
  painPoint: string;
  notes: [string, string, string];
  trackNext: string;
  appointment: string;
  productBridge: string;
};

export const patterns: Record<PatternId, Pattern> = {
  unsure: {
    id: "unsure",
    name: "Still-regular pattern",
    tone: "green",
    summary:
      "Your answers say the cycle itself has not changed yet. Other changes can still be worth writing down, especially if sleep, mood, or focus has shifted.",
    painHeadline: "A regular cycle does not mean nothing else has changed.",
    painPoint:
      "It is easy to wait for the period to become the proof. Meanwhile the smaller shifts can sit in the background, and the next appointment still has no clear story.",
    notes: [
      "A steady cycle is useful information. It does not cancel other changes you are noticing.",
      "Write down sleep, mood, focus, and energy for a few weeks, even if the dates stay regular.",
      "If something feels new or worrying, a clinician can look at the whole picture with you.",
    ],
    trackNext: "Keep a simple note of cycle dates, sleep, and the one change you named as hardest to ignore.",
    appointment:
      "Say: my periods are still regular, and I want to talk about the other changes I have noticed. Ask what is worth tracking before the next visit.",
    productBridge:
      "The Stage Guide is the longer version of this reading: a place to map the pattern, keep the notes, and prepare the appointment.",
  },
  early: {
    id: "early",
    name: "Early-stage pattern",
    tone: "amber",
    summary:
      "Your answers point toward an early-stage pattern. Cycle length is starting to move, even if the change still feels easy to explain away.",
    painHeadline: "The first cycle changes are easy to dismiss, and hard to unsee.",
    painPoint:
      "Shorter months, longer gaps, or a rhythm that used to be predictable can leave you wondering whether you are imagining it. That unfinished question is the hard part.",
    notes: [
      "Cycle length is often the first clue people notice, and the one most often waved off.",
      "Other changes can arrive beside it: sleep, heat, mood, or focus. They do not have to wait for a missed period.",
      "This pattern is a sorting tool. It is not a diagnosis, and it does not say what treatment you need.",
    ],
    trackNext: "For the next few cycles, write the start date, how long the cycle lasted, and the change that bothered you most.",
    appointment:
      "Say: my cycles have changed from what used to be normal for me. Ask what else is worth checking, and what you should track until the next visit.",
    productBridge:
      "The Stage Guide takes this early pattern further, with a tracker and the questions to bring when a short visit is not enough.",
  },
  late: {
    id: "late",
    name: "Later-stage pattern",
    tone: "amber",
    summary:
      "Your answers point toward a later-stage pattern. Skipped periods, or a cycle you can no longer read, are the clearest clue in what you shared.",
    painHeadline: "When the cycle stops making sense, the waiting gets louder.",
    painPoint:
      "Skipped months, or a rhythm that will not settle, can leave you measuring every week and still not knowing where you are. That uncertainty is the part people say nobody prepared them for.",
    notes: [
      "A skipped period is information. It is not a verdict by itself.",
      "The 12-month mark is a common way clinicians talk about the end of periods. This quiz cannot apply that mark for you.",
      "Bring dates, bleeding changes, and the symptom that is costing you the most.",
    ],
    trackNext: "Write the date of each bleed, any skipped month, and one line on sleep or mood for that stretch.",
    appointment:
      "Say: I have skipped periods, or my cycle is no longer readable, and I want help understanding what to track next. Ask what the 12-month mark does and does not mean.",
    productBridge:
      "The Stage Guide is built for this stretch: dates, symptom notes, and a short script for a visit that keeps running out of time.",
  },
  post: {
    id: "post",
    name: "After-periods pattern",
    tone: "amber",
    summary:
      "Your answers say it has been 12 months or more since the last period. Bleeding may have stopped. Other changes can still be worth tracking.",
    painHeadline: "The periods can stop. The questions do not always stop with them.",
    painPoint:
      "Once bleeding has been gone for a long stretch, it is easy to be told the hard part is over. If sleep, mood, joints, or focus are still off, that answer can feel unfinished.",
    notes: [
      "Twelve months without a period is a marker clinicians use. This quiz cannot confirm what that marker means for you.",
      "Sleep, joints, mood, and focus can still deserve a written note and a real conversation.",
      "Any bleeding after a long gap should be checked by a clinician.",
    ],
    trackNext: "Keep a short yearly note: sleep, joints, mood, focus, and any bleeding, even spotting.",
    appointment:
      "Say: it has been 12 months or more since my last period, and these changes are still here. Ask what is worth reviewing now, and what to watch during the year.",
    productBridge:
      "The Stage Guide keeps the after-periods notes in one place, so the next visit starts from what you have already tracked.",
  },
  surgical: {
    id: "surgical",
    name: "Changed-cycle pattern",
    tone: "amber",
    summary:
      "Your answers say periods stopped or changed because of surgery, treatment, or a hormonal IUD. The usual cycle timeline may not apply.",
    painHeadline: "When the cycle was changed on purpose, generic stage advice can miss you.",
    painPoint:
      "A quiz that only reads period dates can leave you outside the story. The useful next step is still a clear note of what changed, and what you want explained.",
    notes: [
      "Surgery, treatment, and a hormonal IUD can change bleeding without following the usual stage path.",
      "Symptoms can still be real even when the calendar no longer helps.",
      "The person who knows your history is the right one to interpret it. This quiz cannot.",
    ],
    trackNext: "Write what changed the cycle, when it changed, and the symptom you most want explained.",
    appointment:
      "Say: my periods changed because of surgery, treatment, or an IUD, and I want this read in that context. Ask which symptoms are worth reviewing now.",
    productBridge:
      "The Stage Guide still helps here as a note-keeper and appointment script, with room to record why the usual timeline may not fit.",
  },
  mixed: {
    id: "mixed",
    name: "Hard-to-read pattern",
    tone: "amber",
    summary:
      "Your answers say the cycle has been all over the place. That is a real pattern of its own: the dates are not giving a clean stage clue yet.",
    painHeadline: "When the cycle will not settle, guessing the stage only adds noise.",
    painPoint:
      "An unpredictable month is tiring on its own. Trying to name the stage from memory, without dates, usually makes the worry louder.",
    notes: [
      "A cycle that is all over the place is worth writing down before anyone tries to name it.",
      "Dates, flow, and skipped weeks are more useful than a label chosen too early.",
      "Heavy bleeding, fainting, chest pain, or pain that feels severe should be checked promptly.",
    ],
    trackNext: "For the next 8 weeks, write every bleed, how heavy it felt, and the symptom that showed up with it.",
    appointment:
      "Say: my cycle has been all over the place, and I have started writing the dates down. Ask what these notes suggest, and what to track next.",
    productBridge:
      "The Stage Guide gives this hard-to-read pattern a place to collect dates, symptoms, and the questions for the visit.",
  },
};

export function isPatternId(value: unknown): value is PatternId {
  return (
    value === "unsure" ||
    value === "early" ||
    value === "late" ||
    value === "post" ||
    value === "surgical" ||
    value === "mixed"
  );
}

"use client";

import { Button } from "@/components/ui/Button";
import { ThoughtAvatar } from "@/components/quiz/ThoughtAvatar";
import { getOption, questions } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";
import type { QuizPause } from "@/lib/storage";

type PauseCardProps = {
  pause: QuizPause;
  firstName: string;
  answers: QuizAnswers;
  onContinue: () => void;
};

function answerLabel(questionId: string, answers: QuizAnswers): string {
  const option = getOption(questionId, answers[questionId] ?? "");
  return option?.label.replace(/\.$/, "") ?? "Not answered";
}

export function PauseCard({ pause, firstName, answers, onContinue }: PauseCardProps) {
  const name = firstName.trim() || "there";
  const recapIds = pause === "deeper" ? ["q1", "q4", "q5"] : ["q7", "q8", "q12"];

  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
        {pause === "deeper" ? "A short pause" : "Keep going"}
      </p>
      <h1 className="mt-3 font-serif text-[36px] leading-[1.02] text-ink md:text-[48px]">
        {pause === "deeper" ? `The cycle picture is in, ${name}.` : `${name}, the hard-to-ignore changes are next to it.`}
      </h1>
      <p className="mt-4 text-base text-muted md:text-lg">
        {pause === "deeper"
          ? "Next come the short questions about sleep, heat, mood, focus, and aches. Those answers decide what the reading asks you to track."
          : "Two short questions left. Then the free reading: the pattern, what showed up, and a note for the appointment."}
      </p>

      <div className="mt-6">
        <ThoughtAvatar
          thought={pause === "deeper" ? "I can finally see the cycle part." : "I want the reading to start with what is costing me most."}
          variant={pause === "deeper" ? 1 : 2}
        />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {recapIds.map((id) => {
          const question = questions.find((item) => item.id === id);
          return (
            <article key={id} className="rounded-[22px] bg-panel p-4">
              <p className="text-sm text-muted">{question?.prompt}</p>
              <p className="mt-2 font-serif text-2xl leading-tight text-coral">{answerLabel(id, answers)}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-6 rounded-card bg-blush p-4 text-base text-ink">
        Your answers stay private. Nothing here is a diagnosis. The reading names the pattern, what to track, and a note for the appointment.
      </div>

      <div className="mt-6">
        <Button type="button" className="w-full" onClick={onContinue}>
          Continue
        </Button>
      </div>
    </section>
  );
}

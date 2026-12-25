"use client";

import { PauseStories } from "@/components/quiz/PauseStories";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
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
  const recapIds = pause === "deeper" ? ["q1", "q2"] : ["q3", "q4"];

  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
        {pause === "deeper" ? "A short pause" : "Keep going"}
      </p>
      <h1 className="mt-3 font-serif text-[36px] leading-[1.02] text-ink md:text-[48px]">
        {pause === "deeper" ? `Let’s go a little deeper, ${name}.` : `${name}, the pattern is starting to show.`}
      </h1>
      <p className="mt-4 text-base text-muted md:text-lg">
        {pause === "deeper"
          ? "The cycle answer is the main clue. The next questions are about what has been hardest to ignore, and how care has felt."
          : "You are past the halfway point. The last questions are about the appointment, and what you want made clearer first."}
      </p>

      <div className="mt-6 flex items-center gap-3 rounded-card bg-panel p-4">
        <SafeImage
          src="/images/avatar-guide-placeholder.png"
          alt=""
          width={512}
          height={512}
          className="h-14 w-14 rounded-full object-cover"
        />
        <p className="text-base text-ink">
          {pause === "deeper"
            ? "I have the first clues. The useful part is what comes next."
            : "Almost there. One more stretch, then the reading is built from these answers."}
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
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

      <PauseStories />

      <div className="mt-6">
        <Button type="button" className="w-full" onClick={onContinue}>
          Continue
        </Button>
      </div>
    </section>
  );
}

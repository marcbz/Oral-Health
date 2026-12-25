"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getOption, questions } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";
import type { QuizPause } from "@/lib/storage";

type PauseCardProps = {
  pause: QuizPause;
  firstName: string;
  answers: QuizAnswers;
  onContinue: () => void;
};

const scenes: Record<QuizPause, { image: string; alt: string; thought: string; recapIds: string[] }> = {
  deeper: {
    image: "/images/scene-calendar.webp",
    alt: "Woman in a terracotta sweater writing in a notebook at a sunny kitchen table",
    thought: "I can finally see the cycle part.",
    recapIds: ["q1", "q4", "q5"],
  },
  recap: {
    image: "/images/scene-waiting-room.webp",
    alt: "Woman with a notebook on her lap, deciding what to ask",
    thought: "I want the reading to start with what is costing me most.",
    recapIds: ["q7", "q8", "q12"],
  },
};

export function PauseCard({ pause, firstName, answers, onContinue }: PauseCardProps) {
  const name = firstName.trim() || "there";
  const scene = scenes[pause];
  const recap = scene.recapIds.flatMap((id) => {
    const label = getOption(id, answers[id] ?? "")?.label;
    const prompt = questions.find((item) => item.id === id)?.prompt;
    return label && prompt ? [{ id, prompt, label }] : [];
  });

  return (
    <section className="md:grid md:grid-cols-2 md:items-center md:gap-12">
      <div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] md:aspect-[4/5]">
          <Image
            src={scene.image}
            alt={scene.alt}
            fill
            sizes="(max-width: 768px) 100vw, 440px"
            className="object-cover object-[62%_20%]"
          />
        </div>
        <p className="relative z-10 mx-auto -mt-8 w-[88%] rounded-[20px] bg-white px-5 py-3.5 text-center shadow-card">
          <span className="block text-[13px] font-medium text-coral">A thought that shows up</span>
          <span className="mt-0.5 block font-serif text-lg leading-snug text-ink">{scene.thought}</span>
        </p>
      </div>

      <div className="mt-7 md:mt-0">
        <h1 className="display text-[31px] md:text-[42px]">
          {pause === "deeper" ? `The cycle picture is in, ${name}.` : `${name}, the hard-to-ignore changes are next to it.`}
        </h1>
        <p className="mt-3 text-base text-muted">
          {pause === "deeper"
            ? "Next come the questions about sleep, heat, mood, focus, and aches. Those answers decide what the reading asks you to track."
            : "Two questions left. Then the free reading: the pattern, what showed up, and a note for the appointment."}
        </p>

        <ul className="mt-5 divide-y divide-line border-y border-line">
          {recap.map((item) => (
            <li key={item.id} className="flex gap-3 py-3.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-plum text-white">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              <span>
                <span className="block text-sm text-muted">{item.prompt}</span>
                <span className="mt-0.5 block text-base leading-snug text-ink">{item.label}</span>
              </span>
            </li>
          ))}
        </ul>

        <Button type="button" arrow className="mt-6 w-full" onClick={onContinue}>
          Continue
        </Button>
        <p className="mt-4 text-center text-[15px] text-muted">Your answers stay private. Nothing here is a diagnosis.</p>
      </div>
    </section>
  );
}

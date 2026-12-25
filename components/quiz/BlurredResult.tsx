"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type BlurredResultProps = {
  firstName: string;
  changeCount: number;
  onUnlock: () => void;
};

export function BlurredResult({ firstName, changeCount, onUnlock }: BlurredResultProps) {
  const inside = [
    "The stage pattern your cycle answers point to",
    changeCount > 0
      ? `The ${changeCount === 1 ? "change" : `${changeCount} changes`} you named beside it`
      : "What stood out, and what did not",
    "A chart of sleep, heat, mood, focus, and aches, beside the cycle answers",
    "What to track next, and a note for the appointment",
  ];

  return (
    <section className="md:grid md:grid-cols-2 md:items-center md:gap-14">
      <div className="text-center md:text-left">
        <h1 className="display text-[34px] md:text-[46px]">
          {firstName ? `${firstName}, your stage is ready to open.` : "Your stage is ready to open."}
        </h1>
        <p className="mt-3 text-base text-muted">
          Enter your name and email to see the stage, what showed up, and the note for the appointment.
        </p>
        <ul className="mt-6 hidden space-y-3 md:block">
          {inside.map((item) => (
            <li key={item} className="flex gap-3 text-base text-ink">
              <Icon name="check" className="mt-0.5 h-5 w-5 text-coral" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-[28px] border border-line bg-white shadow-card md:mt-0">
        <div aria-hidden="true" className="select-none blur-[7px]">
          <div className="relative h-40 bg-petal">
            <Image src="/images/scene-calendar.webp" alt="" fill sizes="440px" className="object-cover object-[60%_25%]" />
          </div>
          <div className="space-y-3 p-5">
            <p className="font-serif text-3xl text-ink">Your stage pattern is ready</p>
            <p className="text-base text-ink">
              Your answers point to a stage pattern, with the changes that showed up beside it.
            </p>
            <p className="rounded-2xl bg-lilac px-4 py-3 text-ink">Sleep showed up in the answers.</p>
            <p className="rounded-2xl bg-sage px-4 py-3 text-ink">A note for the appointment is ready.</p>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-paper/20 via-paper/55 to-paper/90 p-6">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-plum shadow-card">
            <Icon name="lock" className="h-7 w-7" />
          </span>
          <Button type="button" arrow className="cta-breathe mt-6 w-full max-w-sm" onClick={onUnlock}>
            See my results
          </Button>
          <p className="mt-3 text-[15px] font-medium text-ink">Free, and yours to keep</p>
        </div>
      </div>

      <ul className="mt-6 space-y-3 md:hidden">
        {inside.map((item) => (
          <li key={item} className="flex gap-3 text-base text-ink">
            <Icon name="check" className="mt-0.5 h-5 w-5 text-coral" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/Button";

type BlurredResultProps = {
  firstName: string;
  onUnlock: () => void;
};

export function BlurredResult({ firstName, onUnlock }: BlurredResultProps) {
  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">Your reading is ready</p>
      <h1 className="mt-3 font-serif text-[36px] leading-[1.02] text-ink md:text-[48px]">
        {firstName ? `${firstName}, your stage is ready to open.` : "Your stage is ready to open."}
      </h1>
      <p className="mt-3 text-base text-muted md:text-lg">
        Enter your name and email to see the stage, what showed up, and the note for the appointment.
      </p>

      <div className="relative mt-6 overflow-hidden rounded-card bg-panel p-5 shadow-card">
        <div aria-hidden="true" className="select-none blur-[5px]">
          <p className="text-sm font-semibold uppercase tracking-wide text-coral">Your stage reading</p>
          <p className="mt-2 font-serif text-3xl text-ink">Your stage pattern is ready</p>
          <p className="mt-2 font-serif text-2xl text-coral">Stage pattern</p>
          <p className="mt-3 text-base text-ink">
            Your answers point to a stage pattern, with the changes that showed up beside it.
          </p>
          <div className="mt-4 space-y-3 pb-16">
            <p className="rounded-2xl bg-paper px-4 py-3 text-ink">Sleep showed up in the answers.</p>
            <p className="rounded-2xl bg-paper px-4 py-3 text-ink">A note for the appointment is ready.</p>
            <p className="rounded-2xl bg-paper px-4 py-3 text-ink">What to track next is written out.</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-night/20 to-night/70" />
        <div className="absolute inset-x-4 bottom-4">
          <Button type="button" className="cta-breathe w-full" onClick={onUnlock}>
            See my results
          </Button>
        </div>
      </div>
    </section>
  );
}

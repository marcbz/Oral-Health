"use client";

import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { patterns, type PatternId } from "@/lib/quiz/patterns";

type TeaserResultProps = {
  pattern: PatternId;
  score: number;
  firstName?: string;
  onUnlock: () => void;
};

const lockedItems = [
  "Your 3 likely contributors",
  "Your 7-day action plan",
  "The next step that fits your pattern",
];

export function TeaserResult({ pattern, score, firstName, onUnlock }: TeaserResultProps) {
  const details = patterns[pattern];

  return (
    <section className="rounded-card bg-white p-5 shadow-card md:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-coral">Your result preview</p>
      <h1 className="mt-2 font-serif text-[32px] leading-tight text-ink md:text-[44px]">
        {firstName ? `${firstName}, ${details.painHeadline.charAt(0).toLowerCase()}${details.painHeadline.slice(1)}` : details.painHeadline}
      </h1>
      <p className="mt-3 text-base text-ink md:text-lg">{details.painPoint}</p>
      <div className="mt-6 flex flex-col gap-2 rounded-2xl bg-paper p-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-muted">Pattern</p>
          <p className="font-serif text-2xl text-ink md:text-3xl">{details.name}</p>
        </div>
        <div>
          <p className="text-sm text-muted">Concern score</p>
          <p className="font-serif text-4xl text-coral" aria-label={`Concern score ${score} out of 100`}>
            {score}
            <span className="text-2xl text-muted">/100</span>
          </p>
        </div>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-[24px]">
        <SafeImage
          src="/images/result-teaser-placeholder.jpg"
          alt="Sample oral health quiz result preview"
          width={1400}
          height={900}
          className="h-auto w-full scale-105 blur-md"
          sizes="(max-width: 760px) 100vw, 760px"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-ink/35 px-6 text-center">
          <p className="rounded-full bg-white px-5 py-3 text-base font-semibold text-coral shadow-soft">
            {firstName ? `${firstName}, your full result is ready.` : "Your full result is ready."}
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {lockedItems.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
            <span aria-hidden="true" className="text-coral">
              🔒
            </span>
            <span className="select-none blur-md" aria-hidden="true">{item}</span>
            <span className="sr-only">{item}, locked until you enter your email</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-base text-ink md:text-lg">
        The locked part names the likely contributors and the next step that fits this pattern. Unlock it when you are ready.
      </p>
      <div className="mt-5">
        <Button type="button" className="w-full md:w-auto" onClick={onUnlock}>
          Unlock my full result
        </Button>
      </div>
    </section>
  );
}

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
  "Why this keeps coming back",
  "Your 3 likely contributors",
  "The next step that fits this pattern",
];

export function TeaserResult({ pattern, score, firstName, onUnlock }: TeaserResultProps) {
  const details = patterns[pattern];
  const name = firstName?.trim();

  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">Your reading is ready</p>
      <h1 className="mt-3 font-serif text-[36px] leading-[1.02] text-ink md:text-[48px]">
        {name ? `${name}, the pattern has a name. The reason is still locked.` : "The pattern has a name. The reason is still locked."}
      </h1>
      <p className="mt-4 text-base text-ink md:text-lg">{details.painHeadline}</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[22px] bg-panel p-4">
          <p className="text-sm text-muted">Pattern</p>
          <p className="mt-1 font-serif text-3xl text-coral">{details.name}</p>
        </div>
        <div className="rounded-[22px] bg-panel p-4">
          <p className="text-sm text-muted">Concern score</p>
          <p className="mt-1 font-serif text-4xl text-ink" aria-label={`Concern score ${score} out of 100`}>
            {score}
            <span className="text-2xl text-muted">/100</span>
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted">This concern score is based on your answers. The scale on this check starts at 47.</p>

      <div className="relative mt-6 overflow-hidden rounded-[24px]">
        <SafeImage
          src="/images/result-teaser-placeholder.jpg"
          alt="Locked preview of the full oral health reading"
          width={1400}
          height={900}
          className="h-auto w-full scale-105 blur-md"
          sizes="(max-width: 760px) 100vw, 760px"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-night/55 px-6 text-center">
          <p className="rounded-full bg-panel px-5 py-3 text-base font-semibold text-coral shadow-soft">
            The full answer is behind this preview.
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {lockedItems.map((item) => (
          <li key={item} className="flex items-center gap-3 rounded-2xl bg-panel px-4 py-3">
            <span aria-hidden="true" className="text-coral">
              ●
            </span>
            <span className="select-none blur-md" aria-hidden="true">
              {item}
            </span>
            <span className="sr-only">{item}, locked until you enter your name and email</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-base text-ink md:text-lg">
        The unlocked reading explains why this pattern fits, what is likely feeding it, and the next step. Enter the name and email you actually use to open it.
      </p>
      <div className="mt-5">
        <Button type="button" className="w-full" onClick={onUnlock}>
          Open my full reading
        </Button>
      </div>
    </section>
  );
}

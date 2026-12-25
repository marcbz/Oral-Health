"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { featuredSigns, moreSigns, signs, type Sign } from "@/lib/landing";

type SignsExplorerProps = {
  marked: string[];
  onToggle: (id: string) => void;
  onStart: () => void;
};

function SignCard({
  sign,
  index,
  active,
  onToggle,
}: {
  sign: Sign;
  index: number;
  active: boolean;
  onToggle: (id: string) => void;
}) {
  const dark = index % 2 === 1;
  return (
    <li className="sign-in relative" style={{ animationDelay: `${index * 70}ms` }}>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => onToggle(sign.character.id)}
        className={`relative flex min-h-[108px] w-full items-center rounded-[22px] py-3.5 pl-[78px] pr-3 text-left shadow-[0_14px_32px_rgba(47,24,48,0.22)] transition duration-300 active:scale-[0.99] min-[360px]:py-4 min-[360px]:pl-[92px] min-[360px]:pr-4 md:min-h-[124px] md:rounded-[26px] md:py-5 md:pl-[118px] md:pr-6 ${
          dark ? "bg-plum-deep" : "bg-plum"
        } ${active ? "ring-2 ring-coral-bright ring-offset-2 ring-offset-paper" : ""}`}
      >
        <span
          className={`absolute left-[-8px] top-1/2 h-[70px] w-[70px] -translate-y-1/2 overflow-hidden rounded-full border-[4px] bg-petal shadow-[0_8px_18px_rgba(47,24,48,0.28)] min-[360px]:left-[-10px] min-[360px]:h-[84px] min-[360px]:w-[84px] min-[360px]:border-[5px] md:left-[-14px] md:h-[104px] md:w-[104px] md:border-[6px] ${
            active ? "border-coral-bright" : "border-white"
          }`}
        >
          <Image
            src={sign.character.face}
            alt={sign.character.alt}
            fill
            sizes="104px"
            className="object-cover object-[50%_28%]"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-bold uppercase leading-tight tracking-[0.03em] text-white min-[360px]:text-[15px] md:text-[18px]">
            {sign.title}
          </span>
          <span className="mt-1 block text-[12px] leading-snug text-white/85 min-[360px]:mt-1.5 min-[360px]:text-[13px] md:text-[15px]">
            {sign.body}
          </span>
          <span className="mt-1 block text-[12px] leading-snug text-coral-soft min-[360px]:text-[13px] md:text-[14px]">
            Mistaken for {sign.mistakenFor}
          </span>
        </span>
        <span
          className={`ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition duration-300 min-[360px]:ml-3 min-[360px]:h-8 min-[360px]:w-8 ${
            active ? "bg-coral-bright text-white" : "bg-white/15 text-white"
          }`}
        >
          <Icon key={String(active)} name={active ? "check" : "plus"} className="pop-in h-4 w-4" />
        </span>
      </button>
    </li>
  );
}

export function SignsExplorer({ marked, onToggle, onStart }: SignsExplorerProps) {
  const count = marked.length;
  const [showMore, setShowMore] = useState(false);
  const visible = showMore ? [...featuredSigns, ...moreSigns] : featuredSigns;

  return (
    <section id="signs" className="overflow-x-clip py-16 md:py-24">
      <Reveal className="shell">
        <h2 className="h-section max-w-2xl">The 7 signs, and what they get mistaken for</h2>
        <p className="mt-4 max-w-xl text-muted">
          Four of the hardest ones to live with. Tap the ones that feel familiar.
        </p>
      </Reveal>

      <Reveal className="shell mt-8 md:mt-10" delay={80}>
        <ul className="mx-auto flex max-w-[640px] flex-col gap-3">
          {visible.map((sign, index) => (
            <SignCard
              key={sign.character.id}
              sign={sign}
              index={index}
              active={marked.includes(sign.character.id)}
              onToggle={onToggle}
            />
          ))}
        </ul>

        {moreSigns.length > 0 ? (
          <div className="mx-auto mt-5 flex max-w-[640px] items-center gap-3">
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
            <button
              type="button"
              className="shrink-0 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-plum shadow-soft"
              aria-expanded={showMore}
              onClick={() => setShowMore((open) => !open)}
            >
              {showMore ? "Show the top 4" : `See ${moreSigns.length} more signs`}
            </button>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
        ) : null}

        <div className="mx-auto mt-6 max-w-[640px] rounded-[22px] bg-plum p-6 text-white md:rounded-[26px] md:p-7">
          <p className="font-serif text-[48px] leading-none tabular-nums md:text-[56px]">
            {count}
            <span className="text-[24px] text-white/60"> of {signs.length}</span>
          </p>
          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {signs.map((sign, index) => (
              <span
                key={sign.title}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  index < count ? "bg-coral-bright" : "bg-white/20"
                }`}
              />
            ))}
          </div>
          <p className="mt-5 text-base text-white/85" aria-live="polite">
            {count === 0
              ? "Not sure yet? The check describes each one, so you only choose what happened."
              : count === 1
                ? "One feels familiar. See how it fits with everything else."
                : `${count} feel familiar. See what they look like as one pattern.`}
          </p>
          <Button type="button" variant="light" arrow className="cta-breathe mt-6 w-full" onClick={onStart}>
            Take the check
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

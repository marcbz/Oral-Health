"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type AnalyzingReadingProps = {
  firstName: string;
  onDone: () => void;
};

const steps = [
  "Reading the answers you gave",
  "Sorting habit clues from gum clues",
  "Locking the full reading until you ask for it",
];

export function AnalyzingReading({ firstName, onDone }: AnalyzingReadingProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setTimeout(onDone, 400);
      return () => window.clearTimeout(timer);
    }

    const timers = steps.map((_, index) =>
      window.setTimeout(() => setActive(index), index * 700),
    );
    const done = window.setTimeout(onDone, steps.length * 700 + 500);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(done);
    };
  }, [onDone, reduceMotion]);

  return (
    <section className="py-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">Your reading</p>
      <h1 className="mt-3 font-serif text-[36px] leading-[1.05] text-ink md:text-[48px]">
        {firstName ? `${firstName}, your answers are being read.` : "Your answers are being read."}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-muted md:text-lg">
        This takes a moment. The preview comes next. The full explanation stays locked until you choose to open it.
      </p>
      <div className="mx-auto mt-10 max-w-md space-y-5 text-left">
        {steps.map((step, index) => {
          const done = index <= active;
          return (
            <div key={step}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-base text-ink">{step}</p>
                <span className="text-sm text-coral">{done ? "Done" : "…"}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-panel">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F0C27A] to-[#E0A45A] transition-[width] duration-500"
                  style={{ width: done ? "100%" : "18%" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type AnalyzingReadingProps = {
  firstName: string;
  onDone: () => void;
};

const steps = [
  "Reading the lines you chose",
  "Naming the cycle pattern",
  "Preparing the stage and the notes that go with it",
];

const ANALYZE_MS = 3600;

export function AnalyzingReading({ firstName, onDone }: AnalyzingReadingProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const stepMs = ANALYZE_MS / steps.length;
    const timers = steps.map((_, index) =>
      window.setTimeout(() => setActive(index), reduceMotion ? 0 : index * stepMs),
    );
    const done = window.setTimeout(onDone, ANALYZE_MS);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(done);
    };
  }, [onDone, reduceMotion]);

  return (
    <section className="py-6 text-center">
      <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center">
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-coral/40"
          animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.45, 1, 0.45] }}
          transition={reduceMotion ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="h-3 w-3 rounded-full bg-coral" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">Naming what changed</p>
      <h1 className="mt-3 font-serif text-[36px] leading-[1.05] text-ink md:text-[48px]">
        {firstName ? `${firstName}, your stage is being named.` : "Your stage is being named."}
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-muted md:text-lg">
        This takes a few seconds. The lines you chose are being read, then the stage and its notes are named.
      </p>
      <div className="mx-auto mt-10 max-w-md space-y-5 text-left">
        {steps.map((step, index) => {
          const done = index <= active;
          const current = index === active + 1;
          return (
            <div key={step}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-base text-ink">{step}</p>
                <span className="text-sm text-coral">{done ? "Named" : current ? "…" : ""}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-panel">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F0B39A] to-[#E8896A] transition-[width] duration-500"
                  style={{ width: done ? "100%" : current ? "42%" : "8%" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

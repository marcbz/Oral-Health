"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { characterForQuestion, characters } from "@/lib/characters";
import { getOption, questions } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";

type AnalyzingReadingProps = {
  firstName: string;
  answers: QuizAnswers;
  onDone: () => void;
};

const steps = [
  "Reading the lines you chose",
  "Naming the cycle pattern",
  "Preparing the stage and the notes that go with it",
];

const ANALYZE_MS = 3600;
const LINES_SHOWN = 6;
const RING = 2 * Math.PI * 74;

export function AnalyzingReading({ firstName, answers, onDone }: AnalyzingReadingProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(-1);
  const [line, setLine] = useState(0);

  const lines = useMemo(() => {
    const chosen = questions.flatMap((question) => {
      const label = getOption(question.id, answers[question.id] ?? "")?.label;
      return label ? [{ id: question.id, label, character: characterForQuestion(question.id) }] : [];
    });
    return chosen.filter((_, index) => index % 2 === 0).slice(0, LINES_SHOWN);
  }, [answers]);

  useEffect(() => {
    const stepMs = ANALYZE_MS / steps.length;
    const timers = steps.map((_, index) =>
      window.setTimeout(() => setActive(index), reduceMotion ? 0 : (index + 0.8) * stepMs),
    );
    const done = window.setTimeout(onDone, ANALYZE_MS);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(done);
    };
  }, [onDone, reduceMotion]);

  useEffect(() => {
    if (reduceMotion || lines.length < 2) return;
    const timer = window.setInterval(
      () => setLine((current) => Math.min(current + 1, lines.length - 1)),
      ANALYZE_MS / lines.length,
    );
    return () => window.clearInterval(timer);
  }, [lines.length, reduceMotion]);

  const current = lines[line];
  const face = current?.character ?? characters.dates;

  return (
    <section className="mx-auto max-w-lg py-4 text-center md:py-8">
      <div className="relative mx-auto h-[172px] w-[172px]">
        <svg viewBox="0 0 160 160" aria-hidden="true" className="absolute inset-0 -rotate-90">
          <circle cx="80" cy="80" r="74" fill="none" stroke="#EBDDE7" strokeWidth="5" />
          <motion.circle
            cx="80"
            cy="80"
            r="74"
            fill="none"
            stroke="#E8765A"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={RING}
            initial={{ strokeDashoffset: reduceMotion ? 0 : RING }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: reduceMotion ? 0 : ANALYZE_MS / 1000, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute inset-[15px] overflow-hidden rounded-full bg-petal">
          <AnimatePresence initial={false}>
            <motion.div
              key={face.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Image src={face.face} alt="" width={144} height={144} className="h-full w-full object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <h1 className="display mt-7 text-[32px] md:text-[42px]">
        {firstName ? `${firstName}, your stage is being named.` : "Your stage is being named."}
      </h1>

      <div className="mt-4 flex min-h-[64px] items-center justify-center" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          {current ? (
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.14 }}
              className="font-serif text-lg leading-snug text-muted"
            >
              “{current.label}”
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      <ul className="mx-auto mt-5 max-w-md space-y-1 text-left">
        {steps.map((step, index) => {
          const done = index <= active;
          const working = index === active + 1;
          return (
            <li
              key={step}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base transition duration-300 ${
                working ? "bg-petal text-ink" : done ? "text-ink" : "text-muted/80"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                  done ? "bg-plum text-white" : "border-2 border-mauve"
                }`}
              >
                {done ? <Icon name="check" className="pop-in h-4 w-4" /> : null}
              </span>
              {step}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

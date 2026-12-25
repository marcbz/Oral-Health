"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { characterForQuestion, characters } from "@/lib/characters";
import { analyzingSteps, symptomAreas } from "@/lib/quiz/insights";
import { getOption, questions } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";

type AnalyzingReadingProps = {
  firstName: string;
  answers: QuizAnswers;
  onDone: () => void;
};

const ANALYZE_MS = 5000;
const LINES_SHOWN = 6;
const RING = 2 * Math.PI * 74;

export function AnalyzingReading({ firstName, answers, onDone }: AnalyzingReadingProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(-1);
  const [line, setLine] = useState(0);
  const [filled, setFilled] = useState(0);
  const steps = useMemo(() => analyzingSteps(answers, firstName), [answers, firstName]);
  const areas = useMemo(() => symptomAreas(answers), [answers]);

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
      window.setTimeout(() => setActive(index), reduceMotion ? 0 : index * stepMs),
    );
    const fill = window.setInterval(() => {
      setFilled((value) => Math.min(areas.length, value + 1));
    }, ANALYZE_MS / (areas.length + 1));
    const done = window.setTimeout(onDone, ANALYZE_MS);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearInterval(fill);
      window.clearTimeout(done);
    };
  }, [areas.length, onDone, reduceMotion, steps]);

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
    <section className="mx-auto max-w-lg py-2 text-center md:py-6">
      <div className="relative mx-auto h-[148px] w-[148px]">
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

      <h1 className="display mt-6 text-[30px] md:text-[40px]">
        {firstName ? `${firstName}, your answers are being read.` : "Your answers are being read."}
      </h1>

      <div className="mt-3 flex min-h-[52px] items-center justify-center" aria-hidden="true">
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

      <ul className="mx-auto mt-4 max-w-md space-y-1 text-left" aria-live="polite">
        {steps.map((step, index) => {
          const done = index < active;
          const working = index === active;
          return (
            <li
              key={step}
              className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-[15px] transition duration-300 ${
                working ? "bg-petal text-ink" : done ? "text-ink" : "text-muted/80"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                  done ? "bg-plum text-white" : working ? "border-2 border-coral" : "border-2 border-mauve"
                }`}
              >
                {done ? <Icon name="check" className="pop-in h-4 w-4" /> : null}
              </span>
              {step}
            </li>
          );
        })}
      </ul>

      <div className="mx-auto mt-5 max-w-md rounded-[22px] border border-line bg-white p-4 text-left shadow-soft">
        <p className="text-[13px] font-medium text-muted">Reading the areas in your answers</p>
        <ul className="mt-3 space-y-2.5">
          {areas.map((area, index) => {
            const ready = index < filled;
            const width = ready ? "100%" : "8%";
            return (
              <li key={area.id} className="grid grid-cols-[64px_1fr] items-center gap-3">
                <span className="text-[13px] text-ink">{area.label}</span>
                <span className="h-2 overflow-hidden rounded-full bg-plum/10">
                  <span
                    className="block h-full rounded-full bg-coral-bright transition-[width] duration-500"
                    style={{ width }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

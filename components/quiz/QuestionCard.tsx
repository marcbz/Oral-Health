"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Question } from "@/lib/quiz/questions";

type QuestionCardProps = {
  question: Question;
  selectedId?: string;
  onSelect: (optionId: string) => void;
};

export function QuestionCard({ question, selectedId, onSelect }: QuestionCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <fieldset>
      <legend className="sr-only">{question.prompt}</legend>
      <h1 id="question-title" tabIndex={-1} className="font-serif text-[34px] leading-[1.05] text-ink outline-none md:text-[46px]">
        {question.prompt}
      </h1>
      {question.helper ? <p className="mt-3 text-base text-muted md:text-lg">{question.helper}</p> : null}
      <div className="mt-6 grid gap-3" role="radiogroup" aria-labelledby="question-title">
        {question.options.map((option, index) => {
          const selected = selectedId === option.id;
          return (
            <motion.label
              key={option.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? undefined : { duration: 0.28, delay: index * 0.06, ease: "easeOut" }}
              className={`flex min-h-16 w-full cursor-pointer items-start gap-3 rounded-[22px] border px-4 py-4 text-left text-base font-medium leading-snug transition duration-200 focus-within:ring-2 focus-within:ring-coral focus-within:ring-offset-2 focus-within:ring-offset-paper md:text-lg ${
                selected
                  ? "translate-x-1 border-coral bg-blush text-ink shadow-soft"
                  : "border-coral/10 bg-panel text-ink hover:border-coral/40 hover:bg-blush/40"
              }`}
              onClick={() => onSelect(option.id)}
            >
              <input
                type="radio"
                className="sr-only"
                name={question.id}
                value={option.id}
                checked={selected}
                onChange={() => onSelect(option.id)}
              />
              <span
                aria-hidden="true"
                className={`mt-1 h-3 w-3 shrink-0 rounded-full ${selected ? "bg-coral" : "bg-coral/35"}`}
              />
              <span>{option.label}</span>
            </motion.label>
          );
        })}
      </div>
    </fieldset>
  );
}

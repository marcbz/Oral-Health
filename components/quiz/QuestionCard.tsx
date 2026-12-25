"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { highlightDelayMs, type Question } from "@/lib/quiz/questions";

type QuestionCardProps = {
  question: Question;
  selectedId?: string;
  onSelect: (optionId: string) => void;
};

export function QuestionCard({ question, selectedId, onSelect }: QuestionCardProps) {
  const reduceMotion = useReducedMotion();
  const [justPicked, setJustPicked] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const highlightDelay = highlightDelayMs(question.prompt);

  // Each question mounts after the previous one has left, so focus is moved here, not on a timer.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    setHighlighted(false);
    const timer = window.setTimeout(() => setHighlighted(true), highlightDelay);
    return () => window.clearTimeout(timer);
  }, [highlightDelay, question.id]);

  const pick = (optionId: string) => {
    setJustPicked(true);
    onSelect(optionId);
  };

  return (
    <fieldset>
      <legend className="sr-only">{question.prompt}</legend>
      <h1 ref={titleRef} id="question-title" tabIndex={-1} className="display text-[29px] outline-none md:text-[40px]">
        {question.prompt}
      </h1>
      {question.helper ? (
        <p className="mt-3 text-[16px] leading-relaxed text-ink">
          <span className={highlighted ? "question-mark" : undefined}>{question.helper}</span>
        </p>
      ) : null}
      <div className="mt-6 grid gap-3" role="radiogroup" aria-labelledby="question-title">
        {question.options.map((option, index) => {
          const selected = selectedId === option.id;
          return (
            <motion.label
              key={option.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: justPicked && !selected ? 0.45 : 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.26, delay: justPicked ? 0 : 0.08 + index * 0.06, ease: "easeOut" }}
              className={`group flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 rounded-[20px] border px-5 py-4 text-left text-[17px] leading-snug text-ink transition-[background-color,border-color,box-shadow] duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-paper ${
                selected
                  ? "border-plum bg-petal shadow-soft"
                  : "border-line bg-white shadow-soft hover:border-plum-soft hover:shadow-card active:border-plum active:bg-petal"
              }`}
              onClick={() => pick(option.id)}
            >
              <input
                type="radio"
                className="sr-only"
                name={question.id}
                value={option.id}
                checked={selected}
                onChange={() => pick(option.id)}
              />
              <span>{option.label}</span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                  selected ? "border-plum bg-plum text-white" : "border-plum/25 bg-paper group-hover:border-plum"
                }`}
              >
                {selected ? <Icon name="check" className="pop-in h-4 w-4" /> : null}
              </span>
            </motion.label>
          );
        })}
      </div>
    </fieldset>
  );
}

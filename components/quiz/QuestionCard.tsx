"use client";

import type { Question } from "@/lib/quiz/questions";

type QuestionCardProps = {
  question: Question;
  selectedId?: string;
  onSelect: (optionId: string) => void;
};

export function QuestionCard({ question, selectedId, onSelect }: QuestionCardProps) {
  const compact = question.options.length <= 3;

  return (
    <fieldset>
      <legend className="sr-only">{question.prompt}</legend>
      <h1 id="question-title" tabIndex={-1} className="font-serif text-[36px] leading-[1.02] text-ink outline-none md:text-[48px]">
        {question.prompt}
      </h1>
      {question.helper ? <p className="mt-3 text-base text-muted md:text-lg">{question.helper}</p> : null}
      <div
        className={`mt-6 grid gap-3 ${compact && question.options.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}
        role="radiogroup"
        aria-labelledby="question-title"
      >
        {question.options.map((option) => {
          const selected = selectedId === option.id;
          return (
            <label
              key={option.id}
              className={`flex min-h-16 w-full cursor-pointer items-center justify-center rounded-[22px] border px-4 py-3 text-center text-lg font-semibold transition focus-within:ring-2 focus-within:ring-coral focus-within:ring-offset-2 focus-within:ring-offset-paper ${
                selected
                  ? "border-coral bg-blush text-ink shadow-soft"
                  : "border-coral/10 bg-panel text-ink hover:border-coral/40"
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
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

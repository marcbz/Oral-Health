"use client";

import type { Question } from "@/lib/quiz/questions";

type QuestionCardProps = {
  question: Question;
  selectedId?: string;
  leadIn?: string;
  onSelect: (optionId: string) => void;
};

export function QuestionCard({ question, selectedId, leadIn, onSelect }: QuestionCardProps) {
  return (
    <fieldset className="rounded-card bg-white p-5 shadow-card md:p-8">
      <legend className="sr-only">{question.prompt}</legend>
      {leadIn ? <p className="mb-3 text-base font-medium text-coral">{leadIn}</p> : null}
      <h1 id="question-title" tabIndex={-1} className="font-serif text-[32px] leading-tight text-ink outline-none md:text-[40px]">
        {question.prompt}
      </h1>
      {question.helper ? <p className="mt-3 text-base text-muted md:text-lg">{question.helper}</p> : null}
      <div className="mt-6 flex flex-col gap-3" role="radiogroup" aria-labelledby="question-title">
        {question.options.map((option) => {
          const selected = selectedId === option.id;
          return (
            <label
              key={option.id}
              className={`flex min-h-14 w-full cursor-pointer items-center rounded-2xl border px-4 py-3 text-left text-base font-medium transition focus-within:ring-2 focus-within:ring-coral focus-within:ring-offset-2 md:text-lg ${
                selected
                  ? "border-coral bg-blush text-coral shadow-soft"
                  : "border-transparent bg-paper text-ink hover:border-coral/30 hover:bg-white"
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

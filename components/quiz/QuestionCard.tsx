"use client";

import type { Question } from "@/lib/quiz/questions";

type QuestionCardProps = {
  question: Question;
  selectedId?: string;
  leadIn?: string;
  onSelect: (optionId: string) => void;
};

const marks = ["A", "B", "C", "D"];

export function QuestionCard({ question, selectedId, leadIn, onSelect }: QuestionCardProps) {
  return (
    <fieldset>
      <legend className="sr-only">{question.prompt}</legend>
      {leadIn ? <p className="mb-3 text-base font-medium text-coral">{leadIn}</p> : null}
      <h1 id="question-title" tabIndex={-1} className="font-serif text-[34px] leading-[1.05] text-ink outline-none md:text-[46px]">
        {question.prompt}
      </h1>
      {question.helper ? <p className="mt-3 text-base text-muted md:text-lg">{question.helper}</p> : null}
      <div className="mt-6 flex flex-col gap-3" role="radiogroup" aria-labelledby="question-title">
        {question.options.map((option, index) => {
          const selected = selectedId === option.id;
          return (
            <label
              key={option.id}
              className={`flex min-h-16 w-full cursor-pointer items-center gap-4 rounded-[22px] border px-4 py-3 text-left text-base font-medium transition focus-within:ring-2 focus-within:ring-coral focus-within:ring-offset-2 focus-within:ring-offset-paper md:text-lg ${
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
              <span
                aria-hidden="true"
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  selected ? "bg-coral text-[#2A160C]" : "bg-blush text-coral"
                }`}
              >
                {marks[index] ?? index + 1}
              </span>
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

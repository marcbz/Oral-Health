"use client";

import { FormEvent, useState } from "react";
import { ThoughtAvatar } from "@/components/quiz/ThoughtAvatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { characters } from "@/lib/characters";

type NameStepProps = {
  initialName?: string;
  onContinue: (firstName: string) => void;
};

export function NameStep({ initialName = "", onContinue }: NameStepProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | null>(null);
  const greeting = name.trim();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = name.trim().replace(/\s+/g, " ");
    if (cleaned.length < 2) {
      setError("Enter your first name so the check can stay personal.");
      return;
    }
    if (cleaned.length > 40) {
      setError("Use a shorter first name.");
      return;
    }
    onContinue(cleaned);
  };

  return (
    <div className="grid gap-7 md:grid-cols-[320px_1fr] md:items-center md:gap-14">
      <ThoughtAvatar
        thought="I want this to feel like it is about me."
        character={characters.heat}
        layout="portrait"
      />
      <form onSubmit={submit}>
        <h1 className="display text-[33px] md:text-[44px]">What should I call you?</h1>
        <p className="mt-3 text-muted">
          Your first name keeps the next questions feeling like a conversation. It stays on this device until you choose to share your result.
        </p>
        <label htmlFor="quiz-first-name" className="mb-2 mt-7 block text-base font-medium text-ink">
          First name
        </label>
        <input
          id="quiz-first-name"
          autoComplete="given-name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError(null);
          }}
          className="field"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "quiz-first-name-error" : undefined}
        />
        {error ? (
          <p id="quiz-first-name-error" role="alert" className="mt-2 text-base text-urgent">
            {error}
          </p>
        ) : null}
        <Button type="submit" arrow className="mt-5 w-full">
          <span className="max-w-[16rem] truncate">
            {greeting.length >= 2 ? `Continue as ${greeting}` : "Continue"}
          </span>
        </Button>
        <p className="mt-4 flex items-center justify-center gap-2 text-[15px] text-muted">
          <Icon name="lock" className="h-4 w-4 text-coral" />
          13 short questions, no right or wrong answers
        </p>
      </form>
    </div>
  );
}

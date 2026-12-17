"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";

type NameStepProps = {
  initialName?: string;
  onContinue: (firstName: string) => void;
};

export function NameStep({ initialName = "", onContinue }: NameStepProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | null>(null);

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
    <form onSubmit={submit} className="rounded-card bg-panel p-5 shadow-card md:p-8">
      <div className="flex items-center gap-3">
        <SafeImage
          src="/images/avatar-guide-placeholder.png"
          alt="Placeholder guide for the quiz"
          width={512}
          height={512}
          className="h-16 w-16 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-coral">A personal check</p>
          <h1 className="font-serif text-[32px] leading-tight text-ink">What should I call you?</h1>
        </div>
      </div>
      <p className="mt-4 text-base text-muted md:text-lg">
        Your first name keeps the next questions feeling like a conversation. It stays on this device until you choose to share your result.
      </p>
      <label htmlFor="quiz-first-name" className="mt-6 mb-2 block text-base font-medium text-ink">
        First name
      </label>
      <input
        id="quiz-first-name"
        autoComplete="given-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
          className="min-h-12 w-full rounded-2xl border border-coral/25 bg-night px-4 text-base text-ink"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "quiz-first-name-error" : undefined}
      />
      {error ? (
        <p id="quiz-first-name-error" role="alert" className="mt-2 text-base text-urgent">
          {error}
        </p>
      ) : null}
      <div className="mt-6">
        <Button type="submit" className="w-full">
          Continue
        </Button>
      </div>
    </form>
  );
}

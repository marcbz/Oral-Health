"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import type { PatternId } from "@/lib/quiz/patterns";
import type { QuizAnswers } from "@/lib/quiz/scoring";

type EmailGateProps = {
  answers: QuizAnswers;
  pattern: PatternId;
  score: number;
  initialName?: string;
  onSuccess: (firstName: string, developmentMessage?: string) => void;
};

type FormValues = {
  name: string;
  email: string;
  consent: boolean;
};

export function EmailGate({ answers, pattern, score, initialName = "", onSuccess }: EmailGateProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: initialName, email: "", consent: false },
    mode: "onSubmit",
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    setSubmitting(true);
    const createdAt = new Date().toISOString();

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          answers,
          pattern,
          score,
          consent: values.consent,
          source: "bad_breath_quiz",
          createdAt,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        errors?: { name?: string; email?: string; consent?: string; form?: string };
        developmentMessage?: string;
      };

      if (!response.ok || !payload.ok) {
        setFormError(payload.errors?.form || payload.errors?.email || payload.errors?.name || payload.errors?.consent || "Please check the form and try again.");
        setSubmitting(false);
        return;
      }

      onSuccess(values.name.trim(), payload.developmentMessage);
    } catch {
      // A delivery failure should not block the educational result.
      onSuccess(values.name.trim(), process.env.NODE_ENV === "development" ? "The lead request could not be completed. The result page will still open." : undefined);
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-card bg-panel p-5 shadow-card md:p-8">
      <h2 className="font-serif text-[34px] leading-tight text-ink">
        {initialName ? `${initialName}, open the full reading.` : "Open the full reading."}
      </h2>
      <p className="mt-3 text-base text-muted md:text-lg">
        Enter your real first name and the email you actually check. That is where the full answer, the likely contributors, and the 7-day plan will be tied to you.
      </p>

      <div className="mt-6">
        <label htmlFor="first-name" className="mb-2 block text-base font-medium text-ink">
          First name
        </label>
        <input
          id="first-name"
          autoComplete="given-name"
          className="min-h-12 w-full rounded-2xl border border-coral/25 bg-night px-4 text-base text-ink"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "first-name-error" : undefined}
          {...register("name", {
            required: "Enter your first name.",
            minLength: { value: 2, message: "Enter at least 2 characters." },
          })}
        />
        {errors.name ? (
          <p id="first-name-error" role="alert" className="mt-2 text-base text-urgent">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label htmlFor="email" className="mb-2 block text-base font-medium text-ink">
          Email address
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="min-h-12 w-full rounded-2xl border border-coral/25 bg-night px-4 text-base text-ink"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email", {
            required: "Enter your email address.",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address.",
            },
          })}
        />
        {errors.email ? (
          <p id="email-error" role="alert" className="mt-2 text-base text-urgent">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-base text-ink">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 accent-teal"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            {...register("consent", { required: "Please agree before we show your full result." })}
          />
          <span>I agree to receive my quiz result and oral health tips. I can unsubscribe anytime.</span>
        </label>
        {errors.consent ? (
          <p id="consent-error" role="alert" className="mt-2 text-base text-urgent">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      {formError ? (
        <p role="alert" className="mt-4 text-base text-urgent">
          {formError}
        </p>
      ) : null}

      <div className="mt-6">
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Opening your reading…" : "Send me the full reading"}
        </Button>
      </div>
      <p className="mt-3 text-base text-muted">Use an inbox you check. We will not sell your email. Unsubscribe anytime.</p>
    </form>
  );
}

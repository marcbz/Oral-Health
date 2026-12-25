import { SafeImage } from "@/components/ui/SafeImage";
import { patterns, type PatternId } from "@/lib/quiz/patterns";
import type { LoadLabel } from "@/lib/quiz/scoring";

type ResultSummaryProps = {
  pattern: PatternId;
  load: LoadLabel;
  firstName?: string;
};

const toneClass = {
  green: "bg-[#1E3A2C] text-success",
  amber: "bg-blush text-coral",
  red: "bg-[#3A1C1C] text-urgent",
};

export function ResultSummary({ pattern, load, firstName }: ResultSummaryProps) {
  const details = patterns[pattern];

  return (
    <section className="rounded-card bg-panel p-5 shadow-card md:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-coral">Your stage reading</p>
      <h1 className="mt-2 font-serif text-[32px] leading-tight text-ink md:text-[48px]">{details.painHeadline}</h1>
      <p className="mt-3 font-serif text-2xl text-coral">{details.name}</p>
      {firstName ? <p className="mt-2 text-base text-muted">Prepared for {firstName}.</p> : null}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${toneClass[details.tone]}`}>
          {details.name}
        </span>
        <span className="rounded-full bg-paper px-3 py-1 text-sm font-semibold text-ink">
          Symptom load: {load}
        </span>
      </div>
      <p className="mt-4 text-[17px] leading-relaxed text-ink md:text-lg">{details.painPoint}</p>
      <p className="mt-3 text-[17px] leading-relaxed text-muted md:text-lg">{details.summary}</p>
      <p className="mt-3 text-sm text-muted">
        This reading is a pattern from your answers. It is not a diagnosis, and it does not replace a conversation with a clinician.
      </p>
      <SafeImage
        src="/images/result-pattern-placeholder.jpg"
        alt="Placeholder illustration for the stage reading"
        width={1400}
        height={900}
        className="mt-6 h-auto w-full rounded-[24px] object-cover"
        sizes="(max-width: 1080px) 100vw, 1080px"
      />
    </section>
  );
}

import { SafeImage } from "@/components/ui/SafeImage";
import { patterns, type PatternId } from "@/lib/quiz/patterns";

type ResultSummaryProps = {
  pattern: PatternId;
  score: number;
  firstName?: string;
};

const toneClass = {
  green: "bg-[#E5F4EC] text-success",
  amber: "bg-[#FBF3E4] text-[#7A4E10]",
  red: "bg-[#FDECEC] text-urgent",
};

export function ResultSummary({ pattern, score, firstName }: ResultSummaryProps) {
  const details = patterns[pattern];

  return (
    <section className="rounded-card bg-white p-5 shadow-card md:p-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">Your oral health pattern</p>
      <h1 className="mt-2 font-serif text-[32px] leading-tight text-ink md:text-[48px]">{details.name}</h1>
      {firstName ? <p className="mt-2 text-base text-muted">Prepared for {firstName}.</p> : null}
      <div className="mt-5 flex flex-wrap items-end gap-4">
        <p className="font-serif text-5xl text-teal" aria-label={`Score ${score} out of 100`}>
          {score}/100
        </p>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${toneClass[details.tone]}`}>
          {details.name}
        </span>
      </div>
      <p className="mt-4 text-[17px] leading-relaxed text-ink md:text-lg">{details.summary}</p>
      <SafeImage
        src="/images/result-pattern-placeholder.jpg"
        alt="Illustration of oral health tracking patterns"
        width={1400}
        height={900}
        className="mt-6 h-auto w-full rounded-[24px] object-cover"
        sizes="(max-width: 1080px) 100vw, 1080px"
      />
    </section>
  );
}

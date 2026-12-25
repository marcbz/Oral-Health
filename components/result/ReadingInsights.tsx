import { cycleChangeCount, insightLines, loudestArea, startArea, symptomAreas } from "@/lib/quiz/insights";
import type { PatternId } from "@/lib/quiz/patterns";
import type { LoadLabel, QuizAnswers } from "@/lib/quiz/scoring";

const levelLabel = ["Quiet", "Sometimes", "Stands out"] as const;

export function ReadingInsights({
  answers,
  pattern,
  load,
}: {
  answers: QuizAnswers;
  pattern: PatternId;
  load: LoadLabel;
}) {
  const areas = symptomAreas(answers);
  const lines = insightLines(answers, pattern, load);
  const loudest = loudestArea(answers);
  const start = startArea(answers);
  const cycleChanges = cycleChangeCount(answers);
  const bodyScore = areas.reduce((total, area) => total + area.score, 0);

  return (
    <section className="mt-10 md:mt-14">
      <h2 className="h-section">What your answers show</h2>
      <p className="mt-3 max-w-2xl text-muted">
        These charts count the lines you chose. They are a way to see the pattern, and they are not a diagnosis.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-[24px] border border-line bg-white p-5 shadow-soft md:p-6">
          <p className="text-sm text-muted">You asked to start with</p>
          <p className="mt-1 font-serif text-[26px] leading-tight text-ink">{start}</p>
          <p className="mt-4 text-sm text-muted">Loudest change beside the cycle</p>
          <p className="mt-1 font-serif text-[26px] leading-tight text-plum">{loudest ? loudest.label : "None stood out"}</p>
        </div>
        <div className="rounded-[24px] bg-plum p-5 text-white md:p-6">
          <p className="text-sm text-white/75">Cycle questions that changed</p>
          <p className="mt-1 font-serif text-[40px] leading-none">
            {cycleChanges}
            <span className="text-[22px] text-white/60"> of 6</span>
          </p>
          <p className="mt-4 text-sm text-white/75">Body changes counted</p>
          <p className="mt-1 font-serif text-[28px] leading-none">
            {bodyScore}
            <span className="text-lg text-white/60"> of 10</span>
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-[24px] border border-line bg-white p-5 shadow-soft md:p-6">
        <h3 className="font-serif text-2xl text-ink">Sleep, heat, mood, focus, and aches</h3>
        <ul className="mt-5 space-y-4">
          {areas.map((area) => (
            <li key={area.id}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-medium text-ink">{area.label}</span>
                <span className="text-sm text-muted">{levelLabel[area.score]}</span>
              </div>
              <span className="mt-2 block h-3 overflow-hidden rounded-full bg-plum/10" aria-hidden="true">
                <span
                  className="block h-full rounded-full bg-coral-bright"
                  style={{ width: `${area.score === 0 ? 6 : (area.score / 2) * 100}%` }}
                />
              </span>
              <p className="mt-1.5 text-sm leading-snug text-muted">{area.line}</p>
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-4 grid gap-3">
        {lines.map((line) => (
          <li key={line} className="rounded-[20px] bg-butter px-5 py-4 text-[16px] leading-relaxed text-ink">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}

import Image from "next/image";
import { patternCharacters } from "@/lib/characters";
import { patterns, type PatternId } from "@/lib/quiz/patterns";
import type { LoadLabel } from "@/lib/quiz/scoring";

type ResultSummaryProps = {
  pattern: PatternId;
  load: LoadLabel;
  firstName?: string;
};

const loads: LoadLabel[] = ["Light", "Noticeable", "Heavy"];

export function ResultSummary({ pattern, load, firstName }: ResultSummaryProps) {
  const details = patterns[pattern];
  const { character, thought } = patternCharacters[pattern];
  const level = loads.indexOf(load);

  return (
    <section className="overflow-hidden rounded-[32px] border border-line bg-white shadow-card md:grid md:grid-cols-[0.8fr_1.2fr]">
      <div className={`relative h-[300px] md:h-auto ${character.tint}`}>
        <Image
          src={character.portrait}
          alt={character.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 440px"
          className="object-cover object-[50%_38%]"
        />
        <p className="absolute inset-x-5 bottom-5 rounded-[20px] bg-white/95 px-5 py-3 text-center shadow-soft">
          <span className="block text-[13px] font-medium text-coral">A thought that shows up</span>
          <span className="block font-serif text-lg leading-snug text-ink">{thought}</span>
        </p>
      </div>

      <div className="rise-in p-6 md:p-10">
        <p className="eyebrow">{firstName ? `Stage reading for ${firstName}` : "Your stage reading"}</p>
        <h1 className="display mt-2 text-[31px] md:text-[44px]">{details.painHeadline}</h1>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-plum p-4 text-white">
            <dt className="text-sm text-white/75">Your pattern</dt>
            <dd className="mt-1 font-serif text-[22px] leading-tight">{details.name}</dd>
          </div>
          <div className="rounded-2xl bg-petal p-4">
            <dt className="text-sm text-muted">Symptom load</dt>
            <dd className="mt-1">
              <span className="font-serif text-[22px] leading-tight text-ink">{load}</span>
              <span className="mt-2.5 flex gap-1.5" aria-hidden="true">
                {loads.map((item, index) => (
                  <span key={item} className={`h-1.5 flex-1 rounded-full ${index <= level ? "bg-coral-bright" : "bg-plum/10"}`} />
                ))}
              </span>
            </dd>
          </div>
        </dl>

        <p className="mt-6 text-ink">{details.painPoint}</p>
        <p className="mt-3 text-muted">{details.summary}</p>
        <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
          This reading is a pattern from your answers. It is not a diagnosis, and it does not replace a conversation with a clinician.
        </p>
      </div>
    </section>
  );
}

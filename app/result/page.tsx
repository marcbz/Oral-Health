"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AppointmentNote } from "@/components/result/AppointmentNote";
import { ExitIntentPopup } from "@/components/result/ExitIntentPopup";
import { ProductBridge } from "@/components/result/ProductBridge";
import { ReadingInsights } from "@/components/result/ReadingInsights";
import { ResultSummary } from "@/components/result/ResultSummary";
import { StickyBuyBar } from "@/components/result/StickyBuyBar";
import { SymptomBoard } from "@/components/result/SymptomBoard";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { track } from "@/lib/analytics";
import { PRODUCT_NAME } from "@/lib/product";
import { isPatternId, patterns, type PatternId } from "@/lib/quiz/patterns";
import { answersAreComplete, noticedChanges, priorityLabel, scoreQuiz } from "@/lib/quiz/scoring";
import {
  clearProgress,
  clearResult,
  readResult,
  writeResult,
  type StoredResult,
} from "@/lib/storage";

const noteTints = ["bg-lilac", "bg-butter", "bg-sage"];

function ResultClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [result, setResult] = useState<StoredResult | null>(null);
  const [ready, setReady] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const reachedNextStep = useRef(false);

  useEffect(() => {
    const stored = readResult();
    const queryPattern = searchParams.get("pattern");
    const queryScore = searchParams.get("score");

    if (!stored || !stored.unlocked || !answersAreComplete(stored.answers)) {
      router.replace("/");
      return;
    }

    const computed = scoreQuiz(stored.answers);
    const next: StoredResult = {
      ...stored,
      ...computed,
      unlocked: true,
    };
    writeResult(next);

    if (
      (queryPattern && isPatternId(queryPattern) && queryPattern !== next.pattern) ||
      (queryScore && Number(queryScore) !== next.score)
    ) {
      router.replace(`/result?pattern=${next.pattern}&score=${next.score}`);
    }

    setResult(next);
    setReady(true);
    track("ViewContent", { pattern: next.pattern, score: next.score });
  }, [router, searchParams]);

  useEffect(() => {
    if (!ready) return;
    const target = document.getElementById("result-next-step");
    if (!target) return;

    const update = () => {
      const top = target.getBoundingClientRect().top;
      if (top < window.innerHeight - 72) reachedNextStep.current = true;
      if (top > window.innerHeight) reachedNextStep.current = false;
      setShowSticky(reachedNextStep.current && window.innerWidth < 768);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ready]);

  if (!ready || !result) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">
        Loading your result…
      </div>
    );
  }

  const details = patterns[result.pattern as PatternId];

  const retake = () => {
    clearResult();
    clearProgress();
    router.push("/");
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader action={{ href: "#result-next-step", label: PRODUCT_NAME }} />
      <main className="shell flex-1 pb-16 pt-5 md:pb-24 md:pt-10">
        <ResultSummary pattern={result.pattern} load={result.load} firstName={result.firstName} />
        <ReadingInsights answers={result.answers} pattern={result.pattern as PatternId} load={result.load} />

        <section className="mt-14 md:mt-20">
          <Reveal>
            <h2 className="h-section">What showed up in your answers</h2>
            <p className="mt-3 max-w-2xl text-muted">
              {noticedChanges(result.answers).length === 0
                ? "Sleep, heat, mood, focus, and aches did not stand out in these answers. The cycle pattern is still worth tracking. "
                : null}
              You asked the reading to start here: {priorityLabel(result.answers)}
              {result.answers.q12 === "q12-yes" ? " You also said the labs were called normal." : ""}
            </p>
          </Reveal>
          <Reveal className="mt-7" delay={80}>
            <SymptomBoard answers={result.answers} />
          </Reveal>
        </section>

        <section className="mt-14 md:mt-20">
          <Reveal>
            <h2 className="h-section">What this pattern is pointing at</h2>
          </Reveal>
          <ul className="mt-6 grid gap-3 md:grid-cols-3 md:gap-5">
            {details.notes.map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 80} className={`h-full rounded-card p-6 text-ink ${noteTints[index]}`}>
                  {item}
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 md:gap-6">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-petal text-plum">
                <Icon name="calendar" className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-serif text-[28px] leading-tight text-ink md:text-[34px]">What to track next</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink">{details.trackNext}</p>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={80}>
            <AppointmentNote note={details.appointment} />
          </Reveal>
        </section>

        <div className="no-print mt-20 border-t border-line pt-14 md:mt-28 md:pt-20">
          <ProductBridge
            pattern={result.pattern}
            score={result.score}
            bridgeCopy={details.productBridge}
            firstName={result.firstName}
          />
        </div>

        <button
          type="button"
          onClick={retake}
          className="no-print mt-12 min-h-11 text-base font-semibold text-plum underline decoration-plum/30 underline-offset-4 hover:decoration-plum"
        >
          Retake the quiz
        </button>
      </main>

      {showSticky ? <StickyBuyBar pattern={result.pattern} score={result.score} /> : null}

      <div className="mt-auto">
        <SiteFooter reserveMobileCta />
      </div>
      <ExitIntentPopup pattern={result.pattern} score={result.score} reveal="after-checkout-attempt" />
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-muted">
          Loading your result…
        </div>
      }
    >
      <ResultClient />
    </Suspense>
  );
}

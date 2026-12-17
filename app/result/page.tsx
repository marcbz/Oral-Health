"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ExitIntentPopup } from "@/components/result/ExitIntentPopup";
import { ProductBridge } from "@/components/result/ProductBridge";
import { ResultSummary } from "@/components/result/ResultSummary";
import { StoryPlaceholders } from "@/components/quiz/StoryPlaceholders";
import { Button } from "@/components/ui/Button";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import { isPatternId, patterns, type PatternId } from "@/lib/quiz/patterns";
import { answersAreComplete, scoreQuiz } from "@/lib/quiz/scoring";
import {
  CHECKOUT_CLICKED_KEY,
  clearProgress,
  readResult,
  writeResult,
  writeSessionFlag,
  type StoredResult,
} from "@/lib/storage";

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
      <div className="flex min-h-screen items-center justify-center bg-paper text-muted">
        Loading your result…
      </div>
    );
  }

  const details = patterns[result.pattern as PatternId];

  const retake = () => {
    writeResult({ ...result, unlocked: false });
    clearProgress();
    window.localStorage.removeItem("oral-health-quiz-result");
    router.push("/");
  };

  return (
    <div className={`min-h-screen bg-paper md:pb-0 ${showSticky ? "pb-36" : ""}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-sales px-4 pb-28 pt-8 md:px-6 md:pb-16">
        <ResultSummary pattern={result.pattern} score={result.score} firstName={result.firstName} />

        <section className="mt-6 rounded-card bg-panel p-5 shadow-card md:p-8">
          <h2 className="font-serif text-[32px] text-ink">Your 3 likely contributors</h2>
          <ul className="mt-4 space-y-3">
            {details.contributors.map((item) => (
              <li key={item} className="rounded-2xl bg-paper px-4 py-3 text-base text-ink md:text-lg">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-card bg-mint p-5 shadow-soft md:p-8">
          <h2 className="font-serif text-[32px] text-ink">Your free next step</h2>
          <p className="mt-3 text-[17px] text-ink md:text-lg">{details.freeNextStep}</p>
        </section>

        <StoryPlaceholders />

        <div className="mt-6">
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
          className="mt-6 text-base font-medium text-coral underline-offset-4 hover:underline"
        >
          Retake the quiz
        </button>
      </main>

      {showSticky ? (
      <div className="fixed inset-x-0 bottom-0 overflow-visible border-t border-coral/15 bg-night/95 p-3 md:hidden">
        <Button
          href={buildCheckoutUrl({
            pattern: result.pattern,
            score: result.score,
          })}
          className="cta-breathe w-full"
          onClick={() => {
            writeSessionFlag(CHECKOUT_CLICKED_KEY);
            track("InitiateCheckout", {
              pattern: result.pattern,
              score: result.score,
            });
          }}
        >
          Get the Reset for $27
        </Button>
        <p className="mt-1 text-center text-sm text-muted">
          <span className="line-through">$49</span> · one-time PDF
        </p>
      </div>
      ) : null}

      <SiteFooter />
      <ExitIntentPopup pattern={result.pattern} score={result.score} reveal="after-checkout-attempt" />
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-paper text-muted">
          Loading your result…
        </div>
      }
    >
      <ResultClient />
    </Suspense>
  );
}

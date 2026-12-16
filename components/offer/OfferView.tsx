"use client";

import { useSearchParams } from "next/navigation";
import { ExitIntentPopup } from "@/components/result/ExitIntentPopup";
import { ProductBridge } from "@/components/result/ProductBridge";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { isPatternId } from "@/lib/quiz/patterns";

export function OfferView() {
  const searchParams = useSearchParams();
  const patternParam = searchParams.get("pattern");
  const scoreParam = searchParams.get("score");
  const coupon = searchParams.get("coupon");
  const pattern = isPatternId(patternParam) ? patternParam : undefined;
  const score = scoreParam && Number.isFinite(Number(scoreParam)) ? Number(scoreParam) : undefined;

  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main className="mx-auto w-full max-w-sales px-4 py-8 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-teal">The 30-Day Gum Health Reset</p>
        <h1 className="mt-2 font-serif text-[32px] leading-tight text-ink md:text-[48px]">
          A simple daily system for tracking breath, bleeding, and habits.
        </h1>
        <p className="mt-4 max-w-3xl text-[17px] text-muted md:text-lg">
          This printable workbook helps you notice patterns and prepare questions for a dentist. It does not diagnose or treat any condition.
        </p>
        {coupon === "STAY10" ? (
          <p className="mt-4 rounded-2xl bg-mint px-4 py-3 text-base text-teal">
            Use code STAY10 at checkout for $10 off the $27 workbook.
          </p>
        ) : null}
        <div className="mt-8">
          <ProductBridge pattern={pattern} score={score} />
        </div>
        <div className="mt-8">
          <Disclaimer />
        </div>
      </main>
      <SiteFooter />
      <ExitIntentPopup pattern={pattern} score={score} />
    </div>
  );
}

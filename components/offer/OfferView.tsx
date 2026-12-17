"use client";

import { useSearchParams } from "next/navigation";
import { ExitIntentPopup } from "@/components/result/ExitIntentPopup";
import { ProductBridge } from "@/components/result/ProductBridge";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { isPatternId } from "@/lib/quiz/patterns";
import { LIST_PRICE, SALE_PRICE } from "@/lib/pricing";
import { COUPON_KEY, readResult } from "@/lib/storage";
import { useEffect, useState } from "react";

export function OfferView() {
  const searchParams = useSearchParams();
  const patternParam = searchParams.get("pattern");
  const scoreParam = searchParams.get("score");
  const pattern = isPatternId(patternParam) ? patternParam : undefined;
  const score = scoreParam && Number.isFinite(Number(scoreParam)) ? Number(scoreParam) : undefined;
  const [revealedCoupon, setRevealedCoupon] = useState(false);
  const [firstName, setFirstName] = useState<string | undefined>();

  useEffect(() => {
    const storedCoupon = window.sessionStorage.getItem(COUPON_KEY);
    setRevealedCoupon(storedCoupon === "STAY10" && searchParams.get("coupon") === "STAY10");
    setFirstName(readResult()?.firstName);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main className="mx-auto w-full max-w-sales px-4 py-8 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-coral">The 30-Day Gum Health Reset</p>
        <h1 className="mt-2 font-serif text-[32px] leading-tight text-ink md:text-[48px]">
          A calmer 30 days of tracking, instead of guessing.
        </h1>
        <p className="mt-4 max-w-3xl text-[17px] text-muted md:text-lg">
          The workbook is ${SALE_PRICE}, shown against ${LIST_PRICE}. It helps you notice patterns and prepare questions for a dentist. It does not diagnose or treat any condition.
        </p>
        {revealedCoupon ? (
          <p className="mt-4 rounded-2xl bg-blush px-4 py-3 text-base text-ink">
            Your exit offer is ready. Use code STAY10 at checkout for $10 off the ${SALE_PRICE} workbook.
          </p>
        ) : null}
        <div className="mt-8">
          <ProductBridge pattern={pattern} score={score} firstName={firstName} />
        </div>
        <div className="mt-8">
          <Disclaimer />
        </div>
      </main>
      <SiteFooter />
      <ExitIntentPopup pattern={pattern} score={score} reveal="checkout" />
    </div>
  );
}

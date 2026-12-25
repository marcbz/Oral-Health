"use client";

import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import { LIST_PRICE, SALE_PRICE } from "@/lib/pricing";
import type { PatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, writeSessionFlag } from "@/lib/storage";

export function StickyBuyBar({ pattern, score }: { pattern?: PatternId; score?: number }) {
  return (
    <div className="no-print sheet-in fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <p className="shrink-0 leading-tight">
        <span className="block font-serif text-2xl text-ink">
          ${SALE_PRICE} <span className="font-sans text-sm text-muted line-through">${LIST_PRICE}</span>
        </span>
        <span className="text-[13px] text-muted">One-time PDF</span>
      </p>
      <Button
        href={buildCheckoutUrl({ pattern, score })}
        className="cta-breathe flex-1"
        onClick={() => {
          writeSessionFlag(CHECKOUT_CLICKED_KEY);
          track("InitiateCheckout", { pattern, score });
        }}
      >
        Get the guide
      </Button>
    </div>
  );
}

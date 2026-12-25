"use client";

import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import { LIST_PRICE, SALE_PRICE, SAVE_AMOUNT } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT, PRODUCT_NAME } from "@/lib/product";
import type { PatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, writeSessionFlag } from "@/lib/storage";

const bullets = [
  "A stage map you can fill in with your own dates.",
  "A symptom note that groups what you have been noticing.",
  "A short appointment script for a visit that runs out of time.",
  "Questions to ask if you were told the labs are normal.",
  "A simple tracker for the next few cycles or weeks.",
  "A 30-day money-back guarantee.",
];

type ProductBridgeProps = {
  pattern?: PatternId;
  score?: number;
  bridgeCopy?: string;
  firstName?: string;
};

export function ProductBridge({ pattern, score, bridgeCopy, firstName }: ProductBridgeProps) {
  const href = buildCheckoutUrl({ pattern, score });

  const onCheckout = () => {
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", { pattern, score });
  };

  return (
    <section id="result-next-step" className="overflow-hidden rounded-card bg-panel shadow-card">
      <div className="bg-[#2A1C14] px-5 py-6 text-ink md:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-coral">If you want the longer version</p>
        <h2 className="mt-2 font-serif text-[32px] leading-tight md:text-[40px]">
          {firstName ? `${firstName}, the free reading is yours to keep.` : "The free reading is yours to keep."}
        </h2>
        <p className="mt-3 text-base text-muted md:text-lg">
          {PRODUCT_NAME} is a working title for the paid guide. The name can change. The free reading stays free.
        </p>
        {bridgeCopy ? <p className="mt-3 text-base text-muted">{bridgeCopy}</p> : null}
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[0.85fr_1.15fr] md:items-center md:p-8">
        <SafeImage
          src={PRODUCT_IMAGE}
          alt={PRODUCT_IMAGE_ALT}
          width={864}
          height={1152}
          className="mx-auto h-auto w-full max-w-sm rounded-[24px] object-cover"
          sizes="(max-width: 768px) 100vw, 360px"
        />
        <div>
          <div className="inline-flex rounded-full bg-blush px-3 py-1 text-sm font-semibold text-coral">
            Save ${SAVE_AMOUNT}
          </div>
          <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted">Working title</p>
          <h3 className="mt-1 font-serif text-3xl text-ink">{PRODUCT_NAME}</h3>
          <p className="mt-2 text-base text-muted md:text-lg">
            A longer guide for the stage map, the notes, and the appointment.
          </p>
          <div className="mt-4 flex items-end gap-3">
            <p className="font-serif text-5xl text-ink">${SALE_PRICE}</p>
            <p className="pb-1 text-xl text-muted line-through">${LIST_PRICE}</p>
          </div>
          <p className="mt-1 text-base text-muted">One-time PDF. No subscription.</p>
          <ul className="mt-5 space-y-3 text-base text-ink">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span aria-hidden="true" className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blush text-coral">
                  ✓
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={href} onClick={onCheckout} className="w-full sm:w-auto">
              Get the guide for ${SALE_PRICE}
            </Button>
            <SafeImage
              src="/images/guarantee-badge-placeholder.png"
              alt="30-day money-back guarantee"
              width={640}
              height={640}
              className="h-20 w-20 object-contain"
            />
          </div>
          <p className="mt-3 text-base text-muted">Instant PDF download. 30-day money-back guarantee.</p>
        </div>
      </div>
    </section>
  );
}

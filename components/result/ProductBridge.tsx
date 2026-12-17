"use client";

import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import { LIST_PRICE, SALE_PRICE, SAVE_AMOUNT } from "@/lib/pricing";
import type { PatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, writeSessionFlag } from "@/lib/storage";

const bullets = [
  "A 30-day gum and breath tracker you can actually finish.",
  "A bleeding and sensitivity score sheet.",
  "A dry mouth and medication log.",
  "A dentist appointment preparation page.",
  "A “what I’ve already tried” product audit.",
  "A printable bathroom checklist.",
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
        <p className="text-sm font-semibold uppercase tracking-wide text-coral">Your next step</p>
        <h2 className="mt-2 font-serif text-[32px] leading-tight md:text-[40px]">
          {firstName ? `${firstName}, keep the pattern from staying a guess.` : "Keep the pattern from staying a guess."}
        </h2>
        <p className="mt-3 text-base text-muted md:text-lg">
          For this pattern, the next structured step is the 30-Day Gum Health Reset.
        </p>
        {bridgeCopy ? <p className="mt-3 text-base text-muted">{bridgeCopy}</p> : null}
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[0.85fr_1.15fr] md:items-center md:p-8">
        <SafeImage
          src="/images/gum-reset-mockup-placeholder.jpg"
          alt="The 30-Day Gum Health Reset printable workbook"
          width={1200}
          height={1500}
          className="mx-auto h-auto w-full max-w-sm rounded-[24px] object-cover"
          sizes="(max-width: 768px) 100vw, 360px"
        />
        <div>
          <div className="inline-flex rounded-full bg-blush px-3 py-1 text-sm font-semibold text-coral">
            Save ${SAVE_AMOUNT}
          </div>
          <h3 className="mt-3 font-serif text-3xl text-ink">The 30-Day Gum Health Reset</h3>
          <p className="mt-2 text-base text-muted md:text-lg">
            A simple daily tracker for bleeding, breath, and dentist preparation.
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
              Get the 30-Day Reset for ${SALE_PRICE}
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

"use client";

import { GuideGallery } from "@/components/offer/GuideGallery";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import { LIST_PRICE, SALE_PRICE, SAVE_AMOUNT } from "@/lib/pricing";
import { PRODUCT_NAME } from "@/lib/product";
import type { PatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, writeSessionFlag } from "@/lib/storage";

const bullets = [
  "A stage map you can fill in with your own dates.",
  "A symptom note that groups what you have been noticing.",
  "A short appointment script for a visit that runs out of time.",
  "Questions to ask if you were told the labs are normal.",
  "A simple tracker for the next few cycles or weeks.",
];

const assurances: { icon: IconName; label: string }[] = [
  { icon: "download", label: "Instant PDF" },
  { icon: "shield", label: "30-day money-back" },
  { icon: "check", label: "No subscription" },
];

const details = [
  {
    title: "How it arrives",
    content: "It is a digital PDF, delivered after checkout. Read it on a screen or print the pages you want to write on. Nothing is shipped.",
  },
  {
    title: "The 30-day guarantee",
    content: "A 30-day money-back guarantee applies to the workbook, as described at checkout.",
  },
  {
    title: "What it does not do",
    content:
      "It helps you track the pattern and prepare questions for a clinician. It does not diagnose or treat any condition.",
  },
];

type ProductBridgeProps = {
  pattern?: PatternId;
  score?: number;
  bridgeCopy?: string;
  firstName?: string;
  /** The offer page leads with the product. The result page leads with the free reading. */
  headingLevel?: "h1" | "h2";
};

export function ProductBridge({ pattern, score, bridgeCopy, firstName, headingLevel = "h2" }: ProductBridgeProps) {
  const href = buildCheckoutUrl({ pattern, score });
  const Heading = headingLevel;

  const onCheckout = () => {
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", { pattern, score });
  };

  return (
    <section id="result-next-step" className="grid gap-7 md:grid-cols-[1.1fr_1fr] md:items-start md:gap-14">
      <div className="md:sticky md:top-28">
        <GuideGallery />
      </div>

      <div>
        <p className="eyebrow">
          {firstName ? `${firstName}, the free reading is yours to keep` : "The free reading is yours to keep"}
        </p>
        <Heading className="h-section mt-2">{PRODUCT_NAME}</Heading>
        <p className="mt-3 text-muted">
          {bridgeCopy ?? "A longer map of the pattern, the notes, and the appointment, in one digital workbook."}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-serif text-[44px] leading-none text-ink">${SALE_PRICE}</span>
          <span className="text-xl text-muted line-through">${LIST_PRICE}</span>
          <span className="rounded-full bg-petal px-3 py-1 text-sm font-semibold text-coral">Save ${SAVE_AMOUNT}</span>
        </div>
        <p className="mt-2 text-[15px] text-muted">One-time PDF. No subscription.</p>

        <Button href={href} arrow onClick={onCheckout} className="mt-5 w-full" id="guide-buy">
          Get the guide for ${SALE_PRICE}
        </Button>

        <ul className="mt-4 grid grid-cols-3 gap-2">
          {assurances.map((item) => (
            <li key={item.label} className="flex flex-col items-center gap-1.5 text-center text-[13px] font-medium leading-tight text-ink md:text-sm">
              <Icon name={item.icon} className="h-5 w-5 text-coral" />
              {item.label}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-serif text-2xl text-ink">What is inside</h3>
        <ul className="mt-3 space-y-3 text-base text-ink">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <Icon name="check" className="mt-0.5 h-5 w-5 text-coral" />
              {bullet}
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Accordion items={details} compact />
        </div>
      </div>
    </section>
  );
}

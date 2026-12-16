"use client";

import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl, DISCOUNT_CODE } from "@/lib/checkout";
import type { PatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, writeSessionFlag } from "@/lib/storage";

const bullets = [
  "30-day gum and breath tracker.",
  "Bleeding and sensitivity score sheet.",
  "Dry mouth and medication log.",
  "Dentist appointment preparation page.",
  '"What I\'ve already tried" product audit.',
  "Printable bathroom checklist.",
  "30-day money-back guarantee.",
];

type ProductBridgeProps = {
  pattern?: PatternId;
  score?: number;
  bridgeCopy?: string;
};

export function ProductBridge({ pattern, score, bridgeCopy }: ProductBridgeProps) {
  const href = buildCheckoutUrl({
    pattern,
    score,
    coupon: DISCOUNT_CODE,
  });

  const onCheckout = () => {
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", {
      pattern,
      score,
      discount_code: DISCOUNT_CODE,
    });
  };

  return (
    <section className="rounded-card bg-white p-5 shadow-card md:p-8">
      <h2 className="font-serif text-[32px] leading-tight text-ink">Your recommended next step</h2>
      <p className="mt-3 text-[17px] leading-relaxed text-ink md:text-lg">
        For this pattern, the next structured step is the 30-Day Gum Health Reset.
      </p>
      {bridgeCopy ? <p className="mt-3 text-base text-muted md:text-lg">{bridgeCopy}</p> : null}

      <div className="mt-6 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <SafeImage
          src="/images/gum-reset-mockup-placeholder.jpg"
          alt="The 30-Day Gum Health Reset printable workbook"
          width={1200}
          height={1500}
          className="mx-auto h-auto w-full max-w-sm rounded-[24px] object-cover"
          sizes="(max-width: 768px) 100vw, 360px"
        />
        <div>
          <h3 className="font-serif text-3xl text-ink">The 30-Day Gum Health Reset</h3>
          <p className="mt-2 text-base text-muted md:text-lg">
            A simple daily tracker for bleeding, breath, and dentist preparation.
          </p>
          <p className="mt-4 font-serif text-4xl text-teal">$27</p>
          <ul className="mt-4 space-y-2 text-base text-ink">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2">
                <span aria-hidden="true" className="text-success">
                  ✓
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={href} onClick={onCheckout}>
              See How the 30-Day Reset Works
            </Button>
            <SafeImage
              src="/images/guarantee-badge-placeholder.png"
              alt="30-day money-back guarantee"
              width={640}
              height={640}
              className="h-24 w-24 object-contain"
            />
          </div>
          <p className="mt-3 text-base text-muted">Instant PDF download. 30-day money-back guarantee.</p>
        </div>
      </div>
    </section>
  );
}

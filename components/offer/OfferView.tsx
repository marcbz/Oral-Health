"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ExitIntentPopup } from "@/components/result/ExitIntentPopup";
import { ProductBridge } from "@/components/result/ProductBridge";
import { StickyBuyBar } from "@/components/result/StickyBuyBar";
import { Reveal } from "@/components/ui/Reveal";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_NAME } from "@/lib/product";
import { isPatternId } from "@/lib/quiz/patterns";
import { COUPON_KEY, readResult } from "@/lib/storage";

const uses = [
  {
    title: "Before the visit",
    body: "Fill in the dates and the change that is costing you most, so the story is ready before you sit down.",
    image: "/images/scene-calendar.webp",
    alt: "Woman writing in a notebook at a sunny kitchen table",
  },
  {
    title: "In the waiting room",
    body: "Read through the script and circle the two questions you do not want to leave without asking.",
    image: "/images/scene-waiting-room.webp",
    alt: "Woman with a notebook in a clinic waiting area",
  },
  {
    title: "In the weeks after",
    body: "Keep the tracker going, so the next conversation starts from what you wrote down.",
    image: "/images/scene-heat.webp",
    alt: "Woman at an open kitchen window with a glass of water",
  },
];

export function OfferView() {
  const searchParams = useSearchParams();
  const patternParam = searchParams.get("pattern");
  const scoreParam = searchParams.get("score");
  const pattern = isPatternId(patternParam) ? patternParam : undefined;
  const score = scoreParam && Number.isFinite(Number(scoreParam)) ? Number(scoreParam) : undefined;
  const [revealedCoupon, setRevealedCoupon] = useState(false);
  const [firstName, setFirstName] = useState<string | undefined>();
  const [hasReading, setHasReading] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const storedCoupon = window.sessionStorage.getItem(COUPON_KEY);
    const stored = readResult();
    setRevealedCoupon(storedCoupon === "STAY10" && searchParams.get("coupon") === "STAY10");
    setFirstName(stored?.firstName);
    setHasReading(Boolean(stored?.unlocked));
  }, [searchParams]);

  useEffect(() => {
    const target = document.getElementById("guide-buy");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`flex min-h-dvh flex-col ${showSticky ? "pb-24 md:pb-0" : ""}`}>
      <SiteHeader action={{ href: "/", label: hasReading ? "Your free reading" : "Take the free check" }} />
      <main className="shell flex-1 pb-16 pt-6 md:pb-24 md:pt-12">
        {revealedCoupon ? (
          <p className="mb-6 rounded-2xl bg-butter px-5 py-4 text-base text-ink">
            Your exit offer is ready. Use code <strong>STAY10</strong> at checkout for $10 off the ${SALE_PRICE} workbook.
          </p>
        ) : null}
        <ProductBridge pattern={pattern} score={score} firstName={firstName} headingLevel="h1" />

        <section className="mt-20 md:mt-28">
          <Reveal>
            <h2 className="h-section max-w-2xl">Where {PRODUCT_NAME} earns its place</h2>
          </Reveal>
          <ul className="mt-8 grid gap-8 md:mt-10 md:grid-cols-3 md:gap-6">
            {uses.map((use, index) => (
              <li key={use.title}>
                <Reveal delay={index * 80}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-petal">
                    <Image src={use.image} alt={use.alt} fill sizes="(max-width: 768px) 100vw, 370px" className="object-cover" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-ink">{use.title}</h3>
                  <p className="mt-1.5 text-base text-muted">{use.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <div className="mt-auto">
        <SiteFooter />
      </div>
      {showSticky ? <StickyBuyBar pattern={pattern} score={score} /> : null}
      <ExitIntentPopup pattern={pattern} score={score} reveal="checkout" />
    </div>
  );
}

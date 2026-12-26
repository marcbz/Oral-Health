"use client";

import { useEffect, useState } from "react";
import { OfferBuyButton } from "@/components/offer/OfferCheckout";
import { SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_NAME } from "@/lib/product";

export function OfferStickyBuy() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("guide-buy");
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e6ddd6] bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(47,24,48,0.08)] md:hidden">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-ink">{PRODUCT_NAME}</p>
          <p className="text-[13px] text-muted">${SALE_PRICE} · one-time</p>
        </div>
        <OfferBuyButton appearance="store" className="shrink-0 px-4">
          Get my guide
        </OfferBuyButton>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { OfferBuyButton } from "@/components/offer/OfferCheckout";
import { LIST_PRICE, SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT, PRODUCT_NAME } from "@/lib/product";

export function OfferStickyBuy() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["guide-buy", "guide-buy-mobile"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (targets.length === 0) return;
    const update = () => {
      const passed = targets.some((node) => {
        const rect = node.getBoundingClientRect();
        return rect.height > 0 && rect.bottom < 0;
      });
      setVisible(passed);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="sheet-in fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-3 pb-[max(0.7rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-10px_28px_rgba(47,24,48,0.12)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-[1160px] items-center gap-3">
        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-petal">
          <Image src={PRODUCT_IMAGE} alt="" fill sizes="48px" className="object-cover" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-ink">{PRODUCT_NAME}</p>
          <p className="text-[13px] text-muted">
            <span className="font-semibold text-ink">${SALE_PRICE}</span>{" "}
            <span className="line-through">${LIST_PRICE}</span>
            <span className="sr-only">{PRODUCT_IMAGE_ALT}</span>
          </p>
        </div>
        <OfferBuyButton arrow={false} className="min-h-12 shrink-0 px-4 text-[15px]">
          Get the guide
        </OfferBuyButton>
      </div>
    </div>
  );
}

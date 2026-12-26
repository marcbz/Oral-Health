"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import type { PatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, COUPON_KEY, writeSessionFlag } from "@/lib/storage";

type CheckoutValue = {
  href: string;
  onCheckout: () => void;
};

const CheckoutContext = createContext<CheckoutValue | null>(null);

function useCheckout() {
  const value = useContext(CheckoutContext);
  if (!value) throw new Error("Offer checkout is missing.");
  return value;
}

export function OfferCheckoutProvider({
  pattern,
  score,
  coupon,
  children,
}: {
  pattern?: PatternId;
  score?: number;
  coupon?: string;
  children: ReactNode;
}) {
  const [revealedCoupon, setRevealedCoupon] = useState(false);
  const href = buildCheckoutUrl({ pattern, score, coupon: revealedCoupon ? "STAY10" : coupon });

  useEffect(() => {
    const storedCoupon = window.sessionStorage.getItem(COUPON_KEY);
    setRevealedCoupon(storedCoupon === "STAY10" && coupon === "STAY10");
  }, [coupon]);

  const value = useMemo<CheckoutValue>(
    () => ({
      href,
      onCheckout: () => {
        writeSessionFlag(CHECKOUT_CLICKED_KEY);
        track("InitiateCheckout", { pattern, score });
      },
    }),
    [href, pattern, score],
  );

  return (
    <CheckoutContext.Provider value={value}>
      {revealedCoupon ? (
        <p className="bg-butter px-4 py-2 text-center text-[14px] text-ink">
          Your exit offer is ready. Use code <strong>STAY10</strong> at checkout for $10 off.
        </p>
      ) : null}
      {children}
    </CheckoutContext.Provider>
  );
}

export function OfferBuyButton({
  children,
  className = "",
  size = "md",
  arrow = false,
  id,
  markBuy = false,
  appearance = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md";
  arrow?: boolean;
  id?: string;
  markBuy?: boolean;
  appearance?: "default" | "store";
}) {
  const { href, onCheckout } = useCheckout();
  if (appearance === "store") {
    return (
      <a
        href={href}
        id={id}
        data-guide-buy={markBuy ? "" : undefined}
        onClick={onCheckout}
        className={`inline-flex min-h-[52px] items-center justify-center bg-plum px-5 text-center text-[15px] font-semibold tracking-[0.04em] text-white ${className}`}
      >
        {children}
      </a>
    );
  }
  return (
    <Button
      href={href}
      size={size}
      arrow={arrow}
      id={id}
      data-guide-buy={markBuy ? "" : undefined}
      onClick={onCheckout}
      className={className}
    >
      {children}
    </Button>
  );
}

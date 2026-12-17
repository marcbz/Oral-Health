"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SafeImage } from "@/components/ui/SafeImage";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl, DISCOUNT_CODE } from "@/lib/checkout";
import { EXIT_PRICE, LIST_PRICE, SALE_PRICE } from "@/lib/pricing";
import type { PatternId } from "@/lib/quiz/patterns";
import {
  CHECKOUT_CLICKED_KEY,
  EXIT_DISMISSED_KEY,
  EXIT_SEEN_KEY,
  readDeadline,
  readLocalFlag,
  readSessionFlag,
  writeCoupon,
  writeDeadline,
  writeLocalFlag,
  writeSessionFlag,
} from "@/lib/storage";

const FIFTEEN_MINUTES = 15 * 60 * 1000;

type ExitIntentPopupProps = {
  pattern?: PatternId;
  score?: number;
  reveal?: "checkout" | "after-checkout-attempt";
};

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function ExitIntentPopup({ pattern, score, reveal = "checkout" }: ExitIntentPopupProps) {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [deadline, setDeadline] = useState<number | null>(null);

  useEffect(() => {
    let armed = false;
    const arm = window.setTimeout(() => {
      armed = true;
    }, 1200);

    const canShow = () => {
      if (!armed) return false;
      if (reveal === "after-checkout-attempt" && !readSessionFlag(CHECKOUT_CLICKED_KEY)) return false;
      if (readSessionFlag(EXIT_DISMISSED_KEY)) return false;
      if (readLocalFlag(EXIT_SEEN_KEY)) return false;
      return true;
    };

    const openPopup = () => {
      if (!canShow()) return;
      const existing = readDeadline();
      const nextDeadline = existing ?? Date.now() + FIFTEEN_MINUTES;
      if (!existing) writeDeadline(nextDeadline);
      writeLocalFlag(EXIT_SEEN_KEY);
      setDeadline(nextDeadline);
      setNow(Date.now());
      setOpen(true);
    };

    const onMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0) openPopup();
    };

    let lastY = window.scrollY;
    let lastTime = Date.now();
    const onScroll = () => {
      const currentY = window.scrollY;
      const currentTime = Date.now();
      const scrolledUp = lastY - currentY;
      const elapsed = currentTime - lastTime;
      if (window.innerWidth < 768 && scrolledUp > 90 && elapsed < 350) {
        openPopup();
      }
      lastY = currentY;
      lastTime = currentTime;
    };

    window.history.pushState({ oralQuizGuard: true }, "");
    const onPopState = () => {
      if (canShow()) {
        openPopup();
        window.history.pushState({ oralQuizGuard: true }, "");
      }
    };

    const onPageShow = (event: PageTransitionEvent) => {
      if (reveal !== "after-checkout-attempt") return;
      if (!readSessionFlag(CHECKOUT_CLICKED_KEY)) return;
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (event.persisted || navigation?.type === "back_forward") openPopup();
    };

    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.clearTimeout(arm);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [reveal]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [open]);

  const remaining = deadline ? deadline - now : FIFTEEN_MINUTES;
  const expired = remaining <= 0;

  const discountHref = useMemo(
    () => buildCheckoutUrl({ pattern, score, coupon: DISCOUNT_CODE }),
    [pattern, score],
  );
  const fullPriceHref = useMemo(() => buildCheckoutUrl({ pattern, score }), [pattern, score]);

  const close = () => {
    writeSessionFlag(EXIT_DISMISSED_KEY);
    setOpen(false);
  };

  const claimDiscount = () => {
    writeCoupon(DISCOUNT_CODE);
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", { pattern, score, discount_code: DISCOUNT_CODE });
  };

  const payLater = () => {
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", { pattern, score });
  };

  return (
    <Modal open={open} title="Wait — before you go…" onClose={close}>
      <p className="text-base text-muted md:text-lg">
        Here is what you&apos;re leaving behind — and a $10 discount to make the decision easier.
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-[120px_1fr] md:items-start">
        <SafeImage
          src="/images/gum-reset-mockup-placeholder.jpg"
          alt="The 30-Day Gum Health Reset printable workbook"
          width={1200}
          height={1500}
          className="mx-auto h-auto w-28 rounded-2xl object-cover md:w-full"
        />
        <ul className="space-y-2 text-base text-ink">
          <li>The full 30-day gum and breath tracker</li>
          <li>The dentist appointment preparation sheet</li>
          <li>The bleeding and sensitivity score</li>
          <li>The printable bathroom checklist</li>
          <li>Instant PDF access</li>
          <li>30-day money-back guarantee</li>
        </ul>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <SafeImage
          src="/images/guarantee-badge-placeholder.png"
          alt="30-day money-back guarantee"
          width={640}
          height={640}
          className="h-20 w-20 object-contain"
        />
        <div>
          <p className="font-serif text-2xl text-coral">Your price today: ${EXIT_PRICE} instead of ${SALE_PRICE}.</p>
          <p className="text-base text-ink">The workbook is ${SALE_PRICE}, compared with ${LIST_PRICE}. Use code STAY10 at checkout.</p>
        </div>
      </div>

      <p className="mt-4 rounded-2xl bg-paper px-4 py-3 text-base font-semibold text-ink" aria-live="polite">
        {expired ? "This discount has expired." : `Discount reserved for ${formatRemaining(remaining)}`}
      </p>

      {expired ? (
        <p className="mt-3 text-base text-muted">
          This discount has expired. You can still get the workbook at the regular price.
        </p>
      ) : null}

      <div className="mt-5 flex flex-col gap-3">
        {expired ? (
          <Button href={fullPriceHref} onClick={payLater}>
            Get the workbook at the regular price
          </Button>
        ) : (
          <Button href={discountHref} onClick={claimDiscount}>
            Claim My $10 Discount
          </Button>
        )}
        <Button href={fullPriceHref} variant="secondary" onClick={payLater}>
          No thanks, I&apos;ll pay full price later
        </Button>
      </div>
    </Modal>
  );
}

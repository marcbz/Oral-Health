"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { SafeImage } from "@/components/ui/SafeImage";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl, DISCOUNT_CODE } from "@/lib/checkout";
import { EXIT_PRICE, LIST_PRICE, SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT } from "@/lib/product";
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

const included = [
  "The stage map and cycle notes",
  "The appointment script",
  "The symptom tracker",
  "The questions to bring if the labs were called normal",
  "Instant PDF access",
  "30-day money-back guarantee",
];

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
    setOpen(false);
  };

  const payLater = () => {
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", { pattern, score });
    setOpen(false);
  };

  return (
    <Modal open={open} title="Before you go" onClose={close}>
      <p className="text-base text-muted">
        Here is what you&apos;re leaving behind, and a $10 discount to make the decision easier.
      </p>
      <div className="mt-4 grid grid-cols-[104px_1fr] items-start gap-4 md:grid-cols-[132px_1fr]">
        <SafeImage
          src={PRODUCT_IMAGE}
          alt={PRODUCT_IMAGE_ALT}
          width={1000}
          height={1000}
          sizes="132px"
          className="aspect-square w-full rounded-2xl object-cover"
        />
        <ul className="space-y-1.5 text-[15px] leading-snug text-ink">
          {included.map((item) => (
            <li key={item} className="flex gap-2">
              <Icon name="check" className="mt-px h-[18px] w-[18px] text-coral" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 rounded-2xl bg-petal p-5">
        <p className="font-serif text-2xl leading-tight text-plum">
          Your price today: ${EXIT_PRICE} instead of ${SALE_PRICE}.
        </p>
        <p className="mt-1.5 text-[15px] text-ink">
          The workbook is ${SALE_PRICE}, compared with ${LIST_PRICE}. Use code STAY10 at checkout.
        </p>
        <p className="mt-3 text-[15px] font-semibold tabular-nums text-coral">
          {expired ? "This discount has expired." : `Discount reserved for ${formatRemaining(remaining)}`}
        </p>
      </div>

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

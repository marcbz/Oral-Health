"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { OfferBuyButton } from "@/components/offer/OfferCheckout";
import { GuideSample, GuideThumb, guideSamples, type GuideSampleId } from "@/components/offer/guideSamples";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT } from "@/lib/product";

const leftMarks: { icon: IconName; label: string }[] = [
  { icon: "page", label: "Checklist" },
  { icon: "calendar", label: "Stage map" },
  { icon: "moon", label: "Tracker" },
];

const rightMarks: { icon: IconName; label: string }[] = [
  { icon: "check", label: "Cheat sheet" },
  { icon: "focus", label: "Questions" },
  { icon: "print", label: "Printable" },
];

function Preview({ id }: { id: GuideSampleId }) {
  if (id === "cover") {
    return (
      <Image
        src={PRODUCT_IMAGE}
        alt={PRODUCT_IMAGE_ALT}
        fill
        priority
        sizes="(max-width: 768px) 70vw, 420px"
        className="object-cover"
      />
    );
  }
  return <GuideSample id={id} />;
}

function Thumb({ id }: { id: GuideSampleId }) {
  if (id === "cover") {
    return <Image src={PRODUCT_IMAGE} alt="" fill sizes="72px" className="object-cover" />;
  }
  return <GuideThumb id={id} />;
}

function Mark({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="flex w-[4.25rem] flex-col items-center text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e7eef8] text-plum">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span className="mt-1 h-7 text-[11px] font-medium leading-tight text-ink">{label}</span>
    </div>
  );
}

export function OfferGallery() {
  const [id, setId] = useState<GuideSampleId>("cover");
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const enlargeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const current = guideSamples.find((sample) => sample.id === id) ?? guideSamples[0];
  const index = guideSamples.findIndex((sample) => sample.id === id);
  const move = (step: number) => {
    const next = (index + step + guideSamples.length) % guideSamples.length;
    setId(guideSamples[next].id);
  };

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const enlargeButton = enlargeRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"),
      ).filter((element) => !element.hasAttribute("disabled"));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      enlargeButton?.focus();
    };
  }, [open]);

  return (
    <div>
      <div className="relative">
        <button
          type="button"
          aria-label="Previous preview"
          onClick={() => move(-1)}
          className="absolute left-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#c5cdd6] text-white"
        >
          <Icon name="back" className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next preview"
          onClick={() => move(1)}
          className="absolute right-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#3d4654] text-white"
        >
          <Icon name="arrow" className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-[4.25rem_minmax(0,1fr)_4.25rem] items-center gap-1 px-1">
          <div className="flex flex-col items-center gap-3">
            {leftMarks.map((mark) => (
              <Mark key={mark.label} icon={mark.icon} label={mark.label} />
            ))}
          </div>
          <div className="relative aspect-square w-full overflow-hidden bg-[#f7f3ef]">
            {id === "cover" ? (
              <Preview id={id} />
            ) : (
              <div className="absolute inset-0 overflow-y-auto">
                <Preview id={id} />
              </div>
            )}
          </div>
          <div className="flex flex-col items-center gap-3">
            {rightMarks.map((mark) => (
              <Mark key={mark.label} icon={mark.icon} label={mark.label} />
            ))}
          </div>
        </div>
      </div>

      <OfferBuyButton id="guide-buy-mobile" markBuy className="mt-4 w-full rounded-full text-[16px]">
        Get my Stage Guide — ${SALE_PRICE}
      </OfferBuyButton>
      <div className="mt-3 flex justify-end">
        <button
          ref={enlargeRef}
          type="button"
          onClick={() => setOpen(true)}
          className="text-[13px] font-semibold text-plum underline underline-offset-4"
        >
          Enlarge
        </button>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Guide previews">
        {guideSamples.map((sample) => (
          <button
            key={sample.id}
            type="button"
            aria-pressed={sample.id === id}
            aria-label={sample.label}
            onClick={() => setId(sample.id)}
            className={`relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-md border bg-white ${
              sample.id === id ? "border-plum" : "border-line"
            }`}
          >
            <Thumb id={sample.id} />
          </button>
        ))}
      </div>
      <p className="mt-2 text-[12px] leading-relaxed text-muted">
        {current.label}. Sample layouts show the kind of pages in the guide. The delivered PDF may look different.
      </p>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6">
              <button
                type="button"
                aria-label="Close preview"
                tabIndex={-1}
                className="absolute inset-0 bg-plum-deep/60"
                onClick={() => setOpen(false)}
              />
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative z-10 flex max-h-[92dvh] w-full max-w-[760px] flex-col overflow-hidden bg-white shadow-lift"
              >
                <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
                  <h2 id={titleId} className="font-serif text-[24px] text-ink">
                    {current.label}
                  </h2>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center bg-petal text-plum"
                    aria-label="Close"
                  >
                    <Icon name="close" />
                  </button>
                </div>
                <div className={`relative min-h-0 overflow-auto bg-[#f7f3ef] ${id === "cover" ? "aspect-square" : "max-h-[74dvh]"}`}>
                  {id === "cover" ? <Preview id={id} /> : <Preview id={id} />}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

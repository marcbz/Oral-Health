"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { GuideSample, GuideThumb, guideSamples, type GuideSampleId } from "@/components/offer/guideSamples";
import { Icon } from "@/components/ui/Icon";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT } from "@/lib/product";

function Preview({ id }: { id: GuideSampleId }) {
  if (id === "cover") {
    return (
      <Image
        src={PRODUCT_IMAGE}
        alt={PRODUCT_IMAGE_ALT}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 560px"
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
      <div className={`relative overflow-hidden rounded-[28px] bg-petal shadow-card ${id === "cover" ? "aspect-square" : "max-h-[78vh] overflow-y-auto"}`}>
        {id === "cover" ? <Preview id={id} /> : <Preview id={id} />}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 px-4 md:px-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous preview"
            onClick={() => move(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-plum"
          >
            <Icon name="back" className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next preview"
            onClick={() => move(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-plum"
          >
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
        <button
          ref={enlargeRef}
          type="button"
          onClick={() => setOpen(true)}
          className="min-h-10 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-plum"
        >
          Enlarge
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1.5 px-4 md:px-0" role="list" aria-label="Guide previews">
        {guideSamples.map((sample) => (
          <button
            key={sample.id}
            type="button"
            aria-pressed={sample.id === id}
            aria-label={sample.label}
            onClick={() => setId(sample.id)}
            className={`relative aspect-square overflow-hidden rounded-xl border bg-white ${
              sample.id === id ? "border-plum ring-2 ring-coral-soft" : "border-line"
            }`}
          >
            <Thumb id={sample.id} />
            <span className="absolute inset-x-0 bottom-0 bg-white/95 px-0.5 py-0.5 text-center text-[9px] font-medium leading-tight text-plum">
              {sample.label}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 px-4 text-[12px] leading-relaxed text-muted md:px-0">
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

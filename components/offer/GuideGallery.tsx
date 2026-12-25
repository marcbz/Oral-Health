"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT } from "@/lib/product";

const trackerRows = ["Sleep", "Heat", "Mood", "Focus", "Aches"];
const trackerWeeks = [
  [2, 1, 2, 0],
  [0, 1, 1, 2],
  [1, 0, 2, 1],
  [0, 0, 1, 1],
  [1, 1, 0, 0],
];
const dotTone = ["border border-plum/25", "bg-coral-soft", "bg-coral"];

function TrackerPreview() {
  return (
    <div className="flex h-full flex-col justify-center bg-lilac p-4 md:p-12">
      <div className="rounded-2xl bg-white p-4 shadow-card md:p-7">
        <p className="font-serif text-2xl text-ink">Symptom tracker</p>
        <div className="mt-2 grid grid-cols-[1fr_repeat(4,2rem)] items-center gap-y-1.5 text-[15px] md:grid-cols-[1fr_repeat(4,2.75rem)] md:gap-y-3">
          <span className="text-sm text-muted">Week</span>
          {[1, 2, 3, 4].map((week) => (
            <span key={week} className="text-center text-sm text-muted">
              {week}
            </span>
          ))}
          {trackerRows.map((row, rowIndex) => (
            <div key={row} className="contents">
              <span className="border-t border-line pt-1.5 text-ink md:pt-3">{row}</span>
              {trackerWeeks[rowIndex].map((level, week) => (
                <span key={week} className="flex h-full items-end justify-center border-t border-line pt-1.5 md:pt-3">
                  <span className={`h-5 w-5 rounded-full ${dotTone[level]}`} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-[13px] text-muted">Illustration of the idea. The PDF layout may differ.</p>
    </div>
  );
}

function ScriptPreview() {
  const lines = ["What changed, and when", "What bothers me most", "What I want to ask", "What to track until next time"];
  return (
    <div className="flex h-full flex-col justify-center bg-sage p-4 md:p-12">
      <div className="rounded-2xl bg-white p-4 shadow-card md:p-7">
        <p className="font-serif text-2xl text-ink">Appointment script</p>
        <ul className="mt-3 space-y-3 md:space-y-4">
          {lines.map((line) => (
            <li key={line} className="border-b border-dashed border-plum/25 pb-3 text-base text-muted md:pb-4">
              {line}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-center text-[13px] text-muted">Illustration of the idea. The PDF layout may differ.</p>
    </div>
  );
}

const slides = ["The guide", "In use", "Tracker", "Script"] as const;

function Slide({ index }: { index: number }) {
  if (index === 2) return <TrackerPreview />;
  if (index === 3) return <ScriptPreview />;
  return (
    <Image
      src={index === 0 ? PRODUCT_IMAGE : "/images/scene-calendar.webp"}
      alt={index === 0 ? PRODUCT_IMAGE_ALT : "Woman writing in a notebook at a sunny kitchen table"}
      fill
      priority={index === 0}
      sizes="(max-width: 768px) 100vw, 560px"
      className={`object-cover ${index === 1 ? "object-[60%_50%]" : ""}`}
    />
  );
}

export function GuideGallery() {
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length);

  return (
    <div role="group" aria-label="Pictures of the guide">
      <motion.div
        className="relative aspect-square touch-pan-y overflow-hidden rounded-[28px] bg-petal"
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 40) move(info.offset.x < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Slide index={index} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-3 top-1/2 hidden -translate-y-1/2 justify-between md:flex">
          {([-1, 1] as const).map((step) => (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? "Previous picture" : "Next picture"}
              onClick={() => move(step)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-plum shadow-soft transition hover:bg-white"
            >
              <Icon name={step < 0 ? "back" : "arrow"} />
            </button>
          ))}
        </div>
      </motion.div>
      <div className="mt-3 grid grid-cols-4 gap-2 md:gap-3">
        {slides.map((label, slideIndex) => (
          <button
            key={label}
            type="button"
            aria-pressed={slideIndex === index}
            onClick={() => setIndex(slideIndex)}
            className={`min-h-12 rounded-2xl border px-2 text-sm font-medium transition md:text-[15px] ${
              slideIndex === index ? "border-plum bg-petal text-plum" : "border-line bg-white text-muted hover:border-plum-soft"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

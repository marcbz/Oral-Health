"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { moments } from "@/lib/landing";

export function MomentsTimeline() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = moments[index];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + moments.length) % moments.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="bg-petal py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="h-section max-w-2xl">One ordinary day, four easy things to explain away</h2>
          <p className="mt-4 max-w-xl text-muted">Move through the day. These are illustrated moments, not customer stories.</p>
        </Reveal>

        <Reveal className="mt-8 md:mt-10" delay={80}>
          <div role="tablist" aria-label="Moments in a day" className="relative grid grid-cols-4" onKeyDown={onKeyDown}>
            <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[9px] h-0.5 bg-plum/15" />
            <motion.span
              aria-hidden="true"
              className="absolute left-[12.5%] top-[9px] h-0.5 origin-left bg-plum"
              style={{ width: "75%" }}
              initial={false}
              animate={{ scaleX: index / (moments.length - 1) }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }}
            />
            {moments.map((moment, momentIndex) => {
              const active = momentIndex === index;
              return (
                <button
                  key={moment.id}
                  ref={(node) => {
                    tabs.current[momentIndex] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`moment-tab-${moment.id}`}
                  aria-selected={active}
                  aria-controls="moment-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setIndex(momentIndex)}
                  className="group relative flex min-h-14 rounded-xl flex-col items-center gap-2.5"
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition duration-300 ${
                      momentIndex <= index ? "border-plum bg-plum" : "border-plum/30 bg-petal group-hover:border-plum"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full transition ${active ? "bg-coral-soft" : "bg-transparent"}`} />
                  </span>
                  <span
                    className={`text-[15px] tabular-nums transition md:text-lg ${active ? "font-semibold text-plum" : "text-muted"}`}
                  >
                    {moment.time}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="moment-panel"
            role="tabpanel"
            aria-labelledby={`moment-tab-${current.id}`}
            className="mt-7 overflow-hidden rounded-[28px] bg-white shadow-card md:grid md:grid-cols-[1.25fr_1fr]"
          >
            <div className="relative aspect-[4/3] w-full md:aspect-auto md:min-h-[440px]">
              {moments.map((moment, momentIndex) => (
                <Image
                  key={moment.id}
                  src={moment.image}
                  alt={momentIndex === index ? moment.alt : ""}
                  aria-hidden={momentIndex !== index}
                  fill
                  sizes="(max-width: 768px) 100vw, 620px"
                  className={`object-cover transition-opacity duration-700 ${momentIndex === index ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            <div
              key={current.id}
              className="rise-in flex min-h-[260px] flex-col justify-center p-6 md:p-10"
            >
              <h3 className="display text-[27px] md:text-[34px]">{current.title}</h3>
              <p className="mt-3 text-muted">{current.body}</p>
              <p className="mt-6 border-t border-line pt-4 text-[15px] text-muted">
                The check asks
                <span className="mt-0.5 block font-serif text-lg text-plum">{current.asks}</span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

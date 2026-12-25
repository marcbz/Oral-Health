"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { moments } from "@/lib/landing";

const MOMENT_MS = 2500;

export function MomentsTimeline() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const section = useRef<HTMLElement>(null);
  const current = moments[index];
  const playing = !reduceMotion && !held && visible;

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setIndex((value) => (value + 1) % moments.length);
    }, MOMENT_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  const choose = (next: number) => {
    setHeld(true);
    setIndex(next);
  };

  const holdSlide = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    setHeld(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + moments.length) % moments.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <section ref={section} className="bg-petal py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="h-section max-w-2xl">One ordinary day, four easy things to explain away</h2>
          <p className="mt-4 max-w-xl text-muted">
            The day moves on its own, then pauses on the moment you touch. These are illustrated scenes, not customer stories.
          </p>
        </Reveal>

        <Reveal className="mt-8 md:mt-10" delay={80}>
          <div
            role="tablist"
            aria-label="Moments in a day"
            className="relative grid grid-cols-4"
            onKeyDown={onKeyDown}
            onPointerDown={() => setHeld(true)}
          >
            <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[11px] h-px bg-plum/15" />
            <motion.span
              aria-hidden="true"
              className="absolute left-[12.5%] top-[11px] h-px origin-left bg-plum"
              style={{ width: "75%" }}
              initial={false}
              animate={{ scaleX: index / (moments.length - 1) }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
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
                  onClick={() => choose(momentIndex)}
                  className="group relative flex min-h-14 flex-col items-center gap-2.5 rounded-xl"
                >
                  <span
                    className={`flex h-[22px] w-[22px] items-center justify-center rounded-full border transition duration-300 ${
                      active
                        ? "border-plum bg-plum shadow-[0_0_0_6px_rgba(106,42,92,0.12)]"
                        : momentIndex < index
                          ? "border-plum bg-plum"
                          : "border-plum/25 bg-white group-hover:border-plum"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full transition ${active ? "bg-coral-bright" : "bg-transparent"}`} />
                  </span>
                  <span
                    className={`text-[13px] tabular-nums tracking-[0.02em] transition md:text-[15px] ${
                      active ? "font-semibold text-plum" : "text-muted"
                    }`}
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
            aria-live={playing ? "off" : "polite"}
            onPointerDown={holdSlide}
            className="mt-7 overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_60px_rgba(47,24,48,0.12)]"
          >
            <div className="overflow-hidden">
              <div
                className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                style={{
                  transform: `translateX(-${index * 100}%)`,
                  transitionDuration: reduceMotion ? "0ms" : "500ms",
                }}
              >
                {moments.map((moment, momentIndex) => {
                  const active = momentIndex === index;
                  return (
                    <article
                      key={moment.id}
                      className="flex h-full w-full shrink-0 flex-col md:grid md:grid-cols-[1.25fr_1fr]"
                      aria-hidden={!active}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[460px]">
                        <Image
                          src={moment.image}
                          alt={active ? moment.alt : ""}
                          fill
                          sizes="(max-width: 768px) 100vw, 620px"
                          className={`object-cover ${
                            active && !reduceMotion ? `moment-zoom${held ? " moment-zoom-paused" : ""}` : ""
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-plum-deep/35 to-transparent md:hidden"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[12px] font-semibold tracking-[0.08em] text-plum shadow-soft backdrop-blur-sm">
                          {moment.time}
                        </span>
                      </div>
                      <div className="flex min-h-[250px] flex-1 flex-col justify-center p-6 md:p-10">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">
                          {String(momentIndex + 1).padStart(2, "0")} / 04
                        </p>
                        <h3 className="display mt-3 text-[27px] md:text-[34px]">{moment.title}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-muted md:text-base">{moment.body}</p>
                        <p className="mt-6 border-t border-line pt-4 text-[14px] text-muted">
                          The check asks
                          <span className="mt-1 block font-serif text-xl text-plum">{moment.asks}</span>
                        </p>
                        <span aria-hidden="true" className="mt-5 block h-[3px] overflow-hidden rounded-full bg-plum/10">
                          <span
                            key={`${moment.id}-${active}-${playing}`}
                            className={`block h-full origin-left rounded-full bg-coral-bright ${
                              active && playing ? "moment-progress" : ""
                            }`}
                            style={
                              active && !playing
                                ? { transform: "scaleX(1)" }
                                : active
                                  ? undefined
                                  : { transform: "scaleX(0)" }
                            }
                          />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

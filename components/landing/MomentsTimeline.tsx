"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { moments, type Moment } from "@/lib/landing";

const MOMENT_MS = 3000;
const slides: Moment[] = [...moments, moments[0]];

function HighlightedComplaint({ moment, active }: { moment: Moment; active: boolean }) {
  const start = moment.complaint.indexOf(moment.highlight);
  if (start < 0) return <>{moment.complaint}</>;
  return (
    <>
      {moment.complaint.slice(0, start)}
      <span className={active ? "question-mark" : undefined}>{moment.highlight}</span>
      {moment.complaint.slice(start + moment.highlight.length)}
    </>
  );
}

export function MomentsTimeline() {
  const reduceMotion = useReducedMotion();
  const [track, setTrack] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const index = track % moments.length;
  const current = moments[index];
  const playing = !reduceMotion && !held && visible;

  useEffect(() => {
    const node = panel.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.45), {
      threshold: [0, 0.45, 0.7],
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setAnimate(true);
      setTrack((value) => (value >= moments.length ? 1 : value + 1));
    }, MOMENT_MS);
    return () => window.clearTimeout(timer);
  }, [playing, track]);

  useEffect(() => {
    if (animate || track !== 0) return;
    const frame = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(frame);
  }, [animate, track]);

  const choose = (next: number) => {
    setHeld(true);
    setAnimate(true);
    setTrack(next);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    if (moved < 12) setHeld(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + moments.length) % moments.length;
    choose(next);
    tabs.current[next]?.focus();
  };

  const finishLoop = () => {
    if (track !== moments.length) return;
    setAnimate(false);
    setTrack(0);
  };

  return (
    <section className="bg-petal py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="h-section max-w-2xl">
            One ordinary day, four <span className="mark-sweep">hard complaints</span> that get explained away
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Sleep, focus, a normal result, and sudden heat. These are illustrated scenes of common complaints, not customer stories.
          </p>
        </Reveal>

        <Reveal className="mt-8 md:mt-10" delay={80}>
          <div
            role="tablist"
            aria-label="Moments in a day"
            className="relative grid grid-cols-4"
            onKeyDown={onKeyDown}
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
            ref={panel}
            id="moment-panel"
            role="tabpanel"
            aria-labelledby={`moment-tab-${current.id}`}
            aria-live={playing ? "off" : "polite"}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              pointerStart.current = null;
            }}
            className="mt-7 overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_60px_rgba(47,24,48,0.12)]"
          >
            <div className="overflow-hidden">
              <div
                className="flex items-stretch"
                onTransitionEnd={(event) => {
                  if (event.target === event.currentTarget) finishLoop();
                }}
                style={{
                  transform: `translateX(-${track * 100}%)`,
                  transition: animate && !reduceMotion ? "transform 520ms cubic-bezier(0.2, 0.7, 0.2, 1)" : "none",
                }}
              >
                {slides.map((moment, slideIndex) => {
                  const logicalActive =
                    track < moments.length ? slideIndex === track : slideIndex === moments.length;
                  return (
                    <article
                      key={`${moment.id}-${slideIndex}`}
                      className="flex h-full w-full shrink-0 flex-col md:grid md:grid-cols-[1.15fr_1fr]"
                      aria-hidden={!logicalActive}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[520px]">
                        <Image
                          src={moment.image}
                          alt={logicalActive ? moment.alt : ""}
                          fill
                          sizes="(max-width: 768px) 100vw, 620px"
                          className={`object-cover ${
                            logicalActive && !reduceMotion ? `moment-zoom${held ? " moment-zoom-paused" : ""}` : ""
                          }`}
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[12px] font-semibold tracking-[0.08em] text-plum shadow-soft backdrop-blur-sm">
                          {moment.time}
                        </span>
                      </div>
                      <div className="flex min-h-[320px] flex-1 flex-col justify-center p-6 md:min-h-[520px] md:p-9">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">
                          {String((slideIndex % moments.length) + 1).padStart(2, "0")} / 04
                        </p>
                        <h3 className="display mt-3 text-[26px] md:text-[32px]">{moment.title}</h3>
                        <p className="mt-4 rounded-2xl bg-butter/80 px-4 py-3 text-[15px] leading-relaxed text-ink">
                          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-coral">
                            The complaint
                          </span>
                          <HighlightedComplaint moment={moment} active={logicalActive} />
                        </p>
                        <p className="mt-3 text-[15px] leading-relaxed text-muted">{moment.pain}</p>
                        <p className="mt-5 border-t border-line pt-4 text-[14px] text-muted">
                          The check asks
                          <span className="mt-1 block font-serif text-xl text-plum">{moment.asks}</span>
                        </p>
                        <span aria-hidden="true" className="mt-5 block h-[3px] overflow-hidden rounded-full bg-plum/10">
                          <span
                            key={`${moment.id}-${slideIndex}-${logicalActive}-${playing}`}
                            className={`block h-full origin-left rounded-full bg-coral-bright ${
                              logicalActive && playing ? "moment-progress" : ""
                            }`}
                            style={
                              logicalActive && !playing
                                ? { transform: "scaleX(1)" }
                                : logicalActive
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
          <p className="mt-3 text-center text-[13px] text-muted">
            {held ? "Paused on this moment." : "Moves on its own. Tap a moment to pause it."}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

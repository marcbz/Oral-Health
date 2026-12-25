"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cast } from "@/lib/characters";

const COUNT = cast.length;
const HALF = Math.floor(COUNT / 2);

function offsetFrom(active: number, index: number): number {
  return ((index - active + COUNT + HALF) % COUNT) - HALF;
}

export function ThoughtCarousel() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [taken, setTaken] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || taken || paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % COUNT), 4200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, taken, paused]);

  const choose = (next: number) => {
    setTaken(true);
    setIndex((next + COUNT) % COUNT);
  };

  const current = cast[index];

  return (
    <section
      aria-label="Thoughts that show up in perimenopause"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <motion.div
        className="relative h-[256px] touch-pan-y overflow-hidden md:h-[330px]"
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) < 36) return;
          choose(info.offset.x < 0 ? index + 1 : index - 1);
        }}
      >
        {cast.map((person, personIndex) => {
          const offset = offsetFrom(index, personIndex);
          const distance = Math.abs(offset);
          const active = offset === 0;
          return (
            <motion.button
              key={person.id}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => choose(personIndex)}
              initial={false}
              animate={{
                x: `${-50 + offset * 74}%`,
                scale: 1 - distance * 0.13,
                opacity: distance > 2 ? 0 : 1,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 27 }}
              style={{ zIndex: 10 - distance, originY: 1 }}
              className={`absolute bottom-0 left-1/2 h-[246px] w-[186px] cursor-pointer overflow-hidden rounded-[26px] md:h-[318px] md:w-[244px] md:rounded-[32px] ${
                active ? "shadow-card" : ""
              }`}
            >
              <Image
                src={person.portrait}
                alt=""
                fill
                priority={Math.abs(offsetFrom(0, personIndex)) <= 1}
                sizes="(max-width: 768px) 186px, 244px"
                className="object-cover"
                draggable={false}
              />
              <span
                className={`absolute inset-0 bg-paper transition-opacity duration-500 ${active ? "opacity-0" : "opacity-30"}`}
              />
            </motion.button>
          );
        })}
      </motion.div>

      <div
        className="relative z-20 mx-auto -mt-9 flex min-h-[96px] max-w-[340px] justify-center px-5 md:-mt-12 md:max-w-[420px]"
        aria-live={taken ? "polite" : "off"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
            transition={{ duration: 0.2 }}
            className="h-fit w-full rounded-[22px] bg-white px-5 py-3.5 text-center shadow-card"
          >
            <p className="text-[13px] font-medium text-coral">A thought that shows up</p>
            <p className="mt-0.5 font-serif text-[18px] leading-snug text-ink md:text-xl">{current.thought}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex justify-center gap-0.5 md:gap-1.5" role="group" aria-label="Choose a thought">
        {cast.map((person, personIndex) => {
          const active = personIndex === index;
          return (
            <button
              key={person.id}
              type="button"
              aria-label={person.thought}
              aria-pressed={active}
              onClick={() => choose(personIndex)}
              className="flex h-12 w-12 items-center justify-center rounded-full"
            >
              <Image
                src={person.face}
                alt=""
                width={44}
                height={44}
                className={`rounded-full border-2 object-cover transition-all duration-300 ${
                  active ? "h-11 w-11 border-plum" : "h-9 w-9 border-white opacity-75 hover:h-10 hover:w-10 hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}

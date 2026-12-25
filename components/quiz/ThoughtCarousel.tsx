"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ThoughtAvatar } from "@/components/quiz/ThoughtAvatar";

const thoughts = [
  { thought: "It used to arrive like clockwork.", variant: 0 },
  { thought: "I wake at 3am, and my mind will not switch off.", variant: 1 },
  { thought: "The numbers looked fine. I still do not feel fine.", variant: 2 },
];

export function ThoughtCarousel() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % thoughts.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const current = thoughts[index];

  return (
    <div className="mt-6 min-h-[108px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.thought}
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: -16 }}
          transition={{ duration: 0.28 }}
        >
          <ThoughtAvatar thought={current.thought} variant={current.variant} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

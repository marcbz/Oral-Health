"use client";

import { motion, useReducedMotion } from "framer-motion";

const palettes = [
  { skin: "#E7C2A4", hair: "#3A2418", shirt: "#E8896A" },
  { skin: "#C98962", hair: "#1C120E", shirt: "#C96A8A" },
  { skin: "#F0D2B8", hair: "#6A3E28", shirt: "#8C6AA8" },
];

type ThoughtAvatarProps = {
  thought: string;
  variant?: number;
  size?: "sm" | "md";
};

export function ThoughtAvatar({ thought, variant = 0, size = "md" }: ThoughtAvatarProps) {
  const reduceMotion = useReducedMotion();
  const palette = palettes[variant % palettes.length];
  const face = size === "sm" ? 56 : 72;

  return (
    <div className="flex items-end gap-3">
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
        transition={reduceMotion ? undefined : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="shrink-0"
      >
        <svg width={face} height={face} viewBox="0 0 72 72" role="img" aria-label="Illustrated person with a thought">
          <circle cx="36" cy="36" r="36" fill="#2A1C36" />
          <circle cx="36" cy="30" r="16" fill={palette.skin} />
          <path d="M18 30c2-16 34-16 36 0-8-8-28-8-36 0Z" fill={palette.hair} />
          <circle cx="30" cy="31" r="1.6" fill="#2A160C" />
          <circle cx="42" cy="31" r="1.6" fill="#2A160C" />
          <path d="M31 38c3 2 7 2 10 0" stroke="#8A4E32" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M18 68c4-14 32-14 36 0" fill={palette.shirt} />
        </svg>
      </motion.div>
      <motion.p
        key={thought}
        initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative max-w-[16rem] rounded-[22px] rounded-bl-md bg-panel px-4 py-3 text-base leading-snug text-ink shadow-soft"
      >
        <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-coral">A thought that shows up</span>
        {thought}
      </motion.p>
    </div>
  );
}

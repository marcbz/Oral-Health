"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Character } from "@/lib/characters";

type ThoughtAvatarProps = {
  thought: string;
  character: Character;
  /** `portrait` becomes a tall picture on wide screens. `row` stays an avatar with a bubble. */
  layout?: "row" | "portrait";
};

function Bubble({ thought, className }: { thought: string; className: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.p
      key={thought}
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94, y: reduceMotion ? 0 : 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
      className={`rounded-[20px] ${className}`}
    >
      <span className="block text-[13px] font-medium text-coral">A thought that shows up</span>
      <span className="mt-0.5 block font-serif text-lg leading-snug text-ink">{thought}</span>
    </motion.p>
  );
}

export function ThoughtAvatar({ thought, character, layout = "row" }: ThoughtAvatarProps) {
  return (
    <>
      <div className={`flex items-center gap-3 ${layout === "portrait" ? "md:hidden" : ""}`}>
        <Image
          src={character.face}
          alt={character.alt}
          width={76}
          height={76}
          className="h-[76px] w-[76px] shrink-0 rounded-full object-cover"
        />
        <Bubble thought={thought} className={`origin-left rounded-bl-md px-4 py-3 ${character.tint}`} />
      </div>
      {layout === "portrait" ? (
        <div className="hidden md:block">
          <div className={`relative aspect-[3/4] overflow-hidden rounded-[32px] ${character.tint}`}>
            <Image src={character.portrait} alt={character.alt} fill sizes="340px" className="object-cover" />
          </div>
          <Bubble
            thought={thought}
            className="relative z-10 mx-auto -mt-14 w-[86%] origin-bottom bg-white px-5 py-4 shadow-card"
          />
        </div>
      ) : null}
    </>
  );
}

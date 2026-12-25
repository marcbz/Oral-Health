"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { signs } from "@/lib/landing";

type SignsExplorerProps = {
  marked: string[];
  onToggle: (id: string) => void;
  onStart: () => void;
};

const CARD_MS = 3400;

export function SignsExplorer({ marked, onToggle, onStart }: SignsExplorerProps) {
  const reduceMotion = useReducedMotion();
  const count = marked.length;
  const rail = useRef<HTMLUListElement>(null);
  const card = useRef(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = rail.current;
    // Desktop shows every card, so there is nothing to scroll.
    if (!node || reduceMotion || paused || !visible || window.innerWidth >= 768) return;

    const timer = window.setInterval(() => {
      const cards = node.children.length;
      card.current = (card.current + 1) % cards;
      const target = node.children[card.current] as HTMLElement;
      const left = target.offsetLeft - (node.clientWidth - target.offsetWidth) / 2;
      node.scrollTo({ left, behavior: "smooth" });
    }, CARD_MS);

    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, visible]);

  const hold = () => setPaused(true);

  return (
    <section id="signs" className="py-16 md:py-24">
      <Reveal className="shell">
        <h2 className="h-section max-w-2xl">The 7 signs, and what they get mistaken for</h2>
        <p className="mt-4 max-w-xl text-muted">
          Tap the ones that feel familiar. The check asks about each of them.
          <span className="md:hidden"> The cards move on their own, and stop when you touch them.</span>
        </p>
      </Reveal>

      <Reveal className="mt-8 md:mt-10" delay={80}>
        <ul
          ref={rail}
          className="rail flex gap-4 overflow-x-auto px-5 pb-4 md:mx-auto md:grid md:max-w-sales md:grid-cols-4 md:gap-5 md:overflow-visible md:px-8 md:pb-0"
          onPointerDown={hold}
          onTouchStart={hold}
          onWheel={hold}
          onFocus={hold}
        >
          {signs.map((sign, index) => {
            const id = sign.character.id;
            const active = marked.includes(id);
            return (
              <li
                key={id}
                className="sign-in w-[74vw] max-w-[290px] shrink-0 snap-center md:w-auto md:max-w-none"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    hold();
                    onToggle(id);
                  }}
                  className={`group flex h-full w-full flex-col overflow-hidden rounded-card border bg-white text-left transition duration-300 active:scale-[0.985] md:hover:-translate-y-1 md:hover:shadow-card ${
                    active ? "border-plum shadow-card ring-1 ring-plum" : "border-line shadow-soft"
                  }`}
                >
                  <span className={`relative block aspect-[5/4] w-full overflow-hidden ${sign.character.tint}`}>
                    <Image
                      src={sign.character.portrait}
                      alt={sign.character.alt}
                      fill
                      sizes="(max-width: 768px) 290px, 270px"
                      className="sign-photo object-cover object-[50%_42%]"
                    />
                    <span
                      className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full transition duration-300 ${
                        active ? "bg-plum text-white" : "bg-white/90 text-plum"
                      }`}
                    >
                      <Icon key={String(active)} name={active ? "check" : "plus"} className="pop-in h-5 w-5" />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-serif text-[22px] leading-tight text-ink">{sign.title}</span>
                    <span className="mt-2 text-[15px] leading-relaxed text-muted">{sign.body}</span>
                    <span className="mt-auto pt-4 text-[15px] text-ink">
                      Mistaken for <span className="font-medium text-coral">{sign.mistakenFor}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
          <li className="w-[74vw] max-w-[290px] shrink-0 snap-center md:w-auto md:max-w-none">
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-card bg-plum p-6 text-white">
              <div>
                <p className="font-serif text-[64px] leading-none tabular-nums">
                  {count}
                  <span className="text-[28px] text-white/60"> of {signs.length}</span>
                </p>
                <div className="mt-4 flex gap-1.5" aria-hidden="true">
                  {signs.map((sign, index) => (
                    <span
                      key={sign.title}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                        index < count ? "bg-coral-bright" : "bg-white/20"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-5 text-base text-white/85" aria-live="polite">
                  {count === 0
                    ? "Not sure yet? The check describes each one, so you only choose what happened."
                    : count === 1
                      ? "One feels familiar. See how it fits with everything else."
                      : `${count} feel familiar. See what they look like as one pattern.`}
                </p>
              </div>
              <Button type="button" variant="light" arrow className="cta-breathe mt-6 w-full" onClick={onStart}>
                Take the check
              </Button>
            </div>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}

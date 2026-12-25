"use client";

import { useState } from "react";
import { FinalCall } from "@/components/landing/FinalCall";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MomentsTimeline } from "@/components/landing/MomentsTimeline";
import { SignsExplorer } from "@/components/landing/SignsExplorer";
import { ThoughtCarousel } from "@/components/quiz/ThoughtCarousel";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { faqs, signs } from "@/lib/landing";

export function Landing({ onStart }: { onStart: () => void }) {
  const [marked, setMarked] = useState<string[]>([]);

  const toggleSign = (id: string) => {
    setMarked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <>
      <main id="main" className="overflow-x-clip">
        <section className="bg-gradient-to-b from-petal to-paper pb-6 pt-6 md:pb-10 md:pt-9">
          <div className="mx-auto max-w-[980px] px-5 text-center">
            <h1 className="display rise-in text-[17px] !leading-[1.25] min-[360px]:text-[20px] md:text-[36px]">
              Over 85% of Women Aged 35–59 in{" "}
              <span className="mark-sweep">Perimenopause Didn’t Recognize</span>{" "}
              <span className="keyword text-coral">These 7 Hidden Signs</span> at First
            </h1>
            <p
              className="rise-in mx-auto mt-3 max-w-[620px] text-[14px] leading-relaxed text-muted md:mt-4 md:text-[15px]"
              style={{ animationDelay: "80ms" }}
            >
              Nearly 1 in 4 women experience symptoms severe enough to disrupt daily life. Discover what your symptoms could reveal about your hormonal stage in just 2 minutes.
            </p>
            <div className="rise-in mt-5 hidden md:block" style={{ animationDelay: "160ms" }}>
              <Button type="button" arrow className="cta-breathe min-h-[58px] whitespace-nowrap px-8 text-[18px]" onClick={onStart}>
                Check Your Perimenopause Now
              </Button>
            </div>
          </div>
          <div className="rise-in mt-5" style={{ animationDelay: "200ms" }}>
            <ThoughtCarousel />
          </div>
        </section>

        <div className="shell">
          <div className="border-y border-line py-5 md:py-6">
            <TrustStrip />
          </div>
        </div>

        <SignsExplorer marked={marked} onToggle={toggleSign} onStart={onStart} />
        <MomentsTimeline />
        <HowItWorks onStart={onStart} />

        <section id="faq" className="shell py-16 md:py-24">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal>
              <h2 className="h-section">Good questions to ask first</h2>
              <p className="mt-4 max-w-sm text-muted">
                What the check does, what it does not do, and what happens to what you share.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <Accordion items={faqs.map((item) => ({ title: item.question, content: item.answer }))} defaultOpen={0} />
            </Reveal>
          </div>
        </section>

        <FinalCall onStart={onStart} />
      </main>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
        {marked.length > 0 ? (
          <p className="fade-in mb-2 text-center text-sm font-medium text-coral" aria-live="polite">
            You marked {marked.length} of {signs.length} signs
          </p>
        ) : null}
        <Button
          type="button"
          arrow
          className="cta-breathe min-h-[58px] w-full whitespace-nowrap px-4 text-[15px] min-[360px]:text-[16px] min-[390px]:px-6 min-[390px]:text-[18px]"
          onClick={onStart}
        >
          Check Your Perimenopause Now
        </Button>
      </div>
    </>
  );
}

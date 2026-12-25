"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { OfferGallery } from "@/components/offer/OfferGallery";
import { GuideSample } from "@/components/offer/guideSamples";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { track } from "@/lib/analytics";
import { buildCheckoutUrl } from "@/lib/checkout";
import { SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT, PRODUCT_NAME } from "@/lib/product";
import { isPatternId } from "@/lib/quiz/patterns";
import { CHECKOUT_CLICKED_KEY, COUPON_KEY, writeSessionFlag } from "@/lib/storage";

const benefits = [
  "Keep track of the changes happening in your body.",
  "Organize symptoms and important dates.",
  "Know what to discuss during your next appointment.",
  "Prepare thoughtful questions, even when previous tests were described as normal.",
  "Keep your experiences organized in one place.",
];

const trust: { icon: IconName; title: string; body: string }[] = [
  { icon: "moon", title: "Track your symptoms", body: "A simple way to record changes over time." },
  { icon: "calendar", title: "Appointment ready", body: "Keep your concerns and questions organized." },
  { icon: "page", title: "Easy to use", body: "Simple worksheets designed for everyday use." },
  { icon: "shield", title: "30-day guarantee", body: "A money-back guarantee, as described at checkout." },
];

const inside = [
  { id: "map" as const, title: "Your personal stage map", body: "See your relevant dates, cycle history, and important changes in one organized place." },
  { id: "tracker" as const, title: "Your symptom tracker", body: "Track sleep, heat changes, mood, focus, aches, and other symptoms." },
  { id: "script" as const, title: "Your appointment preparation script", body: "Prepare a short explanation of what has changed, what concerns you most, and what you want to discuss." },
  { id: "questions" as const, title: "Questions worth asking", body: "Organize questions about symptoms, previous tests, and what further evaluation may be appropriate." },
  { id: "weeks" as const, title: "Your next-weeks tracking sheets", body: "Keep a simple record of what happens over time." },
];

const details = [
  {
    title: "How it arrives",
    content: "It is a digital PDF, delivered after checkout. Read it on a screen or print the pages you want to write on. Nothing is shipped.",
  },
  {
    title: "The 30-day guarantee",
    content: "A 30-day money-back guarantee applies to the workbook, as described at checkout.",
  },
  {
    title: "What it does not do",
    content: "It helps you track what you have noticed and prepare questions for a clinician. It does not diagnose or treat any condition.",
  },
];

const faqs = [
  { title: "What exactly is The Stage Guide?", content: "It is a digital workbook for writing down cycle changes, symptoms, and the questions you want to take to an appointment." },
  { title: "What will I receive after purchasing?", content: "You receive The Stage Guide as a digital PDF after checkout. Nothing is shipped." },
  { title: "Is this a physical product or a digital PDF?", content: "It is a digital PDF. You can read it on a screen or print the pages you want to write on." },
  { title: "Can I use it on my phone?", content: "Yes. It is a PDF, so you can open it on a phone, tablet, or computer." },
  { title: "Can I print the worksheets?", content: "Yes. Print the pages you want to fill in by hand." },
  { title: "Is this a medical diagnosis?", content: "No. The guide helps you organize what you have noticed. It does not diagnose perimenopause, name an exact hormonal stage, or interpret laboratory results." },
  { title: "Does it replace a healthcare appointment?", content: "No. It helps you prepare for a conversation with a healthcare professional. It does not replace that appointment." },
  { title: "What if I have had a hysterectomy or other surgery?", content: "The usual cycle timeline may not fit. The guide still gives you a place to record what changed and what you want explained." },
  { title: "What if I use a hormonal IUD?", content: "A hormonal IUD can change bleeding. The guide does not interpret that for you. It helps you write down what you notice and what you want to ask." },
  { title: "What if my blood tests were described as normal?", content: "A normal result does not have to end the conversation. The guide helps you organize the symptoms and questions you still want to discuss. It does not interpret laboratory results." },
  { title: "Is this a recurring payment?", content: "No. The Stage Guide is a one-time purchase of $27. There is no subscription." },
  { title: "What if I'm not satisfied with my purchase?", content: "A 30-day money-back guarantee applies, as described at checkout." },
];

/** Genuine reviews only. Leave empty until real customer feedback exists. */
const reviews: { name: string; quote: string }[] = [];

const nav = [
  { href: "#inside", label: "What's inside" },
  { href: "#how", label: "How it works" },
  ...(reviews.length > 0 ? [{ href: "#stories", label: "Customer stories" }] : []),
  { href: "#faq", label: "FAQs" },
];

function PurchaseOffer({
  href,
  onCheckout,
  buyId,
}: {
  href: string;
  onCheckout: () => void;
  buyId?: string;
}) {
  return (
    <div>
      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">{PRODUCT_NAME}</p>
      <p className="mt-2 font-serif text-[40px] leading-none sm:text-[44px]">${SALE_PRICE}</p>
      <p className="mt-2 text-[15px] text-muted">One-time purchase. No subscription.</p>
      <Button
        href={href}
        arrow
        id={buyId}
        data-guide-buy=""
        onClick={onCheckout}
        className="mt-4 w-full whitespace-nowrap sm:mt-5"
      >
        <span className="sm:hidden">Get my guide — ${SALE_PRICE}</span>
        <span className="hidden sm:inline">Get my Stage Guide — ${SALE_PRICE}</span>
      </Button>
      <ul className="mt-4 grid grid-cols-3 gap-2 text-center text-[13px] font-medium text-ink">
        <li>Digital PDF</li>
        <li>One-time payment</li>
        <li>30-day guarantee</li>
      </ul>
      <p className="mt-3 text-[13px] leading-relaxed text-muted sm:mt-4 sm:text-[14px]">
        Delivered as a digital PDF after checkout. Nothing is shipped. Educational workbook only. It does not diagnose or treat any condition, and it does not replace a conversation with a clinician.
      </p>
    </div>
  );
}

export function StageGuidePage() {
  const searchParams = useSearchParams();
  const patternParam = searchParams.get("pattern");
  const scoreParam = searchParams.get("score");
  const pattern = isPatternId(patternParam) ? patternParam : undefined;
  const score = scoreParam && Number.isFinite(Number(scoreParam)) ? Number(scoreParam) : undefined;
  const coupon = searchParams.get("coupon") === "STAY10" ? "STAY10" : undefined;
  const [revealedCoupon, setRevealedCoupon] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [finalBuyVisible, setFinalBuyVisible] = useState(false);
  const href = buildCheckoutUrl({ pattern, score, coupon: revealedCoupon ? "STAY10" : coupon });

  useEffect(() => {
    const storedCoupon = window.sessionStorage.getItem(COUPON_KEY);
    setRevealedCoupon(storedCoupon === "STAY10" && searchParams.get("coupon") === "STAY10");
  }, [searchParams]);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let finalObserver: IntersectionObserver | null = null;
    const bind = () => {
      observer?.disconnect();
      const target = Array.from(document.querySelectorAll<HTMLElement>("[data-guide-buy]")).find(
        (element) => element.getClientRects().length > 0,
      );
      if (!target) return;
      observer = new IntersectionObserver(([entry]) => {
        setShowSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      observer.observe(target);
    };
    const endTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-guide-end]"));
    const visibleEnds = new Set<Element>();
    if (endTargets.length > 0) {
      finalObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleEnds.add(entry.target);
          else visibleEnds.delete(entry.target);
        });
        setFinalBuyVisible(visibleEnds.size > 0);
      });
      endTargets.forEach((element) => finalObserver?.observe(element));
    }
    const previousPadding = document.documentElement.style.scrollPaddingBottom;
    const narrow = window.matchMedia("(max-width: 767px)");
    const applyPadding = () => {
      document.documentElement.style.scrollPaddingBottom = narrow.matches ? "6.5rem" : previousPadding;
    };
    applyPadding();
    narrow.addEventListener("change", applyPadding);
    bind();
    window.addEventListener("resize", bind);
    return () => {
      observer?.disconnect();
      finalObserver?.disconnect();
      narrow.removeEventListener("change", applyPadding);
      document.documentElement.style.scrollPaddingBottom = previousPadding;
      window.removeEventListener("resize", bind);
    };
  }, []);

  const onCheckout = () => {
    writeSessionFlag(CHECKOUT_CLICKED_KEY);
    track("InitiateCheckout", { pattern, score });
  };

  return (
    <div className={`bg-paper text-ink ${showSticky && !finalBuyVisible ? "pb-28" : ""} md:pb-0`}>
      <a href="#guide-main" className="skip-link">
        Skip to the guide
      </a>
      <p className="bg-plum px-4 py-2 text-center text-[12px] font-medium text-white sm:py-2.5 sm:text-[13px] md:text-[14px]">
        Your guide to understanding, tracking, and organizing your changing symptoms.
      </p>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3">
          <Wordmark />
          <nav className="hidden items-center gap-6 text-[15px] text-ink md:flex" aria-label="Product">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <Button href={href} size="sm" onClick={onCheckout} className="hidden md:inline-flex">
            Get the guide
          </Button>
          <Button href={href} size="sm" onClick={onCheckout} className="shrink-0 whitespace-nowrap md:hidden">
            Get the guide
          </Button>
        </div>
        <nav className="flex gap-4 overflow-x-auto border-t border-line px-5 py-2 text-[14px] text-ink md:hidden" aria-label="Product sections">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="shrink-0 py-1">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="guide-main">
        {revealedCoupon ? (
          <p className="mx-auto mt-6 max-w-[1160px] bg-butter px-5 py-3 text-[15px] md:px-5">
            Your exit offer is ready. Use code <strong>STAY10</strong> at checkout for $10 off.
          </p>
        ) : null}
        <section className="mx-auto grid max-w-[1160px] gap-8 px-5 py-4 md:grid-cols-2 md:items-start md:gap-x-14 md:gap-y-8 md:py-14">
          <div className="md:col-start-2 md:row-start-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">A practical perimenopause companion</p>
            <h1 className="display mt-2 text-[30px] sm:mt-3 sm:text-[34px] md:text-[48px]">Your symptoms deserve more than a few notes on your phone.</h1>
            <p className="mt-3 text-[16px] leading-relaxed text-muted sm:mt-4 sm:text-[17px]">
              The Stage Guide helps you organize the changes you&apos;ve noticed, track your symptoms, and prepare for more confident conversations at your next healthcare appointment.
            </p>
            <div className="mt-5 md:mt-6">
              <PurchaseOffer href={href} onCheckout={onCheckout} buyId="guide-buy" />
            </div>
          </div>
          <div className="md:col-start-1 md:row-span-2 md:row-start-1">
            <OfferGallery />
          </div>
          <div className="md:col-start-2 md:row-start-2">
            <ul className="space-y-2.5">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 text-[16px] text-ink">
                  <Icon name="check" className="mt-1 h-4 w-4 text-coral" />
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Accordion items={details} compact />
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-white">
          <ul className="mx-auto grid max-w-[1160px] gap-6 px-5 py-8 sm:grid-cols-2 md:grid-cols-4">
            {trust.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage text-plum">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{item.title}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-muted">{item.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto grid max-w-[1160px] gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-14 md:py-20">
          <div>
            <h2 className="display text-[32px] md:text-[42px]">When everything feels different, it&apos;s hard to keep track of it all.</h2>
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-muted">
              <p>One week, your sleep changes. Then your mood feels different. You start forgetting things more often, or you notice changes in your cycle that are difficult to explain.</p>
              <p>When you finally get an appointment, it&apos;s easy to forget half the things you wanted to mention. You shouldn&apos;t have to rely on memory alone.</p>
              <p>The Stage Guide gives you a simple place to write things down, recognize what has changed, and prepare for a more organized healthcare conversation.</p>
            </div>
          </div>
          <ol className="border border-line bg-white">
            {[
              ["Changes you notice", "The shift in sleep, mood, focus, or your cycle."],
              ["Symptoms you record", "A written note, instead of a half-remembered detail."],
              ["Questions you prepare", "What you want explained, including after a normal result."],
              ["What you bring", "Your notes and questions, ready for the appointment."],
            ].map(([title, body], index, steps) => (
              <li key={title} className="relative flex gap-4 px-5 py-5">
                {index < steps.length - 1 ? (
                  <span aria-hidden="true" className="absolute bottom-0 left-[2.15rem] top-12 w-px bg-plum/15" />
                ) : null}
                <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-petal font-serif text-[15px] text-plum">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-serif text-xl text-ink">{title}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-muted">{body}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section id="inside" className="scroll-mt-36 bg-[#f7f1ea] py-16 md:scroll-mt-24 md:py-20">
          <div className="mx-auto max-w-[1160px] px-5">
            <h2 className="display max-w-2xl text-[32px] md:text-[42px]">Here&apos;s what you&apos;ll actually get inside The Stage Guide.</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">
              These are sample pages, so you can see the kind of notes and worksheets the guide is built around. The finished PDF layout may differ.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {inside.map((item) => (
                <article key={item.id} className="flex h-full flex-col overflow-hidden border border-line bg-white">
                  <div className="flex min-h-[440px] flex-col">
                    <GuideSample id={item.id} fill />
                  </div>
                  <div className="border-t border-line p-5">
                    <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {reviews.length > 0 ? (
          <section id="stories" className="mx-auto max-w-[1160px] scroll-mt-36 px-5 py-16 md:scroll-mt-24">
            <h2 className="display text-[32px] md:text-[42px]">Real experiences. A more organized way forward.</h2>
            <p className="mt-3 max-w-2xl text-muted">Every woman&apos;s experience is different. We&apos;re here to help make it easier to keep track of yours.</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {reviews.map((review) => (
                <li key={review.name} className="border border-line bg-white p-5">
                  <p className="text-[16px] leading-relaxed text-ink">{review.quote}</p>
                  <p className="mt-3 text-sm font-semibold text-plum">{review.name}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="how" className="mx-auto max-w-[1160px] scroll-mt-36 px-5 py-16 md:scroll-mt-24 md:py-20">
          <h2 className="display max-w-2xl text-[32px] md:text-[42px]">A simple way to make more sense of what you&apos;ve been experiencing.</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3 md:items-stretch">
            <li className="flex h-full flex-col border border-line bg-white">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[340px] md:flex-1">
                <Image
                  src="/images/scene-calendar.webp"
                  alt="Illustrated scene of a woman writing in a notebook at a kitchen table"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">Step 1</p>
                <h3 className="mt-2 font-serif text-2xl">Write it down</h3>
                <p className="mt-2 text-[15px] text-muted">Record the symptoms and changes you&apos;ve noticed.</p>
              </div>
            </li>
            <li className="flex h-full flex-col border border-line bg-white">
              <div className="flex flex-col md:min-h-[340px] md:flex-1">
                <GuideSample id="tracker" fill />
              </div>
              <div className="border-t border-line p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">Step 2</p>
                <h3 className="mt-2 font-serif text-2xl">Keep track</h3>
                <p className="mt-2 text-[15px] text-muted">Use the worksheets to organize your experiences over time.</p>
              </div>
            </li>
            <li className="flex h-full flex-col border border-line bg-white">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[340px] md:flex-1">
                <Image
                  src="/images/scene-waiting-room.webp"
                  alt="Illustrated scene of a woman with a notebook, preparing for an appointment"
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
              <div className="p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">Step 3</p>
                <h3 className="mt-2 font-serif text-2xl">Prepare for your appointment</h3>
                <p className="mt-2 text-[15px] text-muted">Bring your notes and questions to your healthcare professional.</p>
              </div>
            </li>
          </ol>
          <p className="mt-4 text-[13px] leading-relaxed text-muted">
            The women pictured are illustrated scenes, not customers.
          </p>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1160px] px-5">
            <h2 className="display max-w-2xl text-[32px] md:text-[42px]">Stop trying to remember everything. Start keeping track.</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 md:items-stretch">
              <div className="h-full border border-line p-6">
                <h3 className="font-serif text-2xl">Without a structured guide</h3>
                <ul className="mt-4 space-y-3 text-[16px] text-muted">
                  <li className="flex gap-3"><span aria-hidden="true">–</span>Trying to remember when symptoms started.</li>
                  <li className="flex gap-3"><span aria-hidden="true">–</span>Forgetting details during appointments.</li>
                  <li className="flex gap-3"><span aria-hidden="true">–</span>Having notes scattered across different places.</li>
                  <li className="flex gap-3"><span aria-hidden="true">–</span>Finding it difficult to explain what has changed.</li>
                </ul>
              </div>
              <div className="h-full bg-plum p-6 text-white">
                <h3 className="font-serif text-2xl">With The Stage Guide</h3>
                <ul className="mt-4 space-y-3 text-[16px] text-white/90">
                  <li className="flex gap-3"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />A clear place for important dates.</li>
                  <li className="flex gap-3"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />Symptoms recorded in one location.</li>
                  <li className="flex gap-3"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />Questions prepared in advance.</li>
                  <li className="flex gap-3"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />An organized summary to reference during appointments.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-plum-deep px-5 py-16 text-white md:py-20">
          <div className="mx-auto max-w-[760px] text-center">
            <div className="mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/35">
              <span className="font-serif text-[30px] leading-none">30</span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-coral-soft">Days</span>
            </div>
            <h2 className="display mt-4 text-[32px] text-white md:text-[44px]">Try The Stage Guide with confidence.</h2>
            <p className="mt-3 font-serif text-2xl text-white">30-day money-back guarantee.</p>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/80">
              Use the Stage Guide and see whether it helps you organize your symptoms, document changes, and prepare for your healthcare appointments. A 30-day money-back guarantee applies, as described at checkout.
            </p>
            <p className="mt-4 text-[15px]">
              <Link href="/terms" className="underline underline-offset-4">
                Read the refund terms
              </Link>
            </p>
          </div>
        </section>

        <section id="faq" data-guide-end="" className="mx-auto max-w-[760px] scroll-mt-36 px-5 py-16 pb-28 md:scroll-mt-24 md:py-20">
          <h2 className="display text-[32px] md:text-[42px]">Questions before you get started?</h2>
          <div className="mt-6">
            <Accordion items={faqs} />
          </div>
        </section>

        <section data-guide-end="" className="border-t border-line bg-[#f7f1ea] py-16">
          <div className="mx-auto grid max-w-[960px] items-center gap-8 px-5 md:grid-cols-[0.8fr_1fr]">
            <div className="relative aspect-square overflow-hidden bg-petal">
              <Image src={PRODUCT_IMAGE} alt={PRODUCT_IMAGE_ALT} fill sizes="360px" className="object-cover" />
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">{PRODUCT_NAME}</p>
              <h2 className="display mt-3 text-[32px] md:text-[40px]">Everything you need to get your experiences organized in one place.</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">
                Start keeping track of the changes you&apos;ve noticed and prepare for your next healthcare conversation with The Stage Guide.
              </p>
              <p className="mt-5 font-serif text-[40px] leading-none">${SALE_PRICE}</p>
              <p className="mt-2 text-[15px] text-muted">One-time payment. No subscription. 30-day money-back guarantee.</p>
              <Button href={href} arrow onClick={onCheckout} className="mt-5 w-full md:w-auto">
                Get my Stage Guide for ${SALE_PRICE}
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer data-guide-end="" className="bg-plum-deep px-5 py-12 text-white">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Wordmark light />
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/75">
              Plain-language perimenopause education. The Stage Guide is a digital workbook for notes and appointment preparation.
            </p>
          </div>
          <nav aria-label="Legal" className="flex flex-col gap-2 text-[15px] text-white/90">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms and conditions</Link>
            <Link href="/terms">Refunds and guarantee</Link>
            <Link href="/disclaimer">Medical disclaimer</Link>
          </nav>
        </div>
        <div className="mx-auto mt-8 max-w-[1160px] space-y-2 border-t border-white/15 pt-6 text-[13px] leading-relaxed text-white/70">
          <p>MenoWise is educational. It does not diagnose or treat any condition, and it does not replace a conversation with a clinician.</p>
          <p>The women pictured are fictional characters created with AI. They are not customers.</p>
        </div>
      </footer>

      {showSticky && !finalBuyVisible ? (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-paper px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
          <p className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[14px] font-semibold">{PRODUCT_NAME}</span>
            <span className="text-[13px] text-muted">${SALE_PRICE} · one-time</span>
          </p>
          <Button href={href} size="sm" onClick={onCheckout}>
            Get my guide
          </Button>
        </div>
      ) : null}
    </div>
  );
}

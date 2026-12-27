import Image from "next/image";
import Link from "next/link";
import { OfferBuyButton, OfferCheckoutProvider } from "@/components/offer/OfferCheckout";
import { OfferGallery } from "@/components/offer/OfferGallery";
import { OfferStickyBuy } from "@/components/offer/OfferStickyBuy";
import { GuideSample } from "@/components/offer/guideSamples";
import { ExitIntentPopup } from "@/components/result/ExitIntentPopup";
import { Accordion } from "@/components/ui/Accordion";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Wordmark } from "@/components/ui/Wordmark";
import { LIST_PRICE, SALE_PRICE, SAVE_AMOUNT } from "@/lib/pricing";
import { PRODUCT_NAME } from "@/lib/product";
import type { PatternId } from "@/lib/quiz/patterns";

const bundle = [
  "The Stage Guide e-book",
  "Symptom checklist",
  "Cycle and stage map",
  "Symptom tracker",
  "Appointment cheat sheet",
  "Questions worth asking",
  "Next-weeks tracking sheets",
];

const benefits: { icon: IconName; text: string }[] = [
  { icon: "page", text: "Keep the dates, symptoms, and questions in one PDF." },
  { icon: "check", text: "Walk into the visit with a short script, not a fading memory." },
  { icon: "print", text: "Print the pages you want to write on, or fill them on a screen." },
];

const trust: { icon: IconName; title: string }[] = [
  { icon: "download", title: "Digital PDF" },
  { icon: "print", title: "Printable pages" },
  { icon: "shield", title: "30-day guarantee" },
  { icon: "check", title: "One-time payment" },
  { icon: "page", title: "Phone or computer" },
  { icon: "lock", title: "Educational only" },
];

const inside = [
  { id: "checklist" as const, title: "Symptom checklist", body: "Mark sleep, cycle, heat, mood, focus, and aches while the detail is still clear." },
  { id: "map" as const, title: "Cycle and stage map", body: "Keep the dates and the changes you want explained in one place." },
  { id: "tracker" as const, title: "Symptom tracker", body: "See whether the same changes keep showing up across the weeks." },
  { id: "script" as const, title: "Appointment cheat sheet", body: "A short note for what changed, what concerns you, and what you want to ask." },
  { id: "questions" as const, title: "Questions worth asking", body: "Prepare the questions, including after a result described as normal." },
  { id: "weeks" as const, title: "Next-weeks tracking", body: "A simple record of what happens once you start writing it down." },
];

const details = [
  {
    title: "What you receive",
    content:
      "One digital PDF after checkout. It includes the e-book, checklist, stage map, tracker, appointment cheat sheet, question list, and tracking sheets. Nothing is shipped.",
  },
  {
    title: "How to use it",
    content: "Read it on a phone, tablet, or computer, or print the pages you want to fill in by hand.",
  },
  {
    title: "The 30-day guarantee",
    content: "A 30-day money-back guarantee applies to the workbook, as described at checkout.",
  },
  {
    title: "What it does not do",
    content: "It helps you track what you have noticed and prepare questions. It does not diagnose or treat any condition, and it does not replace a clinician.",
  },
];

const faqs = [
  { title: "What exactly is The Stage Guide?", content: "It is a digital workbook. One PDF holds the e-book, a symptom checklist, a stage map, a tracker, an appointment cheat sheet, questions, and tracking sheets." },
  { title: "What will I receive after purchasing?", content: "You receive one digital PDF after checkout. The pages listed on this page are included in that PDF. Nothing is shipped." },
  { title: "Is this a physical product or a digital PDF?", content: "It is a digital PDF. You can read it on a screen or print the pages you want to write on." },
  { title: "Can I use it on my phone?", content: "Yes. It is a PDF, so you can open it on a phone, tablet, or computer." },
  { title: "Can I print the worksheets?", content: "Yes. Print the checklist, tracker, cheat sheet, and tracking pages you want to fill in by hand." },
  { title: "Is this a medical diagnosis?", content: "No. The guide helps you organize what you have noticed. It does not diagnose perimenopause, name an exact hormonal stage, or interpret laboratory results." },
  { title: "Does it replace a healthcare appointment?", content: "No. It helps you prepare for a conversation with a healthcare professional. It does not replace that appointment." },
  { title: "What if I have had a hysterectomy or other surgery?", content: "The usual cycle timeline may not fit. The guide still gives you a place to record what changed and what you want explained." },
  { title: "What if I use a hormonal IUD?", content: "A hormonal IUD can change bleeding. The guide does not interpret that for you. It helps you write down what you notice and what you want to ask." },
  { title: "What if my blood tests were described as normal?", content: "A normal result does not have to end the conversation. The guide helps you organize the symptoms and questions you still want to discuss. It does not interpret laboratory results." },
  { title: "Is this a recurring payment?", content: `No. The Stage Guide is a one-time purchase of $${SALE_PRICE}. There is no subscription.` },
  { title: "What if I'm not satisfied with my purchase?", content: "A 30-day money-back guarantee applies, as described at checkout." },
];

const reviews: { name: string; quote: string }[] = [];

const nav = [
  { href: "#inside", label: "What's inside" },
  { href: "#uses", label: "How to use it" },
  ...(reviews.length > 0 ? [{ href: "#stories", label: "Customer stories" }] : []),
  { href: "#faq", label: "FAQs" },
];

function PriceLine() {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="font-serif text-[40px] leading-none text-ink">${SALE_PRICE}</span>
      <span className="text-lg text-muted line-through">${LIST_PRICE}</span>
      <span className="rounded-full bg-petal px-3 py-1 text-sm font-semibold text-coral">Save ${SAVE_AMOUNT}</span>
    </p>
  );
}

function BundleCard() {
  return (
    <div className="overflow-hidden rounded-[22px] border-2 border-plum bg-white shadow-soft">
      <div className="flex items-center justify-between gap-3 bg-plum px-4 py-3 text-white">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coral-soft">One bundle</p>
          <p className="font-serif text-[22px] leading-tight">Everything included</p>
        </div>
        <p className="font-serif text-[28px] leading-none">${SALE_PRICE}</p>
      </div>
      <ul className="grid gap-x-4 px-4 py-3 sm:grid-cols-2">
        {bundle.map((item) => (
          <li key={item} className="flex items-center gap-2 py-1.5 text-[14px] font-medium text-ink">
            <Icon name="check" className="h-4 w-4 text-coral" />
            {item}
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-4 py-3 text-[13px] leading-relaxed text-muted">
        One payment. One PDF. These pieces are included together, not sold as separate books.
      </p>
    </div>
  );
}

export function StageGuidePage({
  pattern,
  score,
  coupon,
}: {
  pattern?: PatternId;
  score?: number;
  coupon?: string;
}) {
  return (
    <OfferCheckoutProvider pattern={pattern} score={score} coupon={coupon}>
      <div className="overflow-x-clip bg-paper pb-28 text-ink md:pb-0">
        <a href="#guide-main" className="skip-link">
          Skip to the guide
        </a>
        <p className="flex items-center justify-center gap-2 bg-white px-4 py-2.5 text-center text-[14px] font-medium text-ink">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-ink/40 text-[12px]" aria-hidden="true">
            ↺
          </span>
          30-day guarantee. Get your money back.
        </p>
        <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-3 px-4 py-2.5 md:px-6">
            <Wordmark />
            <nav className="hidden items-center gap-6 text-[15px] text-ink md:flex" aria-label="Product">
              {nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <OfferBuyButton size="sm" arrow={false} className="whitespace-nowrap px-4">
              Get the guide
            </OfferBuyButton>
          </div>
          <nav className="flex gap-4 overflow-x-auto border-t border-line px-4 py-2 text-[13px] text-ink md:hidden" aria-label="Product sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="shrink-0">
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <main id="guide-main">
          <section className="bg-white">
            <div className="mx-auto max-w-[720px] px-4 pb-8 pt-6 md:px-6 md:pt-10">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h1 className="text-[28px] font-bold leading-[1.05] tracking-tight text-[#1b2a4a] md:text-[40px]">
                    The Stage Guide
                  </h1>
                  <p className="mt-1 text-[16px] leading-snug text-muted md:text-[18px]">
                    One PDF. Dates, symptoms, and questions in one place.
                  </p>
                </div>
                <div className="flex shrink-0 items-start gap-2 pt-1">
                  <Icon name="shield" className="mt-0.5 h-8 w-8 text-[#1b2a4a]" />
                  <div>
                    <p className="text-[11px] font-bold uppercase leading-tight tracking-[0.04em] text-[#1b2a4a]">30 day guarantee</p>
                    <p className="mt-0.5 max-w-[9.5rem] text-[12px] leading-tight text-muted">Money back, as described at checkout.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <OfferGallery />
              </div>

              <h2 className="mt-6 text-[26px] font-bold uppercase leading-[1.15] tracking-tight text-[#1b2a4a] md:text-[32px]">
                {PRODUCT_NAME}
              </h2>
              <ul className="mt-4 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit.text} className="flex items-start gap-3">
                    <Icon name={benefit.icon} className="mt-0.5 h-5 w-5 text-[#1b2a4a]" />
                    <span className="text-[16px] italic leading-snug text-ink">{benefit.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <PriceLine />
                <p className="mt-1 text-[14px] text-muted">One-time purchase. No subscription.</p>
              </div>
              <div className="mt-4">
                <BundleCard />
              </div>
              <p className="mt-3 text-center text-[13px] text-muted">Digital PDF after checkout. Nothing is shipped.</p>
              <div className="mt-5">
                <Accordion items={details} compact />
              </div>
            </div>
          </section>

          <section className="border-y border-line bg-white">
            <ul className="mx-auto grid max-w-[1160px] grid-cols-2 gap-3 px-4 py-6 sm:grid-cols-3 md:grid-cols-6 md:px-6">
              {trust.map((item) => (
                <li key={item.title} className="flex flex-col items-center gap-2 rounded-2xl bg-petal/70 px-2 py-3 text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-plum shadow-soft">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[13px] font-semibold leading-tight text-ink">{item.title}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto max-w-[1160px] px-4 py-14 md:px-6 md:py-20">
            <Reveal>
              <h2 className="h-section max-w-3xl">
                When the visit is short, <span className="mark-sweep">memory is a poor notebook</span>.
              </h2>
              <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
                Sleep changes. Then the cycle. Then a word that will not come. By the time the appointment arrives, half of it has slipped. The guide gives those details a page, so the conversation can start with what actually happened.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <figure className="overflow-hidden rounded-[28px] border border-line bg-white shadow-soft">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/scene-waiting-room.webp"
                      alt="Illustrated scene of a woman waiting with a notebook. She is not a customer."
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">Without the page</p>
                    <p className="mt-1 font-serif text-2xl text-ink">Trying to hold it all in your head</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">The dates, the rough nights, and the question you meant to ask.</p>
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={80}>
                <figure className="overflow-hidden rounded-[28px] border border-plum/20 bg-white shadow-card">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/scene-with-notes.webp"
                      alt="Illustrated scene of a woman holding a worksheet. She is not a customer, and this is not a health result."
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">With the guide</p>
                    <p className="mt-1 font-serif text-2xl text-ink">Bringing the notes with you</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">A checklist, a tracker, and a short script you can read from.</p>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
            <p className="mt-3 text-[13px] text-muted">Illustrated scenes, not customers, and not a before-and-after health result.</p>
          </section>

          <section id="inside" className="scroll-mt-32 bg-petal/60 py-14 md:py-20">
            <div className="mx-auto max-w-[1160px] px-4 md:px-6">
              <Reveal>
                <p className="eyebrow">Included in the ${SALE_PRICE} bundle</p>
                <h2 className="h-section mt-2 max-w-2xl">What you actually get inside the PDF.</h2>
                <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">
                  Sample layouts show the pages the guide is built around. The delivered PDF may look different. You receive one file, with these parts together.
                </p>
              </Reveal>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {inside.map((item, index) => (
                  <Reveal key={item.id} delay={index * 40}>
                    <article className="h-full overflow-hidden rounded-[24px] border border-line bg-white shadow-soft">
                      <GuideSample id={item.id} />
                      <div className="border-t border-line px-5 py-4">
                        <h3 className="font-serif text-[24px] text-ink">{item.title}</h3>
                        <p className="mt-1 text-[15px] leading-relaxed text-muted">{item.body}</p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 text-center">
                <OfferBuyButton className="w-full md:w-auto">Get the guide for ${SALE_PRICE}</OfferBuyButton>
              </div>
            </div>
          </section>

          {reviews.length > 0 ? (
            <section id="stories" className="mx-auto max-w-[1160px] scroll-mt-32 px-4 py-14 md:px-6">
              <h2 className="h-section">Customer stories</h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {reviews.map((review) => (
                  <li key={review.name} className="rounded-[22px] border border-line bg-white p-5">
                    <p>{review.quote}</p>
                    <p className="mt-3 text-sm font-semibold text-plum">{review.name}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section id="uses" className="scroll-mt-32 bg-white px-4 py-14 md:px-6 md:py-16">
            <div className="mx-auto max-w-[720px]">
              <h2 className="text-[28px] font-bold uppercase leading-tight tracking-tight text-[#1b2a4a] md:text-[34px]">
                How the guide is used
              </h2>
              <ul className="mt-6 space-y-5">
                {[
                  { icon: "page" as const, text: "Write it down. Mark what changed on the checklist and the stage map." },
                  { icon: "calendar" as const, text: "Keep track. Use the tracker and the next-weeks sheets so the pattern is on paper." },
                  { icon: "check" as const, text: "Take it with you. Bring the cheat sheet and the questions to the appointment." },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e7eef8] text-[#1b2a4a]">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <p className="pt-1.5 text-[16px] italic leading-snug text-ink">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="bg-white py-14 md:py-16">
            <div className="mx-auto max-w-[1160px] px-4 md:px-6">
              <Reveal>
                <h2 className="h-section max-w-2xl">Stop trying to remember everything.</h2>
              </Reveal>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] border border-line p-6">
                  <h3 className="font-serif text-2xl">Without the guide</h3>
                  <ul className="mt-4 space-y-3 text-[16px] text-muted">
                    <li>Trying to remember when the symptoms started.</li>
                    <li>Forgetting the detail once the appointment begins.</li>
                    <li>Notes split across a phone, a calendar, and memory.</li>
                  </ul>
                </div>
                <div className="rounded-[24px] bg-plum p-6 text-white">
                  <h3 className="font-serif text-2xl">With the ${SALE_PRICE} bundle</h3>
                  <ul className="mt-4 space-y-3 text-[16px] text-white/90">
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />A checklist for what you have noticed.</li>
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />Dates and symptoms kept in one PDF.</li>
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />A cheat sheet ready for the appointment.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-plum px-4 py-14 text-center text-white md:py-16">
            <div className="mx-auto flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/40">
              <span className="font-serif text-[28px] leading-none">30</span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em]">Days</span>
            </div>
            <h2 className="mx-auto mt-4 max-w-xl font-serif text-[32px] leading-tight md:text-[42px]">Try it with confidence.</h2>
            <p className="mt-3 font-serif text-[22px]">30-day money-back guarantee.</p>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/85">
              Use the guide and see whether it helps you organize what you have noticed. A 30-day money-back guarantee applies, as described at checkout.
            </p>
            <p className="mt-4">
              <Link href="/terms" className="underline underline-offset-4">
                Read the refund terms
              </Link>
            </p>
          </section>

          <section id="faq" className="mx-auto max-w-[760px] scroll-mt-32 px-4 py-14 md:py-20">
            <h2 className="h-section">Questions before you get started?</h2>
            <div className="mt-6">
              <Accordion items={faqs} />
            </div>
          </section>

          <section
            className="overflow-hidden px-4 py-14 text-center md:py-16"
            style={{ background: "linear-gradient(to right, #E8AEA6, #E5A89F 45%, #D29084 80%, #C8857A)" }}
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-plum-deep">The complete bundle</p>
            <h2 className="display mx-auto mt-2 max-w-2xl text-[32px] text-plum-deep md:text-[44px]">
              E-book, checklist, tracker, and cheat sheet. <span className="mark-sweep">One price</span>.
            </h2>
            <div className="mt-5 flex justify-center">
              <PriceLine />
            </div>
            <p className="mt-2 text-[15px] font-medium text-plum-deep">One-time payment. No subscription. 30-day guarantee.</p>
            <OfferBuyButton className="mt-6 w-full max-w-md text-[17px]">Get my Stage Guide for ${SALE_PRICE}</OfferBuyButton>
          </section>
        </main>

        <footer className="bg-plum-deep px-4 py-12 text-white md:px-6">
          <div className="mx-auto flex max-w-[1160px] flex-col gap-8 md:flex-row md:justify-between">
            <div>
              <Wordmark light />
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/75">
                MenoWise publishes plain-language perimenopause education. The Stage Guide is a digital workbook for notes and appointment preparation.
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
        <OfferStickyBuy />
        <ExitIntentPopup pattern={pattern} score={score} reveal="checkout" />
      </div>
    </OfferCheckoutProvider>
  );
}

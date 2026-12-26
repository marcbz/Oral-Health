import Image from "next/image";
import Link from "next/link";
import { OfferBuyButton, OfferCheckoutProvider } from "@/components/offer/OfferCheckout";
import { OfferGallery } from "@/components/offer/OfferGallery";
import { OfferStickyBuy } from "@/components/offer/OfferStickyBuy";
import { GuideSample } from "@/components/offer/guideSamples";
import { Accordion } from "@/components/ui/Accordion";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { SALE_PRICE } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT, PRODUCT_NAME } from "@/lib/product";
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

const highlights: { icon: IconName; title: string; body: string }[] = [
  { icon: "page", title: "Track", body: "Write down symptoms and dates while they are still clear." },
  { icon: "check", title: "Organize", body: "Keep the checklist, map, and notes in one PDF." },
  { icon: "calendar", title: "Prepare", body: "Take a cheat sheet and questions to the appointment." },
  { icon: "shield", title: "Guarantee", body: "A 30-day money-back guarantee, as described at checkout." },
];

const uses = [
  {
    title: "At home, the week something changes",
    body: "Open the checklist and mark what you noticed, instead of hoping you will remember it later.",
    image: "/images/scene-calendar.webp",
    alt: "Illustrated scene of a woman writing notes at a table. She is not a customer.",
    sample: null,
  },
  {
    title: "When the details start to blur",
    body: "Use the tracker to see whether sleep, heat, mood, focus, or aches keep showing up.",
    image: null,
    alt: "",
    sample: "tracker" as const,
  },
  {
    title: "The night before the appointment",
    body: "Fill in the cheat sheet: what changed, what bothers you most, and the questions you want answered.",
    image: "/images/scene-waiting-room.webp",
    alt: "Illustrated scene of a woman with a notebook. She is not a customer.",
    sample: "script" as const,
  },
  {
    title: "In the conversation itself",
    body: "Bring the pages with you and read from your notes if the details leave your head in the room.",
    image: "/images/scene-meeting.webp",
    alt: "Illustrated scene of a woman speaking with two other people. She is not a customer or a clinician endorsement.",
    sample: null,
  },
];

const details = [
  {
    title: "What you receive",
    content:
      "One digital PDF after checkout. It includes the e-book, checklist, stage map, tracker, appointment cheat sheet, question list, and tracking sheets. Nothing is shipped, and these are parts of one guide, not separate purchases.",
  },
  {
    title: "How to use it",
    content: "Read it on a phone, tablet, or computer, or print the pages you want to write on by hand.",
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
  { title: "Is this a recurring payment?", content: "No. The Stage Guide is a one-time purchase of $27. There is no subscription, and the included pages are not sold separately." },
  { title: "What if I'm not satisfied with my purchase?", content: "A 30-day money-back guarantee applies, as described at checkout." },
];

const reviews: { name: string; quote: string }[] = [];

const nav = [
  { href: "#inside", label: "What's inside" },
  { href: "#uses", label: "How to use it" },
  ...(reviews.length > 0 ? [{ href: "#stories", label: "Customer stories" }] : []),
  { href: "#faq", label: "FAQs" },
];

function BundleCard() {
  return (
    <div className="border border-plum bg-white">
      <div className="flex items-start justify-between gap-3 border-b border-[#eadfd8] px-4 py-3">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-plum">One bundle</p>
          <p className="mt-1 font-serif text-[22px] leading-tight text-ink">Everything included</p>
        </div>
        <p className="font-serif text-[28px] leading-none text-ink">${SALE_PRICE}</p>
      </div>
      <ul className="grid gap-x-4 px-4 py-2 sm:grid-cols-2">
        {bundle.map((item) => (
          <li key={item} className="flex items-center gap-2 py-1.5 text-[14px] font-medium text-ink">
            <Icon name="check" className="h-4 w-4 text-plum" />
            {item}
          </li>
        ))}
      </ul>
      <p className="border-t border-[#eadfd8] px-4 py-3 text-[13px] leading-relaxed text-muted">
        One payment. One PDF. These pieces are included together, not sold as separate books.
      </p>
    </div>
  );
}

function PurchaseOffer() {
  return (
    <div>
      <BundleCard />
      <OfferBuyButton appearance="store" id="guide-buy" markBuy className="mt-4 w-full">
        Get my Stage Guide — ${SALE_PRICE}
      </OfferBuyButton>
      <ul className="mt-3 grid grid-cols-3 gap-2 text-center text-[12px] font-medium text-ink">
        <li className="border border-[#eadfd8] px-1 py-2">Digital PDF</li>
        <li className="border border-[#eadfd8] px-1 py-2">One-time payment</li>
        <li className="border border-[#eadfd8] px-1 py-2">30-day guarantee</li>
      </ul>
      <p className="mt-3 text-[13px] leading-relaxed text-muted">
        Delivered as a digital PDF after checkout. Educational only. It does not diagnose or treat any condition.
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
      <div className="bg-white pb-24 text-ink md:pb-0">
        <a href="#guide-main" className="skip-link">
          Skip to the guide
        </a>
        <p className="bg-plum px-4 py-2 text-center text-[12px] font-medium tracking-[0.02em] text-white sm:text-[13px]">
          One PDF. Checklist, tracker, and appointment cheat sheet included. ${SALE_PRICE}, one-time.
        </p>
        <header className="sticky top-0 z-30 border-b border-[#eadfd8] bg-white">
          <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-2.5 md:px-6">
            <Wordmark />
            <nav className="hidden items-center gap-6 text-[14px] text-ink md:flex" aria-label="Product">
              {nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <OfferBuyButton appearance="store" className="min-h-10 whitespace-nowrap px-3 text-[13px] md:px-4">
              Get the guide
            </OfferBuyButton>
          </div>
          <nav className="flex gap-4 overflow-x-auto border-t border-[#eadfd8] px-4 py-2 text-[13px] text-ink md:hidden" aria-label="Product sections">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="shrink-0">
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <main id="guide-main">
          <section className="mx-auto grid max-w-[1180px] gap-6 py-0 md:grid-cols-2 md:items-start md:gap-12 md:px-6 md:py-10">
            <OfferGallery />
            <div className="px-4 md:px-0">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">Digital guide bundle</p>
              <h1 className="mt-2 font-serif text-[34px] leading-[1.05] text-ink md:text-[44px]">{PRODUCT_NAME}</h1>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">
                Your symptoms deserve more than a few notes on your phone. This guide helps you organize the changes you have noticed, track them, and prepare for your next healthcare appointment.
              </p>
              <p className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-[36px] leading-none text-ink">${SALE_PRICE}</span>
                <span className="text-[14px] text-muted">One-time purchase. No subscription.</span>
              </p>
              <div className="mt-5">
                <PurchaseOffer />
              </div>
              <div className="mt-6">
                <Accordion items={details} compact />
              </div>
            </div>
          </section>

          <section className="border-y border-[#eadfd8] bg-[#faf7f4]">
            <ul className="mx-auto grid max-w-[1180px] grid-cols-2 gap-px bg-[#eadfd8] md:grid-cols-4">
              {highlights.map((item) => (
                <li key={item.title} className="bg-[#faf7f4] px-4 py-5 md:px-5">
                  <Icon name={item.icon} className="h-5 w-5 text-plum" />
                  <p className="mt-2 text-[15px] font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-[13px] leading-snug text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto grid max-w-[1180px] gap-8 px-4 py-14 md:grid-cols-2 md:items-center md:px-6 md:py-16">
            <div>
              <h2 className="font-serif text-[30px] leading-tight text-ink md:text-[40px]">When everything feels different, it is hard to keep track of it all.</h2>
              <div className="mt-4 space-y-3 text-[16px] leading-relaxed text-muted">
                <p>One week, your sleep changes. Then your mood feels different. You start forgetting things, or your cycle no longer follows the usual dates.</p>
                <p>When the appointment comes, it is easy to forget half of what you meant to say. The Stage Guide gives those details a place to live, so you are not relying on memory alone.</p>
              </div>
            </div>
            <ol className="border border-[#eadfd8]">
              {[
                ["Changes you notice", "Sleep, mood, focus, heat, or a cycle that has shifted."],
                ["What the checklist captures", "A mark on the page, while the detail is still clear."],
                ["What the cheat sheet prepares", "The concern and the questions you want to raise."],
                ["What you bring", "Your notes, ready for the appointment."],
              ].map(([title, body], index) => (
                <li key={title} className="flex gap-4 border-b border-[#eadfd8] px-4 py-4 last:border-b-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-plum text-[13px] font-semibold text-white">{index + 1}</span>
                  <span>
                    <span className="block font-semibold text-ink">{title}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-muted">{body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section id="inside" className="scroll-mt-32 bg-[#faf7f4] py-14 md:py-16">
            <div className="mx-auto max-w-[1180px] px-4 md:px-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">Included in the ${SALE_PRICE} bundle</p>
              <h2 className="mt-2 font-serif text-[30px] leading-tight text-ink md:text-[40px]">What you get inside the PDF.</h2>
              <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">
                These sample layouts show the pages the guide is built around. The delivered PDF may look different. You receive one file, with these parts together.
              </p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {[
                  { id: "checklist" as const, title: "Symptom checklist", body: "Mark sleep, cycle, heat, mood, focus, and aches so the list is there when you need it." },
                  { id: "map" as const, title: "Cycle and stage map", body: "Keep relevant dates, cycle history, and the changes you want explained in one place." },
                  { id: "tracker" as const, title: "Symptom tracker", body: "Follow sleep, heat, mood, focus, and aches across the weeks." },
                  { id: "script" as const, title: "Appointment cheat sheet", body: "Write a short explanation of what changed, what concerns you, and what you want to ask." },
                  { id: "questions" as const, title: "Questions worth asking", body: "Prepare questions about symptoms, earlier tests, and what further evaluation may be appropriate." },
                  { id: "weeks" as const, title: "Next-weeks tracking sheets", body: "Keep a simple record of what happens after you start paying attention." },
                ].map((item) => (
                  <article key={item.id} className="min-w-0 overflow-hidden border border-[#eadfd8] bg-white">
                    <GuideSample id={item.id} />
                    <div className="border-t border-[#eadfd8] px-4 py-4">
                      <h3 className="font-serif text-[24px] text-ink">{item.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {reviews.length > 0 ? (
            <section id="stories" className="mx-auto max-w-[1180px] scroll-mt-32 px-4 py-14 md:px-6">
              <h2 className="font-serif text-[30px] text-ink md:text-[40px]">Customer stories</h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {reviews.map((review) => (
                  <li key={review.name} className="border border-[#eadfd8] p-5">
                    <p className="text-[16px] leading-relaxed">{review.quote}</p>
                    <p className="mt-3 text-sm font-semibold text-plum">{review.name}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section id="uses" className="mx-auto max-w-[1180px] scroll-mt-32 px-4 py-14 md:px-6 md:py-16">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">How the guide is used</p>
            <h2 className="mt-2 max-w-2xl font-serif text-[30px] leading-tight text-ink md:text-[40px]">From the first note to the appointment.</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted">
              The guide is a set of pages you fill in. These scenes are illustrations of the moments, not photographs of customers.
            </p>
            <ol className="mt-8 grid gap-5 md:grid-cols-2">
              {uses.map((item, index) => (
                <li key={item.title} className="overflow-hidden border border-[#eadfd8] bg-white">
                  {item.image ? (
                    <div className="relative aspect-[16/10]">
                      <Image src={item.image} alt={item.alt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover" />
                    </div>
                  ) : null}
                  {item.sample ? <GuideSample id={item.sample} /> : null}
                  <div className="px-4 py-4">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-coral">Use {index + 1}</p>
                    <h3 className="mt-1 font-serif text-[24px] text-ink">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-[#faf7f4] py-14 md:py-16">
            <div className="mx-auto max-w-[1180px] px-4 md:px-6">
              <h2 className="font-serif text-[30px] leading-tight text-ink md:text-[40px]">Stop trying to remember everything. Start keeping track.</h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="border border-[#eadfd8] bg-white p-5">
                  <h3 className="font-serif text-[24px]">Without the guide</h3>
                  <ul className="mt-4 space-y-3 text-[15px] text-muted">
                    <li>Trying to remember when symptoms started.</li>
                    <li>Forgetting details during the appointment.</li>
                    <li>Notes scattered across a phone, a calendar, and memory.</li>
                    <li>Finding it hard to explain what has changed.</li>
                  </ul>
                </div>
                <div className="bg-plum p-5 text-white">
                  <h3 className="font-serif text-[24px]">With the ${SALE_PRICE} bundle</h3>
                  <ul className="mt-4 space-y-3 text-[15px] text-white/90">
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />A checklist for what you have noticed.</li>
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />A tracker and dates kept in one PDF.</li>
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />A cheat sheet and questions prepared in advance.</li>
                    <li className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-coral-soft" />Notes you can bring to the appointment.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-plum px-4 py-14 text-white md:py-16">
            <div className="mx-auto max-w-[720px] text-center">
              <div className="mx-auto flex h-20 w-20 flex-col items-center justify-center border border-white/40">
                <span className="font-serif text-[28px] leading-none">30</span>
                <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em]">Days</span>
              </div>
              <h2 className="mt-4 font-serif text-[30px] leading-tight md:text-[40px]">Try The Stage Guide with confidence.</h2>
              <p className="mt-3 font-serif text-[22px]">30-day money-back guarantee.</p>
              <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/85">
                Use the guide and see whether it helps you organize your symptoms, document changes, and prepare for your healthcare appointments. A 30-day money-back guarantee applies, as described at checkout.
              </p>
              <p className="mt-4 text-[15px]">
                <Link href="/terms" className="underline underline-offset-4">
                  Read the refund terms
                </Link>
              </p>
            </div>
          </section>

          <section id="faq" className="mx-auto max-w-[760px] scroll-mt-32 px-4 py-14 md:py-16">
            <h2 className="font-serif text-[30px] text-ink md:text-[40px]">Questions before you get started?</h2>
            <div className="mt-6">
              <Accordion items={faqs} />
            </div>
          </section>

          <section className="border-t border-[#eadfd8] bg-[#faf7f4] py-14">
            <div className="mx-auto grid max-w-[980px] items-center gap-8 px-4 md:grid-cols-[0.85fr_1fr] md:px-6">
              <div className="relative aspect-square overflow-hidden bg-[#f7f3ef]">
                <Image src={PRODUCT_IMAGE} alt={PRODUCT_IMAGE_ALT} fill sizes="360px" className="object-cover" />
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-coral">The complete bundle</p>
                <h2 className="mt-2 font-serif text-[30px] leading-tight text-ink md:text-[36px]">E-book, checklist, tracker, and appointment cheat sheet. One price.</h2>
                <p className="mt-4 font-serif text-[36px] leading-none">${SALE_PRICE}</p>
                <p className="mt-2 text-[15px] text-muted">One-time payment. No subscription. 30-day money-back guarantee.</p>
                <OfferBuyButton appearance="store" className="mt-5 w-full md:w-auto">
                  Get my Stage Guide for ${SALE_PRICE}
                </OfferBuyButton>
              </div>
            </div>
          </section>
        </main>

        <footer className="bg-plum-deep px-4 py-12 text-white md:px-6">
          <div className="mx-auto flex max-w-[1180px] flex-col gap-8 md:flex-row md:justify-between">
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
          <div className="mx-auto mt-8 max-w-[1180px] space-y-2 border-t border-white/15 pt-6 text-[13px] leading-relaxed text-white/70">
            <p>MenoWise is educational. It does not diagnose or treat any condition, and it does not replace a conversation with a clinician.</p>
            <p>The women pictured are fictional characters created with AI. They are not customers.</p>
          </div>
        </footer>
        <OfferStickyBuy />
      </div>
    </OfferCheckoutProvider>
  );
}

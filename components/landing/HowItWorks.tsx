import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { patterns } from "@/lib/quiz/patterns";

const covers = [
  { count: 6, label: "questions about your cycle" },
  { count: 5, label: "on sleep, heat, mood, focus and aches" },
  { count: 2, label: "on your last checkup and where to start" },
];

function AnswerSketch() {
  return (
    <div className="space-y-2.5">
      {["Sleep still feels like mine.", "Some nights are broken.", "I wake, and it is a fight."].map((label, index) => (
        <div
          key={label}
          className={`flex items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-[15px] ${
            index === 2 ? "border-plum text-ink" : "border-transparent text-muted"
          }`}
        >
          {label}
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
              index === 2 ? "bg-plum text-white" : "border border-plum/25"
            }`}
          >
            {index === 2 ? <Icon name="check" className="h-3.5 w-3.5" /> : null}
          </span>
        </div>
      ))}
    </div>
  );
}

function PatternSketch() {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.values(patterns).map((pattern) => (
        <span
          key={pattern.id}
          className={`rounded-full px-3.5 py-2 text-[15px] ${
            pattern.id === "early" ? "bg-plum text-white" : "bg-white text-muted"
          }`}
        >
          {pattern.name.replace(" pattern", "")}
        </span>
      ))}
    </div>
  );
}

function NoteSketch() {
  return (
    <div className="rounded-xl bg-white p-4">
      <p className="font-serif text-lg leading-snug text-ink">
        “My cycles have changed from what used to be normal for me.”
      </p>
      <p className="mt-3 flex items-center gap-2 text-sm text-coral">
        <Icon name="copy" className="h-4 w-4" />
        Copy it before the visit
      </p>
    </div>
  );
}

const steps: { title: string; body: string; tint: string; sketch: ReactNode }[] = [
  {
    title: "Choose what happened",
    body: "13 short questions. Every answer is a sentence, so you pick the one that sounds like your month.",
    tint: "bg-lilac",
    sketch: <AnswerSketch />,
  },
  {
    title: "See which pattern fits",
    body: "Your answers are sorted into one of six educational stage patterns, with what showed up beside it.",
    tint: "bg-butter",
    sketch: <PatternSketch />,
  },
  {
    title: "Take the note with you",
    body: "Your reading ends with what to track next and words you can use at an appointment.",
    tint: "bg-sage",
    sketch: <NoteSketch />,
  },
];

export function HowItWorks({ onStart }: { onStart: () => void }) {
  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <h2 className="h-section max-w-2xl">From “something is off” to words for it</h2>
        </Reveal>

        <ol className="mt-8 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 90}>
                <div className={`flex h-[230px] flex-col justify-center rounded-card p-5 md:p-6 ${step.tint}`} aria-hidden="true">
                  {step.sketch}
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 text-base text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 rounded-card border border-line bg-white p-6 md:mt-16 md:flex md:items-center md:justify-between md:gap-10 md:p-8">
          <div>
            <h3 className="font-serif text-2xl text-ink">What the check covers</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-3 md:gap-8">
              {covers.map((item) => (
                <li key={item.label} className="flex items-baseline gap-3 text-base leading-snug text-muted">
                  <span className="w-5 font-serif text-3xl leading-none text-coral">{item.count}</span>
                  {item.label}
                </li>
              ))}
            </ul>
          </div>
          <Button type="button" arrow onClick={onStart} className="cta-breathe mt-6 w-full shrink-0 md:mt-0 md:w-auto">
            Start the check
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

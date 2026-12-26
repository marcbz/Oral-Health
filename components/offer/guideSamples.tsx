import type { ReactNode } from "react";

export const guideSamples = [
  { id: "cover", label: "Cover" },
  { id: "map", label: "Stage map" },
  { id: "checklist", label: "Checklist" },
  { id: "tracker", label: "Tracker" },
  { id: "script", label: "Cheat sheet" },
  { id: "questions", label: "Questions" },
  { id: "weeks", label: "Tracking" },
] as const;

export type GuideSampleId = (typeof guideSamples)[number]["id"];

function Sheet({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#f6f1ec] p-3 sm:p-5">
      <article className="border border-[#e6ddd6] bg-white px-4 py-4 shadow-[0_10px_28px_rgba(47,24,48,0.08)] sm:px-6 sm:py-5">
        <div className="flex items-start justify-between gap-3 border-b border-[#eadfd8] pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coral">The Stage Guide</p>
            <h3 className="mt-1 font-serif text-[24px] leading-tight text-ink sm:text-[28px]">{title}</h3>
          </div>
          <p className="shrink-0 pt-1 text-right text-[11px] uppercase tracking-[0.12em] text-muted">{kicker}</p>
        </div>
        <p className="mt-3 text-[12px] leading-snug text-muted">Sample layout. Example notes only.</p>
        <div className="mt-4">{children}</div>
      </article>
    </div>
  );
}

function Line({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#eadfd8] py-2.5">
      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-plum">{label}</p>
      <p className="mt-1 text-[15px] leading-snug text-ink">{value}</p>
    </div>
  );
}

export function GuideSample({ id }: { id: GuideSampleId; fill?: boolean }) {
  if (id === "cover") return null;

  if (id === "map") {
    return (
      <Sheet title="Your stage map" kicker="E-book">
        <div className="grid gap-3 sm:grid-cols-2">
          <Line label="Date started" value="Example: 3 March" />
          <Line label="Usual cycle length" value="Example: about 28 days" />
        </div>
        <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-plum">Recent cycle dates</p>
        <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[13px]">
          {[
            ["March", "Came early"],
            ["April", "Came late"],
            ["May", "Skipped"],
          ].map(([month, note]) => (
            <div key={month} className="border border-[#eadfd8] bg-[#fbf8f5] px-2 py-3">
              <p className="font-semibold text-ink">{month}</p>
              <p className="mt-1 text-muted">{note}</p>
            </div>
          ))}
        </div>
        <div className="mt-2">
          <Line label="Changes I have noticed" value="Example: waking at 3 a.m., shorter patience, warmer afternoons." />
          <Line label="What I want explained" value="Example: why the usual dates no longer hold." />
        </div>
      </Sheet>
    );
  }

  if (id === "checklist") {
    const items = [
      ["Sleep changed", "Waking earlier, or not getting back to sleep."],
      ["Cycle timing changed", "Earlier, later, heavier, lighter, or skipped."],
      ["Heat or flushing", "Afternoons, nights, or both."],
      ["Mood feels different", "Shorter patience, worry, or a flat day."],
      ["Focus is harder", "Losing the thread at home or at work."],
      ["Aches showed up", "Joints, headaches, or a body that feels unlike before."],
    ];
    return (
      <Sheet title="Symptom checklist" kicker="Checklist">
        <p className="text-[15px] leading-relaxed text-ink">
          Tick what you have noticed. This is a memory aid, not a score or a diagnosis.
        </p>
        <ul className="mt-3 space-y-2">
          {items.map(([title, note], index) => (
            <li key={title} className="flex gap-3 border border-[#eadfd8] px-3 py-2.5">
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                  index < 3 ? "border-plum bg-plum text-[11px] text-white" : "border-[#d9cdc6] bg-white"
                }`}
              >
                {index < 3 ? "✓" : ""}
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-ink">{title}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-muted">{note}</span>
              </span>
            </li>
          ))}
        </ul>
      </Sheet>
    );
  }

  if (id === "tracker") {
    const rows = [
      { label: "Sleep", marks: [2, 2, 0, 1] },
      { label: "Heat", marks: [0, 1, 2, 0] },
      { label: "Mood", marks: [1, 0, 2, 2] },
      { label: "Focus", marks: [0, 1, 1, 0] },
      { label: "Aches", marks: [2, 0, 0, 1] },
    ];
    const tone = ["border border-plum/30 bg-white", "bg-coral-soft", "bg-coral"];
    return (
      <Sheet title="Symptom tracker" kicker="Tracker">
        <div className="grid grid-cols-[minmax(0,1fr)_repeat(4,2.1rem)] items-center gap-y-1 text-[14px] sm:grid-cols-[minmax(0,1fr)_repeat(4,3rem)]">
          <span className="pb-2 text-[12px] uppercase tracking-[0.08em] text-muted">Symptom</span>
          {["W1", "W2", "W3", "W4"].map((week) => (
            <span key={week} className="pb-2 text-center text-[12px] uppercase tracking-[0.08em] text-muted">
              {week}
            </span>
          ))}
          {rows.map((row) => (
            <div key={row.label} className="contents">
              <span className="border-t border-[#eadfd8] py-2.5 text-ink">{row.label}</span>
              {row.marks.map((mark, index) => (
                <span key={index} className="flex items-center justify-center border-t border-[#eadfd8] py-2.5">
                  <span className={`h-4 w-4 rounded-full ${tone[mark]}`} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[13px] leading-snug text-muted">
          Empty means nothing stood out. A pale mark means mild. A deeper mark means it was hard to ignore.
        </p>
        <Line label="Notes for this month" value="Example: sleep broke first, then the afternoon heat." />
      </Sheet>
    );
  }

  if (id === "script") {
    return (
      <Sheet title="Appointment cheat sheet" kicker="Cheat sheet">
        <p className="text-[15px] leading-relaxed text-ink">
          A short note you can read from, so the appointment starts with what changed.
        </p>
        <div className="mt-2">
          <Line label="What changed, and when" value="Example: sleep and cycle timing shifted this spring." />
          <Line label="What bothers me most" value="Example: waking at night and losing the thread at work." />
          <Line label="What I want to ask" value="Example: what is worth tracking before the next visit?" />
          <Line label="What I will track until next time" value="Example: sleep, heat, and the next cycle dates." />
        </div>
      </Sheet>
    );
  }

  if (id === "questions") {
    const questions = [
      ["What should I track before the next visit?", "Example: sleep, cycle dates, and daytime focus."],
      ["My tests were called normal. What else is worth discussing?", "Example: the changes I still notice at home."],
      ["How should surgery or an IUD change the way we read my cycle?", "Example: what still applies in my case."],
    ];
    return (
      <Sheet title="Questions worth asking" kicker="Questions">
        <ol className="space-y-3">
          {questions.map(([question, note], index) => (
            <li key={question} className="border border-[#eadfd8] px-3 py-3">
              <p className="text-[15px] leading-snug text-ink">
                <span className="mr-2 font-semibold text-plum">{index + 1}.</span>
                {question}
              </p>
              <p className="mt-2 border-b border-[#eadfd8] pb-1 text-[14px] text-muted">{note}</p>
            </li>
          ))}
        </ol>
      </Sheet>
    );
  }

  return (
    <Sheet title="Next-weeks tracking" kicker="Tracking">
      <div className="space-y-2">
        {[
          ["Monday", "Sleep broken", "Mild heat", "Woke at 3 a.m."],
          ["Tuesday", "Short night", "No heat", "Felt foggy after lunch"],
          ["Wednesday", "Better sleep", "Warm afternoon", "Noted the heat"],
          ["Thursday", "Broken sleep", "Mild heat", "Wrote the question down"],
        ].map(([day, sleep, heat, note]) => (
          <div key={day} className="border-b border-[#eadfd8] pb-2">
            <p className="text-[14px] font-semibold text-ink">{day}</p>
            <p className="mt-1 text-[14px] leading-snug text-muted">
              {sleep}. {heat}. {note}.
            </p>
          </div>
        ))}
      </div>
      <Line label="Question for the visit" value="Example: is this pattern worth mentioning next time?" />
    </Sheet>
  );
}

export function GuideThumb({ id }: { id: Exclude<GuideSampleId, "cover"> }) {
  return (
    <span className="relative block h-full w-full overflow-hidden bg-[#f6f1ec]" aria-hidden="true">
      <span className="pointer-events-none absolute left-0 top-0 block w-[520%] origin-top-left scale-[0.192]">
        <GuideSample id={id} />
      </span>
    </span>
  );
}

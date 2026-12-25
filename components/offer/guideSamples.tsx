import type { ReactNode } from "react";

export const guideSamples = [
  { id: "cover", label: "Cover" },
  { id: "map", label: "Stage map" },
  { id: "tracker", label: "Tracker" },
  { id: "script", label: "Script" },
  { id: "questions", label: "Questions" },
  { id: "weeks", label: "Tracking" },
] as const;

export type GuideSampleId = (typeof guideSamples)[number]["id"];

function Sheet({
  title,
  fill,
  children,
}: {
  title: string;
  fill?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col bg-[#f6efe8] p-3 sm:p-5 ${fill ? "h-full" : ""}`}>
      <div
        className={`flex flex-col bg-white px-4 py-4 shadow-[0_12px_28px_rgba(47,24,48,0.08)] sm:px-6 sm:py-5 ${
          fill ? "flex-1" : ""
        }`}
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coral">The Stage Guide</p>
        <p className="mt-1.5 font-serif text-[24px] leading-tight text-ink sm:text-[28px]">{title}</p>
        <p className="mt-1 text-[12px] text-muted">Sample notes, not a completed customer page.</p>
        <div className={`mt-4 ${fill ? "flex flex-1 flex-col" : ""}`}>{children}</div>
      </div>
      <p className="mt-3 text-center text-[12px] leading-snug text-muted">Sample page. The PDF layout may differ.</p>
    </div>
  );
}

function Field({ label, example, fill }: { label: string; example: string; fill?: boolean }) {
  return (
    <div className={fill ? "flex flex-1 flex-col justify-end" : ""}>
      <p className="text-[13px] text-ink sm:text-[14px]">{label}</p>
      <p className="mt-1 text-[13px] leading-snug text-muted sm:text-[14px]">{example}</p>
      <div className="mt-2 border-b border-plum/20" />
    </div>
  );
}

function FieldStack({
  fields,
  fill,
}: {
  fields: { label: string; example: string }[];
  fill?: boolean;
}) {
  return (
    <div
      className={`grid gap-3 ${fill ? "h-full" : ""}`}
      style={fill ? { gridTemplateRows: `repeat(${fields.length}, minmax(auto, 1fr))` } : undefined}
    >
      {fields.map((field) => (
        <Field key={field.label} label={field.label} example={field.example} fill={fill} />
      ))}
    </div>
  );
}

export function GuideSample({ id, fill = false }: { id: GuideSampleId; fill?: boolean }) {
  if (id === "cover") return null;

  if (id === "map") {
    return (
      <Sheet title="Your stage map" fill={fill}>
        <FieldStack
          fill={fill}
          fields={[
            { label: "Cycle dates that changed", example: "Example: March came early. April was late." },
            { label: "The month a period was skipped", example: "Example: May." },
            { label: "Sleep, heat, mood, focus, or aches", example: "Example: waking at 3 a.m., shorter patience." },
            { label: "What you want explained", example: "Example: why the usual dates no longer hold." },
          ]}
        />
      </Sheet>
    );
  }

  if (id === "tracker") {
    const rows = [
      { label: "Sleep", marks: [true, true, false, true] },
      { label: "Heat", marks: [false, true, true, false] },
      { label: "Mood", marks: [true, false, true, true] },
      { label: "Focus", marks: [false, true, true, false] },
      { label: "Aches", marks: [true, false, false, true] },
    ];
    return (
      <Sheet title="Symptom tracker" fill={fill}>
        <div className={fill ? "flex h-full flex-col" : ""}>
          <div
            className={`grid grid-cols-[minmax(0,1fr)_repeat(4,1.75rem)] items-center gap-y-2 text-[13px] sm:grid-cols-[minmax(0,1fr)_repeat(4,2.25rem)] sm:text-[14px] ${
              fill ? "flex-1 content-between" : ""
            }`}
          >
            <span className="text-muted">Week</span>
            {[1, 2, 3, 4].map((week) => (
              <span key={week} className="text-center text-muted">
                {week}
              </span>
            ))}
            {rows.map((row) => (
              <div key={row.label} className="contents">
                <span className="border-t border-line pt-2 text-ink">{row.label}</span>
                {row.marks.map((marked, index) => (
                  <span key={index} className="flex items-center justify-center border-t border-line pt-2">
                    <span className={`h-4 w-4 rounded-full ${marked ? "bg-coral" : "border border-plum/25"}`} />
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-snug text-muted">
            Example marks. Leave a week blank if nothing changed.
          </p>
        </div>
      </Sheet>
    );
  }

  if (id === "script") {
    return (
      <Sheet title="Appointment script" fill={fill}>
        <FieldStack
          fill={fill}
          fields={[
            { label: "What changed, and when", example: "Example: sleep and cycle timing shifted this spring." },
            { label: "What bothers me most", example: "Example: waking at night and losing the thread at work." },
            { label: "What I want to ask", example: "Example: what is worth tracking before the next visit?" },
            { label: "What I will track until next time", example: "Example: sleep, heat, and the next cycle dates." },
          ]}
        />
      </Sheet>
    );
  }

  if (id === "questions") {
    const questions = [
      {
        question: "What should I track before the next visit?",
        example: "Example note: sleep, cycle dates, and daytime focus.",
      },
      {
        question: "My tests were called normal. What else is worth discussing?",
        example: "Example note: the changes I still notice at home.",
      },
      {
        question: "How should surgery or an IUD change the way we read my cycle?",
        example: "Example note: what still applies in my case.",
      },
    ];
    return (
      <Sheet title="Questions worth asking" fill={fill}>
        <ol
          className={`grid gap-3 ${fill ? "h-full" : ""}`}
          style={fill ? { gridTemplateRows: `repeat(${questions.length}, minmax(auto, 1fr))` } : undefined}
        >
          {questions.map((item, index) => (
            <li key={item.question} className={fill ? "flex flex-col justify-end" : ""}>
              <p className="text-[14px] leading-snug text-ink">
                {index + 1}. {item.question}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{item.example}</p>
              <div className="mt-2 border-b border-plum/20" />
            </li>
          ))}
        </ol>
      </Sheet>
    );
  }

  return (
    <Sheet title="Next-weeks tracking" fill={fill}>
      <FieldStack
        fill={fill}
        fields={[
          { label: "Date", example: "Example: 12 June" },
          { label: "What I noticed", example: "Example: woke twice, felt flushed after lunch." },
          { label: "Sleep or heat", example: "Example: short night, warm afternoon." },
          { label: "Question for the visit", example: "Example: is this worth mentioning next time?" },
        ]}
      />
    </Sheet>
  );
}

export function GuideThumb({ id }: { id: Exclude<GuideSampleId, "cover"> }) {
  if (id === "tracker") {
    return (
      <span className="grid h-full grid-cols-4 gap-0.5 p-1.5">
        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className={`rounded-full ${index % 3 === 0 ? "bg-coral/70" : "border border-plum/25"}`}
          />
        ))}
      </span>
    );
  }

  if (id === "questions") {
    return (
      <span className="flex h-full flex-col justify-center gap-1 px-1.5">
        <span className="h-1 w-3/4 bg-plum/30" />
        <span className="h-1 w-full bg-line" />
        <span className="mt-0.5 h-1 w-2/3 bg-plum/30" />
        <span className="h-1 w-full bg-line" />
      </span>
    );
  }

  return (
    <span className="flex h-full flex-col justify-center gap-1.5 px-1.5">
      <span className="h-1 w-1/2 bg-coral/70" />
      <span className="h-1 w-full border-b border-plum/20" />
      <span className="h-1 w-4/5 border-b border-plum/20" />
      <span className="h-1 w-3/5 border-b border-plum/20" />
    </span>
  );
}

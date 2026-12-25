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
      <div className={`flex flex-col bg-white px-4 py-4 shadow-[0_12px_28px_rgba(47,24,48,0.08)] sm:px-6 sm:py-5 ${fill ? "min-h-0 flex-1" : ""}`}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-coral">The Stage Guide</p>
        <p className="mt-1.5 font-serif text-[24px] leading-tight text-ink sm:text-[28px]">{title}</p>
        <div className={`mt-4 ${fill ? "min-h-0 flex-1" : ""}`}>{children}</div>
      </div>
      <p className="mt-3 text-center text-[12px] leading-snug text-muted">Sample page. The PDF layout may differ.</p>
    </div>
  );
}

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="border-b border-dashed border-plum/20 pb-2.5 text-[14px] leading-snug text-muted sm:text-[15px]">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function GuideSample({ id, fill = false }: { id: GuideSampleId; fill?: boolean }) {
  if (id === "cover") return null;

  if (id === "map") {
    return (
      <Sheet title="Your stage map" fill={fill}>
        <Lines
          items={[
            "Cycle dates that changed",
            "The month a period was skipped",
            "Sleep, heat, mood, focus, or aches",
            "What you want explained",
          ]}
        />
      </Sheet>
    );
  }

  if (id === "tracker") {
    const rows = ["Sleep", "Heat", "Mood", "Focus", "Aches"];
    return (
      <Sheet title="Symptom tracker" fill={fill}>
        <div className="grid grid-cols-[minmax(0,1fr)_repeat(4,1.75rem)] items-center gap-y-2 text-[13px] sm:grid-cols-[minmax(0,1fr)_repeat(4,2.25rem)] sm:text-[14px]">
          <span className="text-muted">Week</span>
          {[1, 2, 3, 4].map((week) => (
            <span key={week} className="text-center text-muted">
              {week}
            </span>
          ))}
          {rows.map((row) => (
            <div key={row} className="contents">
              <span className="border-t border-line pt-2 text-ink">{row}</span>
              {[1, 2, 3, 4].map((week) => (
                <span key={week} className="flex items-center justify-center border-t border-line pt-2">
                  <span className="h-4 w-4 rounded-full border border-plum/25" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </Sheet>
    );
  }

  if (id === "script") {
    return (
      <Sheet title="Appointment script" fill={fill}>
        <Lines items={["What changed, and when", "What bothers me most", "What I want to ask", "What I will track until next time"]} />
      </Sheet>
    );
  }

  if (id === "questions") {
    return (
      <Sheet title="Questions worth asking" fill={fill}>
        <Lines
          items={[
            "What should I track before the next visit?",
            "My tests were called normal. What else is worth discussing?",
            "How should surgery or an IUD change the way we read my cycle?",
          ]}
        />
      </Sheet>
    );
  }

  return (
    <Sheet title="Next-weeks tracking" fill={fill}>
      <div className="space-y-3">
        {["Date", "What I noticed", "Sleep or heat", "Question for the visit"].map((label) => (
          <div key={label}>
            <p className="text-[12px] text-muted">{label}</p>
            <div className="mt-1 h-7 border-b border-plum/20" />
          </div>
        ))}
      </div>
    </Sheet>
  );
}

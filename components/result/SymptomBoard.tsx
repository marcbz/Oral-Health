import { Icon, type IconName } from "@/components/ui/Icon";
import { getOption } from "@/lib/quiz/questions";
import type { QuizAnswers } from "@/lib/quiz/scoring";

const areas: { id: string; label: string; icon: IconName; tint: string }[] = [
  { id: "q7", label: "Sleep", icon: "moon", tint: "bg-lilac" },
  { id: "q8", label: "Heat", icon: "heat", tint: "bg-apricot" },
  { id: "q9", label: "Mood", icon: "mood", tint: "bg-butter" },
  { id: "q10", label: "Focus", icon: "focus", tint: "bg-sage" },
  { id: "q11", label: "Aches", icon: "joints", tint: "bg-sand" },
];

const levels = ["Quiet", "Sometimes", "Stands out"] as const;

function levelOf(questionId: string, answers: QuizAnswers): number {
  if (answers[questionId] === `${questionId}-yes`) return 2;
  if (answers[questionId] === `${questionId}-sometimes`) return 1;
  return 0;
}

export function SymptomBoard({ answers }: { answers: QuizAnswers }) {
  const rows = areas
    .map((area) => ({
      ...area,
      level: levelOf(area.id, answers),
      line: getOption(area.id, answers[area.id] ?? "")?.label,
    }))
    .sort((a, b) => b.level - a.level);

  return (
    <ul className="grid gap-3 md:grid-cols-2 md:gap-4">
      {rows.map((row) => (
        <li
          key={row.id}
          className={`flex gap-4 rounded-card md:last:odd:col-span-2 border p-5 ${row.level > 0 ? "border-line bg-white shadow-soft" : "border-line/70 bg-transparent"}`}
        >
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-plum ${row.tint}`}>
            <Icon name={row.icon} className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center justify-between gap-3">
              <span className="font-serif text-xl text-ink">{row.label}</span>
              <span className="flex items-center gap-2 text-sm text-muted">
                {levels[row.level]}
                <span aria-hidden="true" className="flex gap-1">
                  {[1, 2].map((step) => (
                    <span key={step} className={`h-2 w-2 rounded-full ${row.level >= step ? "bg-coral" : "bg-plum/15"}`} />
                  ))}
                </span>
              </span>
            </p>
            <p className="mt-1 text-base leading-snug text-muted">{row.line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

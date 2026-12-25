import { chapters } from "@/lib/quiz/chapters";

type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  const value = Math.min(total, Math.max(0, current));
  let start = 0;

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      aria-label={`Question ${value} of ${total}`}
      className="flex gap-1.5"
    >
      {chapters.map((chapter) => {
        const filled = Math.min(1, Math.max(0, (value - start) / chapter.questions));
        const active = value > start && value <= start + chapter.questions;
        start += chapter.questions;
        return (
          <div key={chapter.label} style={{ flexGrow: chapter.questions, flexBasis: 0 }}>
            <div className="h-1.5 overflow-hidden rounded-full bg-mauve">
              <div
                className="h-full origin-left rounded-full bg-coral-bright transition-transform duration-500 ease-out"
                style={{ transform: `scaleX(${filled})` }}
              />
            </div>
            <p
              className={`mt-1.5 hidden whitespace-nowrap text-[13px] transition-colors md:block ${
                active ? "font-semibold text-plum" : "text-muted"
              }`}
            >
              {chapter.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

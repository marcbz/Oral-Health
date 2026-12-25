type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  const value = Math.min(total, Math.max(0, current));
  const percent = Math.round((value / total) * 100);

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      aria-label={`Question ${value} of ${total}`}
      className="h-2 w-full overflow-hidden rounded-full bg-panel"
    >
      <div className="h-full rounded-full bg-gradient-to-r from-[#F0B39A] to-[#E8896A] transition-[width] duration-500" style={{ width: `${percent}%` }} />
    </div>
  );
}

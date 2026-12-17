import { SCORE_RATINGS, scoreRating } from "@/lib/quiz/scoring";

type ScoreRatingProps = {
  score: number;
  size?: "teaser" | "result";
};

const toneClass = {
  Raised: "text-success",
  Bad: "text-coral",
  Worse: "text-urgent",
  Worst: "text-urgent",
};

export function ScoreRating({ score, size = "result" }: ScoreRatingProps) {
  const rating = scoreRating(score);
  const wordClass = size === "teaser" ? "text-4xl" : "text-5xl";

  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wide text-muted">Score rating</p>
      <p
        className={`mt-1 font-serif leading-none ${wordClass} ${toneClass[rating]}`}
        aria-label={`Score rating ${rating}. Concern score ${score} out of 100.`}
      >
        {rating}
      </p>
      <p className="mt-2 text-base text-muted">{score}/100</p>
      <ol className="mt-3 flex flex-wrap gap-2" aria-label="Score rating scale">
        {SCORE_RATINGS.map((label) => {
          const current = label === rating;
          return (
            <li
              key={label}
              aria-current={current ? "true" : undefined}
              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                current ? "bg-blush text-ink" : "bg-paper text-muted"
              }`}
            >
              {label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

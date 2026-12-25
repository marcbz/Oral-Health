import { ProgressBar } from "@/components/quiz/ProgressBar";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";

type QuizHeaderProps = {
  onBack?: () => void;
  status?: string;
  progress?: { current: number; total: number };
};

export function QuizHeader({ onBack, status, progress }: QuizHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto w-full max-w-[960px] px-4 pb-3 pt-2 md:px-8">
        <div className="grid h-12 grid-cols-[1fr_auto_1fr] items-center">
          <div>
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="-ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-plum transition hover:bg-petal active:scale-95"
                aria-label="Go back"
              >
                <Icon name="back" />
              </button>
            ) : null}
          </div>
          <Wordmark />
          <p className="text-right text-[15px] font-medium tabular-nums text-muted">{status}</p>
        </div>
        {progress ? (
          <div className="mt-2">
            <ProgressBar current={progress.current} total={progress.total} />
          </div>
        ) : null}
      </div>
    </header>
  );
}

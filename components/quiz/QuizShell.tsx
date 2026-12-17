"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AnalyzingReading } from "@/components/quiz/AnalyzingReading";
import { EmailGate } from "@/components/quiz/EmailGate";
import { GuideNote } from "@/components/quiz/GuideNote";
import { NameStep } from "@/components/quiz/NameStep";
import { PauseCard } from "@/components/quiz/PauseCard";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { StoryPlaceholders } from "@/components/quiz/StoryPlaceholders";
import { TeaserResult } from "@/components/quiz/TeaserResult";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { track } from "@/lib/analytics";
import { progressWhisper } from "@/lib/quiz/curiosity";
import { guideLine, personalizedPrompt } from "@/lib/quiz/personalize";
import { questions, QUESTION_COUNT } from "@/lib/quiz/questions";
import { scoreQuiz, type QuizAnswers } from "@/lib/quiz/scoring";
import {
  clearProgress,
  readProgress,
  readResult,
  writeProgress,
  writeResult,
  type QuizPause,
  type QuizPhase,
} from "@/lib/storage";

const patternCards = [
  {
    title: "The habit that rebuilds overnight",
    body: "Dry mouth, coffee, alcohol, mouth breathing, and a routine that slips. The smell can fade after you brush, then return before the next conversation.",
  },
  {
    title: "The signs you keep rinsing past",
    body: "Bleeding, plaque, tongue coating, and missed cleanings. If the mint wears off and the worry stays, this is the pattern the check looks for.",
  },
  {
    title: "The symptoms that should not wait",
    body: "Pain, swelling, loose teeth, or bleeding that does not stop should be checked by a dentist. Another rinse is not the next step.",
  },
];

export function QuizShell() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<QuizPhase>("landing");
  const [pause, setPause] = useState<QuizPause>("deeper");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [firstName, setFirstName] = useState("");
  const [devMessage, setDevMessage] = useState<string | null>(null);
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => {
    const storedResult = readResult();
    if (storedResult?.unlocked) {
      router.replace(`/result?pattern=${storedResult.pattern}&score=${storedResult.score}`);
      return;
    }

    const progress = readProgress();
    if (progress) {
      setPhase(progress.phase === "landing" ? "landing" : progress.phase);
      setCurrentIndex(Math.min(progress.currentIndex, QUESTION_COUNT - 1));
      setAnswers(progress.answers ?? {});
      setFirstName(progress.firstName ?? "");
      if (progress.pause) setPause(progress.pause);
    }
  }, [router]);

  useEffect(() => {
    if (phase === "landing") return;
    writeProgress({ phase, currentIndex, answers, firstName, pause });
  }, [phase, currentIndex, answers, firstName, pause]);

  useEffect(() => {
    if (phase === "landing") return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [phase, currentIndex, pause]);

  useEffect(() => {
    if (phase !== "quiz") return;
    track("QuizProgress", { question_number: currentIndex + 1 });
    const focusQuestion = () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      document.getElementById("question-title")?.focus({ preventScroll: true });
    };
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(focusQuestion);
    });
    const timer = window.setTimeout(focusQuestion, reduceMotion ? 0 : 240);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [phase, currentIndex, reduceMotion]);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    };
  }, []);

  const scored = useMemo(() => {
    try {
      return scoreQuiz(answers);
    } catch {
      return null;
    }
  }, [answers]);

  const beginIntro = () => {
    track("QuizStart");
    setPhase("intro");
  };

  const continueFromName = (name: string) => {
    setFirstName(name);
    setPhase("quiz");
    setCurrentIndex(0);
  };

  const finishAnalyzing = useCallback(() => {
    setPhase("teaser");
  }, []);

  const selectAnswer = (optionId: string) => {
    const question = questions[currentIndex];
    const nextAnswers = { ...answers, [question.id]: optionId };
    setAnswers(nextAnswers);

    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => {
      if (currentIndex >= QUESTION_COUNT - 1) {
        const result = scoreQuiz(nextAnswers);
        track("QuizComplete", { pattern: result.pattern, score: result.score });
        writeResult({
          ...result,
          answers: nextAnswers,
          unlocked: false,
          firstName,
          completedAt: new Date().toISOString(),
        });
        setPhase("analyzing");
        return;
      }
      if (currentIndex === 2 || currentIndex === 5) {
        setPause(currentIndex === 2 ? "deeper" : "recap");
        setPhase("pause");
        return;
      }
      setCurrentIndex((index) => index + 1);
    }, 280);
  };

  const continueFromPause = () => {
    setPhase("quiz");
    setCurrentIndex(pause === "deeper" ? 3 : 6);
  };

  const goBack = () => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    if (phase === "gate") {
      setPhase("teaser");
      return;
    }
    if (phase === "teaser" || phase === "analyzing") {
      setPhase("quiz");
      setCurrentIndex(QUESTION_COUNT - 1);
      return;
    }
    if (phase === "pause") {
      setPhase("quiz");
      return;
    }
    if (phase === "quiz" && currentIndex === 0) {
      setPhase("intro");
      return;
    }
    if (phase === "quiz" && (currentIndex === 3 || currentIndex === 6)) {
      setPause(currentIndex === 3 ? "deeper" : "recap");
      setPhase("pause");
      return;
    }
    if (phase === "intro") {
      setPhase("landing");
      return;
    }
    setCurrentIndex((index) => index - 1);
  };

  const unlockResult = (name: string, developmentMessage?: string) => {
    if (!scored) return;
    track("Lead", { pattern: scored.pattern, score: scored.score });
    writeResult({
      ...scored,
      answers,
      unlocked: true,
      firstName: name,
      completedAt: new Date().toISOString(),
    });
    clearProgress();
    if (developmentMessage && process.env.NODE_ENV === "development") {
      setDevMessage(developmentMessage);
    }
    router.push(`/result?pattern=${scored.pattern}&score=${scored.score}`);
  };

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -8 },
        transition: { duration: 0.22 },
      };

  const question = questions[currentIndex];
  const answeredCount = questions.filter((item) => answers[item.id]).length;
  const progressValue =
    phase === "quiz" ? currentIndex + 1 : phase === "intro" ? 0 : phase === "pause" ? (pause === "deeper" ? 3 : 6) : QUESTION_COUNT;

  return (
    <div className={`min-h-screen bg-paper ${phase === "landing" ? "pb-24 md:pb-0" : ""}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-quiz px-4 pb-36 pt-6 md:px-6 md:pb-16">
        {phase !== "landing" && phase !== "analyzing" ? (
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goBack}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-panel text-2xl text-coral shadow-soft hover:bg-blush"
                aria-label="Go back"
              >
                ←
              </button>
              <p className="text-base font-medium text-ink">
                {phase === "quiz"
                  ? `${currentIndex + 1} / ${QUESTION_COUNT}`
                  : phase === "intro"
                    ? "Just your name"
                    : phase === "pause"
                      ? "A pause, not another question"
                      : "Your reading"}
              </p>
            </div>
            <ProgressBar current={progressValue} total={QUESTION_COUNT} />
            <p className="mt-2 text-sm text-muted">
              {phase === "quiz" ? progressWhisper(answeredCount, QUESTION_COUNT) : "Your answers stay private."}
            </p>
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {phase === "landing" ? (
            <motion.div key="landing" {...motionProps}>
              <section className="grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral">
                    Free 60-second oral health check
                  </p>
                  <h1 className="mt-3 font-serif text-[40px] leading-[0.98] text-ink md:text-[64px]">
                    What is your breath <span className="text-coral">trying to tell you?</span>
                  </h1>
                  <p className="mt-4 text-[17px] leading-relaxed text-ink md:text-[19px]">
                    You check it before you speak. You turn slightly away. You rinse, and the worry comes back before the meeting is over.
                  </p>
                  <p className="mt-3 hidden text-[17px] leading-relaxed text-muted md:block md:text-[19px]">
                    A short, personal check. Questions, then a pause, then the next clue. The full reading stays locked until you ask for it.
                  </p>
                  <div className="mt-6 hidden md:block">
                    <Button type="button" onClick={beginIntro}>
                      See What My Breath Is Telling Me
                    </Button>
                    <p className="mt-3 text-base text-muted">
                      About 60 seconds. Private. No diagnosis. Just the pattern and a clear next step.
                    </p>
                  </div>
                </div>
                <SafeImage
                  src="/images/quiz-hero-placeholder.jpg"
                  alt="Placeholder illustration for the oral health check"
                  width={1600}
                  height={1200}
                  priority
                  sizes="(max-width: 767px) 100vw, 360px"
                  className="aspect-[16/9] h-auto max-h-36 w-full rounded-[28px] object-cover object-[72%_center] md:max-h-none md:aspect-[4/3] md:object-center"
                />
              </section>

              <p className="mt-3 text-base text-muted md:hidden">
                About 60 seconds. Private. No diagnosis. Just the pattern and a clear next step.
              </p>

              <div className="mt-5 md:mt-8">
                <TrustStrip />
              </div>

              <section className="mt-52 rounded-card bg-panel p-5 shadow-card md:mt-12 md:p-8">
                <div className="flex items-start gap-4">
                  <SafeImage
                    src="/images/avatar-guide-placeholder.png"
                    alt="Placeholder guide avatar"
                    width={512}
                    height={512}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div>
                    <h2 className="font-serif text-3xl text-ink">Not just a list of questions</h2>
                    <p className="mt-2 text-base text-muted md:text-lg">
                      The check asks your name, then moves between questions and short pauses, so each answer has somewhere to land.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mt-14">
                <h2 className="font-serif text-[34px] leading-tight text-ink md:text-[44px]">
                  Covering the smell does not answer why it keeps coming back.
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted md:text-[19px]">
                  If you have already tried brushing harder, mints, or mouthwash, you already know the short relief. The unfinished part is the same worry tomorrow morning. This check sorts what you are noticing so the next step matches the pattern, including when that next step is a dentist.
                </p>
                <div className="mt-6 grid gap-4">
                  {patternCards.map((card) => (
                    <article key={card.title} className="rounded-card bg-panel p-5 shadow-card">
                      <h3 className="font-serif text-3xl text-coral">{card.title}</h3>
                      <p className="mt-2 text-base text-muted md:text-lg">{card.body}</p>
                    </article>
                  ))}
                </div>
              </section>

              <StoryPlaceholders />

              <div className="mt-8 hidden md:block">
                <Button type="button" onClick={beginIntro}>
                  See What My Breath Is Telling Me
                </Button>
              </div>
            </motion.div>
          ) : null}

          {phase === "intro" ? (
            <motion.div key="intro" {...motionProps}>
              <NameStep initialName={firstName} onContinue={continueFromName} />
            </motion.div>
          ) : null}

          {phase === "quiz" ? (
            <motion.div key={question.id} {...motionProps}>
              <GuideNote line={guideLine(firstName, currentIndex, answers)} />
              <QuestionCard
                question={{ ...question, prompt: personalizedPrompt(question, firstName) }}
                selectedId={answers[question.id]}
                leadIn={currentIndex === QUESTION_COUNT - 1 ? "One last look before your reading." : undefined}
                onSelect={selectAnswer}
              />
            </motion.div>
          ) : null}

          {phase === "pause" ? (
            <motion.div key={pause} {...motionProps}>
              <PauseCard pause={pause} firstName={firstName} answers={answers} onContinue={continueFromPause} />
            </motion.div>
          ) : null}

          {phase === "analyzing" ? (
            <motion.div key="analyzing" {...motionProps}>
              <AnalyzingReading firstName={firstName} onDone={finishAnalyzing} />
            </motion.div>
          ) : null}

          {phase === "teaser" && scored ? (
            <motion.div key="teaser" {...motionProps}>
              <TeaserResult
                pattern={scored.pattern}
                score={scored.score}
                firstName={firstName}
                onUnlock={() => setPhase("gate")}
              />
            </motion.div>
          ) : null}

          {phase === "gate" && scored ? (
            <motion.div key="gate" {...motionProps}>
              <EmailGate
                answers={answers}
                pattern={scored.pattern}
                score={scored.score}
                initialName={firstName}
                onSuccess={unlockResult}
              />
              {devMessage ? (
                <p className="mt-4 rounded-2xl bg-panel px-4 py-3 text-base text-muted shadow-soft">{devMessage}</p>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {phase === "landing" ? (
        <div className="fixed inset-x-0 bottom-0 overflow-visible border-t border-coral/15 bg-night/95 p-3 md:hidden">
          <Button type="button" className="cta-breathe w-full" onClick={beginIntro}>
            See What My Breath Is Telling Me
          </Button>
        </div>
      ) : null}

      <SiteFooter />
    </div>
  );
}

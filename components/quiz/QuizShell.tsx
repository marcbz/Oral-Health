"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AnalyzingReading } from "@/components/quiz/AnalyzingReading";
import { GuideNote } from "@/components/quiz/GuideNote";
import { NameStep } from "@/components/quiz/NameStep";
import { PauseCard } from "@/components/quiz/PauseCard";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { StoryPlaceholders } from "@/components/quiz/StoryPlaceholders";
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
    title: "The cycle that starts to shift",
    body: "Shorter months, longer gaps, or a rhythm that used to be predictable. The first change is easy to explain away, and hard to ignore once you notice it.",
  },
  {
    title: "The changes that arrive beside it",
    body: "Sleep, heat, mood, focus, or a body that feels different. These can show up before anyone has named a stage.",
  },
  {
    title: "The visit that runs out of time",
    body: "A short appointment, a normal lab note, and the feeling that the real question never got asked. The reading ends with a note you can take in.",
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
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => {
    const storedResult = readResult();
    if (storedResult?.answers) {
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
    try {
      const result = scoreQuiz(answers);
      writeResult({
        ...result,
        answers,
        firstName,
        completedAt: new Date().toISOString(),
      });
      clearProgress();
      router.push(`/result?pattern=${result.pattern}&score=${result.score}`);
    } catch {
      setPhase("quiz");
      setCurrentIndex(QUESTION_COUNT - 1);
    }
  }, [answers, firstName, router]);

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
          firstName,
          completedAt: new Date().toISOString(),
        });
        setPhase("analyzing");
        return;
      }
      if (currentIndex === 1 || currentIndex === 3) {
        setPause(currentIndex === 1 ? "deeper" : "recap");
        setPhase("pause");
        return;
      }
      setCurrentIndex((index) => index + 1);
    }, 280);
  };

  const continueFromPause = () => {
    setPhase("quiz");
    setCurrentIndex(pause === "deeper" ? 2 : 4);
  };

  const goBack = () => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    if (phase === "analyzing") {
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
    if (phase === "quiz" && (currentIndex === 2 || currentIndex === 4)) {
      setPause(currentIndex === 2 ? "deeper" : "recap");
      setPhase("pause");
      return;
    }
    if (phase === "intro") {
      setPhase("landing");
      return;
    }
    setCurrentIndex((index) => index - 1);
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
    phase === "quiz" ? currentIndex + 1 : phase === "intro" ? 0 : phase === "pause" ? (pause === "deeper" ? 2 : 4) : QUESTION_COUNT;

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
                    Free 60-second stage check
                  </p>
                  <h1 className="mt-3 font-serif text-[40px] leading-[0.98] text-ink md:text-[64px]">
                    Which stage pattern <span className="text-coral">are your answers pointing to?</span>
                  </h1>
                  <p className="mt-4 text-[17px] leading-relaxed text-ink md:text-[19px]">
                    The cycle changes. Sleep gets thinner. A short visit ends before the real question. This check sorts what you are noticing into a stage pattern you can read.
                  </p>
                  <p className="mt-3 hidden text-[17px] leading-relaxed text-muted md:block md:text-[19px]">
                    Six questions. A short pause. Then a free reading: the pattern, what to track, and a note for the appointment.
                  </p>
                  <div className="mt-6 hidden md:block">
                    <Button type="button" onClick={beginIntro}>
                      See my stage reading
                    </Button>
                    <p className="mt-3 text-base text-muted">
                      About 60 seconds. Private. No diagnosis. Just the pattern and a clear next step.
                    </p>
                  </div>
                </div>
                <SafeImage
                  src="/images/quiz-hero-placeholder.jpg"
                  alt="Placeholder illustration for the stage check"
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
                  A symptom list does not tell you where you are.
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted md:text-[19px]">
                  Most pages count symptoms. This check looks at the cycle first, then the change that has been hardest to ignore, then what you want clearer before the next visit. The reading is free. It is educational, not a diagnosis.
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
                  See my stage reading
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

        </AnimatePresence>
      </main>

      {phase === "landing" ? (
        <div className="fixed inset-x-0 bottom-0 overflow-visible border-t border-coral/15 bg-night/95 p-3 md:hidden">
          <Button type="button" className="cta-breathe w-full" onClick={beginIntro}>
            See my stage reading
          </Button>
        </div>
      ) : null}

      <SiteFooter />
    </div>
  );
}

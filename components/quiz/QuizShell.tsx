"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AnalyzingReading } from "@/components/quiz/AnalyzingReading";
import { BlurredResult } from "@/components/quiz/BlurredResult";
import { EmailGate } from "@/components/quiz/EmailGate";
import { NameStep } from "@/components/quiz/NameStep";
import { PauseCard } from "@/components/quiz/PauseCard";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { ThoughtAvatar } from "@/components/quiz/ThoughtAvatar";
import { ThoughtCarousel } from "@/components/quiz/ThoughtCarousel";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { track } from "@/lib/analytics";
import { progressWhisper } from "@/lib/quiz/curiosity";
import { personalizedPrompt } from "@/lib/quiz/personalize";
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
    title: "The dates stopped being a clue.",
    body: "Sooner, later, skipped, or impossible to predict. The change was real, and it still had no name.",
  },
  {
    title: "The labs looked fine. The nights did not.",
    body: "Sleep, heat, mood, focus, and aches can still be the loudest part when the numbers look ordinary.",
  },
  {
    title: "The visit moved on. The questions stayed.",
    body: "The reading names the stage pattern, what showed up, and a note you can take back in.",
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
  const [formOpen, setFormOpen] = useState(false);
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => {
    const storedResult = readResult();
    if (storedResult?.unlocked && storedResult.answers) {
      router.replace(`/result?pattern=${storedResult.pattern}&score=${storedResult.score}`);
      return;
    }
    if (storedResult?.answers && !storedResult.unlocked) {
      setPhase("teaser");
      setAnswers(storedResult.answers);
      setFirstName(storedResult.firstName ?? "");
      return;
    }

    const progress = readProgress();
    const progressFits = progress && questions.every((question) => !progress.answers?.[question.id] || question.options.some((option) => option.id === progress.answers[question.id]));
    if (progress && progressFits) {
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
        unlocked: false,
        completedAt: new Date().toISOString(),
      });
      setPhase("teaser");
    } catch {
      setPhase("quiz");
      setCurrentIndex(QUESTION_COUNT - 1);
    }
  }, [answers, firstName]);

  const unlockResult = (name: string) => {
    const result = scoreQuiz(answers);
    track("Lead", { pattern: result.pattern, score: result.score });
    writeResult({
      ...result,
      answers,
      firstName: name,
      unlocked: true,
      completedAt: new Date().toISOString(),
    });
    clearProgress();
    setFormOpen(false);
    router.push(`/result?pattern=${result.pattern}&score=${result.score}`);
  };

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
          unlocked: false,
          completedAt: new Date().toISOString(),
        });
        setPhase("analyzing");
        return;
      }
      if (currentIndex === 5 || currentIndex === 10) {
        setPause(currentIndex === 5 ? "deeper" : "recap");
        setPhase("pause");
        return;
      }
      setCurrentIndex((index) => index + 1);
    }, 280);
  };

  const continueFromPause = () => {
    setPhase("quiz");
    setCurrentIndex(pause === "deeper" ? 6 : 11);
  };

  const goBack = () => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    if (phase === "teaser") {
      setPhase("analyzing");
      return;
    }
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
    if (phase === "quiz" && (currentIndex === 6 || currentIndex === 11)) {
      setPause(currentIndex === 6 ? "deeper" : "recap");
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
  const scored = useMemo(() => {
    try {
      return scoreQuiz(answers);
    } catch {
      return null;
    }
  }, [answers]);

  const answeredCount = questions.filter((item) => answers[item.id]).length;
  const progressValue =
    phase === "quiz" ? currentIndex + 1 : phase === "intro" ? 0 : phase === "pause" ? (pause === "deeper" ? 6 : 11) : QUESTION_COUNT;

  return (
    <div className={`min-h-screen bg-paper ${phase === "landing" ? "pb-28 md:pb-0" : ""}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-quiz px-4 pb-36 pt-6 md:px-6 md:pb-16">
        {phase !== "landing" && phase !== "analyzing" && phase !== "teaser" ? (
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
              <section className="flex min-h-[calc(100dvh-9.5rem)] flex-col justify-center pb-4 md:min-h-0 md:justify-start md:pb-0">
                <motion.p
                  className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-coral"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  Perimenopause check · 2 minutes
                </motion.p>
                <motion.h1
                  className="mt-3 text-center font-serif text-[30px] leading-[1.08] text-ink md:text-[46px]"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.08 }}
                >
                  The 7 Hidden Perimenopause Signs{" "}
                  <span className="text-coral">86% of Women in Perimenopause, Ages 35 to 59, Did Not Recognize Right Away</span>
                </motion.h1>
                <motion.p
                  className="mx-auto mt-4 max-w-2xl text-center text-[18px] leading-relaxed text-ink md:text-[20px]"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.16 }}
                >
                  Nearly 1 in 4 women experience symptoms severe enough to disrupt daily life. Discover what your symptoms could reveal about your hormonal stage in just 2 minutes.
                </motion.p>
                <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-muted">
                  The 86% figure comes from a ThisIsMenopause survey of 1,000 U.S. women ages 35 to 59 in perimenopause: 14% recognized the signs right away. The 1 in 4 figure is from the Australian Government Department of Health.
                </p>
                <ThoughtCarousel />
                <p className="mt-4 text-base text-muted md:hidden">
                  About 2 minutes. Private. No diagnosis.
                </p>
                <div className="mt-6 hidden md:block">
                  <Button type="button" onClick={beginIntro}>
                    Name what changed
                  </Button>
                  <p className="mt-3 text-base text-muted">
                    About 2 minutes. Private. No diagnosis.
                  </p>
                </div>
              </section>

              <div className="mt-5 md:mt-8">
                <TrustStrip />
              </div>

              <section className="mt-14">
                <h2 className="font-serif text-[34px] leading-tight text-ink md:text-[44px]">
                  It got called stress, age, or a normal lab.
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-muted md:text-[19px]">
                  The cycle slipped. Sleep broke. Heat arrived without warning. The visit ended before anyone named the pattern. Each choice on this check describes what actually happened. The reading opens after your name and email. It is educational, not a diagnosis.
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

              <div className="mt-8 hidden md:block">
                <Button type="button" onClick={beginIntro}>
                  Name what changed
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
              <div className="mb-5">
                <ThoughtAvatar thought={question.thought} variant={currentIndex} />
              </div>
              <QuestionCard
                question={{ ...question, prompt: personalizedPrompt(question, firstName) }}
                selectedId={answers[question.id]}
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

          {phase === "teaser" ? (
            <motion.div key="teaser" {...motionProps}>
              <BlurredResult firstName={firstName} onUnlock={() => setFormOpen(true)} />
            </motion.div>
          ) : null}

        </AnimatePresence>
      </main>

      {phase === "landing" ? (
        <div className="fixed inset-x-0 bottom-0 overflow-visible border-t border-coral/15 bg-night/95 p-3 md:hidden">
          <Button type="button" className="cta-breathe w-full" onClick={beginIntro}>
            Name what changed
          </Button>
        </div>
      ) : null}

      <SiteFooter />
      <Modal open={formOpen && Boolean(scored)} title="See your results" onClose={() => setFormOpen(false)}>
        {scored ? (
          <EmailGate
            answers={answers}
            pattern={scored.pattern}
            score={scored.score}
            initialName={firstName}
            onSuccess={unlockResult}
          />
        ) : null}
      </Modal>
    </div>
  );
}

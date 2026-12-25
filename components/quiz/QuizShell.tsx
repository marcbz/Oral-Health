"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Landing } from "@/components/landing/Landing";
import { AnalyzingReading } from "@/components/quiz/AnalyzingReading";
import { BlurredResult } from "@/components/quiz/BlurredResult";
import { EmailGate } from "@/components/quiz/EmailGate";
import { NameStep } from "@/components/quiz/NameStep";
import { PauseCard } from "@/components/quiz/PauseCard";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { QuizHeader } from "@/components/quiz/QuizHeader";
import { ThoughtAvatar } from "@/components/quiz/ThoughtAvatar";
import { Modal } from "@/components/ui/Modal";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { track } from "@/lib/analytics";
import { characterForQuestion } from "@/lib/characters";
import { progressWhisper } from "@/lib/quiz/curiosity";
import { personalizedPrompt } from "@/lib/quiz/personalize";
import { questions, QUESTION_COUNT } from "@/lib/quiz/questions";
import { noticedChanges, scoreQuiz, type QuizAnswers } from "@/lib/quiz/scoring";
import {
  clearProgress,
  readProgress,
  readResult,
  writeProgress,
  writeResult,
  type QuizPause,
  type QuizPhase,
} from "@/lib/storage";

const SELECT_FEEDBACK_MS = 420;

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
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [phase, currentIndex, pause]);

  useEffect(() => {
    if (phase !== "quiz") return;
    track("QuizProgress", { question_number: currentIndex + 1 });
  }, [phase, currentIndex]);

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
    }, SELECT_FEEDBACK_MS);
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

  if (phase === "landing") {
    return (
      <div className="min-h-screen">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader onStart={beginIntro} />
        <Landing onStart={beginIntro} />
        <SiteFooter reserveMobileCta />
      </div>
    );
  }

  const inQuestions = phase === "intro" || phase === "quiz" || phase === "pause";
  const status =
    phase === "quiz" ? `${currentIndex + 1} of ${QUESTION_COUNT}` : phase === "intro" ? "Just your name" : phase === "pause" ? "A pause" : undefined;

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <QuizHeader
        onBack={inQuestions ? goBack : undefined}
        status={status}
        progress={inQuestions ? { current: progressValue, total: QUESTION_COUNT } : undefined}
      />
      <main id="main" className="mx-auto w-full max-w-[960px] flex-1 px-5 pb-14 pt-6 md:px-8 md:pt-12">
        <AnimatePresence mode="wait">
          {phase === "intro" ? (
            <motion.div key="intro" {...motionProps}>
              <NameStep initialName={firstName} onContinue={continueFromName} />
            </motion.div>
          ) : null}

          {phase === "quiz" ? (
            <motion.div key={question.id} {...motionProps}>
              <div className="grid gap-6 md:grid-cols-[320px_1fr] md:items-center md:gap-14">
                <ThoughtAvatar
                  thought={question.thought}
                  character={characterForQuestion(question.id)}
                  layout="portrait"
                />
                <div>
                  <QuestionCard
                    question={{ ...question, prompt: personalizedPrompt(question, firstName) }}
                    selectedId={answers[question.id]}
                    onSelect={selectAnswer}
                  />
                  <p className="mt-5 text-center text-[15px] text-muted md:text-left">
                    {progressWhisper(answeredCount, QUESTION_COUNT)}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : null}

          {phase === "pause" ? (
            <motion.div key={pause} {...motionProps}>
              <PauseCard pause={pause} firstName={firstName} answers={answers} onContinue={continueFromPause} />
            </motion.div>
          ) : null}

          {phase === "analyzing" ? (
            <motion.div key="analyzing" {...motionProps}>
              <AnalyzingReading firstName={firstName} answers={answers} onDone={finishAnalyzing} />
            </motion.div>
          ) : null}

          {phase === "teaser" ? (
            <motion.div key="teaser" {...motionProps}>
              <BlurredResult
                firstName={firstName}
                changeCount={noticedChanges(answers).length}
                onUnlock={() => setFormOpen(true)}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      <div className="mt-auto">
        <SiteFooter minimal />
      </div>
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

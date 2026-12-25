import type { PatternId } from "@/lib/quiz/patterns";
import type { LoadLabel, QuizAnswers } from "@/lib/quiz/scoring";

export const PROGRESS_KEY = "stage-quiz-progress";
export const RESULT_KEY = "stage-quiz-result";
export const EXIT_SEEN_KEY = "stage-quiz-exit-seen";
export const EXIT_DEADLINE_KEY = "stage-quiz-exit-deadline";
export const EXIT_DISMISSED_KEY = "stage-quiz-exit-dismissed";
export const CHECKOUT_CLICKED_KEY = "stage-quiz-checkout-clicked";
export const COUPON_KEY = "stage-quiz-coupon";
export const EMAIL_SAVED_KEY = "stage-quiz-email-saved";

export type QuizPhase = "landing" | "intro" | "quiz" | "pause" | "analyzing" | "teaser";

export type QuizPause = "deeper" | "recap";

export type QuizProgress = {
  phase: QuizPhase;
  currentIndex: number;
  answers: QuizAnswers;
  firstName?: string;
  pause?: QuizPause;
};

export type StoredResult = {
  answers: QuizAnswers;
  rawScore: number;
  score: number;
  pattern: PatternId;
  load: LoadLabel;
  firstName?: string;
  unlocked: boolean;
  completedAt: string;
};

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(storage: Storage, key: string): T | null {
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function readProgress(): QuizProgress | null {
  if (!canUseStorage()) return null;
  return readJson<QuizProgress>(window.localStorage, PROGRESS_KEY);
}

export function writeProgress(progress: QuizProgress): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function clearProgress(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(PROGRESS_KEY);
}

export function readResult(): StoredResult | null {
  if (!canUseStorage()) return null;
  return readJson<StoredResult>(window.localStorage, RESULT_KEY);
}

export function writeResult(result: StoredResult): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function clearResult(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(RESULT_KEY);
}

export function readSessionFlag(key: string): boolean {
  if (!canUseStorage()) return false;
  return window.sessionStorage.getItem(key) === "1";
}

export function writeSessionFlag(key: string): void {
  if (!canUseStorage()) return;
  window.sessionStorage.setItem(key, "1");
}

export function readLocalFlag(key: string): boolean {
  if (!canUseStorage()) return false;
  return window.localStorage.getItem(key) === "1";
}

export function writeLocalFlag(key: string): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, "1");
}

export function readDeadline(): number | null {
  if (!canUseStorage()) return null;
  const raw = window.localStorage.getItem(EXIT_DEADLINE_KEY);
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function writeDeadline(deadline: number): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(EXIT_DEADLINE_KEY, String(deadline));
}

export function writeCoupon(code: string): void {
  if (!canUseStorage()) return;
  window.sessionStorage.setItem(COUPON_KEY, code);
}

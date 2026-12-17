import type { PatternId } from "@/lib/quiz/patterns";
import type { QuizAnswers } from "@/lib/quiz/scoring";

export const PROGRESS_KEY = "oral-health-quiz-progress";
export const RESULT_KEY = "oral-health-quiz-result";
export const EXIT_SEEN_KEY = "oral-health-exit-seen";
export const EXIT_DEADLINE_KEY = "oral-health-exit-deadline";
export const EXIT_DISMISSED_KEY = "oral-health-exit-dismissed";
export const CHECKOUT_CLICKED_KEY = "oral-health-checkout-clicked";
export const COUPON_KEY = "oral-health-coupon";

export type QuizPhase = "landing" | "intro" | "quiz" | "pause" | "analyzing" | "teaser" | "gate";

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
  gumTagScore: number;
  score: number;
  pattern: PatternId;
  redFlag: boolean;
  unlocked: boolean;
  firstName?: string;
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

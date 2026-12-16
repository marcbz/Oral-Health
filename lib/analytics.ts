import type { PatternId } from "@/lib/quiz/patterns";

export type AnalyticsEvent =
  | "QuizStart"
  | "QuizProgress"
  | "QuizComplete"
  | "Lead"
  | "ViewContent"
  | "InitiateCheckout"
  | "Purchase";

export type AnalyticsParams = {
  pattern?: PatternId;
  score?: number;
  question_number?: number;
  discount_code?: string;
};

const STANDARD_META_EVENTS = new Set<AnalyticsEvent>([
  "Lead",
  "ViewContent",
  "InitiateCheckout",
  "Purchase",
]);

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function cleanParams(params: AnalyticsParams): Record<string, string | number> {
  const next: Record<string, string | number> = {};
  if (params.pattern) next.pattern = params.pattern;
  if (typeof params.score === "number") next.score = params.score;
  if (typeof params.question_number === "number") next.question_number = params.question_number;
  if (params.discount_code) next.discount_code = params.discount_code;
  return next;
}

export function track(event: AnalyticsEvent, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;
  const payload = cleanParams(params);

  if (typeof window.fbq === "function") {
    if (STANDARD_META_EVENTS.has(event)) {
      window.fbq("track", event, payload);
    } else {
      window.fbq("trackCustom", event, payload);
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  }
}

export function trackPurchasePlaceholder(params: AnalyticsParams = {}): void {
  track("Purchase", params);
}

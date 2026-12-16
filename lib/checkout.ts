import type { PatternId } from "@/lib/quiz/patterns";

export const DISCOUNT_CODE = "STAY10";

type CheckoutOptions = {
  pattern?: PatternId;
  score?: number;
  coupon?: string;
};

function safeCheckoutBase(): string | null {
  const raw = process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function buildCheckoutUrl(options: CheckoutOptions = {}): string {
  const base = safeCheckoutBase();
  const params = new URLSearchParams();
  if (options.pattern) params.set("pattern", options.pattern);
  if (typeof options.score === "number") params.set("score", String(options.score));
  if (options.coupon) params.set("coupon", options.coupon);

  if (!base) {
    const query = params.toString();
    return query ? `/offer?${query}` : "/offer";
  }

  const url = new URL(base);
  params.forEach((value, key) => {
    url.searchParams.set(key, value);
  });
  return url.toString();
}

export function isExternalCheckout(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

import { StageGuidePage } from "@/components/offer/StageGuidePage";
import { isPatternId } from "@/lib/quiz/patterns";

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function OfferView({
  searchParams,
}: {
  searchParams?: { pattern?: string | string[]; score?: string | string[]; coupon?: string | string[] };
}) {
  const patternParam = first(searchParams?.pattern) ?? null;
  const scoreParam = first(searchParams?.score);
  const pattern = isPatternId(patternParam) ? patternParam : undefined;
  const score = scoreParam && Number.isFinite(Number(scoreParam)) ? Number(scoreParam) : undefined;
  const coupon = first(searchParams?.coupon) === "STAY10" ? "STAY10" : undefined;

  return <StageGuidePage pattern={pattern} score={score} coupon={coupon} />;
}

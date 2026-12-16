import { NextResponse } from "next/server";
import { validateLead } from "@/lib/lead";
import { allowRequest, clientKey } from "@/lib/rate-limit";
import { createSenderSubscriber } from "@/lib/sender";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!allowRequest(clientKey(request))) {
    return NextResponse.json(
      { ok: false, errors: { form: "Too many attempts. Please wait a few minutes and try again." } },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { form: "The request could not be read." } },
      { status: 400 },
    );
  }

  const { data, errors } = validateLead(body);
  if (!data) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  let delivered = false;
  try {
    const result = await createSenderSubscriber({
      email: data.email,
      firstname: data.name,
      pattern: data.pattern,
      score: data.score,
      quizAnswers: JSON.stringify(data.answers),
      consent: "yes",
      source: data.source || "bad_breath_quiz",
      lastQuizAt: data.createdAt,
    });
    delivered = result.delivered;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Sender error";
    console.error("Sender.net request failed before a response.", message);
    delivered = false;
  }

  const payload: {
    ok: true;
    delivered: boolean;
    pattern: string;
    score: number;
    developmentMessage?: string;
  } = {
    ok: true,
    delivered,
    pattern: data.pattern,
    score: data.score,
  };

  if (!delivered && process.env.NODE_ENV !== "production") {
    payload.developmentMessage =
      "Sender.net did not accept this lead. The result page will still open.";
  }

  return NextResponse.json(payload);
}

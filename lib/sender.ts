export type SenderSubscriber = {
  email: string;
  firstname: string;
  pattern: string;
  score: number;
  quizAnswers: string;
  consent: "yes";
  source: string;
  lastQuizAt: string;
};

export type SenderResult = {
  delivered: boolean;
  status?: number;
};

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return "[invalid-email]";
  const visible = local.slice(0, 1);
  return `${visible}***@${domain}`;
}

function senderEndpoint(): URL {
  const raw = process.env.SENDER_API_URL?.trim() || "https://api.sender.net/v2/subscribers";
  const url = new URL(raw);
  if (url.protocol !== "https:" || !url.hostname.endsWith("sender.net")) {
    throw new Error("SENDER_API_URL must be an https sender.net endpoint.");
  }
  return url;
}

export async function createSenderSubscriber(subscriber: SenderSubscriber): Promise<SenderResult> {
  const token = process.env.SENDER_API_TOKEN?.trim();
  const groupId = process.env.SENDER_GROUP_ID?.trim();

  if (!token || !groupId) {
    console.error("Sender.net is not configured. Lead was accepted without delivery.");
    return { delivered: false };
  }

  const endpoint = senderEndpoint();
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email: subscriber.email,
      firstname: subscriber.firstname,
      groups: [groupId],
      fields: {
        pattern: subscriber.pattern,
        score: subscriber.score,
        quiz_answers: subscriber.quizAnswers,
        consent: subscriber.consent,
        source: subscriber.source,
        last_quiz_at: subscriber.lastQuizAt,
      },
      trigger_automation: true,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    const safeDetail = detail.slice(0, 500);
    if (process.env.NODE_ENV === "production") {
      console.error("Sender.net subscriber request failed.", {
        status: response.status,
        email: maskEmail(subscriber.email),
      });
    } else {
      console.error("Sender.net subscriber request failed.", {
        status: response.status,
        email: maskEmail(subscriber.email),
        detail: safeDetail,
      });
    }
    return { delivered: false, status: response.status };
  }

  return { delivered: true, status: response.status };
}

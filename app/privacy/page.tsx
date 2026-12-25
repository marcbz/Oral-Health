import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy | Stage Check",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy">
      <p>
        This quiz stores your answers and result on your device so you can finish the check and reopen your reading. The reading is shown without an email. If you choose to enter your first name and email, those details are sent to our email provider, Sender.net, so we can send your reading and later stage notes.
      </p>
      <p>
        We do not sell your email. You can unsubscribe from emails at any time. Quiz answers are used to prepare your educational result and to personalize follow-up messages.
      </p>
      <p>
        Analytics tools, if enabled, receive quiz events such as pattern, score, and question number. They do not receive your name or email address.
      </p>
      <p>
        Contact the site owner to ask for access to, correction of, or deletion of the email record held for this quiz.
      </p>
    </LegalPage>
  );
}

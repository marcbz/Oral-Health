import { QuizShell } from "@/components/quiz/QuizShell";

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this quiz a diagnosis?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. This quiz is for educational purposes only. It does not diagnose or treat gum disease, bad breath, or any other condition.",
      },
    },
    {
      "@type": "Question",
      name: "How long does the quiz take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The quiz takes about 60 seconds. It has 8 quick questions plus one question about symptoms a dentist should check.",
      },
    },
    {
      "@type": "Question",
      name: "What happens after I enter my email?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You unlock your full educational result and can receive your 7-day action plan and oral health tips. You can unsubscribe anytime. We do not sell your email.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <QuizShell />
    </>
  );
}

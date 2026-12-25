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
        text: "No. This quiz is for educational purposes only. It sorts answers into a stage pattern. It does not diagnose or treat perimenopause or any other condition.",
      },
    },
    {
      "@type": "Question",
      name: "How long does the quiz take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The quiz takes about 2 minutes. It has 13 short questions, then a free reading with the pattern, what showed up, and a note for an appointment.",
      },
    },
    {
      "@type": "Question",
      name: "Do I have to enter an email to read the result?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The reading is free on the result page. You can leave an email if you want a copy and later stage notes. You can unsubscribe anytime. We do not sell your email.",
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

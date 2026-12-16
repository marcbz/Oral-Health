import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your oral health pattern | Free Oral Health Quiz",
  robots: { index: false, follow: false },
  alternates: { canonical: "/result" },
};

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}

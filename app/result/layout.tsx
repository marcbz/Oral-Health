import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your stage reading | Free perimenopause quiz",
  robots: { index: false, follow: false },
  alternates: { canonical: "/result" },
};

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return children;
}

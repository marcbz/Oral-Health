import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Which Stage Pattern Are Your Answers Pointing To? | Free Perimenopause Quiz",
  description:
    "Take a free 60-second quiz to see which stage pattern your answers point to, what to track next, and a note you can take to an appointment.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Which Stage Pattern Are Your Answers Pointing To? | Free Perimenopause Quiz",
    description:
      "Take a free 60-second quiz to see which stage pattern your answers point to, what to track next, and a note you can take to an appointment.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/images/quiz-hero-placeholder.jpg",
        alt: "Placeholder image for the free stage check",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${cormorant.variable} antialiased`}>
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}

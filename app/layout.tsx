import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Waking at 3 AM, and the Labs Came Back Normal? | Named",
  description:
    "A 2-minute check for 3 AM wake-ups, a slipping cycle, and labs called normal. Name the stage pattern, then take a clear note to the appointment.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Waking at 3 AM, and the Labs Came Back Normal? | Named",
    description:
      "A 2-minute check for 3 AM wake-ups, a slipping cycle, and labs called normal. Name the stage pattern, then take a clear note to the appointment.",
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
      <body className={`${outfit.variable} ${fraunces.variable} antialiased`}>
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}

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
  title: "What Is Your Breath Trying to Tell You? | Free Oral Health Quiz",
  description:
    "Take a free 60-second quiz to identify whether your bad breath or bleeding gums look more like a habit pattern, a gum and tongue pattern, or something a dentist should check.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "What Is Your Breath Trying to Tell You? | Free Oral Health Quiz",
    description:
      "Take a free 60-second quiz to identify whether your bad breath or bleeding gums look more like a habit pattern, a gum and tongue pattern, or something a dentist should check.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/images/quiz-hero-placeholder.jpg",
        alt: "Woman checking her oral health routine at home",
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

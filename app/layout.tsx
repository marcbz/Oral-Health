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
  title: "The 7 Hidden Perimenopause Signs | Named",
  description:
    "Nearly 1 in 4 women experience symptoms severe enough to disrupt daily life. Discover what your symptoms could reveal about your hormonal stage in just 2 minutes.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "The 7 Hidden Perimenopause Signs | Named",
    description:
      "Nearly 1 in 4 women experience symptoms severe enough to disrupt daily life. Discover what your symptoms could reveal about your hormonal stage in just 2 minutes.",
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

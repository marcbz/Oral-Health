import type { Metadata, Viewport } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "The 7 Hidden Perimenopause Signs | MenoWise",
  description:
    "Nearly 1 in 4 women experience symptoms severe enough to disrupt daily life. Discover what your symptoms could reveal about your hormonal stage in just 2 minutes.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "The 7 Hidden Perimenopause Signs | MenoWise",
    description:
      "Nearly 1 in 4 women experience symptoms severe enough to disrupt daily life. Discover what your symptoms could reveal about your hormonal stage in just 2 minutes.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/images/og-named.jpg",
        width: 1200,
        height: 630,
        alt: "Five fictional women in their forties and fifties laughing together",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#4A1E48",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${fraunces.variable} antialiased`}>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}

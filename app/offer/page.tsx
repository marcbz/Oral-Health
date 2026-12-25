import { Suspense } from "react";
import type { Metadata } from "next";
import { OfferView } from "@/components/offer/OfferView";

export const metadata: Metadata = {
  title: "The Stage Guide | MenoWise",
  description:
    "The Stage Guide is a $27 digital PDF for tracking symptoms, organizing cycle changes, and preparing questions for a healthcare appointment. Educational only. Not a diagnosis or treatment.",
  alternates: { canonical: "/offer" },
  openGraph: {
    title: "The Stage Guide | MenoWise",
    description:
      "A $27 digital PDF for tracking symptoms, organizing cycle changes, and preparing questions for a healthcare appointment.",
    url: "/offer",
    type: "website",
    images: [{ url: "/images/stage-guide-product.webp", width: 1000, height: 1000, alt: "The Stage Guide shown on a tablet beside two printed worksheet pages" }],
  },
};

export default function OfferPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <OfferView />
    </Suspense>
  );
}

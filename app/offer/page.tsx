import { Suspense } from "react";
import type { Metadata } from "next";
import { OfferView } from "@/components/offer/OfferView";

export const metadata: Metadata = {
  title: "The 30-Day Gum Health Reset | Oral Health",
  description:
    "A printable daily tracker for bleeding, breath, and dentist preparation. Educational only. Not a diagnosis or treatment.",
  alternates: { canonical: "/offer" },
};

export default function OfferPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <OfferView />
    </Suspense>
  );
}

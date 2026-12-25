import { Suspense } from "react";
import type { Metadata } from "next";
import { OfferView } from "@/components/offer/OfferView";

export const metadata: Metadata = {
  title: "The Stage Guide | Stage Check",
  description:
    "A working-title guide for the stage map, symptom notes, and appointment questions. Educational only. Not a diagnosis or treatment.",
  alternates: { canonical: "/offer" },
};

export default function OfferPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <OfferView />
    </Suspense>
  );
}

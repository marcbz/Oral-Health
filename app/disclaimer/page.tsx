import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { MEDICAL_DISCLAIMER } from "@/components/ui/Disclaimer";

export const metadata: Metadata = {
  title: "Medical disclaimer | Stage Check",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Medical disclaimer">
      <p>{MEDICAL_DISCLAIMER}</p>
      <p>
        The quiz sorts answers into educational stage patterns: still regular, early-stage, later-stage, after periods, a cycle changed by surgery or an IUD, or a cycle that is hard to read. Those labels are not diagnoses.
      </p>
      <p>
        The Stage Guide is a working title for a tracker and appointment workbook. It is not a treatment, cure, or substitute for professional care. If you have heavy bleeding, fainting, chest pain, or pain that feels severe, contact a clinician or emergency service.
      </p>
    </LegalPage>
  );
}

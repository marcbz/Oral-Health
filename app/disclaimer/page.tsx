import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { MEDICAL_DISCLAIMER } from "@/components/ui/Disclaimer";

export const metadata: Metadata = {
  title: "Medical disclaimer | MenoWise",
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
      <p>
        The landing page cites two figures. A July 2026 ThisIsMenopause survey of 1,000 U.S. women ages 35 to 59 in perimenopause found that 14% recognized what was happening right away, so 86% did not. That is the “over 85%” in the headline. The Australian Government Department of Health says around 1 in 4 women have menopause-related symptoms severe enough to affect daily activities. Those figures describe those sources. They are not a diagnosis and they do not mean the quiz can tell you your stage.
      </p>
    </LegalPage>
  );
}

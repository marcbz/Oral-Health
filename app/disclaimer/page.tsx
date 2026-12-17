import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { MEDICAL_DISCLAIMER } from "@/components/ui/Disclaimer";

export const metadata: Metadata = {
  title: "Medical disclaimer | Oral Health Quiz",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Medical disclaimer" showFooterDisclaimer={false}>
      <p>{MEDICAL_DISCLAIMER}</p>
      <p>
        The quiz sorts answers into educational patterns: a habit and dry mouth pattern, a gum and tongue pattern, or a pattern that should be checked by a dentist. Those labels are not diagnoses.
      </p>
      <p>
        The 30-Day Gum Health Reset is a tracker and preparation workbook. It is not a treatment, cure, or substitute for professional dental care. If you have pain, swelling, a loose tooth, or bleeding that will not stop, contact a dentist or healthcare professional.
      </p>
    </LegalPage>
  );
}

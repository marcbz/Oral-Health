import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms | Oral Health Quiz",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms">
      <p>
        This website offers a free educational quiz and, separately, a digital PDF called The 30-Day Gum Health Reset. Using the quiz does not create a dentist-patient relationship.
      </p>
      <p>
        The $27 workbook is a downloadable educational product. If a checkout link is provided, payment and delivery are handled by that checkout service. A 30-day money-back guarantee applies to the workbook as described at checkout.
      </p>
      <p>
        You may stop using the site at any time. Do not rely on the quiz as medical advice. See the medical disclaimer for the limits of this content.
      </p>
    </LegalPage>
  );
}

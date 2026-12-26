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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "The Stage Guide",
  description:
    "A $27 digital PDF for tracking symptoms, organizing cycle changes, and preparing questions for a healthcare appointment. Educational only.",
  image: `${siteUrl}/images/stage-guide-product.webp`,
  brand: { "@type": "Brand", name: "MenoWise" },
  offers: {
    "@type": "Offer",
    price: "27.00",
    priceCurrency: "USD",
    availability: "https://schema.org/OnlineOnly",
    url: `${siteUrl}/offer`,
  },
};

export default function OfferPage({
  searchParams,
}: {
  searchParams: { pattern?: string | string[]; score?: string | string[]; coupon?: string | string[] };
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <OfferView searchParams={searchParams} />
    </>
  );
}

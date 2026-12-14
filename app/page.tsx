import IdentityHero from "./components/IdentityHero";
import BrandsStrip from "./components/BrandsStrip";
import About from "./components/About";
import type { Metadata } from "next";
import Connect from "./components/Connect";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const aiAssessmentSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://westiii.com/#ai-assessment",
  name: "The $999 AI Assessment",
  description:
    "A 90-minute session to find the step costing your business the most and build the first fix. $999. If you don't leave with a working fix and a number you agree with, you don't pay.",
  provider: {
    "@type": "LocalBusiness",
    "@id": "https://westiii.com/#business",
    name: "Studio West Creatives",
  },
  areaServed: {
    "@type": "City",
    name: "Atlanta",
  },
  offers: {
    "@type": "Offer",
    price: "999",
    priceCurrency: "USD",
    url: "https://westiii.com/book",
  },
};

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiAssessmentSchema) }}
      />
      <IdentityHero />
      <BrandsStrip />
      <About />
      <Connect />
    </main>
  );
}

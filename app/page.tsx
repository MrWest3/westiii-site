import WorkWithMe from "./components/WorkWithMe";
import IdentityHero from "./components/IdentityHero";
import SelectedWork from "./components/SelectedWork";
import Workshop from "./components/Workshop";
import BrandsStrip from "./components/BrandsStrip";
import About from "./components/About";
import { socials } from "./lib/links";
import type { Metadata } from "next";
import Connect from "./components/Connect";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.westiii.com/#david",
  name: "David West III",
  url: "https://www.westiii.com/",
  image: "https://www.westiii.com/hero/david.webp",
  jobTitle: "Solutions Engineer",
  knowsAbout: ["AI agent security", "Privileged access management", "AI education", "Creative production"],
  sameAs: socials.map(({ href }) => href),
};

const aiAssessmentSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.westiii.com/#ai-assessment",
  name: "The $999 AI Assessment",
  description:
    "We get on a 60-minute call, I map how your business actually runs, and you get a written plan in 48 hours. I find you 5+ hours a week or you don't pay.",
  provider: {
    "@type": "LocalBusiness",
    "@id": "https://www.westiii.com/#business",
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
    url: "https://www.westiii.com/book",
  },
};

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([person, aiAssessmentSchema]) }}
      />
      <IdentityHero />
      <WorkWithMe />
      <SelectedWork />
      <Workshop />
      <About />
      <BrandsStrip />
      <Connect />
    </main>
  );
}

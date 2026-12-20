import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import TrackClicks from "./components/TrackClicks";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.westiii.com"),
  title: {
    default: "David West III | AI consulting, cybersecurity and team training",
    template: "%s | David West III",
  },
  description:
    "I build AI agents, review access and teach teams to automate everyday work. Explore examples for accounting, childcare and real estate or book a free 15-minute call.",
  // No canonical here on purpose. Metadata merges shallowly, so a root
  // canonical of "/" told search engines every page without its own was a
  // copy of the homepage. Each page sets its own.
  openGraph: {
    title: "David West III | AI consulting, cybersecurity and team training",
    description:
      "I build AI agents, review access and teach teams to automate everyday work. Explore examples for accounting, childcare and real estate or book a free 15-minute call.",
    url: "https://www.westiii.com",
    siteName: "David West III",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og/west.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@___DW3",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.westiii.com/#business",
  name: "Studio West Creatives",
  alternateName: "David West",
  description: "AI consultant serving small business owners in Atlanta.",
  url: "https://www.westiii.com",
  email: "StudioWest3@proton.me",
  founder: {
    "@type": "Person",
    "@id": "https://www.westiii.com/#david",
    name: "David West III",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Atlanta",
    addressRegion: "GA",
    addressCountry: "US",
  },
  areaServed: [
    "Atlanta",
    "Sandy Springs",
    "Buckhead",
    "Midtown Atlanta",
    "Decatur",
    "Marietta",
    "Alpharetta",
    "Dunwoody",
    "Roswell",
    "Smyrna",
  ].map((name) => ({ "@type": "City", name })),
  sameAs: [
    "https://www.youtube.com/@WestTech3",
    "https://www.instagram.com/__dw3/",
    "https://x.com/___DW3",
    "https://www.tiktok.com/@___dw3",
    "https://www.linkedin.com/in/david-west-iii-289ba7148",
    "https://github.com/MrWest3",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Nav />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        {process.env.NEXT_PUBLIC_PRIVATE_PREVIEW !== "1" && <TrackClicks />}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}

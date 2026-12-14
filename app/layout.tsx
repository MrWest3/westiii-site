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
  metadataBase: new URL("https://westiii.com"),
  title: {
    default: "David West III | I make AI easy.",
    template: "%s | David West III",
  },
  description:
    "I'm David West III in Atlanta. I make cinematic AI video and teach AI to regular people and business owners, on camera and in live classes.",
  // No canonical here on purpose. Metadata merges shallowly, so a root
  // canonical of "/" told search engines every page without its own was a
  // copy of the homepage. Each page sets its own.
  openGraph: {
    title: "David West III | I make AI easy.",
    description:
      "I'm David West III in Atlanta. I make cinematic AI video and teach AI to regular people and business owners, on camera and in live classes.",
    url: "https://westiii.com",
    siteName: "David West III",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "David West III | I make AI easy.",
    description:
      "I'm David West III in Atlanta. I make cinematic AI video and teach AI to regular people and business owners, on camera and in live classes.",
    creator: "@___DW3",
    images: ["/og/home.jpg"],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://westiii.com/#business",
  name: "Studio West Creatives",
  alternateName: "David West",
  description: "AI consultant serving small business owners in Atlanta.",
  url: "https://westiii.com",
  email: "StudioWest3@proton.me",
  founder: {
    "@type": "Person",
    name: "David A. West III",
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
        <TrackClicks />
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import AnimateIn from "../components/AnimateIn";
import BrandInquiry from "../components/BrandInquiry";
import TapPlayer from "../components/TapPlayer";
import { Price, PriceProvider } from "../components/PriceGate";
import { audience, audienceChecked } from "../lib/audience";
import { COMMUNITY_URL } from "../lib/links";

export const metadata: Metadata = {
  title: "For brands",
  description:
    "Cinematic AI video and AI teaching from David West III in Atlanta. Audience numbers checked December 14, 2026, work samples and brand rates.",
  alternates: { canonical: "/brands" },
  openGraph: {
    title: "Show me what I can make with it.",
    description:
      "David West III makes cinematic AI video and teaches AI to people who are new to it. See the work and ask about a brand partnership.",
    url: "https://www.westiii.com/brands",
    images: [{ url: "/og/west.jpg", width: 1200, height: 630 }],
  },
};

const samples = [
  {
    title: "West Robot: Atlanta rooftop",
    kind: "Character animation",
    src: "/robot/loop-hero-wave.mp4",
    poster: "/robot/hero-wave.webp",
    description: "The West Robot waving on an Atlanta rooftop at sunset.",
  },
  {
    title: "At the workbench",
    kind: "Character animation",
    src: "/robot/loop-workbench.mp4",
    poster: "/robot/workbench.webp",
    description: "The West Robot building a small helper robot on a workbench.",
  },
  {
    title: "Sunrise over Atlanta",
    kind: "Character animation",
    src: "/robot/loop-sunrise.mp4",
    poster: "/robot/sunrise.webp",
    description:
      "The West Robot sitting on a rooftop ledge as the sun rises over Atlanta.",
  },
];

const offers = [
  {
    id: "demo",
    title: "Demo ad",
    eyebrow: "On your accounts",
    body: "30 to 45 seconds. Me on camera with the problem, your product on screen doing the job. You get the file to run as an ad or a post on your accounts.",
    fine: "Two hook options and one round of revisions. Paid usage and raw footage are quoted by scope.",
    ask: "Ask about a demo ad",
  },
  {
    id: "episode",
    title: "Sponsored episode",
    eyebrow: "On my page",
    body: "An episode of Make AI Easy built around your product. I walk beginners through a real task and post it on Instagram. You also get the file for your accounts.",
    fine: "One sponsor a week at most. You approve the script and final cut before it posts.",
    ask: "Ask about a sponsored episode",
  },
  {
    id: "creative",
    title: "Made with your tool",
    eyebrow: "On my page and yours",
    body: "A video made with your AI video or image tool, using my footage and original characters. I post it on Instagram with credit to your tool, and you get the file.",
    fine: "Paid usage is quoted by scope. You approve the concept before production starts.",
    ask: "Ask about a made-with-your-tool piece",
  },
];

const eyebrow =
  "mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--crimson)]";
const h2 =
  "max-w-3xl text-balance text-4xl font-black leading-tight tracking-tight md:text-5xl";
const lede =
  "mt-5 max-w-xl text-lg leading-relaxed text-[var(--ink-secondary)]";
const textLink =
  "inline-flex min-h-12 items-center gap-2 text-sm font-bold text-[var(--crimson)] transition-colors duration-200 hover:text-[var(--crimson-light)]";

export default function BrandsPage() {
  return (
    <PriceProvider page="brands">
      <main className="bg-white">
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <AnimateIn>
              <p className={eyebrow}>For brands</p>
              <h1 className="max-w-2xl text-balance text-5xl font-black leading-tight tracking-tight sm:text-6xl">
                Show me what I can make with it.
              </h1>
              <p className={lede}>
                I’m David West III. I make films and teach people how to use AI. I try a product myself before I recommend it. If you need a video for your own channels, we can do that separately.
              </p>
              <a
                href="#brand-form"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[var(--crimson)] px-6 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[var(--crimson-light)] active:scale-[0.97]"
              >
                Send me the brief <span aria-hidden="true">→</span>
              </a>
            </AnimateIn>
            <AnimateIn delay={0.08}>
              <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-[var(--surface)]">
                <Image
                  src="/hero/david.webp"
                  alt="David West III in a white T-shirt"
                  fill
                  preload
                  sizes="(min-width: 1024px) 448px, 92vw"
                  className="object-contain object-bottom"
                />
              </div>
            </AnimateIn>
          </div>
        </section>

        <section className="bg-[var(--surface)] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <AnimateIn>
              <p className={eyebrow}>Audience</p>
              <h2 className={h2}>Who watches.</h2>
              <p className="mt-5 text-sm text-[var(--muted)]">
                All counts checked {audienceChecked}.
              </p>
              <div className="mt-12 grid gap-8 md:grid-cols-3">
                {audience.map((item) => (
                  <div
                    key={item.platform}
                    className="border-l-2 border-[var(--crimson)] pl-5"
                  >
                    <p className="text-4xl font-black tabular-nums">
                      {item.count}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {item.platform} {item.unit}
                    </p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={textLink}
                    >
                      {item.handle} <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                ))}
              </div>
              <p className="mt-10 max-w-xl leading-relaxed text-[var(--ink-secondary)]">
                <a
                  href={COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLink}
                >
                  Make AI Easy <span aria-hidden="true">↗</span>
                </a>{" "}
                has 432 members. Checked {audienceChecked}.
              </p>
            </AnimateIn>
          </div>
        </section>

        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <AnimateIn>
              <p className={eyebrow}>Work samples</p>
              <h2 className={h2}>What my work looks like.</h2>
              <p className={lede}>
                Start with the stories I tell on my page. Below them are three silent character studies I made for this site.
              </p>
            </AnimateIn>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {[
                { src: "memory", reel: "DYlDebuhdka", title: "A childhood memory, animated", label: "Music and storytelling" },
                { src: "voice", reel: "DaT4ic2RVM7", title: "What would you post about?", label: "On camera" },
              ].map(({ src, reel, title, label }) => (
                <a key={src} href={`https://www.instagram.com/reel/${reel}/`} className="group flex items-center gap-5 rounded-2xl border border-[var(--border)] p-4 transition-colors hover:border-[var(--crimson)]">
                  <span className="relative aspect-[4/5] w-1/3 max-w-40 shrink-0 overflow-hidden rounded-xl">
                    <Image src={`/hero/${src}.webp`} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                  <span>
                    <span className="west-label">{label}</span>
                    <span className="mt-2 block text-xl font-black leading-tight">{title}</span>
                    <span className="mt-3 block text-sm font-bold text-[var(--crimson)] group-hover:underline">Watch on Instagram <span aria-hidden="true">↗</span></span>
                  </span>
                </a>
              ))}
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {samples.map((sample, index) => (
                <AnimateIn
                  key={sample.title}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <figure>
                    <TapPlayer {...sample} />
                    <figcaption className="mt-5">
                      <h3 className="text-xl font-black">{sample.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                        {sample.kind} · Kling 3.0
                      </p>
                    </figcaption>
                  </figure>
                </AnimateIn>
              ))}
            </div>
            {/* Worked with: hidden until a completed paid brand deal can be documented. */}
            <div hidden data-proof-slot="worked-with" />
          </div>
        </section>

        <section
          id="offers"
          className="scroll-mt-24 bg-[var(--surface)] px-6 py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <AnimateIn>
              <p className={eyebrow}>Formats and rates</p>
              <h2 className={h2}>Where will the video run?</h2>
              <p className={lede}>
                I try your product before I write the script. Enter your email
                on any format to see every rate.
              </p>
            </AnimateIn>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {offers.map((offer, index) => (
                <AnimateIn
                  key={offer.id}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <article className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-6 transition-colors duration-200 hover:border-[var(--crimson)] md:p-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--crimson)]">
                      {offer.eyebrow}
                    </p>
                    <h3 className="text-3xl font-black leading-tight tracking-tight">
                      {offer.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-[var(--ink-secondary)]">
                      {offer.body}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                      {offer.fine}
                    </p>
                    <div className="mt-auto flex flex-col items-start pt-6">
                      <Price id={offer.id} />
                      <a
                        href={`#for-${offer.id}`}
                        className={`${textLink} mt-2`}
                      >
                        {offer.ask} <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        <section
          data-tone="ink"
          className="bg-[var(--ink)] px-6 py-20 text-white md:py-28"
        >
          <AnimateIn className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
              How I disclose
            </p>
            <h2 className="max-w-3xl text-balance text-4xl font-black leading-tight tracking-tight md:text-5xl">
              Paid posts are marked Ad.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              Paid posts are marked Ad in the caption and on screen. Instagram
              posts also use the paid-partnership label.
            </p>
          </AnimateIn>
        </section>

        <section className="px-6 py-20 md:py-28">
          <AnimateIn className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className={eyebrow}>Fit</p>
              <h2 className={h2}>What I take on.</h2>
            </div>
            <div className="max-w-xl space-y-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
              <p>
                I’m interested in tools I’d use on my own time, from creative software and cameras to training gear and travel tech. For a post on my page, I need time to use the product and the freedom to say what I think.
              </p>
              <p>
                I pass on security, identity and VPN vendors.
              </p>
            </div>
          </AnimateIn>
        </section>

        <section
          id="brand-form"
          className="scroll-mt-24 bg-[var(--surface)] px-6 py-20 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <AnimateIn>
              <p className={eyebrow}>Brand inquiry</p>
              <h2 className={h2}>Send me the brief.</h2>
              <p className={lede}>
                Include the product, your role, budget, timeline and where the video will run. If you’re working through an agency, please include a contact at the brand.
              </p>
            </AnimateIn>
            <AnimateIn delay={0.08}>
              <div className="relative rounded-2xl border border-[var(--border)] bg-white p-6 md:p-8">
                <span
                  id="for-demo"
                  className="absolute -top-24"
                  aria-hidden="true"
                />
                <span
                  id="for-episode"
                  className="absolute -top-24"
                  aria-hidden="true"
                />
                <span
                  id="for-creative"
                  className="absolute -top-24"
                  aria-hidden="true"
                />
                <BrandInquiry />
              </div>
            </AnimateIn>
          </div>
        </section>
      </main>
    </PriceProvider>
  );
}

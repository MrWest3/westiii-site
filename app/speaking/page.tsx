import type { Metadata } from "next";
import Link from "next/link";
import LearnInquiry from "../components/LearnInquiry";
import Workshop from "../components/Workshop";

const description = "Invite Atlanta solutions engineer David West III to teach a live AI workshop or speak about AI agent security and creativity.";

export const metadata: Metadata = {
  title: "Speaking and AI workshops",
  description,
  alternates: { canonical: "/speaking" },
  openGraph: { title: "Speaking and workshops | David West III", description, url: "/speaking", images: ["/og/west.jpg"] },
};

export default function Speaking() {
  return (
    <main>
      <section className="bg-[var(--surface)] py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1.45fr_1fr]">
          <div>
            <p className="west-label">David West III · Speaking and workshops</p>
            <h1 className="mt-5 max-w-2xl text-balance text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl">Let’s build something your team can use tomorrow.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-secondary)]">
              In 2026 I taught more than 100 business owners. Many had barely used AI. My favorite part is handing the work back and seeing what they can do on their own.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-6">
              <a className="west-button" href="#invite">Ask about a date <span aria-hidden="true">↓</span></a>
              <a className="west-link justify-center" href="#workshop">Try a workshop exercise <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-72">
            <video className="aspect-[9/16] w-full rounded-2xl bg-[var(--ink)] object-cover" src="/learn/patience.mp4" poster="/learn/patience-poster.webp" controls playsInline preload="none" aria-label="Students describe David’s teaching" />
            <figcaption className="mt-3 text-sm leading-relaxed text-[var(--muted)]">Five students chose the same word for my teaching. Patience.</figcaption>
          </figure>
        </div>
      </section>
      <Workshop speaking />
      <section id="invite" className="scroll-mt-16 bg-[var(--surface)] py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="west-label">Event inquiries</p>
            <h2 className="west-heading mt-4">Who’s in the room?</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed">Tell me about your audience and a date you have in mind. I can bring the workshop or give a talk.</p>
            <h3 className="mt-9 text-xl font-black">Would you give an AI agent your access?</h3>
            <p className="mt-2 max-w-md leading-relaxed text-[var(--ink-secondary)]">For technical teams. We follow one task from reading a message to drafting a reply and decide where an agent’s permissions should end.</p>
            <Link className="west-link" href="/builds#access">Try the security exercise <span aria-hidden="true">→</span></Link>
            <h3 className="mt-7 text-xl font-black">What do you do with the time you get back?</h3>
            <p className="mt-2 max-w-md leading-relaxed text-[var(--ink-secondary)]">For creators and business owners. I show how I use automation for research and how I turn a personal memory into a film.</p>
            <a className="west-link mt-6" href="mailto:StudioWest3@proton.me">StudioWest3@proton.me <span aria-hidden="true">↗</span></a>
          </div>
          <LearnInquiry initialInterest="talk" />
        </div>
      </section>
    </main>
  );
}

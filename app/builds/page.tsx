import type { Metadata } from "next";
import Link from "next/link";
import SelectedWork from "../components/SelectedWork";
import AccessDemo from "../components/AccessDemo";
import TapPlayer from "../components/TapPlayer";
import { socials } from "../lib/links";

const description = "Explore my films, an interactive real estate assistant, and the engineering behind my AI research and video workflows.";
export const metadata: Metadata = {
  title: "Films and AI projects",
  description,
  alternates: { canonical: "/builds" },
  openGraph: { title: "Selected work | David West III", description, url: "/builds", images: ["/og/west.jpg"] },
};

const projects = [
  {
    name: "West Command Center",
    question: "Which videos deserve a closer look?",
    body: "I built a research assistant that pulls transcripts and still frames from videos, analyzes the opening seconds and sends me a short briefing on Telegram. I can go back to the original clip before deciding what’s worth studying.",
    tools: "Node.js, Claude, Gemini, FFmpeg, Telegram",
  },
  {
    name: "West HQ",
    question: "What changed since I last sat down?",
    body: "I wanted one place to check what my agents had done. I built a dashboard that reads their local files and brings the day’s briefing, project updates and generated media into one view.",
    tools: "Next.js, React, JSONL",
  },
  {
    name: "Hyperframes",
    question: "Can I get to the first cut faster?",
    body: "I built an editing workflow that uses a time-coded transcript to find pauses and filler words. I can start from a rough cut and spend my time on pacing, color and how the story feels.",
    tools: "Whisper, FFmpeg, HTML, GSAP",
  },
  {
    name: "The Last Economy Countdown",
    question: "How do I check an AI fact-checker?",
    body: "I built a pipeline to extract claims from Emad Mostaque’s book and check them against sources. Then I labeled 25 claims myself and compared the verifier’s calls with mine. The disagreements are where I go back to the evidence.",
    tools: "Anthropic Messages API, Next.js, React Flow",
  },
];

export default function Builds() {
  return (
    <main>
      <SelectedWork portfolio />
      <section id="access" className="mx-auto grid max-w-6xl scroll-mt-16 items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="west-label">AI agent security</p>
          <h2 className="west-heading mt-4">Would you give an AI agent the same access you have?</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">I started in security operations at Georgia State, moved into application security and now work on privileged access. Here’s a question I ask when I build something of my own. Which permissions does this job actually require?</p>
          <div className="mt-6 flex flex-wrap gap-x-8">
            <Link className="west-link" href="/speaking#invite">Invite me to speak <span aria-hidden="true">→</span></Link>
            <a className="west-link" href={socials.find(s => s.label === "LinkedIn")?.href}>Find me on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <AccessDemo />
      </section>
      <section id="systems" className="scroll-mt-16 bg-[var(--surface)] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="west-label">Engineering</p>
          <h2 className="west-heading mt-4">Tools I built for myself.</h2>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {projects.map(project => (
              <article key={project.name} className="border-t border-[var(--border)] pt-6">
                <p className="west-label">{project.name}</p>
                <h3 className="mt-3 text-balance text-2xl font-black leading-tight tracking-tight">{project.question}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-[var(--ink-secondary)]">{project.body}</p>
                <p className="mt-4 text-sm text-[var(--muted)]">{project.tools}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section data-tone="ink" className="bg-[var(--ink)] py-16 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <p className="west-label text-[var(--gold)]">Character animation</p>
            <h2 className="west-heading mt-4">The West Robot.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75">I gave my site a mascot, a crown and a view of Atlanta. Here’s a silent loop I made with Kling 3.0.</p>
            <Link href="/brands" className="west-button mt-7">More films and brand rates <span aria-hidden="true">→</span></Link>
          </div>
          <TapPlayer src="/robot/loop-sunrise.mp4" poster="/robot/sunrise.webp" title="Sunrise over Atlanta" description="The West Robot watches the city wake up from a rooftop." />
        </div>
      </section>

    </main>
  );
}

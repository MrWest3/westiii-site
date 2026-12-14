import AnimateIn from "./AnimateIn";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <AnimateIn>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--crimson)]">
            About me
          </p>
          <h2 className="text-balance text-4xl font-black leading-tight tracking-tight md:text-5xl">
            I&apos;m David West III.
          </h2>
          <div className="mt-6 max-w-xl space-y-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
            <p>
              I have a degree in computer information systems from Georgia State
              University, and I&apos;ve worked in cybersecurity and IT for over
              8 years.
            </p>
            <p>
              I&apos;m passionate about innovation, technology, the future and
              people, and what all of it means for us.
            </p>
            <p>
              Today I focus on cybersecurity and AI agent security. On my own
              time I build AI agent fleets for businesses, and I teach people
              how to use AI on camera and in live classes. My last class was
              100+ business owners, most of them over 40 and brand new to it.
            </p>
          </div>
        </AnimateIn>
        <AnimateIn delay={0.08} className="lg:self-end">
          <div className="border-l-2 border-[var(--crimson)] pl-6">
            <p className="max-w-md text-balance text-3xl font-black leading-tight tracking-tight">
              If you can affect 10, you can affect 10,000.
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

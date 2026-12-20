import Image from "next/image";
import Link from "next/link";

export default function IdentityHero() {
  return (
    <section data-tone="ink" className="relative overflow-hidden bg-[var(--ink)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_80%_at_75%_55%,rgba(139,26,26,0.32)_0%,transparent_65%)]" />
      <div className="relative mx-auto grid max-w-6xl px-6 pt-16 md:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10 pt-9 sm:pt-14 md:py-20 lg:py-24">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
            <span className="h-px w-8 bg-current" /> Atlanta, Georgia
          </p>
          <h1 className="mt-5 text-[clamp(2.25rem,11.4vw,3.75rem)] font-black leading-[0.92] tracking-tight md:text-7xl lg:text-8xl">
            David <br className="hidden md:block" />West&nbsp;III.
          </h1>
          <p className="mt-6 max-w-sm text-balance text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            I build AI agents and teach teams to use them safely.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 lg:text-lg">
            I’m a cybersecurity solutions engineer, consultant and generative AI specialist. I help businesses automate follow-up, reporting and the work in between.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-wrap">
            <a href="#work-with-me" className="west-button">
              Work with me <span aria-hidden="true">↓</span>
            </a>
            <Link href="#work" className="inline-flex min-h-12 items-center justify-center rounded border border-white/30 px-6 text-sm font-semibold transition-colors duration-200 hover:border-[var(--gold)] hover:text-[var(--gold)] active:scale-[0.97]">
              Explore my work
            </Link>
          </div>
        </div>
        <div className="relative mx-auto mt-5 aspect-square w-[min(100%,340px)] self-end md:absolute md:bottom-0 md:-right-[4%] md:mt-0 md:w-[55%] lg:w-[57%]">
          <div aria-hidden="true" className="absolute inset-x-[16%] top-[15%] bottom-0 flex -skew-x-12 gap-[5%] opacity-70">
            <span className="flex-1 bg-[var(--crimson)]" />
            <span className="flex-1 bg-[var(--crimson)]" />
            <span className="flex-1 bg-[var(--crimson)]" />
          </div>
          <Image src="/hero/david.webp" alt="David West III" fill preload sizes="(min-width: 1152px) 680px, (min-width: 768px) 59vw, 340px" className="object-contain object-bottom" />
        </div>
      </div>
    </section>
  );
}

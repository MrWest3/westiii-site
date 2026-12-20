import Image from "next/image";
import Link from "next/link";
import AnimateIn from "./AnimateIn";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-[var(--surface)] py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <AnimateIn>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src="/hero/bars.webp" alt="David training on the pull-up bars outdoors" fill sizes="(min-width: 768px) 440px, 90vw" className="object-cover object-top" />
          </div>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <p className="west-label">Off the clock</p>
          <h2 className="west-heading mt-4">What do you do with the time you get back?</h2>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
            <p>I played cornerback at Georgia State. I still love getting up early to train. Give me a free afternoon and I might spend the whole thing trying to get one scene to feel the way a song sounds.</p>
            <p>That’s why I care about automation. If I can give somebody five hours back, I want to know what they’ve been waiting to do with them.</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-7">
            <Link className="west-link" href="/hope">My books and essays <span aria-hidden="true">→</span></Link>
            <a className="west-link" href="https://www.instagram.com/reel/CucaHv8AEJa/">Watch me train <span aria-hidden="true">↗</span></a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}

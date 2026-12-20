import Image from "next/image";
import Link from "next/link";
import AnimateIn from "./AnimateIn";
import { freeCallUrl } from "../lib/links";

export default function Connect() {
  return (
    <section
      data-tone="ink"
      id="connect"
      className="relative overflow-hidden bg-[var(--ink)] px-6 py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 80% at 20% 30%, rgba(139,26,26,0.32) 0%, transparent 65%)",
        }}
      />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
        <AnimateIn>
          <Image
            src="/robot/thumbs-up.webp"
            alt="The West Robot giving a thumbs up"
            width={660}
            height={1030}
            sizes="(min-width: 768px) 220px, 160px"
            className="mx-auto h-auto w-40 md:w-56"
          />
        </AnimateIn>
        <div className="text-center md:text-left">
          <AnimateIn delay={0.08}>
            <h2 className="text-balance text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">
              What keeps eating up your week?
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.14}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/65 md:mx-0 md:text-lg">
              Give me 15 minutes and one task your team keeps repeating. We’ll talk through what you can automate, what to keep in human hands and where I can help.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
              <a
                href={freeCallUrl("home-closing")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[var(--crimson)] px-7 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[var(--crimson-light)] active:scale-[0.97]"
              >
                Book a free call
                <span aria-hidden="true">→</span>
              </a>
              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center rounded border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-[color,border-color,transform] duration-200 active:scale-[0.97] hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                Explore services
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/50">
              Or DM{" "}
              <a
                href="https://www.instagram.com/__dw3/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-white/70 underline decoration-[var(--crimson)] decoration-2 underline-offset-4 hover:text-[var(--gold)]"
              >
                @__dw3
              </a>{" "}
              on Instagram.
            </p>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}

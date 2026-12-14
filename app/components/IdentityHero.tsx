"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function IdentityHero() {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { transform: "translateY(16px)" },
    animate: { transform: "translateY(0px)" },
    transition: {
      duration: reduceMotion ? 0 : 0.6,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section
      data-tone="ink"
      className="relative overflow-hidden bg-[var(--ink)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_80%_at_20%_30%,rgba(139,26,26,0.32)_0%,transparent_65%)]" />
      <div className="relative mx-auto grid max-w-6xl px-6 pt-28 lg:min-h-[720px] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-16">
        <div className="relative z-10 lg:py-24">
          <motion.p
            data-reveal
            {...rise(0.1)}
            className="mb-5 text-xs font-semibold uppercase tracking-widest text-[var(--gold)]"
          >
            David West III · Atlanta
          </motion.p>
          <motion.h1
            data-reveal
            {...rise(0.2)}
            className="max-w-2xl text-balance text-6xl font-black leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            I make AI <span className="text-[var(--gold)]">easy.</span>
          </motion.h1>
          <motion.p
            data-reveal
            {...rise(0.4)}
            className="mt-6 max-w-lg text-lg leading-relaxed text-white/70"
          >
            I&apos;ve worked in cybersecurity and IT for over 8 years. For the
            last few, my focus has been AI and AI agents. I teach people how to
            use them and stay ahead of what&apos;s coming.
          </motion.p>
          <motion.div
            data-reveal
            {...rise(0.5)}
            className="mt-7 flex flex-col gap-2 sm:items-start"
          >
            <Link
              href="/builds"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[var(--crimson)] px-6 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[var(--crimson-light)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
            >
              See my work <span aria-hidden="true">→</span>
            </Link>
            <div className="flex flex-wrap gap-x-6">
              <Link
                href="/brands"
                className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-white transition-colors duration-200 hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
              >
                For brands <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/book"
                className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-white transition-colors duration-200 hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
              >
                Work with me <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="relative mx-auto mt-2 h-[260px] w-full max-w-md sm:h-[380px] lg:mt-0 lg:h-full lg:max-w-none">
          <Image
            src="/hero/david.webp"
            alt="David West III in a white T-shirt"
            fill
            preload
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 448px, 327px"
            className="object-contain object-bottom"
          />
          <Image
            src="/robot/thumbs-up.webp"
            alt="The West Robot giving a thumbs up"
            width={660}
            height={1030}
            sizes="(min-width: 1024px) 112px, 72px"
            className="absolute bottom-0 left-0 h-auto w-[72px] lg:-left-6 lg:w-28"
          />
        </div>
      </div>
    </section>
  );
}

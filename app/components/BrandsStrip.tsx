import Link from "next/link";
import AnimateIn from "./AnimateIn";
import TapPlayer from "./TapPlayer";
import { audience, audienceChecked } from "../lib/audience";

export default function BrandsStrip() {
  return (
    <section className="bg-[var(--surface)] px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <AnimateIn>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--crimson)]">
            For brands
          </p>
          <h2 className="max-w-xl text-balance text-4xl font-black leading-tight tracking-tight md:text-5xl">
            I make the video.
            <br />I teach the tool.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {audience.map((item) => (
              <div
                key={item.platform}
                className="border-l-2 border-[var(--crimson)] pl-5"
              >
                <p className="text-4xl font-black tabular-nums">{item.count}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                  {item.platform} {item.unit}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-[var(--muted)]">
            Checked {audienceChecked}.
          </p>
          <Link
            href="/brands"
            className="mt-4 inline-flex min-h-12 items-center gap-2 text-sm font-bold text-[var(--crimson)] transition-colors duration-200 hover:text-[var(--crimson-light)]"
          >
            My work and brand rates <span aria-hidden="true">→</span>
          </Link>
        </AnimateIn>
        <AnimateIn delay={0.08}>
          <figure>
            <TapPlayer
              src="/robot/loop-hero-wave.mp4"
              poster="/robot/hero-wave.webp"
              title="West Robot: Atlanta rooftop"
              description="The West Robot waving on an Atlanta rooftop at sunset."
            />
            <figcaption className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              West Robot: Atlanta rooftop. Character animation made with Kling
              3.0.
            </figcaption>
          </figure>
        </AnimateIn>
      </div>
    </section>
  );
}

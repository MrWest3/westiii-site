import type { Metadata } from "next";
import AnimateIn from "../components/AnimateIn";
import { assessmentUrl, freeCallUrl } from "../lib/links";

export const metadata: Metadata = {
  title: "The $999 AI Assessment",
  description:
    "Find the step costing your business the most and build the first fix in 90 minutes. $999. If you don't leave with a working fix and a number you agree with, you don't pay.",
  alternates: { canonical: "/book" },
  openGraph: {
    title: "Let's find it and fix it in 90 minutes.",
    description:
      "One session with you and your team. A working fix and a number you agree with, or you don't pay. The $999 AI Assessment with David West III.",
    url: "https://westiii.com/book",
    images: [{ url: "/og/services.jpg", width: 1200, height: 630 }],
  },
};

const faqItems = [
  {
    question: "What happens before the call?",
    answer:
      "You get a short intake form and an email explaining what to have open on your screen. Bring someone who knows how the work gets done and can approve the first fix.",
  },
  {
    question: "Do I need to be technical?",
    answer:
      "No. We work through your business in plain language. I handle the setup for the first fix with you on the call.",
  },
  {
    question: "What happens afterward?",
    answer:
      "You keep the working fix. We put the next two fixes in order, so you know where to go next. Any further build is scoped separately.",
  },
  {
    question: "What are the cancellation terms?",
    answer:
      "Cancel at least 24 hours before the call for a full refund. Inside 24 hours, you can reschedule.",
  },
];
const eyebrow =
  "mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--crimson)]";
const h2 =
  "max-w-3xl text-balance text-4xl font-black leading-tight tracking-tight md:text-5xl";

function BookingButton({ placement }: { placement: string }) {
  return (
    <a
      href={assessmentUrl(placement)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-[var(--crimson)] px-6 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[var(--crimson-light)] active:scale-[0.97]"
    >
      Get the $999 Assessment <span aria-hidden="true">→</span>
    </a>
  );
}

export default function BookPage() {
  return (
    <main className="bg-white">
      <section className="px-6 py-20 md:py-28">
        <AnimateIn className="mx-auto max-w-6xl">
          <p className={eyebrow}>The $999 AI Assessment</p>
          <h1 className="max-w-4xl text-balance text-5xl font-black leading-tight tracking-tight sm:text-6xl">
            Where is your business losing the most money? Let&apos;s find it and
            fix it in 90 minutes.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-secondary)]">
            One session with you and your team. We walk your numbers from first
            contact to paid invoice and find the step that costs you the most.
            We put a dollar figure on it together. Then I build the first fix
            before we hang up.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--ink-secondary)]">
            You leave with the first fix running. We agree on what it is worth
            and put the next two fixes in order.
          </p>
          <p className="mt-6 max-w-xl font-semibold leading-relaxed tabular-nums">
            $999. If you don&apos;t leave with a working fix and a number you
            agree with, you don&apos;t pay.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookingButton placement="book-hero" />
          </div>
        </AnimateIn>
      </section>

      <section className="bg-[var(--surface)] px-6 py-20 md:py-28">
        <AnimateIn className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className={eyebrow}>On the call</p>
            <h2 className={h2}>We start with your numbers.</h2>
          </div>
          <div className="max-w-xl space-y-5 text-lg leading-relaxed text-[var(--ink-secondary)]">
            <p>
              Show me how a customer gets from their first question to a paid
              invoice. We look at where work stalls and what that costs, using
              numbers from your business.
            </p>
            <p>
              We choose a fix we can finish in the session. I build it with you
              there, then we test it on the work it needs to do.
            </p>
            <p>
              The next two fixes go in order. You can take those on with your
              team or ask me to scope the next build.
            </p>
          </div>
        </AnimateIn>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <AnimateIn>
            <p className={eyebrow}>Before you book</p>
            <h2 className={h2}>Set aside 90 minutes.</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--ink-secondary)]">
              This session is for business owners and their teams. Bring a real
              process you want to fix and the numbers behind it.
            </p>
          </AnimateIn>
          <div className="mt-12 max-w-3xl divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faqItems.map((item) => (
              <details key={item.question} className="group py-3">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 text-xl font-black marker:content-none">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-2xl font-normal text-[var(--crimson)]"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-xl py-4 leading-relaxed text-[var(--ink-secondary)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        data-tone="ink"
        className="bg-[var(--ink)] px-6 py-20 text-white md:py-28"
      >
        <AnimateIn className="mx-auto max-w-6xl text-center md:text-left">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">
            Work with me
          </p>
          <h2 className="max-w-3xl text-balance text-4xl font-black leading-tight tracking-tight md:text-5xl">
            Let&apos;s fix the first one.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Book the assessment, or start with a free 15-minute call to talk
            through what you need.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookingButton placement="book-closing" />
            <a
              href={freeCallUrl("book-closing")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-[color,border-color,transform] duration-200 hover:border-[var(--gold)] hover:text-[var(--gold)] active:scale-[0.97]"
            >
              Book a free call
            </a>
          </div>
        </AnimateIn>
      </section>
    </main>
  );
}

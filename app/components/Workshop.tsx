"use client";

import Link from "next/link";
import { useState } from "react";

const claims = [
  { line: "I’ll send two layouts.", detail: "Exactly. Two options by Friday. That’s the only deadline in the note." },
  { line: "You’ll send the final headcount.", detail: "Mina agreed to send it, but nobody set a deadline. Last year’s attendance was 120." },
  { line: "I’ll book the photographer.", detail: "Cameron only promised to check the cost. Booking would spend money nobody approved." },
];

export default function Workshop({ speaking = false }: { speaking?: boolean }) {
  const [choice, setChoice] = useState<number>();
  return (
    <section id="workshop" className="scroll-mt-16 bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="west-label">Live workshop · 90 minutes</p>
          <h2 className="west-heading mt-4">From voice note to follow-up.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--ink-secondary)]">
            I think out loud. Sometimes I change my mind halfway through a sentence. What happens when an AI turns that into an email to a client?
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-[var(--ink-secondary)]">
            In this workshop, we build a reusable prompt, catch promises the draft invented and decide what still needs a human to sign off.
          </p>
          <Link className="west-link mt-4" href={speaking ? "#invite" : "/speaking#invite"}>
            Bring this to my team <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div data-tone="ink" className="rounded-2xl bg-[var(--ink)] p-6 text-white md:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">Try it · A fictional voice note</p>
          <blockquote className="mt-4 leading-relaxed text-white/75">
            “I told Mina I’d send two layouts by Friday. She’ll get me the headcount. Maybe 120? Wait, that was last year. She asked about a photographer. I said I’d check the price.”
          </blockquote>
          <fieldset className="mt-5">
            <legend className="mb-3 font-bold">Which line belongs under “Due Friday”?</legend>
            {claims.map(({ line }, i) => (
              <button type="button" key={line} onClick={() => setChoice(i)} aria-pressed={choice === i}
                className="mb-2 flex min-h-12 w-full items-center justify-between gap-2 rounded border border-white/25 px-4 py-2 text-left text-sm font-semibold transition-colors duration-200 hover:border-[var(--gold)] active:scale-[0.99] aria-pressed:border-[var(--gold)] aria-pressed:text-[var(--gold)]">
                {line}<span aria-hidden="true">{choice === i ? "●" : "○"}</span>
              </button>
            ))}
          </fieldset>
          <div role="status" className="mt-2 text-sm leading-relaxed text-white/75">
            {choice === undefined ? "Choose a line to check it." : claims[choice].detail}
          </div>
          {choice === 0 && (
            <details className="mt-2 border-t border-white/20">
              <summary className="min-h-12 cursor-pointer py-3 text-sm font-bold text-[var(--gold)]">Read the corrected email</summary>
              <p className="leading-relaxed">Hi Mina, I’ll send two layouts by Friday for your team to compare. I’ll also check what adding a photographer would cost. When do you expect to have the final headcount?</p>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { freeCallUrl } from "../lib/links";

const examples = [
  { id: "accounting", name: "Accounting", title: "Which client files are still missing?",
    steps: ["An intake agent checks a sample file list against your checklist.", "A second agent drafts one request per client and flags uncertain matches.", "Your staff verifies the recipient and sends a secure portal link."],
    boundary: "Start with fictional records. Neither agent needs access to tax returns, bank details or your Send button." },
  { id: "childcare", name: "Childcare", title: "Who’s still waiting for a tour?",
    steps: ["An inquiry agent picks out new tour requests.", "A scheduling agent suggests open times and drafts answers from your approved FAQ.", "Your director checks availability and approves each reply."],
    boundary: "Keep children’s records out of the pilot. Enrollment decisions stay with your staff." },
  { id: "property", name: "Real estate", title: "What changed since last week?",
    steps: ["A listing agent organizes the activity you provide for one property.", "A second agent drafts a seller update and flags missing showing feedback.", "You check the figures and approve the wording before anything goes out."],
    boundary: "Use a sample listing first. Keep private notes and commission figures out of the seller’s update." },
  { id: "other", name: "Other businesses", title: "Which inquiries slipped through?",
    steps: ["An intake agent sorts a sample week of requests by what people need.", "A follow-up agent prepares a reply from your approved services and policies.", "Your team handles exceptions, pricing and the final send."],
    boundary: "Start with a handful of examples stripped of personal details. Connect live tools only after a review." },
];

export default function WorkWithMe() {
  const [index,setIndex] = useState(0);
  useEffect(()=>{
    const select = () => {
      const n = examples.findIndex(item => item.id === location.hash.slice(1));
      if (n !== -1) setIndex(n);
    };
    select();
    window.addEventListener("hashchange",select);
    return () => window.removeEventListener("hashchange",select);
  },[]);
  const example = examples[index];
  const subject = example.name === "Other businesses" ? "My workflow" : example.name;
  const mail = "mailto:StudioWest3@proton.me?subject="+encodeURIComponent(subject+" | AI fit call")+"&body="+encodeURIComponent("Hi David,\n\nThe task my team repeats is …\nWe use …\nThe step I need a person to approve is …\n\nA good time to talk is …\n");
  return (
    <section id="work-with-me" aria-labelledby="work-title" className="scroll-mt-16 bg-white text-[var(--ink)]">
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="west-label">Work with me</p>
            <h2 id="work-title" className="mt-4 text-balance text-4xl font-black leading-[1.04] tracking-tight md:text-5xl">Where does your team lose time?</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--ink-secondary)]">Bring one recurring task to a free 15-minute call. We’ll decide whether you need a better process, a team of AI agents or a little coaching.</p>
            <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {[
                ["AI consulting & implementation","Map the work, build the agents and test the handoffs.","/services#implementation"],
                ["Cybersecurity for AI agents","Check what your agents can read, change and send.","/builds#access"],
                ["One-on-one coaching","Build your first workflow alongside me.","/learn#coaching"],
                ["Team training & workshops","Practice with examples from your industry.","/learn#teams"]
              ].map(([title,body,href])=><Link href={href} className="group flex items-center justify-between gap-3 py-4" key={href}>
                <div><h3 className="font-bold tracking-tight group-hover:text-[var(--crimson)] sm:text-lg">{title}</h3><p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">{body}</p></div>
                <span aria-hidden="true" className="text-xl text-[var(--crimson)]">→</span>
              </Link>)}
            </div>
          </div>
          <div className="relative min-w-0 rounded-2xl bg-[var(--ink)] p-5 text-white sm:p-8" data-tone="ink">
            {examples.map(e=><span key={e.id} id={e.id} className="absolute top-0 scroll-mt-20"/>)}
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold)]">Example workflows</p>
            <div role="group" aria-label="Choose an industry" className="mt-4 grid grid-cols-2 gap-2">
              {examples.map((item,n)=><button type="button" key={item.id} aria-pressed={n===index} onClick={()=>{setIndex(n);window.history.replaceState(null,"","#"+item.id)}} className="min-h-12 cursor-pointer rounded border border-white/30 px-1 py-2 text-sm font-semibold transition-colors hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-[var(--ink)]">{item.name}</button>)}
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h3 className="mt-7 text-balance text-2xl font-black leading-tight tracking-tight sm:text-3xl">{example.title}</h3>
              <ol className="mt-5 space-y-3">{example.steps.map((step,i)=><li key={step} className="flex gap-3 leading-relaxed"><span className="mt-0.5 font-mono text-sm text-[var(--gold)]">0{i+1}</span>{step}</li>)}</ol>
              <p className="mt-5 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/75">{example.boundary}</p>
            </div>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
              <a className="inline-flex min-h-12 items-center justify-center rounded bg-[var(--gold)] px-4 text-sm font-bold text-[var(--ink)] hover:bg-white" href={freeCallUrl("workflow-"+example.id)} target="_blank" rel="noopener noreferrer">Book a free 15-minute call</a>
              <a className="inline-flex min-h-12 items-center justify-center text-sm font-semibold underline underline-offset-4 hover:text-[var(--gold)]" href={mail}>Email me instead</a>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/70">A short description is enough. Please leave out private records.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

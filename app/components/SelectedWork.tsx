import Image from "next/image";
import Link from "next/link";
import AnimateIn from "./AnimateIn";

const work = [
  {
    kind: "Animation",
    title: "A song took me back to sixth grade.",
    body: "I could see the whole thing in my head. So I animated it.",
    src: "/hero/memory.webp",
    alt: "A boy pops a wheelie on a neighborhood street at sunset",
    href: "https://www.instagram.com/reel/DYlDebuhdka/",
    action: "Watch on Instagram",
  },
  {
    kind: "AI assistant",
    title: "Ask a house a question.",
    body: "Try the listing assistant. Ask about the kitchen, then ask about something the listing leaves out.",
    src: "/real-estate/clip-twilight.jpg",
    alt: "The front of the demonstration property at dusk",
    href: "/real-estate#ask",
    action: "Try the demo",
  },
  {
    kind: "Creative direction",
    title: "From cutouts to the court.",
    body: "I started with a folder of clothing cutouts and built a streetwear campaign around them.",
    src: "/creative/stys/stys-court.jpg",
    alt: "A player wearing a See It Through tee on a city basketball court",
    href: "/creative",
    action: "See the campaign",
  },
];

export default function SelectedWork({ portfolio = false }: { portfolio?: boolean }) {
  const ProjectTitle = portfolio ? "h2" : "h3";
  const Heading = portfolio ? "h1" : "h2";
  return (
    <section id="work" className="scroll-mt-16 bg-[var(--surface)] py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <Heading className="west-heading">Selected work.</Heading>
          <Link className="west-link" href={portfolio ? "#access" : "/builds"}>
            {portfolio ? "Try the security exercise" : "More projects"} <span aria-hidden="true">{portfolio ? "↓" : "→"}</span>
          </Link>
        </div>
        <div className="mt-8 grid gap-9 md:grid-cols-3 md:gap-6">
          {work.map((item, index) => (
            <AnimateIn key={item.href} delay={index * 0.08}>
              <Link href={item.href} className="group flex h-full flex-col rounded-2xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--border)]">
                  <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1152px) 352px, (min-width: 768px) 32vw, 90vw" className="object-cover" />
                </div>
                <p className="west-label mt-6">{item.kind}</p>
                <ProjectTitle className="mt-2 text-balance text-xl font-black leading-tight">{item.title}</ProjectTitle>
                <p className="mt-3 mb-2 max-w-md leading-relaxed text-[var(--ink-secondary)]">{item.body}</p>
                <span className="west-link mt-auto group-hover:underline">{item.action} <span aria-hidden="true">{item.href.startsWith("https") ? "↗" : "→"}</span></span>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

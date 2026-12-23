import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { process, projectPage, projects, type Project } from "@/data/work";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

/** Bento grid of project tiles. Each tile opens the project's own page. */
export function WorkGrid({ items = projects }: { items?: Project[] }) {
  return (
    <ul className="grid gap-4 sm:gap-5 lg:grid-cols-12">
      {items.map((p, i) => {
        const light = p.tone === "light";
        return (
          <li key={p.slug} className={SPANS[i % SPANS.length]}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <Link
                href={projectPage(p)}
                className={`tile group relative flex h-full min-h-[31rem] flex-col overflow-hidden rounded-[1.75rem] sm:min-h-[37rem] ${light ? "text-[#f3f1ea]" : "text-[#141412]"}`}
                style={{ backgroundColor: p.tint }}
              >
                <div className="relative z-10 p-7 sm:p-9">
                  <p className="text-sm opacity-70">
                    {p.category === "Product" ? "Our own product" : p.client === p.name ? p.category : `${p.category} for ${p.client}`}, {p.year}
                    {p.status === "In progress" && <span className="opacity-80">, in progress</span>}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.2rem)] font-normal leading-[0.95] tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed opacity-75">{p.summary}</p>
                </div>
                <div className="tile__shot relative mx-7 mt-auto aspect-[16/10] overflow-hidden rounded-t-xl shadow-[0_-10px_60px_-20px_rgb(0_0_0/0.5)] sm:mx-9">
                  <Image src={p.image.src} alt={p.image.alt} fill priority={i < 2} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
                </div>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

const PROMISES = [
  { big: "1 day", text: "Reply to every enquiry within one working day." },
  { big: "Fixed", text: "Written scope and a fixed quote before any work starts." },
  { big: "Weekly", text: "Progress you can click through on a live preview link." },
  { big: "End-to-end", text: "Design, engineering and automation under one roof." },
];

/** Horizontal process steps with the studio's promises underneath. */
export function HowWeWork() {
  return (
    <>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {process.map((p, i) => (
          <li key={p.title}>
            <Reveal className="border-t border-fg pt-6">
              <span className="text-sm tabular-nums text-dim">Step {i + 1}</span>
              <h3 className="mt-2 text-2xl font-medium">{p.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      <ul className="mt-20 grid grid-cols-2 gap-y-10 border-y border-line py-10 lg:grid-cols-4 lg:divide-x lg:divide-line">
        {PROMISES.map((p, i) => (
          <li key={p.big} className="px-0 lg:px-8 lg:first:pl-0">
            <Reveal delay={i * 0.08}>
              <span className="font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-none tracking-[-0.03em]">{p.big}</span>
              <p className="mt-3 max-w-[15rem] pr-4 text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}

const FAQ = [
  {
    q: "What kind of projects do you take on?",
    a: "Marketing websites, web apps, internal tools and platforms like learning systems, plus AI automation for repetitive work. If it runs in a browser or behind one, we can usually help.",
  },
  {
    q: "How is pricing worked out?",
    a: "After a short discovery call we write up the scope and give you a fixed quote. No hourly surprises: the price only changes if the scope does, and you agree to that first.",
  },
  {
    q: "How long does a project take?",
    a: "A focused marketing site is typically a few weeks; larger software builds run longer and ship in stages. You get a timeline with the quote and a live preview link from the first week.",
  },
  {
    q: "Can I update the site myself after launch?",
    a: "Yes. We set up an editor for the content you will want to change, walk you through it at handover, and offer ongoing care if you would rather we handle it.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. Our clients include businesses in the US, and we work remotely across time zones, with a weekly check-in that suits both sides.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {FAQ.map((f) => (
        <details key={f.q} className="faq group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium sm:text-xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-500 group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

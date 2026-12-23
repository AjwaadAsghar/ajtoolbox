import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/work";
import { site, whatsappUrl } from "@/lib/site";
import { CalendlyEmbed } from "./CalendlyEmbed";

export function SectionHead({
  title,
  intro,
  aside,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 sm:mb-16">
      <div className="max-w-3xl">
        <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">{title}</h2>
        {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
      {aside}
    </Reveal>
  );
}

/** Homepage service list: big type rows instead of boxed cards. */
export function ServiceRows() {
  return (
    <ul className="border-t border-line">
      {services.map((s) => (
        <li key={s.id} className="border-b border-line">
          <Link
            href={s.id === "products" ? "/work" : `/services#${s.id}`}
            className="svc-row group grid items-baseline gap-x-10 gap-y-3 py-9 sm:py-11 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
          >
            <h3 className="svc-row__title font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-normal leading-none tracking-[-0.02em]">{s.title}</h3>
            <div>
              <p className="max-w-lg leading-relaxed text-muted">{s.summary}</p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-dim">{s.deliverables.join(", ")}.</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Long-form service list for /services. */
export function ServiceList() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {services.map((s) => (
        <li key={s.id} id={s.id} className="scroll-mt-28">
          <Reveal className="grid gap-4 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
            <div>
              <h3 className="text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{s.summary}</p>
            </div>
            <ul className="space-y-2.5 text-sm">
              {s.deliverables.map((d) => (
                <li key={d} className="border-b border-line pb-2.5 last:border-0">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function ContactCta({
  id = "book",
  eyebrow,
  title = "See the LMS with your academy in mind.",
  intro = "Pick a time for a free 20-minute demo on Zoom. We'll show you the LMS working and talk about what your academy needs. Prefer to write? Message us and you'll hear back within one working day.",
}: {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
} = {}) {
  return (
    <section id={id} className="container-x mt-32 scroll-mt-24">
      <Reveal className="cta-panel relative overflow-hidden rounded-3xl bg-fg p-3 text-ink sm:p-4">
        <div className="relative grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col justify-between gap-12 px-5 py-10 sm:px-10 sm:py-14">
            <div>
              {eyebrow && <p className="eyebrow mb-4 !text-ink/60">{eyebrow}</p>}
              <h2 className=" text-[clamp(2.6rem,5vw,4.75rem)] leading-[0.95]">{title}</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed opacity-70">{intro}</p>
            </div>

            <div className="space-y-3">
              {whatsappUrl() && (
                <a href={whatsappUrl()!} target="_blank" rel="noopener" className="group flex items-center justify-between rounded-2xl bg-ink px-6 py-5 text-fg transition-opacity hover:opacity-90">
                  <span>
                    <span className="block text-sm opacity-60">Chat on WhatsApp</span>
                    <span className="mt-1 block text-lg font-medium">+{site.whatsapp}</span>
                  </span>
                  <span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
                </a>
              )}
              <a href={`mailto:${site.email}`} className="group flex items-center justify-between rounded-2xl border border-ink/15 px-6 py-5 transition-colors hover:bg-ink/5">
                <span>
                  <span className="block text-sm opacity-60">Email us</span>
                  <span className="mt-1 block text-lg font-medium">{site.email}</span>
                </span>
                <span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <CalendlyEmbed />
        </div>
      </Reveal>
    </section>
  );
}

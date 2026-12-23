import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/studio/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { getProject, projectPage, projects } from "@/data/work";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Projects with a dedicated page elsewhere (the LMS lives at /lms) are not generated here.
const local = projects.filter((p) => !p.page);

export const dynamicParams = false;

export function generateStaticParams() {
  return local.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.name}: ${p.title}`,
    description: p.summary,
    path: `/work/${p.slug}`,
    image: p.image.src,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || p.page) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const external = p.href?.startsWith("http");
  const shots = p.gallery?.filter((g) => !g.mobile) ?? [];
  const phone = p.gallery?.find((g) => g.mobile);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: p.name, path: `/work/${p.slug}` },
        ])}
      />

      <header className="container-x pt-32 sm:pt-40">
        <Link href="/work" className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-fg">
          Back to all work
        </Link>
        <p className="eyebrow mt-10 animate-fade">
          {p.category === "Product" ? "Our own product" : p.client === p.name ? p.category : `${p.category} for ${p.client}`}, {p.year}
          {p.status === "In progress" ? ". In progress" : ""}
        </p>
        <h1 className="mt-4 max-w-5xl text-[clamp(3rem,7.5vw,7rem)] leading-[0.95] tracking-[-0.03em]">
          <span className="reveal-line">
            <span>{p.name}</span>
          </span>
        </h1>
        <div className="mt-8 grid gap-8 animate-fade [animation-delay:0.2s] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
          <p className="max-w-2xl text-xl leading-relaxed text-muted">{p.summary}</p>
          <dl className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="eyebrow mb-3">Scope</dt>
              {p.scope.map((s) => (
                <dd key={s} className="py-0.5">{s}</dd>
              ))}
            </div>
            {p.stack && (
              <div>
                <dt className="eyebrow mb-3">Built with</dt>
                {p.stack.map((s) => (
                  <dd key={s} className="py-0.5">{s}</dd>
                ))}
              </div>
            )}
          </dl>
        </div>
        {p.href && (
          <a
            href={p.href}
            {...(external && { target: "_blank", rel: "noopener" })}
            className="btn-primary mt-10"
          >
            {external ? "Visit the live site" : "Try it"}
          </a>
        )}
      </header>

      <div className="container-x mt-16 sm:mt-20">
        <div className="relative overflow-hidden rounded-[1.75rem] p-3 sm:p-6 lg:p-10" style={{ backgroundColor: p.tint }}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-2xl shadow-black/40">
            <Image src={p.image.src} alt={p.image.alt} fill priority sizes="(min-width: 1408px) 1300px, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </div>

      {p.brief && (
        <section className="container-x mt-24 sm:mt-32">
          <Reveal className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-16">
            <p className="eyebrow">The brief</p>
            <p className="max-w-4xl text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.015em]">{p.brief}</p>
          </Reveal>
        </section>
      )}

      {p.highlights && (
        <section className="container-x mt-24 sm:mt-32">
          <Reveal className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-16">
            <p className="eyebrow">What we built</p>
            <ul className="grid gap-x-12 border-t border-line sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li key={h.title} className="border-b border-line py-8">
                  <h2 className="font-sans text-2xl font-medium tracking-[-0.01em]">{h.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {(shots.length > 0 || phone) && (
        <section className="container-x mt-24 sm:mt-32" aria-label="Screens">
          <div className={`grid gap-4 sm:gap-6 ${phone ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]" : ""}`}>
            <div className="grid gap-4 sm:gap-6">
              {shots.map((g) => (
                <Reveal key={g.src} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover object-top" />
                </Reveal>
              ))}
            </div>
            {phone && (
              <Reveal className="mx-auto w-full max-w-[20rem] lg:sticky lg:top-28 lg:self-start">
                <div className="rounded-[2.4rem] border border-line bg-fg p-2.5">
                  <div className="relative aspect-[390/844] overflow-hidden rounded-[1.9rem]">
                    <Image src={phone.src} alt={phone.alt} fill sizes="320px" className="object-cover object-top" />
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      <section className="container-x mt-24 sm:mt-32">
        <Link
          href={projectPage(next)}
          className="group flex flex-wrap items-end justify-between gap-6 border-y border-line py-12"
        >
          <span>
            <span className="eyebrow">Next project</span>
            <span className="mt-4 block font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none tracking-[-0.03em] transition-transform duration-700 ease-out-expo group-hover:translate-x-3">
              {next.name}
            </span>
          </span>
        </Link>
      </section>

      <ContactCta title="Have a project in mind? Let's talk." intro="Pick a time for a free consultation and it lands straight in our calendar. Prefer to write? Message us and you'll hear back within one working day." />
    </>
  );
}

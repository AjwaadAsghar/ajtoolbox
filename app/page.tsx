import Link from "next/link";
import { JsonLd, websiteJsonLd } from "@/components/seo/JsonLd";
import { HeroBuild } from "@/components/studio/HeroBuild";
import { ScrollStatement } from "@/components/studio/Motion";
import { LmsBand } from "@/components/lms/LmsBand";
import { Faq, HowWeWork, WorkGrid } from "@/components/studio/Showcase";
import { ContactCta, SectionHead, ServiceRows } from "@/components/studio/Sections";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: `${site.name}: Websites, Software and AI Automation`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const line = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />

      {/* Hero */}
      <section className="container-x grid min-h-[100svh] content-center items-center gap-14 pt-28 pb-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="text-[clamp(3rem,min(8vw,16svh),9rem)] leading-[0.92] tracking-[-0.035em]">
            <span className="reveal-line" style={line(0)}>
              <span>Websites, software</span>
            </span>
            <span className="reveal-line" style={line(1)}>
              <span>&amp; AI automation,</span>
            </span>
            <span className="reveal-line" style={line(2)}>
              <span className="whitespace-nowrap">
                built properly.
              </span>
            </span>
          </h1>

          <div className="mt-10 max-w-[30rem] animate-fade [animation-delay:0.6s]">
            <p className="text-lg leading-relaxed text-pretty text-muted">
              We design and build the digital side of a business, from the website customers see to the systems your team
              runs on.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Start a project
              </Link>
              <Link href="/work" className="btn-ghost">
                See our work
              </Link>
            </div>
          </div>
        </div>

        <div className="animate-fade [animation-delay:0.8s] mx-auto w-full max-w-[34rem]">
          <HeroBuild />
        </div>
      </section>

      {/* Statement */}
      <section className="container-x mt-16">
        <ScrollStatement text="We're a small, hands-on studio. We take a few projects at a time and handle all of it: the design, the engineering, and the automation that keeps a business running after launch." />
      </section>

      {/* Selected work */}
      <section id="work" className="container-x mt-32 scroll-mt-24 sm:mt-40">
        <SectionHead
          title="Recent projects."
          aside={
            <Link href="/work" className="link-arrow text-sm text-muted hover:text-fg">
              See all work
            </Link>
          }
        />
        <WorkGrid />
      </section>

      {/* Product: the LMS */}
      <LmsBand />

      {/* Services */}
      <section id="services" className="container-x mt-32 sm:mt-40">
        <SectionHead title="The website, the software behind it, and the automation around it." />
        <ServiceRows />
      </section>

      {/* Process */}
      <section className="container-x mt-28 sm:mt-36">
        <SectionHead title="Clear scope, fixed quotes, weekly progress." />
        <HowWeWork />
      </section>

      {/* FAQ */}
      <section className="container-x mt-32 sm:mt-40">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div>
            <h2 className="text-[clamp(2.2rem,4vw,3.4rem)]">Questions, answered.</h2>
          </div>
          <Faq />
        </div>
      </section>

      <ContactCta />
    </>
  );
}

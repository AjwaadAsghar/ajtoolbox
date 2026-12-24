import Image from "next/image";
import Link from "next/link";
import { BrandPreview } from "@/components/home/BrandPreview";
import { FaqList } from "@/components/home/FaqList";
import { FeatureExplorer } from "@/components/home/FeatureExplorer";
import { SecuritySection } from "@/components/home/SecuritySection";
import { PricingSection } from "@/components/home/PricingSection";
import { HeroMark } from "@/components/home/HeroMark";
import { Messages } from "@/components/home/Messages";
import { LMS_FAQ } from "@/components/lms/content";
import { faqJsonLd, JsonLd, lmsServiceJsonLd, lmsSoftwareJsonLd, websiteJsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/studio/Sections";
import { COUNTRY_PAGES } from "@/lib/countries";
import { buildMetadata } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: `LMS for Tuition Academies, on Your Own Domain | ${site.name}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const STEPS: [when: string, title: string, text: string][] = [
  ["Day 1", "Demo call", "Twenty minutes on Zoom. You see the LMS working and tell us how your academy runs."],
  ["Week 1", "Your setup", "We set it up on your hosting and domain with your name, logo and colours, and connect Zoom and a way to take fees that works in your country."],
  ["Week 2", "Moving in", "We add your courses, teachers and students, and set up your fee rules."],
  ["Weeks 2 to 4", "Go live", "A short training for your staff, then your students log in. The LMS is yours from day one, and we support you for the first 30 days."],
];

export default function HomePage() {
  const wa = whatsappUrl();

  return (
    <>
      <JsonLd data={[websiteJsonLd(), lmsServiceJsonLd(), lmsSoftwareJsonLd(), faqJsonLd(LMS_FAQ)]} />

      {/* Hero: the headline gets marked */}
      <section className="container-x flex min-h-[94svh] flex-col justify-center pb-16 pt-32 sm:pt-36">
        <HeroMark />

        <div className="hero-after mt-14 grid gap-10 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-20">
          <p className="max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
            Live classes, recordings, tests, fees and parents in one LMS with your academy&apos;s name on it. We set it up for you in two to
            four weeks.
          </p>
          <div>
            <div className="flex flex-wrap gap-3">
              <Link href="#book" className="btn-primary h-[3.25rem] px-7 text-base">
                Book a 20-minute demo
              </Link>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener" className="btn-ghost h-[3.25rem] px-7 text-base">
                  Message us on WhatsApp
                </a>
              ) : (
                <Link href="#preview" className="btn-ghost h-[3.25rem] px-7 text-base">
                  Try it with your name
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* The daily messages */}
      <section className="container-x mt-16 sm:mt-24">
        <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="h-section">Every one of these is a job the LMS does for you.</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            If your phone looks like this every evening, you&apos;re running the academy by hand.
          </p>
        </div>
        <Messages />
      </section>

      {/* Brand preview */}
      <section id="preview" className="mt-32 scroll-mt-20 bg-surface py-24 sm:mt-40 sm:py-32">
        <div className="container-x">
          <h2 className="h-section mb-14 max-w-4xl sm:mb-16">See it with your academy&apos;s name on it.</h2>
          <BrandPreview />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container-x mt-32 scroll-mt-20 sm:mt-40">
        <div className="mb-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="h-section">Everything the academy runs on, in one login.</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            The owner, teachers, assistants, front desk, students and parents each get their own view, and only see what they should.
          </p>
        </div>
        <FeatureExplorer />
      </section>

      <SecuritySection />

      {/* Proof */}
      <section className="forest mt-32 py-24 sm:mt-40 sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <h2 className="h-section">Already running at Chembridge.</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Sir Faizan Saleem&apos;s O Level, IGCSE and A Level chemistry academy teaches on this LMS every day. Classes, recordings,
              tests, fees and parents, with six roles and three portals, improved every week since August 2026.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/work/chembridge-lms" className="btn-gold">
                Read the Chembridge story
              </Link>
              <a href="https://lms.chembridge.org" target="_blank" rel="noopener" className="btn-line">
                Visit lms.chembridge.org
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_40px_80px_-40px_rgb(0_0_0/0.7)]">
            <Image
              src="/work/lms/admin-dashboard.jpg"
              alt="The owner's dashboard in the Chembridge LMS: courses, students, fees and upcoming classes"
              width={1906}
              height={911}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container-x mt-32 scroll-mt-20 sm:mt-40">
        <h2 className="h-section max-w-4xl">Live in two to four weeks. We do the setup.</h2>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([when, title, text]) => (
            <li key={title} className="border-t-2 border-fg pt-4">
              <p className="text-sm text-dim">{when}</p>
              <h3 className="mt-6 text-2xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <PricingSection />

      <nav aria-label="Countries we set up academies in" className="container-x mt-10 text-muted">
        Setting up academies in{" "}
        {COUNTRY_PAGES.map((c, i) => (
          <span key={c.slug}>
            <Link href={`/lms/${c.slug}`} className="text-fg underline decoration-line underline-offset-4 hover:decoration-pen">
              {c.short === "UAE" ? "the UAE" : c.short}
            </Link>
            {i < COUNTRY_PAGES.length - 2 ? ", " : i === COUNTRY_PAGES.length - 2 ? " and " : "."}
          </span>
        ))}
      </nav>

      <FaqList items={LMS_FAQ} />

      <ContactCta
        title="See it working in 20 minutes."
        intro="Pick a time that suits you. We'll show you the LMS, answer your questions and tell you exactly what setting it up for your academy involves."
      />
    </>
  );
}

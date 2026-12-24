import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqList } from "@/components/home/FaqList";
import { HeroMark } from "@/components/home/HeroMark";
import { FeatureExplorer } from "@/components/home/FeatureExplorer";
import { SecuritySection } from "@/components/home/SecuritySection";
import { PricingSection } from "@/components/home/PricingSection";
import { LMS_FAQ } from "@/components/lms/content";
import { breadcrumbJsonLd, faqJsonLd, JsonLd, lmsServiceJsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/studio/Sections";
import { cityList, COUNTRY_PAGES, countryPage } from "@/lib/countries";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRY_PAGES.map((c) => ({ country: c.slug }));

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props) {
  const c = countryPage((await params).country);
  if (!c) return {};
  return buildMetadata({
    title: `LMS for Tuition Centres in ${c.short}: Your Academy's Own Platform`,
    description: `An LMS for tuition academies in ${cityList(c.cities)}: live Zoom classes with automatic attendance, recordings, tests, online fees in ${c.currency} and a parent portal, under your own name and domain. $1,000, paid once.`,
    path: `/lms/${c.slug}`,
    image: `/lms/${c.slug}/opengraph-image`,
    absoluteTitle: true,
  });
}

export default async function CountryPage({ params }: Props) {
  const c = countryPage((await params).country);
  if (!c) notFound();
  const wa = whatsappUrl(`Hi, I run a tuition academy in ${c.short} and I'd like to see a demo of the LMS.`);
  // The country's own payment question replaces the general one.
  const faq = [...c.faq, ...LMS_FAQ.filter((f) => !f.question.startsWith("Can students pay fees online"))];

  const points: [string, string][] = [
    ["Fees in " + c.currency, c.payments],
    ["Every curriculum you teach", `${c.curricula} students on one LMS, each in their own courses and batches.`],
    ["Parents without the group chat", "Parents log in to see attendance, test results and fees, instead of asking on WhatsApp every evening."],
    ["Your name, your domain", "It runs on your own hosting and domain, with your logo and colours. Students never see ours."],
  ];

  return (
    <>
      <JsonLd
        data={[
          lmsServiceJsonLd({ country: c.short === "UAE" ? "United Arab Emirates" : c.short, path: `/lms/${c.slug}` }),
          faqJsonLd(faq),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: `LMS in ${c.short}`, path: `/lms/${c.slug}` },
          ]),
        ]}
      />

      {/* Same marked headline as the homepage */}
      <section className="container-x flex min-h-[94svh] flex-col justify-center pb-16 pt-32 sm:pt-36">
        <HeroMark place={c.name} />

        <div className="hero-after mt-14 grid gap-10 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-20">
          <div>
            <p className="country-pen" aria-hidden="true">
              For tuition centres in {cityList(c.cities)}
            </p>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-xl">
              Live classes, recordings, tests, fees in {c.currency} and parents in one LMS with your academy&apos;s name on it. We set it up
              for you in two to four weeks.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="#book" className="btn-primary h-[3.25rem] px-7 text-base">
              Book a 20-minute demo
            </Link>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener" className="btn-ghost h-[3.25rem] px-7 text-base" data-track="country-hero">
                Message us on WhatsApp
              </a>
            ) : (
              <Link href="/#preview" className="btn-ghost h-[3.25rem] px-7 text-base">
                Try it with your name
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="container-x mt-20 sm:mt-28">
        <h2 className="h-section max-w-4xl">Built for how academies in {c.name} run.</h2>
        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {points.map(([title, text]) => (
            <li key={title} className="border-t-2 border-fg pt-5">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-32 sm:mt-40">
        <div className="mb-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 className="h-section">Everything the academy runs on, in one login.</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Already used every day at{" "}
            <Link href="/work/chembridge-lms" className="underline decoration-line underline-offset-4 hover:decoration-pen">
              Chembridge
            </Link>
            , a Cambridge chemistry academy. Pick a role to see what each person gets.
          </p>
        </div>
        <FeatureExplorer />
      </section>

      <SecuritySection />

      <PricingSection currency={c.currency} />

      <FaqList items={faq} />

      <ContactCta
        title="See it working in 20 minutes."
        intro={`Pick a time that suits you in ${c.short}. We'll show you the LMS, answer your questions and tell you exactly what setting it up for your academy involves.`}
      />

      <nav aria-label="Other countries" className="container-x mt-20 text-sm text-muted">
        Also setting up academies in{" "}
        {COUNTRY_PAGES.filter((o) => o.slug !== c.slug).map((o, i, arr) => (
          <span key={o.slug}>
            <Link href={`/lms/${o.slug}`} className="underline decoration-line underline-offset-4 hover:text-fg hover:decoration-pen">
              {o.short}
            </Link>
            {i < arr.length - 2 ? ", " : i === arr.length - 2 ? " and " : "."}
          </span>
        ))}
      </nav>
    </>
  );
}

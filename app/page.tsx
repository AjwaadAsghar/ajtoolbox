import Link from "next/link";
import { faqJsonLd, JsonLd, websiteJsonLd } from "@/components/seo/JsonLd";
import { BEFORE_AFTER, LMS_FAQ, PRICING, SETUP_STEPS, TABS, YOURS } from "@/components/lms/content";
import { FeatureTabs } from "@/components/lms/FeatureTabs";
import { BrowserFrame, GuardianMock, PhoneFrame, StudentDashboardMock } from "@/components/lms/Mocks";
import { Scaled } from "@/components/lms/Scaled";
import { ContactCta, SectionHead } from "@/components/studio/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: `${site.name}: Your Academy's Own LMS, on Your Own Domain`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const line = (i: number) => ({ "--i": i }) as React.CSSProperties;

const PROOF: [n: string, unit: string, text: string][] = [
  ["6", "roles", "Owner, teachers, TAs, front desk, students and parents."],
  ["3", "portals", "Staff, students and parents each get their own."],
  ["10", "content types", "Classes, recordings, notes, books, papers, tests and more."],
  ["Weekly", "updates", "Improved every week since August 2026."],
];

export default function HomePage() {
  const wa = whatsappUrl();

  return (
    <>
      <JsonLd data={[websiteJsonLd(), faqJsonLd(LMS_FAQ)]} />

      {/* Hero */}
      <section className="forest relative overflow-hidden pb-24 pt-36 sm:pb-32 sm:pt-44">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow animate-fade">LMS for tuition academies</p>
              <h1 className="mt-5 text-[clamp(2.9rem,7vw,6.6rem)] leading-[0.92] tracking-[-0.035em]">
                <span className="reveal-line" style={line(0)}>
                  <span>Your academy&apos;s</span>
                </span>
                <span className="reveal-line" style={line(1)}>
                  <span>own LMS.</span>
                </span>
              </h1>
            </div>
            <div className="animate-fade [animation-delay:0.4s]">
              <p className="text-lg leading-relaxed text-muted sm:text-xl">
                Live Zoom classes with automatic attendance, recordings, tests, online fees and a parent portal. One system, with your
                name on it and your own domain.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#book" className="btn-gold">
                  Book a 20-minute demo <span aria-hidden="true">→</span>
                </Link>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener" className="btn-line">
                    WhatsApp us
                  </a>
                ) : (
                  <Link href="/work/chembridge-lms" className="btn-line">
                    See the case study
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="relative mt-16 animate-fade [animation-delay:0.6s] sm:mt-20 lg:pr-[14%]">
            <BrowserFrame>
              <Scaled width={1180} height={760} label="Student dashboard with a live class banner, attendance, test results and monthly fees (sample data)">
                <StudentDashboardMock />
              </Scaled>
            </BrowserFrame>
            <div className="absolute -bottom-12 right-0 hidden w-[21%] min-w-[11rem] lg:block">
              <PhoneFrame>
                <Scaled width={380} height={780} label="Parent portal on a phone: attendance and fees for one student (sample data)">
                  <GuardianMock />
                </Scaled>
              </PhoneFrame>
            </div>
          </div>
          <p className="mt-6 text-xs text-dim lg:mt-8">
            Shown with sample data. Already running every day at{" "}
            <a href="https://lms.chembridge.org" target="_blank" rel="noopener" className="underline decoration-line underline-offset-4 hover:text-fg">
              lms.chembridge.org
            </a>
            .
          </p>
        </div>
      </section>

      {/* Proof */}
      <section className="container-x mt-24 sm:mt-28">
        <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <div>
            <p className="eyebrow">In use at Chembridge</p>
            <p className="mt-4 text-xl leading-relaxed">
              Built with Sir Faizan Saleem for Chembridge, his O Level, IGCSE and A Level chemistry academy, and used by his students,
              staff and parents every day.
            </p>
            <Link href="/work/chembridge-lms" className="link-arrow mt-5 text-sm text-muted hover:text-fg">
              Read the case study <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-y-10 border-t border-line pt-8 lg:border-t-0 lg:pt-0">
            {PROOF.map(([n, unit, text]) => (
              <div key={unit} className="pr-6">
                <dt className="sr-only">{unit}</dt>
                <dd>
                  <span className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] leading-none tracking-[-0.03em]">{n}</span>
                  <span className="ml-2 text-sm text-muted">{unit}</span>
                  <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted">{text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Before and after */}
      <section className="container-x mt-28 sm:mt-36">
        <SectionHead
          title="Stop running your academy from WhatsApp groups and spreadsheets."
          intro="Class links, fee reminders, parent calls and notes spread across five different apps. Here's what changes."
        />
        <ul className="divide-y divide-line border-y border-line">
          {BEFORE_AFTER.map(([before, after]) => (
            <li key={before}>
              <Reveal className="grid gap-2 py-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-8">
                <p className="text-dim line-through decoration-dim/60">{before}</p>
                <p className="leading-relaxed">{after}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Features */}
      <section id="features" className="forest mt-28 scroll-mt-16 py-24 sm:mt-36 sm:py-32">
        <div className="container-x">
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
            <h2 className="text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95]">Everyone at the academy, in one system.</h2>
            <p className="text-lg leading-relaxed text-muted">
              One login for each person, and each role sees exactly what it needs. Pick a role to see what they get.
            </p>
          </Reveal>
          <div className="mt-16">
            <FeatureTabs
              tabs={TABS.map((t) => ({
                label: t.label,
                content: (
                  <div className="grid gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-14">
                    <div>
                      <p className="text-lg leading-relaxed text-muted">{t.intro}</p>
                      <ul className="mt-6 border-t border-line">
                        {t.features.map(([title, text]) => (
                          <li key={title} className="border-b border-line py-4">
                            <p className="font-medium">{title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="lg:pt-2">{t.visual}</div>
                  </div>
                ),
              }))}
            />
          </div>
        </div>
      </section>

      {/* Yours, not a marketplace */}
      <section className="container-x mt-28 sm:mt-36">
        <SectionHead
          title="Your platform, not a page on someone else's."
          intro="Course marketplaces put your brand next to everyone else's and charge per student. This one is yours."
        />
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {YOURS.map(([title, text]) => (
            <Reveal key={title} className="border-t border-fg pt-5">
              <h3 className="text-2xl font-medium">{title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container-x mt-28 sm:mt-36">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <Reveal>
            <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">Live in two to four weeks.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              You don&apos;t need an IT team. We do the setup, move your students in and train your staff.
            </p>
          </Reveal>
          <ol className="border-t border-line">
            {SETUP_STEPS.map(([title, text], i) => (
              <li key={title} className="border-b border-line">
                <Reveal className="grid gap-2 py-7 sm:grid-cols-[4rem_minmax(0,12rem)_1fr] sm:gap-6">
                  <span className="text-sm tabular-nums text-dim">{i + 1}</span>
                  <h3 className="text-xl font-medium">{title}</h3>
                  <p className="leading-relaxed text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-x mt-28 scroll-mt-24 sm:mt-36">
        <SectionHead title="Simple pricing." intro={PRICING.note} />
        <div className="grid gap-4 lg:grid-cols-2">
          {[PRICING.setup, PRICING.monthly].map((plan, i) => (
            <Reveal key={plan.label} className={`rounded-3xl p-8 sm:p-10 ${i === 0 ? "forest" : "border border-line"}`}>
              <p className="eyebrow">{plan.label}</p>
              <p className="mt-4 font-display text-[clamp(3rem,6vw,4.6rem)] leading-none tracking-[-0.03em]">{plan.price}</p>
              <ul className="mt-8 border-t border-line">
                {plan.includes.map((item) => (
                  <li key={item} className="border-b border-line py-3.5 text-[15px] leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
              {i === 0 && (
                <Link href="#book" className="btn-gold mt-8">
                  Book a demo <span aria-hidden="true">→</span>
                </Link>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-x mt-28 scroll-mt-24 sm:mt-36">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div>
            <h2 className="text-[clamp(2.2rem,4vw,3.4rem)]">Questions, answered.</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {LMS_FAQ.map((f) => (
              <details key={f.question} className="faq group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium sm:text-xl [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-500 group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactCta eyebrow="Free demo" />

      <p className="container-x mt-16 text-sm text-dim">
        AJ Toolbox also builds websites and custom software.{" "}
        <Link href="/services" className="underline decoration-line underline-offset-4 hover:text-fg">
          See services
        </Link>
        .
      </p>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd, caseStudyJsonLd, faqJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { FeatureTabs } from "@/components/lms/FeatureTabs";
import { BEFORE_AFTER, SETUP_STEPS as STEPS, TABS } from "@/components/lms/content";
import { AttendanceMock, BrowserFrame, GuardianMock, McqMock, PhoneFrame, StudentDashboardMock } from "@/components/lms/Mocks";
import { RealScreens } from "@/components/lms/RealScreens";
import { Scaled } from "@/components/lms/Scaled";
import { ContactCta } from "@/components/studio/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Chembridge LMS: Case Study",
  description:
    "How we designed and built the learning management system for the Chembridge chemistry academy: live Zoom classes with automatic attendance, recordings, notes, past papers, MCQ tests, fees, online payments and a parent portal.",
  path: "/work/chembridge-lms",
  image: "/work/chembridge-lms/opengraph-image",
});

const FACTS = [
  ["3", "portals", "Students, staff and parents each get their own."],
  ["6", "roles", "From the owner down to teaching assistants."],
  ["10", "content types", "Classes, recordings, notes, books, papers, tests and more."],
  ["370+", "updates", "Shipped since we started building in August 2026."],
];

const ROLES: [role: string, who: string, can: string][] = [
  ["Super Admin", "The owner", "Everything: courses, staff, students, fees, payments and analytics across the whole academy."],
  ["Teacher", "Runs their courses", "Schedules Zoom classes, uploads content, sets tests, marks work and sees attendance, for their own courses only."],
  ["Teacher's Assistant", "Supports a teacher", "Writes tests and assignments, uploads content and helps with marking on the courses they're assigned to. No fees."],
  ["Admin Assistant", "The front desk", "Handles sign-ups, enrolments, orders and fee receipts, so teachers don't have to."],
  ["Student", "Learns", "Joins classes, watches recordings, reads notes, takes tests and pays fees, all from one login."],
  ["Parent", "Keeps an eye on it", "Sees each child's attendance and fees, and sends feedback to the academy."],
];

const ZOOM_FLOW: [string, string][] = [
  ["Schedule", "The teacher picks a course, a date and a time. The Zoom meeting is created automatically."],
  ["Go live", "Students see a live banner in the LMS and join with one tap. Each link works on one device only."],
  ["Take attendance", "When class ends, the LMS pulls attendance from Zoom: present, late and absent."],
  ["Share it", "Parents see attendance straight away, and the recording goes into the right chapter folder."],
];

const ALL_IN_ONE: [string, string, string[]][] = [
  ["video", "Live teaching", ["Zoom classes created automatically", "Automatic attendance from Zoom", "One-tap join from a live banner", "Group classes across levels", "One device per class link"]],
  ["note", "Content", ["Recordings in chapter folders", "Notes and books in the browser", "Topical and yearly past papers", "Drag-and-drop ordering", "Share content across courses"]],
  ["test", "Tests and marking", ["Timed MCQ tests, marked instantly", "Bulk upload from Word", "Quizzes and assignments", "Checked copies returned", "Test reminders"]],
  ["card", "Fees and payments", ["Monthly fee schedules", "PayFast card and bank payments", "Bank receipts approved in a click", "Free months, waivers, coupons", "Overdue banners"]],
  ["users", "People and roles", ["Super admin, teachers and TAs", "Admin assistants for the front desk", "Student and parent portals", "Doubts and feedback", "Notifications and emails"]],
  ["cog", "Running it safely", ["A login for every student", "Email sign-up with a one-time code", "One device per account at a time", "Permissions enforced in the database", "Excel and PDF exports"]],
];

const FAQ = [
  {
    question: "Can we get this LMS for our academy?",
    answer:
      "Yes. We set up the same platform for your academy, with your name, logo, colours and your own domain (for example lms.youracademy.com). Then we adjust it to how you teach: your courses, batches, fee rules and payment methods. It costs $1,000, paid once, and runs on your own hosting and domain.",
  },
  {
    question: "Can you build one for any kind of academy or school?",
    answer:
      "Yes. Tuition academies, coaching centres, schools and individual teachers, for any subject. Chembridge teaches chemistry, but the same ideas (classes, content, tests, fees and parents) apply to almost every place that teaches.",
  },
  {
    question: "Can we choose which features we get?",
    answer:
      "Yes. You might need everything on this page, half of it, or things Chembridge doesn't have. We scope it together, so you only pay for what your academy will actually use.",
  },
  {
    question: "Can students pay online?",
    answer:
      "If you want them to. Chembridge uses PayFast for card and bank payments plus bank transfers with receipt upload. For academies in the Gulf we connect a payment gateway that works in your country, or keep bank transfers with receipt upload.",
  },
  {
    question: "Do we have to use Zoom?",
    answer:
      "No. Chembridge teaches live on Zoom, so we connected it for automatic meetings and attendance. If you use another tool, or teach in person, we build around that instead.",
  },
  {
    question: "Who owns the platform and the data?",
    answer: "You do. Your LMS runs on your own hosting and database, in your academy's name, and your students' information is never shared with anyone else.",
  },
  {
    question: "How much does it cost?",
    answer:
      "$1,000, paid once: your branding, set up on your hosting and domain, payments, your courses and students moved in, and staff training. No monthly fee and no per-student fees. Big new features are quoted separately before any work starts.",
  },
];

export default function LmsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Chembridge LMS", path: "/work/chembridge-lms" },
          ]),
          caseStudyJsonLd(),
          faqJsonLd(FAQ),
        ]}
      />

      {/* Hero */}
      <section className="forest relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="container-x">
          <Link href="/work" className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-fg">
            Back to all work
          </Link>
          <p className="eyebrow mt-10 animate-fade">Case study: software for Chembridge, 2026</p>
          <h1 className="mt-4 text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.035em]">
            <span className="reveal-line" style={{ "--i": 0 } as React.CSSProperties}>
              <span>Chembridge LMS</span>
            </span>
          </h1>
          <div className="mt-9 grid gap-10 animate-fade [animation-delay:0.4s] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
                A learning platform for a chemistry academy, designed and built with Sir Faizan Saleem. Live classes, recordings, notes,
                past papers, tests, fees and parent updates, all in one system his students use every day.
              </p>
              <a href="https://lms.chembridge.org" target="_blank" rel="noopener" className="btn-gold mt-8">
                Visit lms.chembridge.org <span aria-hidden="true">↗</span>
              </a>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 text-sm">
              {[
                ["Client", "Chembridge, a chemistry academy for O Level, IGCSE, AS and A2"],
                ["Our role", "Product design, engineering and ongoing development"],
                ["Timeline", "August 2026 to today, shipping weekly"],
                ["Built with", "Next.js, Supabase, Zoom, PayFast, Resend"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow mb-2">{k}</dt>
                  <dd className="leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mt-16 animate-fade [animation-delay:0.6s] sm:mt-20 lg:pr-[14%]">
            <BrowserFrame>
              <Scaled width={1180} height={760} label="Chembridge LMS student dashboard with a live class banner, attendance, test results and monthly fees (sample data)">
                <StudentDashboardMock />
              </Scaled>
            </BrowserFrame>
            <div className="absolute -bottom-12 right-0 hidden w-[21%] min-w-[11rem] lg:block">
              <PhoneFrame>
                <Scaled width={380} height={780} label="Parent portal on a phone (sample data)">
                  <GuardianMock />
                </Scaled>
              </PhoneFrame>
            </div>
          </div>
          <p className="mt-6 text-xs text-dim lg:mt-8">Screens shown with sample data. Real student information stays private.</p>

          <dl className="mt-20 grid grid-cols-2 gap-y-10 border-t border-line pt-10 lg:grid-cols-4">
            {FACTS.map(([n, unit, text]) => (
              <div key={unit} className="pr-6">
                <dt className="sr-only">{unit}</dt>
                <dd>
                  <span className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-none tracking-[-0.03em]">{n}</span>
                  <span className="ml-2 text-sm text-muted">{unit}</span>
                  <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-muted">{text}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The story */}
      <section className="container-x mt-28 sm:mt-36">
        <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">Built with Sir, for his students.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Chembridge is Sir Faizan Saleem&apos;s academy for O Level, IGCSE, AS and A2 chemistry. He has taught for more than ten
              years, and thousands of students. An academy like that has a lot to run: classes, content, tests, fees and parents, usually spread across too many apps.
            </p>
            <p>
              We gave Chembridge one place for all of it. We started in August 2026, built around the way Sir actually teaches, and
              shipped improvements every week as he, his staff and his students used it. It&apos;s live at{" "}
              <a href="https://lms.chembridge.org" target="_blank" rel="noopener" className="text-fg underline decoration-line underline-offset-4 hover:decoration-fg">
                lms.chembridge.org
              </a>
              .
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-[#0b3a28] p-3 sm:p-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <Image src="/work/lms/login.jpg" alt="The real Chembridge LMS sign-in screen at lms.chembridge.org" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
            </div>
            <p className="mt-4 px-1 text-xs text-[#a9bdb1]">The real sign-in screen at lms.chembridge.org</p>
          </Reveal>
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
        </div>
      </section>

      {/* All in one */}
      <section id="features" className="forest mt-28 scroll-mt-16 py-24 sm:mt-36 sm:py-32">
        <div className="container-x">
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
            <div>
              <h2 className="text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95]">
                The whole academy, under one roof.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-muted">
              Classes, content, tests, fees, staff, students and parents. Instead of separate apps for each, Chembridge runs all of it
              from one system, with one login for everyone and the right access for each role.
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

      {/* Roles */}
      <section className="container-x mt-28 sm:mt-36">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <div>
            <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">Six roles. Everyone sees exactly what they need.</h2>
          </div>
          <p className="text-lg leading-relaxed text-muted">
            The owner, teachers, assistants, students and parents all use the same system. Permissions are enforced in the database, so a
            TA never sees fees and a teacher only sees their own courses.
          </p>
        </Reveal>
        <dl className="border-t border-line">
          {ROLES.map(([role, who, can]) => (
            <div key={role} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-baseline">
              <dt>
                <span className="block font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-none tracking-[-0.02em]">{role}</span>
                <span className="mt-2 block text-sm text-dim">{who}</span>
              </dt>
              <dd className="max-w-xl text-lg leading-relaxed text-muted">{can}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Real screens */}
      <section className="container-x mt-28 sm:mt-36">
        <Reveal className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">The real thing, in use every day.</h2>
          <p className="text-lg leading-relaxed text-muted">
            Screenshots from lms.chembridge.org, with personal details removed. Your academy&apos;s version carries your name, logo and colours.
          </p>
        </Reveal>
        <RealScreens />
      </section>

      {/* Spotlight: Zoom */}
      <section className="container-x mt-28 sm:mt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <Reveal>
            <h2 className="text-[clamp(2.2rem,4vw,3.5rem)]">Classes that run themselves.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              The LMS is connected to Zoom, so nobody creates meetings, shares links or marks attendance by hand.
            </p>
            <ol className="mt-8 border-t border-line">
              {ZOOM_FLOW.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-line py-5">
                  <span className="text-sm tabular-nums text-dim">{i + 1}</span>
                  <span>
                    <span className="block font-medium">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="rounded-[1.75rem] bg-[#0b3a28] p-3 sm:p-6">
            <BrowserFrame>
              <Scaled width={760} height={490} label="Attendance synced from Zoom after a live class (sample data)">
                <AttendanceMock />
              </Scaled>
            </BrowserFrame>
          </Reveal>
        </div>
      </section>

      {/* Spotlight: tests */}
      <section className="container-x mt-28 sm:mt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="rounded-[1.75rem] bg-[#0b3a28] p-3 sm:p-6 lg:order-1">
            <BrowserFrame>
              <Scaled width={1180} height={760} label="A timed MCQ test, question 7 of 20 (sample data)">
                <McqMock />
              </Scaled>
            </BrowserFrame>
          </Reveal>
          <Reveal className="lg:order-2">
            <h2 className="text-[clamp(2.2rem,4vw,3.5rem)]">Tests that mark themselves.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Timed MCQ tests with instant scores for students and full results for teachers. Write questions in Word, upload a whole
              test at once, and students get a reminder before it closes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Everything, in one place */}
      <section className="container-x mt-28 sm:mt-36">
        <Reveal className="mb-12 max-w-3xl">
          <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">A one-stop system for the academy.</h2>
        </Reveal>
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_IN_ONE.map(([, title, items]) => (
            <section key={title} className="border-t border-fg pt-5">
              <h3 className="text-xl font-medium">{title}</h3>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* Your academy */}
      <section id="for-you" className="container-x mt-28 sm:mt-36">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
          <Reveal>
            <h2 className="text-[clamp(2.4rem,4.6vw,4rem)]">Want this for your academy? We&apos;ll set it up around you.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              You get the same platform, under your own name and on your own domain, adjusted to how your academy works: your
              subjects, batches, fees, staff and students. It isn&apos;t a shared website with every academy on it. Yours runs on its own
              hosting and its own database, in your name.
            </p>
            <Link href="#talk" className="btn-primary mt-8">
              Talk about your academy
            </Link>
          </Reveal>
          <ol className="border-t border-line">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="border-b border-line">
                <Reveal delay={i * 0.06} className="grid gap-2 py-7 sm:grid-cols-[4rem_minmax(0,14rem)_1fr] sm:gap-6">
                  <span className="text-sm tabular-nums text-dim">{i + 1}</span>
                  <h3 className="text-xl font-medium">{title}</h3>
                  <p className="leading-relaxed text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x mt-28 sm:mt-36">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <div>
            <h2 className="text-[clamp(2.2rem,4vw,3.4rem)]">Thinking about your own LMS?</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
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

      <ContactCta
        id="talk"
        eyebrow="Your academy"
        title={
          <>
            Want an LMS like this? Let&apos;s talk.
          </>
        }
        intro="Pick a time for a free call. Tell us how your academy runs, and we'll show you the Chembridge LMS and talk about what yours would need. Prefer to write? Email us and you'll hear back within one working day."
      />
    </>
  );
}

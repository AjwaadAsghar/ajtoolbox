import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { BrowserFrame, GuardianMock, PhoneFrame, StudentDashboardMock } from "./Mocks";
import { Scaled } from "./Scaled";

const POINTS = [
  "Zoom classes created automatically",
  "Attendance taken from Zoom",
  "Recordings, notes and books",
  "Past papers, MCQs and assignments",
  "Monthly fees and online payments",
  "Portals for teachers, TAs, students and parents",
];

/** Homepage band pitching the LMS as a product. */
export function LmsBand() {
  return (
    <section className="forest relative mt-32 overflow-hidden py-24 sm:py-32" aria-labelledby="lms-band-title">
      <div className="container-x">
        <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <div>
            <p className="eyebrow">Case study: Chembridge LMS</p>
            <h2 id="lms-band-title" className="mt-4 text-[clamp(2.6rem,5.4vw,5rem)] leading-[0.95]">
              A whole academy, in one system.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-muted">
              How we designed and built the learning platform Sir Faizan Saleem&apos;s chemistry academy runs on: live classes,
              recordings, tests, fees and parents in one place. Run a tuition academy or a school? We build LMSs like this around how
              yours works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work/chembridge-lms" className="btn-gold">
                Read the case study
              </Link>
              <Link href="/contact" className="btn-line">
                Build one for my academy
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="relative mt-16 sm:mt-20 lg:pr-[14%]">
          <Link href="/work/chembridge-lms" aria-label="Read the Chembridge LMS case study" className="block transition-transform duration-700 ease-out-expo hover:-translate-y-1">
            <BrowserFrame>
              <Scaled width={1180} height={760} label="Chembridge LMS student dashboard with a live class banner, attendance, test results and monthly fees (sample data)">
                <StudentDashboardMock />
              </Scaled>
            </BrowserFrame>
          </Link>
          <div className="absolute -bottom-12 right-0 hidden w-[20%] min-w-[11rem] lg:block">
            <PhoneFrame>
              <Scaled width={380} height={780} label="Parent portal on a phone: attendance and fees for one student (sample data)">
                <GuardianMock />
              </Scaled>
            </PhoneFrame>
          </div>
        </Reveal>

        <ul className="mt-24 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((text) => (
            <li key={text} className="border-b border-line py-5 text-[15px] text-muted">
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

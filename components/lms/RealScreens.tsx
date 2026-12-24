"use client";

import Image from "next/image";
import { useState } from "react";

const SCREENS = [
  {
    id: "admin",
    label: "Owner's dashboard",
    src: "/work/lms/admin-dashboard.jpg",
    alt: "The Chembridge LMS Super Admin dashboard: total courses, total students, fees collected and upcoming classes, with students per course and courses by status charts",
    caption: "What Sir sees when he logs in: courses, students, fees and classes at a glance. Fees stay hidden until he taps the eye.",
  },
  {
    id: "student",
    label: "Student dashboard",
    src: "/work/lms/student-dashboard.jpg",
    alt: "The Chembridge LMS student dashboard: enrolled courses, attendance, tests taken and assignments, with attendance per course and monthly fee status",
    caption: "A student's home: their courses, attendance, test results, assignments and fee status, in dark mode.",
  },
  {
    id: "course",
    label: "Inside a course",
    src: "/work/lms/student-course.jpg",
    alt: "A course page in the Chembridge LMS with sections for recordings, live classes, notes, books, doubts, past papers and tests",
    caption: "Every course has its own recordings, live classes, notes, books, doubts, past papers and tests.",
  },
] as const;

/** Real screenshots from lms.chembridge.org, switchable by tab. Personal details are removed. */
export function RealScreens() {
  const [on, setOn] = useState(0);
  const s = SCREENS[on];
  return (
    <div>
      <div role="tablist" aria-label="Real Chembridge screens" className="seg">
        {SCREENS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === on}
            onClick={() => setOn(i)}
            className={`seg-opt ${i === on ? "!bg-white !text-fg shadow-[0_1px_2px_rgb(14_26_71/0.08),0_4px_12px_-6px_rgb(14_26_71/0.25)]" : ""}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <figure className="mt-6">
        <div className="overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgb(14_26_71/0.08),0_40px_80px_-40px_rgb(14_26_71/0.5)]">
          <Image key={s.id} src={s.src} alt={s.alt} width={1906} height={911} sizes="(min-width: 1280px) 1200px, 100vw" className="bp-swap h-auto w-full" priority={on === 0} />
        </div>
        <figcaption className="mt-4 max-w-2xl text-muted">{s.caption}</figcaption>
      </figure>
    </div>
  );
}

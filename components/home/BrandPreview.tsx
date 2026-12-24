"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Scaled } from "@/components/lms/Scaled";
import { type Curriculum, ParentView, StudentView, TeacherView } from "./BrandDashboards";
import * as P from "./BrandPages";

const SWATCHES = [
  { name: "Maroon", hex: "#8a1c2b" },
  { name: "Teal", hex: "#0f766e" },
  { name: "Royal blue", hex: "#2342d8" },
  { name: "Purple", hex: "#5b2a86" },
  { name: "Orange", hex: "#d9480f" },
  { name: "Charcoal", hex: "#1f2937" },
];

const CURRICULA = {
  igcse: { label: "IGCSE", year: "IGCSE, Year 10", courses: ["IGCSE Physics", "IGCSE Chemistry", "IGCSE Maths"], topics: ["Forces and motion", "Rates of reaction", "Simultaneous equations"] },
  alevel: { label: "A Level", year: "A Level, Year 12", courses: ["A Level Chemistry", "A Level Maths", "A Level Physics"], topics: ["Organic mechanisms", "Integration by parts", "Electric fields"] },
  ib: { label: "IB", year: "IB Diploma, DP1", courses: ["IB Biology HL", "IB Maths AA", "IB Chemistry SL"], topics: ["Cell respiration", "Sequences and series", "Energetics"] },
  cbse: { label: "CBSE", year: "CBSE, Class 10", courses: ["Class 10 Science", "Class 10 Maths", "Class 10 English"], topics: ["Chemical reactions", "Quadratic equations", "Formal letters"] },
} as const;
type CurriculumId = keyof typeof CURRICULA;

const VIEWS = [
  { id: "student", label: "Student" },
  { id: "parent", label: "Parent" },
  { id: "teacher", label: "Teacher" },
] as const;
type View = (typeof VIEWS)[number]["id"];

const DEFAULT_NAME = "Al Noor Academy";

/** Readable text on top of the brand colour: navy on light colours, white on dark ones. */
function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? "#0e1a47" : "#ffffff";
}

function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "A").slice(0, 2)).toUpperCase();
}

/** A segmented control built from native radios, so it works with the keyboard and screen readers. */
function Segmented<T extends string>({ name, legend, options, value, onChange }: { name: string; legend: string; options: readonly { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="seg mt-2.5">
        {options.map((o) => (
          <label key={o.id} className="seg-opt">
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * "See it with your academy's name on it": name, logo, colour, curriculum and role,
 * and a sample LMS rebrands itself live on lms.<name>.com. The logo never leaves the browser.
 */
export function BrandPreview() {
  const [name, setName] = useState(DEFAULT_NAME);
  const [color, setColor] = useState(SWATCHES[0].hex);
  const [curriculum, setCurriculum] = useState<CurriculumId>("igcse");
  const [view, setView] = useState<View>("student");
  const [logo, setLogo] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const id = useId();

  useEffect(() => () => void (logo && URL.revokeObjectURL(logo)), [logo]);

  const shown = name.trim() || DEFAULT_NAME;
  const slug = useMemo(() => shown.toLowerCase().replace(/[^a-z0-9]/g, "") || "youracademy", [shown]);
  const domain = `lms.${slug}.com`;
  const vars = { "--brand": color, "--on-brand": textOn(color) } as React.CSSProperties;
  const cur = CURRICULA[curriculum];

  function pickLogo(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setLogoError("Choose an image file, such as a PNG or JPG.");
    if (file.size > 5 * 1024 * 1024) return setLogoError("Choose an image under 5 MB.");
    setLogoError(null);
    setLogo(URL.createObjectURL(file));
  }

  return (
    <div className="bp grid gap-10 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-14">
      <div className="bp-controls space-y-7">
        <div>
          <label htmlFor={`${id}-name`} className="block text-sm font-medium">
            Academy name
          </label>
          <input id={`${id}-name`} value={name} maxLength={32} autoComplete="organization" onChange={(e) => setName(e.target.value)} className="bp-input mt-2.5" />
        </div>

        <div>
          <p className="text-sm font-medium">Logo</p>
          <div className="mt-2.5 flex items-center gap-3">
            <label className="bp-upload">
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => pickLogo(e.target.files?.[0])} />
              {logo ? "Change logo" : "Add your logo"}
            </label>
            {logo && (
              <button type="button" onClick={() => setLogo(null)} className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-fg">
                Remove
              </button>
            )}
          </div>
          <p className={`mt-2 text-xs ${logoError ? "text-pen" : "text-dim"}`}>{logoError ?? "It stays in your browser. Nothing is uploaded."}</p>
        </div>

        <fieldset>
          <legend className="text-sm font-medium">Colour</legend>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {SWATCHES.map((s) => (
              <label key={s.hex} className="bp-swatch" style={{ "--c": s.hex } as React.CSSProperties} title={s.name}>
                <input type="radio" name={`${id}-color`} value={s.hex} checked={color === s.hex} onChange={() => setColor(s.hex)} className="sr-only" />
                <span className="sr-only">{s.name}</span>
              </label>
            ))}
            <label className="bp-swatch bp-swatch--custom" title="Pick any colour">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" />
              <span className="sr-only">Pick any colour</span>
            </label>
          </div>
        </fieldset>

        <Segmented
          name={`${id}-cur`}
          legend="What you teach"
          options={Object.entries(CURRICULA).map(([k, v]) => ({ id: k as CurriculumId, label: v.label }))}
          value={curriculum}
          onChange={setCurriculum}
        />
      </div>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented name={`${id}-view`} legend="See it as" options={VIEWS} value={view} onChange={setView} />
          <p className="text-sm text-muted">
            <span className="bp-hint">Click around, it works.</span> Logging in at <span className="font-semibold text-fg">{domain}</span>
          </p>
        </div>
        <div className="bp-frame" style={vars}>
          <div className="bp-bar" aria-hidden="true">
            <span className="bp-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="bp-url">{domain}</span>
          </div>
          <div role="region" aria-label={`Sample ${view} view of the LMS for ${shown}. Click the menu to move around.`}>
            <Scaled width={1120} height={700}>
              <App key={view} name={shown} logo={logo} view={view} cur={cur} />
            </Scaled>
          </div>
        </div>
        <p className="bp-note">
          This is a prototype for you to play with. Your real LMS goes further, with more features and more ways to work, and it&apos;s set up around how
          your academy runs.
        </p>
      </div>
    </div>
  );
}

/** Sidebar pages per role: label, icon and an optional count badge. The first is the dashboard. */
const NAV: Record<View, [label: string, icon: keyof typeof ICONS, badge?: number][]> = {
  student: [["Dashboard", "grid"], ["My courses", "book"], ["Live classes", "video"], ["Recordings", "play"], ["Tests", "check", 1], ["Fees", "wallet"]],
  parent: [["Overview", "grid"], ["Attendance", "calendar"], ["Results", "chart"], ["Fees", "wallet", 1], ["Messages", "chat", 2]],
  teacher: [["Dashboard", "grid"], ["Courses", "book"], ["Live classes", "video"], ["Students", "users"], ["Sign-ups", "userplus", 4], ["Orders", "wallet"], ["Manage users", "team"], ["Doubts", "chat", 3]],
};

const ICONS = {
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  book: "M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2.5zM20 19v3H6",
  video: "M15 10l5-3v10l-5-3M3 6h12v12H3z",
  play: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10 8.5l5 3.5-5 3.5z",
  check: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9",
  wallet: "M3 7h18v13H3zM3 7l3-4h12l3 4M16 13.5h2",
  calendar: "M4 5h16v16H4zM4 10h16M9 3v4M15 3v4",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
  userplus: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6",
  team: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a6 6 0 0 1 12 0v1M18 4.5a3 3 0 0 1 0 5.6M20 21v-1a5 5 0 0 0-2.5-4.3",
  users: "M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
};

function NavIcon({ d }: { d: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const PAGES: Record<View, Record<string, (p: { cur: Curriculum; go: P.Go }) => React.ReactNode>> = {
  student: {
    Dashboard: (p) => <StudentView {...p} />,
    "My courses": (p) => <P.StudentCourses {...p} />,
    "Live classes": (p) => <P.StudentLive {...p} />,
    Recordings: (p) => <P.StudentRecordings {...p} />,
    Tests: (p) => <P.StudentTests {...p} />,
    Fees: (p) => <P.StudentFees {...p} />,
  },
  parent: {
    Overview: (p) => <ParentView {...p} />,
    Attendance: (p) => <P.ParentAttendance {...p} />,
    Results: (p) => <P.StudentTests {...p} parent />,
    Fees: (p) => <P.StudentFees {...p} parent />,
    Messages: (p) => <P.ParentMessages {...p} />,
  },
  teacher: {
    Dashboard: (p) => <TeacherView {...p} />,
    Courses: (p) => <P.TeacherCourses {...p} />,
    "Live classes": (p) => <P.TeacherLive {...p} />,
    Students: (p) => <P.TeacherStudents {...p} />,
    "Sign-ups": (p) => <P.TeacherSignups {...p} />,
    Orders: (p) => <P.TeacherFees {...p} />,
    "Manage users": (p) => <P.TeacherTeam {...p} />,
    Doubts: (p) => <P.TeacherDoubts {...p} />,
  },
};

function App({ name, logo, view, cur }: { name: string; logo: string | null; view: View; cur: Curriculum }) {
  const [page, setPage] = useState(NAV[view][0][0]);
  const user =
    view === "student"
      ? { initials: "SK", name: "Sara Khan", sub: cur.year }
      : view === "parent"
        ? { initials: "RK", name: "Rania Khan", sub: "Parent of Sara" }
        : { initials: "MA", name: "Mr Ahmed", sub: `${cur.courses[0].split(" ").slice(-1)[0]} teacher` };

  return (
    <div className="bp-app">
      <aside className="bp-side">
        <div className="flex items-center gap-3">
          {logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt="" className="bp-logo bp-logo--img" />
          ) : (
            <span className="bp-logo">{initials(name)}</span>
          )}
          <span className="bp-name">{name}</span>
        </div>
        <ul className="bp-swap mt-8 space-y-0.5">
          {NAV[view].map(([n, icon, badge]) => (
            <li key={n}>
              <button type="button" onClick={() => setPage(n)} className={n === page ? "bp-nav bp-nav--on" : "bp-nav"} aria-current={n === page ? "page" : undefined}>
                <NavIcon d={ICONS[icon]} />
                <span className="flex-1 text-left">{n}</span>
                {badge && <span className="bp-nav-badge">{badge}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="bp-user">
          <span className="bp-avatar">{user.initials}</span>
          <span>
            {user.name}
            <span className="block text-[12px] opacity-70">{user.sub}</span>
          </span>
        </div>
      </aside>

      <main key={page + cur.label} className="bp-main bp-swap">
        {PAGES[view][page]({ cur, go: setPage })}
      </main>
    </div>
  );
}

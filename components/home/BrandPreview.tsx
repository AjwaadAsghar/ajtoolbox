"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Scaled } from "@/components/lms/Scaled";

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
type Curriculum = (typeof CURRICULA)[CurriculumId];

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
            Logging in at <span className="font-semibold text-fg">{domain}</span>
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
          <Scaled width={1040} height={600} label={`Sample ${view} view of the LMS for ${shown} at ${domain}`}>
            <App name={shown} logo={logo} view={view} cur={cur} />
          </Scaled>
        </div>
      </div>
    </div>
  );
}

const NAV: Record<View, string[]> = {
  student: ["Dashboard", "My courses", "Live classes", "Tests", "Fees"],
  parent: ["Overview", "Attendance", "Fees", "Results", "Messages"],
  teacher: ["Today", "My courses", "Live classes", "Marking", "Doubts"],
};

function App({ name, logo, view, cur }: { name: string; logo: string | null; view: View; cur: Curriculum }) {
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
        <ul key={view} className="bp-swap mt-9 space-y-1">
          {NAV[view].map((n, i) => (
            <li key={n} className={i === 0 ? "bp-nav bp-nav--on" : "bp-nav"}>
              {n}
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

      <main key={view + cur.label} className="bp-main bp-swap">
        {view === "student" && <StudentView cur={cur} />}
        {view === "parent" && <ParentView cur={cur} />}
        {view === "teacher" && <TeacherView cur={cur} />}
      </main>
    </div>
  );
}

const muted = "text-[#6b7290]";

function Heading({ date, title }: { date: string; title: string }) {
  return (
    <>
      <p className={`text-[13px] ${muted}`}>{date}</p>
      <p className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-[#0e1a47]">{title}</p>
    </>
  );
}

function StudentView({ cur }: { cur: Curriculum }) {
  return (
    <>
      <Heading date="Thursday, 12 March" title="Welcome back, Sara." />
      <div className="bp-live">
        <span className="bp-pulse" />
        <span>
          <span className="block text-[12px] opacity-80">Live now, started 6 minutes ago</span>
          <span className="block text-[17px] font-semibold">
            {cur.courses[0]}: {cur.topics[0]}
          </span>
        </span>
        <span className="bp-join">Join class</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-4">
        {[
          ["Attendance", "94%", "31 of 33 classes"],
          ["Tests", "12", "Average score 78%"],
          ["Fees", "Paid", "Up to March"],
        ].map(([k, v, s]) => (
          <div key={k} className="bp-stat">
            <p className={`text-[13px] ${muted}`}>{k}</p>
            <p className="bp-stat__v">{v}</p>
            <p className={`text-[12px] ${muted}`}>{s}</p>
          </div>
        ))}
      </div>
      <div className="bp-card mt-5">
        <p className="text-[14px] font-semibold text-[#0e1a47]">Coming up</p>
        <ul className="mt-3 divide-y divide-[#e3e6ee] text-[14px] text-[#0e1a47]">
          {[
            ["Today, 7:00 pm", `${cur.courses[1]}: chapter 4 test`, "Test"],
            ["Saturday, 4:00 pm", `${cur.courses[2]}: ${cur.topics[2]}`, "Class"],
            ["Sunday", `New recording: ${cur.topics[0]}, part 2`, "Recording"],
          ].map(([when, what, tag]) => (
            <li key={what} className="flex items-center gap-4 py-2.5">
              <span className={`w-36 shrink-0 ${muted}`}>{when}</span>
              <span className="flex-1">{what}</span>
              <span className="bp-tag">{tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function ParentView({ cur }: { cur: Curriculum }) {
  const attendance = [94, 88, 97];
  return (
    <>
      <Heading date="Sara Khan, this term" title="How Sara is doing." />
      <div className="mt-5 grid grid-cols-3 gap-4">
        {cur.courses.map((c, i) => (
          <div key={c} className="bp-stat">
            <p className={`text-[13px] ${muted}`}>{c}</p>
            <p className="bp-stat__v">{attendance[i]}%</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#e3e6ee]">
              <div className="bp-bar-fill h-full rounded-full" style={{ width: `${attendance[i]}%` }} />
            </div>
            <p className={`mt-2 text-[12px] ${muted}`}>Attendance</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-[1.1fr_1fr] gap-4">
        <div className="bp-card">
          <p className="text-[14px] font-semibold text-[#0e1a47]">Fees</p>
          <div className="mt-3 grid grid-cols-6 gap-2 text-center text-[12px]">
            {["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"].map((m, i) => (
              <span key={m} className={i < 5 ? "bp-month bp-month--paid" : "bp-month"}>
                {m}
                <span className="block text-[10px] opacity-75">{i < 5 ? "Paid" : "Due 10th"}</span>
              </span>
            ))}
          </div>
          <span className="bp-btn mt-4">Pay April fees</span>
        </div>
        <div className="bp-card">
          <p className="text-[14px] font-semibold text-[#0e1a47]">Latest results</p>
          <ul className="mt-2 divide-y divide-[#e3e6ee] text-[14px] text-[#0e1a47]">
            {[
              [`${cur.courses[0]}: chapter 3`, "17/20"],
              [`${cur.courses[1]}: quiz 5`, "9/10"],
              [`${cur.courses[2]}: assignment 2`, "B+"],
            ].map(([what, score]) => (
              <li key={what} className="flex items-center justify-between py-2.5">
                <span>{what}</span>
                <span className="font-semibold">{score}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function TeacherView({ cur }: { cur: Curriculum }) {
  return (
    <>
      <Heading date="Thursday, 12 March" title="Good evening, Mr Ahmed." />
      <div className="mt-5 grid grid-cols-[1.4fr_1fr] gap-4">
        <div className="bp-card">
          <p className="text-[14px] font-semibold text-[#0e1a47]">Today&apos;s classes</p>
          <ul className="mt-2 divide-y divide-[#e3e6ee] text-[14px] text-[#0e1a47]">
            {[
              ["4:00 pm", `${cur.courses[0]}: ${cur.topics[0]}`, "Ended"],
              ["6:00 pm", `${cur.courses[0]}: past paper practice`, "Start"],
              ["8:00 pm", `${cur.courses[2]}: ${cur.topics[2]}`, "Later"],
            ].map(([when, what, state]) => (
              <li key={when} className="flex items-center gap-4 py-3">
                <span className={`w-16 shrink-0 ${muted}`}>{when}</span>
                <span className="flex-1">{what}</span>
                {state === "Start" ? <span className="bp-btn">Start class</span> : <span className={`text-[13px] ${muted}`}>{state}</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="bp-card">
          <p className="text-[14px] font-semibold text-[#0e1a47]">4:00 pm attendance</p>
          <p className={`text-[12px] ${muted}`}>Taken from Zoom when class ended</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              ["41", "Present"],
              ["3", "Late"],
              ["2", "Absent"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="bp-stat__v">{n}</p>
                <p className={`text-[12px] ${muted}`}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        {[
          ["To mark", "12", "Assignments submitted"],
          ["Doubts", "5", "New questions from students"],
          ["Test results", "81%", `${cur.courses[0]} average`],
        ].map(([k, v, s]) => (
          <div key={k} className="bp-stat">
            <p className={`text-[13px] ${muted}`}>{k}</p>
            <p className="bp-stat__v">{v}</p>
            <p className={`text-[12px] ${muted}`}>{s}</p>
          </div>
        ))}
      </div>
    </>
  );
}

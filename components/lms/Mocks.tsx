/**
 * Recreations of Chembridge LMS screens, built from the real product's layout, labels and
 * design tokens, filled with sample data (no real student information).
 * Each mock is drawn at a fixed design size; wrap it in <Scaled> to fit any width.
 */

const ICON: Record<string, string> = {
  dash: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
  book: "M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3zM4 17a3 3 0 0 1 3-3h11",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
  cal: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
  cog: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
  play: "M5 4l14 8-14 8z",
  note: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  paper: "M5 3h14v18H5zM9 8h6M9 12h6M9 16h3",
  test: "M9 11l2 2 4-4M4 4h16v16H4z",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 3a4 4 0 0 1 0 8M22 21c0-3-2-5-4-6",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  video: "M3 6h12v12H3zM15 10l6-3v10l-6-3z",
  folder: "M3 6h6l2 2h10v11H3z",
  chat: "M4 5h16v11H9l-5 4z",
  check: "M5 12l4 4 10-10",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
};

export function Ico({ name, className = "size-4" }: { name: keyof typeof ICON | string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON[name]} />
    </svg>
  );
}

function Logo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/work/lms/chembridge-logo-white.png" alt="" className="h-7 w-auto max-w-none shrink-0 self-start object-contain" />
  );
}

function Side({ items, active, role }: { items: [string, string][]; active: string; role: string }) {
  return (
    <aside className="cb-side flex w-[220px] shrink-0 flex-col px-4 py-5">
      <Logo />
      <p className="mt-6 px-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8fa89a]">{role}</p>
      <ul className="mt-2 space-y-1">
        {items.map(([icon, label]) => (
          <li key={label} className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] ${label === active ? "bg-[#123828] text-[#f5f3ee]" : "text-[#a8bdb2]"}`}>
            <Ico name={icon} />
            {label}
            {label === active && <span className="ml-auto size-1.5 rounded-full bg-[#e4b83a]" />}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-3 rounded-lg border border-[#1a9a62]/20 p-3">
        <span className="grid size-8 place-items-center rounded-full bg-[#e4b83a] text-[12px] font-bold text-[#071c14]">AK</span>
        <span className="text-[12px] leading-tight text-[#d4e8dc]">
          Ayesha Khan
          <span className="block text-[10px] text-[#8fa89a]">AS Level · Batch 2026</span>
        </span>
      </div>
    </aside>
  );
}

function TopBar({ title, crumb }: { title: string; crumb?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-[var(--cb-line)] px-7 py-4">
      <div>
        {crumb && <p className="text-[11px] text-[var(--cb-muted)]">{crumb}</p>}
        <p className="text-[17px] font-bold uppercase tracking-[-0.02em] text-[var(--cb-head)]">{title}</p>
      </div>
      <div className="flex items-center gap-3 text-[var(--cb-muted)]">
        <span className="relative">
          <Ico name="bell" className="size-5" />
          <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[#c45c5c] text-[9px] font-bold text-white">3</span>
        </span>
        <span className="rounded-full border border-[var(--cb-line)] px-3 py-1 text-[11px]">Light</span>
      </div>
    </div>
  );
}

const STUDENT_NAV: [string, string][] = [
  ["dash", "Dashboard"],
  ["book", "My Courses"],
  ["cal", "Attendance"],
  ["cog", "Settings"],
];

/* ---------- Student dashboard ---------- */
export function StudentDashboardMock() {
  const stats = [
    ["Enrolled Courses", "2", "AS Chemistry · A2 Chemistry"],
    ["Overall Attendance", "92%", "23 of 25 classes"],
    ["Tests Taken", "14", "Average 81%"],
    ["Assignments", "9/10", "1 due Friday"],
  ];
  const bars = [62, 71, 68, 79, 84, 88];
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <div className="cb flex h-[760px] w-[1180px] overflow-hidden text-[var(--cb-ink)]">
      <Side items={STUDENT_NAV} active="Dashboard" role="Student" />
      <main className="flex-1 bg-[var(--cb-bg)]">
        <TopBar title="Welcome back, Ayesha." crumb="Dashboard" />
        <div className="space-y-5 p-7">
          <div className="flex items-center gap-4 rounded-lg bg-[linear-gradient(110deg,#062820,#0b5d3b)] px-5 py-4 text-[#f5f3ee]">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#e4b83a] opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#e4b83a]" />
            </span>
            <div className="text-[13px]">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#e4b83a]">Live now · 00:14:32</p>
              <p className="mt-0.5 font-semibold">AS Chemistry: Organic reaction mechanisms</p>
            </div>
            <span className="ml-auto rounded-full bg-[#e4b83a] px-5 py-2 text-[12px] font-semibold text-[#041a15]">Join class →</span>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {stats.map(([t, v, s]) => (
              <div key={t} className="cb-card p-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--cb-muted)]">{t}</p>
                <p className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-[var(--cb-head)]">{v}</p>
                <p className="text-[11px] text-[var(--cb-muted)]">{s}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[1.5fr_1fr] gap-4">
            <div className="cb-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-semibold text-[var(--cb-head)]">Performance</p>
                <span className="flex gap-3 text-[10px] text-[var(--cb-muted)]">
                  <span className="flex items-center gap-1"><span className="size-2 rounded-sm bg-[#0b5d3b]" />Tests</span>
                  <span className="flex items-center gap-1"><span className="size-2 rounded-sm bg-[#c99a28]" />Assignments</span>
                </span>
              </div>
              <div className="mt-4 flex h-[200px] items-end gap-5 border-b border-[var(--cb-line)] px-2">
                {bars.map((b, i) => (
                  <div key={i} className="flex flex-1 items-end justify-center gap-1.5">
                    <span className="w-5 rounded-t bg-[#0b5d3b]" style={{ height: `${b * 2}px` }} />
                    <span className="w-5 rounded-t bg-[#c99a28]" style={{ height: `${(b + 6 - i) * 2}px` }} />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-5 px-2 text-center text-[10px] text-[var(--cb-muted)]">
                {months.map((m) => (
                  <span key={m} className="flex-1">{m}</span>
                ))}
              </div>
            </div>

            <div className="cb-card p-5">
              <p className="text-[13px] font-semibold text-[var(--cb-head)]">Monthly fees · AS Chemistry</p>
              <ul className="mt-4 space-y-2">
                {[
                  ["September", "Paid", "#1a9a62"],
                  ["October", "Paid", "#1a9a62"],
                  ["November", "Paid", "#1a9a62"],
                  ["December", "Pending", "#c99a28"],
                  ["January", "Upcoming", "#8fa89a"],
                ].map(([m, s, c]) => (
                  <li key={m} className="flex items-center justify-between rounded-md border border-[var(--cb-line)] px-3 py-2 text-[12px]">
                    {m}
                    <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: `${c}22`, color: c }}>{s}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-[var(--cb-muted)]">Pay online or upload a bank receipt.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ---------- Course content (recordings) ---------- */
export function CourseContentMock() {
  const sections: [string, string, boolean?][] = [
    ["dash", "Overview"],
    ["video", "Recordings", true],
    ["note", "Notes"],
    ["book", "Books"],
    ["paper", "Past papers"],
    ["test", "Tests"],
    ["chat", "Doubts"],
  ];
  const rows = [
    ["Lecture 14: Enthalpy changes and Hess's law", "1:42:10", "Dec 18"],
    ["Lecture 13: Bond energies, worked examples", "1:28:44", "Dec 16"],
    ["Revision: Born–Haber cycles", "58:02", "Dec 12"],
    ["Lecture 12: Calorimetry practical walkthrough", "1:35:19", "Dec 11"],
  ];
  return (
    <div className="cb flex h-[760px] w-[1180px] overflow-hidden text-[var(--cb-ink)]">
      <aside className="cb-side w-[220px] shrink-0 px-4 py-5">
        <Logo />
        <p className="mt-6 px-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8fa89a]">AS Chemistry</p>
        <ul className="mt-2 space-y-1">
          {sections.map(([i, l, on]) => (
            <li key={l} className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] ${on ? "bg-[#123828] text-[#f5f3ee]" : "text-[#a8bdb2]"}`}>
              <Ico name={i} />
              {l}
            </li>
          ))}
          <li className="ml-9 space-y-1 text-[12px] text-[#8fa89a]">
            <span className="block">Topicals</span>
            <span className="block">Yearlies</span>
          </li>
        </ul>
      </aside>
      <main className="flex-1 bg-[var(--cb-bg)]">
        <TopBar title="Recordings" crumb="My Courses / AS Chemistry" />
        <div className="p-7">
          <div className="flex items-center gap-3">
            <span className="flex-1 rounded-md border border-[var(--cb-line)] bg-[var(--cb-card)] px-4 py-2.5 text-[12px] text-[var(--cb-muted)]">Search recordings…</span>
            <span className="rounded-md border border-[var(--cb-line)] px-4 py-2.5 text-[12px] text-[var(--cb-muted)]">Any date</span>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              ["Chapter 5: Chemical energetics", "14 recordings"],
              ["Chapter 4: States of matter", "11 recordings"],
              ["Chapter 3: Chemical bonding", "16 recordings"],
            ].map(([t, n], i) => (
              <div key={t} className={`cb-card flex items-center gap-3 p-4 ${i === 0 ? "!border-[#0b5d3b]" : ""}`}>
                <span className="grid size-10 place-items-center rounded-md bg-[#0b5d3b]/10 text-[#0b5d3b]">
                  <Ico name="folder" className="size-5" />
                </span>
                <span className="text-[12px] font-semibold leading-tight text-[var(--cb-head)]">
                  {t}
                  <span className="block text-[11px] font-normal text-[var(--cb-muted)]">{n}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--cb-muted)]">Chapter 5: Chemical energetics</p>
          <ul className="mt-3 divide-y divide-[var(--cb-line)] overflow-hidden rounded-lg border border-[var(--cb-line)] bg-[var(--cb-card)]">
            {rows.map(([t, d, a], i) => (
              <li key={t} className="flex items-center gap-4 px-4 py-3.5">
                <span className="relative grid h-14 w-24 place-items-center overflow-hidden rounded bg-[linear-gradient(135deg,#0d2a1f,#0b5d3b)] text-[#e4b83a]">
                  <Ico name="play" className="size-5" />
                  {i === 0 && <span className="absolute bottom-0 left-0 h-1 w-2/3 bg-[#e4b83a]" />}
                </span>
                <span className="flex-1 text-[13px] font-medium text-[var(--cb-head)]">
                  {t}
                  <span className="block text-[11px] font-normal text-[var(--cb-muted)]">Added {a} · {d}</span>
                </span>
                {i === 0 ? (
                  <span className="rounded-full bg-[#0b5d3b] px-3 py-1 text-[11px] text-[#ede8dc]">Resume 1:08:22</span>
                ) : (
                  <span className="rounded-full border border-[var(--cb-line)] px-3 py-1 text-[11px] text-[var(--cb-muted)]">Watch</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

/* ---------- MCQ test ---------- */
export function McqMock() {
  const opts = [
    ["A", "It increases the activation energy of the reaction"],
    ["B", "It provides an alternative route with a lower activation energy"],
    ["C", "It shifts the position of equilibrium to the right"],
    ["D", "It increases the enthalpy change of the reaction"],
  ];
  return (
    <div className="cb flex h-[760px] w-[1180px] flex-col overflow-hidden bg-[var(--cb-bg)] text-[var(--cb-ink)]">
      <div className="cb-side flex items-center gap-6 px-7 py-4">
        <Logo />
        <span className="text-[13px] text-[#d4e8dc]">MCQ Test · Reaction kinetics</span>
        <span className="ml-auto rounded-full border border-[#e4b83a]/40 px-4 py-1.5 font-mono text-[13px] text-[#e4b83a]">18:42 left</span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_280px] gap-6 p-8">
        <div className="cb-card p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--cb-muted)]">Question 7 of 20</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--cb-line)]">
            <span className="block h-full w-[35%] rounded-full bg-[#0b5d3b]" />
          </div>
          <p className="mt-7 text-[22px] font-semibold leading-snug tracking-[-0.01em] text-[var(--cb-head)]">
            Which statement best explains how a catalyst increases the rate of a reaction?
          </p>
          <ul className="mt-7 space-y-3">
            {opts.map(([k, t]) => {
              const on = k === "B";
              return (
                <li key={k} className={`flex items-center gap-4 rounded-lg border px-5 py-4 text-[14px] ${on ? "border-[#0b5d3b] bg-[#0b5d3b]/8 text-[var(--cb-head)]" : "border-[var(--cb-line)]"}`}>
                  <span className={`grid size-8 place-items-center rounded-full text-[12px] font-bold ${on ? "bg-[#0b5d3b] text-[#ede8dc]" : "border border-[var(--cb-line)] text-[var(--cb-muted)]"}`}>{k}</span>
                  {t}
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex justify-between">
            <span className="rounded-full border border-[var(--cb-line)] px-6 py-2.5 text-[13px]">← Previous</span>
            <span className="rounded-full bg-[#0b5d3b] px-6 py-2.5 text-[13px] text-[#ede8dc]">Next question →</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="cb-card p-5">
            <p className="text-[12px] font-semibold text-[var(--cb-head)]">Questions</p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {Array.from({ length: 20 }, (_, i) => (
                <span
                  key={i}
                  className={`grid aspect-square place-items-center rounded-md text-[11px] font-medium ${
                    i < 6 ? "bg-[#0b5d3b] text-[#ede8dc]" : i === 6 ? "border-2 border-[#c99a28] text-[var(--cb-head)]" : "border border-[var(--cb-line)] text-[var(--cb-muted)]"
                  }`}
                >
                  {i + 1}
                </span>
              ))}
            </div>
          </div>
          <div className="cb-card p-5 text-[12px] leading-relaxed text-[var(--cb-muted)]">
            <p className="font-semibold text-[var(--cb-head)]">Marked instantly</p>
            Your score and the correct answers appear the moment you submit. Your teacher sees every result.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Admin: orders and fees ---------- */
export function FeesMock() {
  const nav: [string, string][] = [
    ["dash", "Dashboard"],
    ["book", "Courses"],
    ["cap", "Students"],
    ["users", "Sign-ups"],
    ["card", "Orders"],
    ["chart", "Analytics"],
  ];
  const rows = [
    ["Hamza Ali", "A2 Chemistry · Dec", "PayFast", "Paid", "#1a9a62"],
    ["Zainab Raza", "AS Chemistry · Dec", "Bank transfer", "Receipt to review", "#c99a28"],
    ["Omar Sheikh", "O Level · Dec", "PayFast", "Paid", "#1a9a62"],
    ["Fatima Noor", "IGCSE · Dec", "Bank transfer", "Paid", "#1a9a62"],
    ["Bilal Ahmed", "AS Chemistry · Dec", "-", "Overdue", "#c45c5c"],
  ];
  return (
    <div className="cb flex h-[760px] w-[1180px] overflow-hidden text-[var(--cb-ink)]">
      <Side items={nav} active="Orders" role="Super admin" />
      <main className="flex-1 bg-[var(--cb-bg)]">
        <TopBar title="Orders" crumb="Admin" />
        <div className="space-y-5 p-7">
          <div className="grid grid-cols-3 gap-4">
            {[
              ["Fee collected · Dec", "PKR ••••••", "Tap to reveal"],
              ["Awaiting review", "6", "Bank receipts"],
              ["Overdue", "4", "Reminders sent"],
            ].map(([t, v, s]) => (
              <div key={t} className="cb-card p-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--cb-muted)]">{t}</p>
                <p className="mt-2 text-[26px] font-bold tracking-[-0.03em] text-[var(--cb-head)]">{v}</p>
                <p className="text-[11px] text-[var(--cb-muted)]">{s}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 text-[12px]">
            {["All", "Pending", "Paid", "Rejected"].map((t, i) => (
              <span key={t} className={`rounded-full px-4 py-1.5 ${i === 1 ? "bg-[#0b5d3b] text-[#ede8dc]" : "border border-[var(--cb-line)] text-[var(--cb-muted)]"}`}>{t}</span>
            ))}
          </div>
          <div className="overflow-hidden rounded-lg border border-[var(--cb-line)] bg-[var(--cb-card)]">
            <div className="grid grid-cols-[1.2fr_1.4fr_1fr_1fr_90px] gap-4 border-b border-[var(--cb-line)] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--cb-muted)]">
              <span>Student</span><span>Course</span><span>Method</span><span>Status</span><span />
            </div>
            {rows.map(([n, c, m, s, col]) => (
              <div key={n} className="grid grid-cols-[1.2fr_1.4fr_1fr_1fr_90px] items-center gap-4 border-b border-[var(--cb-line)] px-5 py-3.5 text-[12.5px] last:border-0">
                <span className="font-medium text-[var(--cb-head)]">{n}</span>
                <span className="text-[var(--cb-muted)]">{c}</span>
                <span>{m}</span>
                <span><span className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold" style={{ background: `${col}22`, color: col }}>{s}</span></span>
                <span className="text-right text-[11px] text-[#0b5d3b]">{s === "Receipt to review" ? "Review →" : "View"}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

/* ---------- Live class attendance (from Zoom) ---------- */
export function AttendanceMock() {
  const rows = [
    ["Ayesha Khan", "4:00 pm", "5:31 pm", "Present", "#1a9a62"],
    ["Hamza Ali", "4:02 pm", "5:30 pm", "Present", "#1a9a62"],
    ["Zainab Raza", "4:21 pm", "5:30 pm", "Late", "#c99a28"],
    ["Omar Sheikh", "-", "-", "Absent", "#c45c5c"],
    ["Fatima Noor", "3:58 pm", "5:31 pm", "Present", "#1a9a62"],
  ];
  return (
    <div className="cb h-[490px] w-[760px] overflow-hidden bg-[var(--cb-bg)] p-6 text-[var(--cb-ink)]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--cb-muted)]">Live class · Ended</p>
          <p className="mt-1 text-[18px] font-bold uppercase tracking-[-0.02em] text-[var(--cb-head)]">Organic mechanisms</p>
          <p className="text-[12px] text-[var(--cb-muted)]">AS Chemistry + A2 Chemistry · group class · 1h 31m</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-[#0b5d3b]/10 px-3 py-1.5 text-[11px] font-medium text-[#0b5d3b]">
          <Ico name="check" className="size-3.5" /> Synced from Zoom
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[["Present", "41"], ["Late", "3"], ["Absent", "2"]].map(([k, v]) => (
          <div key={k} className="cb-card px-4 py-3">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--cb-muted)]">{k}</p>
            <p className="text-[24px] font-bold text-[var(--cb-head)]">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--cb-line)] bg-[var(--cb-card)]">
        {rows.map(([n, j, l, s, c]) => (
          <div key={n} className="grid grid-cols-[1.4fr_1fr_1fr_90px] items-center border-b border-[var(--cb-line)] px-4 py-3 text-[12.5px] last:border-0">
            <span className="font-medium text-[var(--cb-head)]">{n}</span>
            <span className="text-[var(--cb-muted)]">Joined {j}</span>
            <span className="text-[var(--cb-muted)]">Left {l}</span>
            <span className="text-right"><span className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold" style={{ background: `${c}22`, color: c }}>{s}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Guardian portal (phone) ---------- */
export function GuardianMock() {
  return (
    <div className="cb h-[780px] w-[380px] overflow-hidden bg-[var(--cb-bg)] text-[var(--cb-ink)]">
      <div className="cb-side px-5 pb-6 pt-10">
        <div className="flex items-center justify-between">
          <Logo />
          <Ico name="bell" className="size-5 text-[#d4e8dc]" />
        </div>
        <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-[#e4b83a]">Parent portal</p>
        <p className="mt-1 text-[20px] font-bold uppercase tracking-[-0.02em] text-[#f5f3ee]">Ayesha Khan</p>
        <p className="text-[12px] text-[#a8bdb2]">AS Level · 2 courses</p>
      </div>
      <div className="space-y-3 p-4">
        {[
          ["AS Chemistry", 94, "#1a9a62"],
          ["A2 Chemistry", 71, "#c99a28"],
        ].map(([c, p, col]) => (
          <div key={c as string} className="cb-card p-4">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-[var(--cb-head)]">{c}</p>
              <p className="text-[18px] font-bold" style={{ color: col as string }}>{p}%</p>
            </div>
            <p className="text-[11px] text-[var(--cb-muted)]">Attendance this term</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--cb-line)]">
              <span className="block h-full rounded-full" style={{ width: `${p}%`, background: col as string }} />
            </div>
          </div>
        ))}
        <div className="cb-card p-4">
          <p className="text-[13px] font-semibold text-[var(--cb-head)]">Fees</p>
          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {["J", "A", "S", "O", "N", "D"].map((m, i) => (
              <span key={i} className="grid aspect-square place-items-center rounded text-[10px] font-semibold" style={{ background: i < 5 ? "#1a9a6222" : "#c99a2833", color: i < 5 ? "#0b5d3b" : "#8a6a14" }}>
                {m}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-[var(--cb-muted)]">December due by the 10th</p>
        </div>
        <div className="cb-card flex items-center gap-3 p-4">
          <Ico name="chat" className="size-5 text-[#0b5d3b]" />
          <span className="text-[12px] leading-tight">
            <span className="font-semibold text-[var(--cb-head)]">Send feedback</span>
            <span className="block text-[11px] text-[var(--cb-muted)]">Goes straight to the academy</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Teacher: MCQ bulk upload ---------- */
export function BulkUploadMock() {
  return (
    <div className="cb h-[560px] w-[760px] overflow-hidden bg-[var(--cb-bg)] p-6 text-[var(--cb-ink)]">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--cb-muted)]">New MCQ test</p>
      <p className="mt-1 text-[18px] font-bold uppercase tracking-[-0.02em] text-[var(--cb-head)]">Bulk add questions</p>
      <div className="mt-5 grid grid-cols-[1fr_1.3fr] gap-4">
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#0b5d3b]/30 bg-[var(--cb-card)] p-6 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-[#0b5d3b]/10 text-[#0b5d3b]">
            <Ico name="upload" className="size-6" />
          </span>
          <p className="mt-3 text-[13px] font-semibold text-[var(--cb-head)]">kinetics-test.docx</p>
          <p className="text-[11px] text-[var(--cb-muted)]">20 questions found</p>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--cb-line)]">
            <span className="block h-full w-full rounded-full bg-[#1a9a62]" />
          </div>
          <p className="mt-4 text-[11px] text-[#0b5d3b] underline">Download the Word template</p>
        </div>
        <div className="space-y-2.5">
          {[
            ["1", "What is the unit of the rate constant for a second-order reaction?", "C"],
            ["2", "Which factor does not affect the rate of a reaction?", "D"],
            ["3", "The Boltzmann distribution shows…", "A"],
            ["4", "A catalyst works by…", "B"],
          ].map(([n, q, a]) => (
            <div key={n} className="cb-card flex items-start gap-3 p-3">
              <span className="font-mono text-[11px] text-[var(--cb-muted)]">{n}.</span>
              <span className="flex-1 text-[12px] leading-snug">{q}</span>
              <span className="rounded bg-[#0b5d3b] px-1.5 py-0.5 text-[10px] font-bold text-[#ede8dc]">{a}</span>
            </div>
          ))}
          <div className="flex justify-end pt-2">
            <span className="rounded-full bg-[#0b5d3b] px-5 py-2 text-[12px] text-[#ede8dc]">Add 20 questions</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A product screen: the UI itself, edged and lifted, with no drawn browser chrome. */
export function BrowserFrame({ children, className = "" }: { children: React.ReactNode; url?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[10px] shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_2px_4px_rgb(0_0_0/0.2),0_40px_80px_-30px_rgb(0_0_0/0.6)] ${className}`}>
      {children}
    </div>
  );
}

/** A phone-sized screen, without a drawn device around it. */
export function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.6rem] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_2px_4px_rgb(0_0_0/0.25),0_40px_80px_-30px_rgb(0_0_0/0.7)] ${className}`}>
      {children}
    </div>
  );
}

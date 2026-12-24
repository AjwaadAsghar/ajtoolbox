"use client";

import { useEffect, useState } from "react";
import { AreaChart, Avatar, Card, type Curriculum, Delta, Kpi, LINE, MUTED, Ring } from "./BrandDashboards";

/**
 * The clickable pages behind the brand preview's sidebar: everything except the three dashboards.
 * Sample data, drawn at the preview's fixed design size and coloured from --brand.
 * Features mirror what the Chembridge LMS does: courses with recordings, notes, past papers, tests and doubts,
 * Zoom live classes with automatic attendance, fees, sign-up approvals and a team of assistants.
 */

export type Go = (page: string) => void;

const FEE = 450; // per course, per month, AED
const aed = (n: number) => `AED ${n.toLocaleString("en-US")}`;

function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-6">
      <div>
        {sub && (
          <p className="text-[12.5px]" style={{ color: MUTED }}>
            {sub}
          </p>
        )}
        <p className="mt-0.5 text-[24px] font-bold tracking-[-0.02em]">{title}</p>
      </div>
      <div className="flex items-center gap-2.5">{children}</div>
    </div>
  );
}

function Tabs<T extends string>({ tabs, value, onChange }: { tabs: readonly T[]; value: T; onChange: (t: T) => void }) {
  return (
    <div className="bp-tabs">
      {tabs.map((t) => (
        <button key={t} type="button" className={t === value ? "is-on" : ""} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}

function Thumb({ i, children, className = "" }: { i: number; children?: React.ReactNode; className?: string }) {
  return (
    <div className={`bp-thumb ${className}`} style={{ "--a": `${(i * 47) % 360}deg` } as React.CSSProperties}>
      {children}
    </div>
  );
}

function PlayIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

const studentCourses = (cur: Curriculum) => [
  { name: cur.courses[0], teacher: "Mr Ahmed", topic: cur.topics[0], progress: 68, next: "Live now", students: 46 },
  { name: cur.courses[1], teacher: "Ms Fatima", topic: cur.topics[1], progress: 54, next: "Today, 7:00 pm", students: 39 },
];

/* ================================================================ student */

export function StudentCourses({ cur }: { cur: Curriculum }) {
  const courses = studentCourses(cur);
  const [open, setOpen] = useState<number | null>(null);
  const [tab, setTab] = useState<"Recordings" | "Notes" | "Past papers" | "Tests" | "Doubts">("Recordings");

  if (open !== null) {
    const c = courses[open];
    const rows: Record<typeof tab, [string, string, string][]> = {
      Recordings: [
        [`${c.topic}, part 2`, "1h 12m", "New"],
        [`${c.topic}, part 1`, "1h 05m", "Watched"],
        ["Revision class: chapter 3", "58m", "Watched"],
        ["Past paper walkthrough, 2024", "1h 20m", "Half watched"],
      ],
      Notes: [
        [`${c.topic}: summary notes`, "PDF, 12 pages", "Added Monday"],
        ["Formula sheet", "PDF, 2 pages", "Pinned"],
        ["Chapter 3: key definitions", "PDF, 6 pages", "Added last week"],
      ],
      "Past papers": [
        ["May/June 2024, Paper 2", "Yearly", "Mark scheme"],
        ["Oct/Nov 2023, Paper 4", "Yearly", "Mark scheme"],
        [`${c.topic}: topical questions`, "Topical", "32 questions"],
      ],
      Tests: [
        ["Chapter 4 test", "Today, 7:00 pm", "Upcoming"],
        ["Chapter 3 MCQs", "17 / 20", "85%"],
        ["Quiz 5", "9 / 10", "90%"],
      ],
      Doubts: [
        [`Why does ${c.topic.toLowerCase()} work like this in question 6?`, "Answered by Mr Ahmed", "Answered"],
        ["Is the 2023 paper in this year's syllabus?", "Answered by TA Bilal", "Answered"],
        ["Can we get one more practice sheet?", "Asked today", "Open"],
      ],
    };
    return (
      <>
        <button type="button" className="bp-back" onClick={() => setOpen(null)}>
          ← My courses
        </button>
        <div className="mt-2 flex items-center gap-4">
          <Thumb i={open + 2} className="!h-16 !w-24" />
          <div className="flex-1">
            <p className="text-[22px] font-bold tracking-[-0.02em]">{c.name}</p>
            <p className="text-[12.5px]" style={{ color: MUTED }}>
              {c.teacher}, {c.students} students, {c.progress}% of the syllabus covered
            </p>
          </div>
          <Ring value={c.progress} size={58} stroke={7}>
            <span className="text-[13px] font-bold">{c.progress}%</span>
          </Ring>
        </div>
        <div className="mt-4">
          <Tabs tabs={["Recordings", "Notes", "Past papers", "Tests", "Doubts"] as const} value={tab} onChange={setTab} />
        </div>
        <Card className="mt-3">
          <ul key={tab} className="bp-swap divide-y divide-[#e6e8f0]">
            {rows[tab].map(([a, b, s], i) => (
              <li key={a} className="flex items-center gap-4 py-3">
                <span className="bp-row-icon">{tab === "Recordings" ? <PlayIcon size={13} /> : i + 1}</span>
                <span className="flex-1 truncate text-[13.5px] font-medium">{a}</span>
                <span className="w-40 text-[12px]" style={{ color: MUTED }}>
                  {b}
                </span>
                <span className={`bp-tag ${s === "Open" || s === "Upcoming" || s === "New" ? "" : "bp-tag--soft"}`}>{s}</span>
              </li>
            ))}
          </ul>
        </Card>
      </>
    );
  }

  return (
    <>
      <PageHead title="My courses" sub={`${cur.year}, 2 courses`} />
      <div className="grid grid-cols-2 gap-4">
        {courses.map((c, i) => (
          <button key={c.name} type="button" className="bp-card bp-hover !p-0 text-left" onClick={() => setOpen(i)}>
            <Thumb i={i + 2} className="!h-32 !rounded-b-none">
              <span className="bp-thumb-label">{c.name}</span>
              {i === 0 && (
                <span className="bp-live-pill">
                  <i /> Live now
                </span>
              )}
            </Thumb>
            <div className="p-4">
              <p className="text-[16px] font-semibold">{c.name}</p>
              <p className="text-[12.5px]" style={{ color: MUTED }}>
                {c.teacher}, now on {c.topic.toLowerCase()}
              </p>
              <div className="mt-3 flex items-center justify-between text-[12px]">
                <span style={{ color: MUTED }}>Syllabus</span>
                <span className="font-semibold">{c.progress}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#eef0f5]">
                <div className="bp-bar-fill h-full rounded-full" style={{ width: `${c.progress}%` }} />
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[11px]" style={{ color: MUTED }}>
                {[
                  ["24", "Recordings"],
                  ["18", "Notes"],
                  ["40", "Past papers"],
                  ["12", "Tests"],
                ].map(([n, l]) => (
                  <span key={l} className="rounded-lg bg-[#f5f6fa] py-2">
                    <span className="block text-[15px] font-bold text-[#0e1a47]">{n}</span>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[12px]" style={{ color: MUTED }}>
        Open a course to see its recordings, notes, past papers, tests and doubts.
      </p>
    </>
  );
}

export function StudentLive({ cur }: { cur: Curriculum }) {
  const [joined, setJoined] = useState<"no" | "joining" | "in">("no");
  function join() {
    if (joined !== "no") return;
    setJoined("joining");
    setTimeout(() => setJoined("in"), 1100);
  }
  return (
    <>
      <PageHead title="Live classes" sub="Classes run on Zoom. Attendance is marked for you." />
      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <div className="bp-stage">
          <div className="flex items-center justify-between">
            <span className="bp-live-pill !static">
              <i /> Live now
            </span>
            <span className="text-[12px] opacity-80">Started 6 minutes ago</span>
          </div>
          <div className="mt-auto">
            <p className="text-[12.5px] opacity-80">{cur.courses[0]} with Mr Ahmed</p>
            <p className="text-[22px] font-bold leading-tight">{cur.topics[0]}</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex -space-x-2">
                {["AR", "ZM", "HN", "YS", "OK"].map((t, i) => (
                  <Avatar key={t} text={t} i={i} size={28} />
                ))}
              </span>
              <span className="text-[12px] opacity-85">38 of 46 students in class</span>
              <button type="button" className="bp-join ml-auto" onClick={join}>
                {joined === "no" ? "Join class" : joined === "joining" ? "Opening Zoom…" : "You're in"}
              </button>
            </div>
          </div>
        </div>
        <Card title="Your attendance">
          {joined === "in" ? (
            <div className="bp-swap rounded-xl bg-[#e3f6ea] p-3 text-[12.5px] text-[#13803f]">
              <p className="font-semibold">Marked present at 6:06 pm</p>
              <p className="mt-0.5 opacity-90">Taken from Zoom. Your parents can see it too.</p>
            </div>
          ) : (
            <p className="rounded-xl bg-[#f5f6fa] p-3 text-[12.5px]" style={{ color: MUTED }}>
              Join and you&apos;re marked present automatically. Join late and it&apos;s marked late.
            </p>
          )}
          <div className="mt-4 flex items-center gap-4">
            <Ring value={94} size={74} stroke={8}>
              <span className="text-[15px] font-bold">94%</span>
            </Ring>
            <div className="text-[12px]" style={{ color: MUTED }}>
              <p>
                <b className="text-[#0e1a47]">31</b> present
              </p>
              <p>
                <b className="text-[#0e1a47]">1</b> late
              </p>
              <p>
                <b className="text-[#0e1a47]">1</b> absent
              </p>
            </div>
          </div>
        </Card>
      </div>
      <Card title="This week" className="mt-4">
        <ul className="divide-y divide-[#e6e8f0]">
          {[
            ["Today", "6:00 pm", cur.courses[0], cur.topics[0], "Live"],
            ["Today", "7:00 pm", cur.courses[1], "Chapter 4 test", "Test"],
            ["Saturday", "4:00 pm", cur.courses[1], cur.topics[1], "Class"],
            ["Sunday", "5:00 pm", cur.courses[0], "Past paper practice", "Class"],
          ].map(([d, t, c, what, tag]) => (
            <li key={d + t} className="flex items-center gap-4 py-2.5 text-[13px]">
              <span className="w-20 font-semibold">{d}</span>
              <span className="w-16" style={{ color: MUTED }}>
                {t}
              </span>
              <span className="flex-1 truncate">
                {c}: {what}
              </span>
              <span className={`bp-tag ${tag === "Live" ? "bp-tag--live" : ""}`}>{tag}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

export function StudentRecordings({ cur }: { cur: Curriculum }) {
  const courses = studentCourses(cur);
  const [course, setCourse] = useState(0);
  const [playing, setPlaying] = useState(0);
  const c = courses[course];
  const recs = [
    [`${c.topic}, part 2`, "1h 12m", 0],
    [`${c.topic}, part 1`, "1h 05m", 100],
    ["Revision class: chapter 3", "58m", 100],
    ["Past paper walkthrough", "1h 20m", 45],
    ["Chapter 3: worked examples", "49m", 100],
    ["Doubt session", "37m", 20],
  ] as const;
  const [state, setState] = useState<"idle" | "playing" | "paused" | "ended">("idle");
  const [speed, setSpeed] = useState(1);
  const [auto, setAuto] = useState(true);
  const [count, setCount] = useState(3);
  const next = recs[playing + 1];
  const watched = recs[playing][2];
  const resume = watched === 100 ? 0 : watched;
  function playNext() {
    setPlaying((p) => Math.min(p + 1, recs.length - 1));
    setState("playing");
  }
  // When a recording ends with autoplay on, count down and start the next one.
  const hasNext = Boolean(next);
  useEffect(() => {
    if (state !== "ended" || !auto || !hasNext) return;
    setCount(3);
    const t = setInterval(() => setCount((n) => n - 1), 1000);
    return () => clearInterval(t);
  }, [state, auto, hasNext, playing]);
  useEffect(() => {
    if (state === "ended" && auto && hasNext && count <= 0) playNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);
  return (
    <>
      <PageHead title="Recordings" sub="Every class is recorded and added here. Click one to play it.">
        <Tabs tabs={courses.map((x) => x.name)} value={c.name} onChange={(n) => (setCourse(courses.findIndex((x) => x.name === n)), setPlaying(0), setState("idle"))} />
      </PageHead>
      <div className="grid grid-cols-[1.45fr_1fr] gap-4">
        <div key={course + "-" + playing} className="bp-swap">
          <Thumb i={playing + course * 3} className="bp-player">
            <button
              type="button"
              className="absolute inset-0 z-[1] grid place-items-center"
              onClick={() => setState(state === "playing" ? "paused" : "playing")}
              aria-label={state === "playing" ? "Pause" : "Play"}
            >
              {state !== "playing" && state !== "ended" && (
                <span className="bp-play">
                  <PlayIcon size={22} />
                </span>
              )}
            </button>
            {state === "ended" && (
              <div className="bp-upnext bp-swap">
                {auto && next ? (
                  <>
                    <p className="text-[11.5px] opacity-80">Up next in {count}</p>
                    <p className="mt-0.5 text-[15px] font-semibold">{next[0]}</p>
                    <div className="mt-3 flex justify-center gap-2">
                      <button type="button" className="bp-join !px-4 !py-1.5 !text-[12px]" onClick={() => playNext()}>
                        Play now
                      </button>
                      <button type="button" className="bp-upnext-ghost" onClick={() => setState("idle")}>
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <button type="button" className="bp-join !px-4 !py-1.5 !text-[12px]" onClick={() => setState("playing")}>
                    Watch again
                  </button>
                )}
              </div>
            )}
            <span className="bp-player-bar">
              <i
                key={playing + state}
                className={state === "playing" || state === "paused" ? "bp-progress" : ""}
                style={
                  {
                    "--from": `${state === "ended" ? 100 : resume}%`,
                    width: state === "ended" ? "100%" : `${resume}%`,
                    animationDuration: `${7 / speed}s`,
                    animationPlayState: state === "paused" ? "paused" : "running",
                  } as React.CSSProperties
                }
                onAnimationEnd={() => setState("ended")}
              />
            </span>
          </Thumb>
          <div className="mt-2.5 flex items-center gap-3">
            <button type="button" className="bp-ctl" onClick={() => setState(state === "playing" ? "paused" : "playing")} aria-label={state === "playing" ? "Pause" : "Play"}>
              {state === "playing" ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                </svg>
              ) : (
                <PlayIcon size={14} />
              )}
            </button>
            <div className="bp-tabs !p-0.5">
              {[1, 1.25, 1.5, 2].map((x) => (
                <button key={x} type="button" className={`!px-2.5 !py-1 !text-[11.5px] ${speed === x ? "is-on" : ""}`} onClick={() => setSpeed(x)}>
                  {x}x
                </button>
              ))}
            </div>
            <button type="button" className="ml-auto flex items-center gap-2 text-[12px]" onClick={() => setAuto((v) => !v)} aria-pressed={auto}>
              <span className={`bp-switch ${auto ? "is-on" : ""}`} />
              Autoplay next
            </button>
          </div>
          <p className="mt-2.5 text-[15px] font-semibold">{recs[playing][0]}</p>
          <p className="text-[12px]" style={{ color: MUTED }}>
            {c.name}, {c.teacher}, {recs[playing][1]}.{" "}
            {resume > 0 && resume < 100 ? "Picks up where you left off." : "Notes for this class are attached."}
          </p>
        </div>
        <ul className="space-y-2">
          {recs.map(([t, d, w], i) => (
            <li key={t}>
              <button type="button" onClick={() => (setPlaying(i), setState("playing"))} className={`bp-rec ${i === playing ? "is-on" : ""}`}>
                <Thumb i={i + course * 3} className="!h-11 !w-16 shrink-0 !rounded-md">
                  <PlayIcon size={12} />
                </Thumb>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block truncate text-[12.5px] font-medium">{t}</span>
                  <span className="mt-1 flex items-center gap-2 text-[11px]" style={{ color: MUTED }}>
                    {d}
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#e6e8f0]">
                      <span className="block h-full rounded-full" style={{ width: `${w}%`, background: "var(--brand)" }} />
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const TESTS = (cur: Curriculum) =>
  [
    ["MCQs", `${cur.courses[0]}: chapter 3`, 17, 20, "2 Mar"],
    ["Quiz", `${cur.courses[1]}: quiz 5`, 9, 10, "28 Feb"],
    ["Assignment", `${cur.courses[0]}: worksheet 4`, 22, 25, "24 Feb"],
    ["MCQs", `${cur.courses[1]}: chapter 2`, 15, 20, "18 Feb"],
    ["Quiz", `${cur.courses[0]}: quiz 4`, 7, 10, "12 Feb"],
    ["Assignment", `${cur.courses[1]}: essay 1`, 16, 20, "5 Feb"],
  ] as const;

export function StudentTests({ cur, parent }: { cur: Curriculum; parent?: boolean }) {
  const [tab, setTab] = useState<"All" | "MCQs" | "Quizzes" | "Assignments">("All");
  const all = TESTS(cur);
  const shown = all.filter(([type]) => tab === "All" || (tab === "MCQs" && type === "MCQs") || (tab === "Quizzes" && type === "Quiz") || (tab === "Assignments" && type === "Assignment"));
  return (
    <>
      <PageHead title={parent ? "Sara's results" : "Tests and marks"} sub="MCQs are marked instantly. Teachers mark the rest.">
        <span className="bp-chip">
          <i className="bp-chip-dot !bg-[var(--brand)] !shadow-none" /> 1 test today, 7:00 pm
        </span>
      </PageHead>
      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <Card title="Marks over the term" aside={<Delta>+9 since January</Delta>}>
          <AreaChart data={[70, 75, 72, 80, 78, 85, 84, 88]} labels={["Jan", "", "", "Feb", "", "", "Mar", ""]} w={460} h={150} min={50} max={100} />
        </Card>
        <div className="grid grid-rows-2 gap-4">
          <Kpi label="Average mark" value="84%" note="Class average 72%" delta="+6" spark={[72, 74, 78, 80, 82, 84]} />
          <Kpi label="Tests taken" value="12" note="None missed this term" />
        </div>
      </div>
      <div className="mt-4">
        <Tabs tabs={["All", "MCQs", "Quizzes", "Assignments"] as const} value={tab} onChange={setTab} />
      </div>
      <Card className="mt-3">
        <ul key={tab} className="bp-swap divide-y divide-[#e6e8f0]">
          {shown.slice(0, 4).map(([type, name, got, of, date]) => {
            const pct = Math.round((got / of) * 100);
            return (
              <li key={name} className="flex items-center gap-4 py-2.5 text-[13px]">
                <span className="bp-tag bp-tag--soft w-24 text-center">{type}</span>
                <span className="flex-1 truncate font-medium">{name}</span>
                <span className="w-14 text-[12px]" style={{ color: MUTED }}>
                  {date}
                </span>
                <span className="h-1.5 w-28 overflow-hidden rounded-full bg-[#eef0f5]">
                  <span className="bp-bar-fill block h-full rounded-full" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-16 text-right font-semibold">
                  {got}/{of}
                </span>
              </li>
            );
          })}
        </ul>
      </Card>
    </>
  );
}

export function StudentFees({ cur, parent }: { cur: Curriculum; parent?: boolean }) {
  const [paidApril, setPaidApril] = useState(false);
  const monthly = FEE * 2;
  const months = [
    ["January", "Paid", "8 Jan", "Card"],
    ["February", "Paid", "6 Feb", "Card"],
    ["March", "Paid", "9 Mar", "Bank transfer"],
    ["April", paidApril ? "Paid" : "Due", paidApril ? "Today" : "Due 10 Apr", paidApril ? "Card" : ""],
    ["May", "Upcoming", "Due 10 May", ""],
    ["June", "Upcoming", "Due 10 Jun", ""],
  ];
  const paid = months.filter((m) => m[1] === "Paid").length;
  return (
    <>
      <PageHead title="Fees" sub={parent ? "Sara Khan, January to June" : "January to June"} />
      <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-4">
        <Kpi label="Paid so far" value={aed(paid * monthly)} note={`${paid} of 6 months`} />
        <Kpi label="Remaining this term" value={aed((6 - paid) * monthly)} note={`${6 - paid} months to go`} />
        <div className="bp-card flex items-center gap-4 !py-3.5">
          <Ring value={Math.round((paid / 6) * 100)} size={70} stroke={8}>
            <span className="text-[14px] font-bold">
              {paid}/6
            </span>
          </Ring>
          <div>
            <p className="text-[12.5px]" style={{ color: MUTED }}>
              {paidApril ? "Next payment" : "April fees"}
            </p>
            <p className="text-[15px] font-semibold">{paidApril ? "May, due on the 10th" : `${aed(monthly)}, due 10 Apr`}</p>
            {!paidApril && (
              <button type="button" className="bp-btn mt-2" onClick={() => setPaidApril(true)}>
                Pay {aed(monthly)}
              </button>
            )}
            {paidApril && <p className="bp-swap mt-1 text-[12px] font-semibold text-[#13803f]">April paid. Your receipt is ready.</p>}
          </div>
        </div>
      </div>
      <Card className="mt-4" title="Monthly fees" aside={<span className="text-[12px]" style={{ color: MUTED }}>{cur.courses[0]} and {cur.courses[1]}, {aed(FEE)} each</span>}>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-left text-[11.5px]" style={{ color: MUTED }}>
              <th className="pb-2 font-medium">Month</th>
              <th className="pb-2 font-medium">Amount</th>
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 font-medium">Paid by</th>
              <th className="pb-2 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {months.map(([m, s, d, how]) => (
              <tr key={m} className="border-t" style={{ borderColor: LINE }}>
                <td className="py-2.5 font-medium">{m}</td>
                <td className="py-2.5">{aed(monthly)}</td>
                <td className="py-2.5" style={{ color: MUTED }}>
                  {d}
                </td>
                <td className="py-2.5" style={{ color: MUTED }}>
                  {how || "–"}
                </td>
                <td className="py-2.5 text-right">
                  <span className={`bp-status bp-status--${s.toLowerCase()}`}>{s === "Paid" ? "Paid, receipt" : s}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

/* ================================================================ parent */

export function ParentAttendance({ cur }: { cur: Curriculum }) {
  const courses = studentCourses(cur);
  const [course, setCourse] = useState(0);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const state = (d: number) => {
    const wd = (d + 5) % 7; // 1 March is a Sunday-ish start; weekends have no class
    if (wd === 5 || wd === 6) return 0;
    if (d > 12) return 4; // future
    if (d === (course ? 4 : 9)) return 3;
    if (d === (course ? 10 : 3)) return 2;
    return 1;
  };
  return (
    <>
      <PageHead title="Attendance" sub="Taken from Zoom for every class. Nobody marks it by hand.">
        <Tabs tabs={courses.map((c) => c.name)} value={courses[course].name} onChange={(n) => setCourse(courses.findIndex((c) => c.name === n))} />
      </PageHead>
      <div className="grid grid-cols-[1.35fr_1fr] gap-4">
        <Card title="March" aside={<span className="text-[12px] font-semibold">{course ? "88%" : "94%"} this term</span>}>
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]" style={{ color: MUTED }}>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d}>{d}</span>
            ))}
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            {days.map((d) => (
              <span key={course + "-" + d} className={`bp-day bp-day--${state(d)}`} style={{ "--d": d } as React.CSSProperties}>
                {d}
              </span>
            ))}
          </div>
        </Card>
        <Card title="Recent classes">
          <ul className="space-y-2 text-[12.5px]">
            {[
              ["Thu 12 Mar", "Joined 6:01 pm, stayed 58 min", "Present"],
              ["Tue 10 Mar", course ? "Joined 6:14 pm" : "Joined 5:59 pm, stayed 61 min", course ? "Late" : "Present"],
              ["Mon 9 Mar", course ? "Joined 6:00 pm" : "Did not join", course ? "Present" : "Absent"],
              ["Thu 5 Mar", "Joined 6:02 pm, stayed 60 min", "Present"],
            ].map(([d, note, s]) => (
              <li key={d} className="flex items-center gap-3 rounded-lg bg-[#f7f8fb] px-3 py-2">
                <span className="w-20 font-semibold">{d}</span>
                <span className="flex-1 truncate" style={{ color: MUTED }}>
                  {note}
                </span>
                <span className={`bp-status bp-status--${s.toLowerCase()}`}>{s}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

export function ParentMessages({ cur }: { cur: Curriculum }) {
  const [sent, setSent] = useState<string[]>([]);
  const [draft, setDraft] = useState("Thank you. We'll make sure she does them this week.");
  return (
    <>
      <PageHead title="Messages" sub="Talk to Sara's teachers here, not in a group chat." />
      <div className="grid grid-cols-[0.8fr_1.6fr] gap-4">
        <Card className="!p-2">
          {[
            ["MA", "Mr Ahmed", cur.courses[0], true],
            ["FS", "Ms Fatima", cur.courses[1], false],
            ["AJ", "Front desk", "Fees and timings", false],
          ].map(([i, n, s, on], k) => (
            <div key={n as string} className={`flex items-center gap-3 rounded-lg p-2.5 ${on ? "bg-[#f3f4f8]" : ""}`}>
              <Avatar text={i as string} i={k} size={32} />
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold">{n}</span>
                <span className="block truncate text-[11.5px]" style={{ color: MUTED }}>
                  {s}
                </span>
              </span>
            </div>
          ))}
        </Card>
        <Card className="flex min-h-[380px] flex-col !p-0">
          <div className="border-b px-4 py-3 text-[13px] font-semibold" style={{ borderColor: LINE }}>
            Mr Ahmed, {cur.courses[0]}
          </div>
          <div className="flex flex-1 flex-col gap-2.5 p-4 text-[12.5px]">
            <p className="bp-msg">Sara did really well on {cur.topics[0].toLowerCase()} this week. 17 out of 20 on the chapter test.</p>
            <p className="bp-msg">Two more past papers before the mock and she&apos;s ready. I&apos;ve added them under Past papers.</p>
            {sent.map((m, i) => (
              <p key={i} className="bp-msg bp-msg--me bp-swap">
                {m}
              </p>
            ))}
          </div>
          <form
            className="flex gap-2 border-t p-3"
            style={{ borderColor: LINE }}
            onSubmit={(e) => {
              e.preventDefault();
              if (draft.trim()) setSent((s) => [...s, draft.trim()]);
              setDraft("");
            }}
          >
            <input value={draft} onChange={(e) => setDraft(e.target.value)} className="bp-field flex-1" placeholder="Write a message" aria-label="Message" />
            <button type="submit" className="bp-btn">
              Send
            </button>
          </form>
        </Card>
      </div>
    </>
  );
}

/* ================================================================ teacher */

const teacherCourses = (cur: Curriculum) => [
  { name: `${cur.courses[0]}, batch A`, students: 46, status: "Live", fee: FEE, recordings: 24, tests: 12 },
  { name: `${cur.courses[0]}, batch B`, students: 39, status: "Live", fee: FEE, recordings: 22, tests: 11 },
  { name: `${cur.courses[0]} past paper course`, students: 31, status: "Live", fee: 600, recordings: 15, tests: 20 },
  { name: `${cur.courses[0]}, summer batch`, students: 12, status: "Enrolling", fee: FEE, recordings: 0, tests: 0 },
];

export function TeacherCourses({ cur }: { cur: Curriculum }) {
  const courses = teacherCourses(cur);
  return (
    <>
      <PageHead title="Courses" sub="4 courses, 128 students">
        <span className="bp-btn">New course</span>
      </PageHead>
      <div className="grid grid-cols-[1.6fr_1fr] gap-4">
        <div className="grid grid-cols-2 gap-3">
          {courses.map((c, i) => (
            <div key={c.name} className="bp-card !p-0">
              <Thumb i={i + 2} className="!h-20 !rounded-b-none">
                <span className={`bp-status ${c.status === "Live" ? "bp-status--paid" : "bp-status--due"} absolute right-2 top-2`}>{c.status}</span>
              </Thumb>
              <div className="p-3">
                <p className="truncate text-[13.5px] font-semibold">{c.name}</p>
                <p className="mt-0.5 text-[11.5px]" style={{ color: MUTED }}>
                  {c.students} students, {aed(c.fee)} a month
                </p>
                <div className="mt-2 flex gap-1.5 text-[10.5px]">
                  {["Live classes", `${c.recordings} recordings`, `${c.tests} tests`].map((t) => (
                    <span key={t} className="bp-tag bp-tag--soft !px-2 !py-0.5 !text-[10.5px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <Card title="Students per course">
          <ul className="space-y-3.5">
            {courses.map((c, i) => (
              <li key={c.name}>
                <div className="flex justify-between text-[12px]">
                  <span className="truncate pr-2">{((n) => n.charAt(0).toUpperCase() + n.slice(1))(c.name.replace(cur.courses[0], "").replace(/^,?\s*/, ""))}</span>
                  <span className="font-semibold">{c.students}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#eef0f5]">
                  <div className="bp-bar-fill h-full rounded-full" style={{ width: `${(c.students / 46) * 100}%`, animationDelay: `${0.1 + i * 0.08}s` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11.5px] leading-snug" style={{ color: MUTED }}>
            Each course has its own live classes, recordings, notes, books, past papers, tests and doubts.
          </p>
        </Card>
      </div>
    </>
  );
}

export function TeacherLive({ cur }: { cur: Curriculum }) {
  const [started, setStarted] = useState(false);
  const sheet = [
    ["Ayesha R.", "5:58 pm", "60 min", "Present"],
    ["Zain M.", "6:00 pm", "59 min", "Present"],
    ["Sara K.", "6:01 pm", "58 min", "Present"],
    ["Hamza N.", "6:12 pm", "47 min", "Late"],
    ["Omar K.", "–", "–", "Absent"],
  ];
  return (
    <>
      <PageHead title="Live classes" sub="Zoom meetings are created for you. Attendance comes back on its own." />
      <div className="grid grid-cols-[1fr_1.3fr] gap-4">
        <div className="space-y-3">
          <div className="bp-stage !min-h-[170px]">
            <p className="text-[12px] opacity-80">Next class, 6:00 pm</p>
            <p className="text-[19px] font-bold leading-tight">{cur.courses[0]}, batch A: past paper practice</p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-[12px] opacity-85">46 students, Zoom ready</span>
              <button type="button" className="bp-join" onClick={() => setStarted(true)}>
                {started ? "Class is live" : "Start class"}
              </button>
            </div>
          </div>
          {started && (
            <p className="bp-swap rounded-xl bg-[#e3f6ea] px-3 py-2.5 text-[12px] text-[#13803f]">
              Students got a live banner in the LMS and joined with one tap.
            </p>
          )}
          <Card title="Coming up">
            <ul className="space-y-2 text-[12.5px]">
              {[
                ["8:00 pm", `${cur.courses[0]}, batch B`],
                ["Sat 4:00 pm", `${cur.courses[0]} past paper course`],
                ["Sun 5:00 pm", `${cur.courses[0]}, batch A`],
              ].map(([t, c]) => (
                <li key={t} className="flex gap-3">
                  <span className="w-20 font-semibold">{t}</span>
                  <span className="truncate" style={{ color: MUTED }}>
                    {c}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Card title="Attendance sheet, 4:00 pm class" aside={<span className="text-[12px]" style={{ color: MUTED }}>From Zoom</span>}>
          <div className="mb-3 grid grid-cols-3 gap-2 text-center">
            {[
              ["41", "Present"],
              ["3", "Late"],
              ["2", "Absent"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-lg bg-[#f5f6fa] py-2">
                <p className="bp-kpi !text-[22px]">{n}</p>
                <p className="text-[11px]" style={{ color: MUTED }}>
                  {l}
                </p>
              </div>
            ))}
          </div>
          <table className="w-full text-[12.5px]">
            <thead>
              <tr className="text-left text-[11px]" style={{ color: MUTED }}>
                <th className="pb-1.5 font-medium">Student</th>
                <th className="pb-1.5 font-medium">Joined</th>
                <th className="pb-1.5 font-medium">Stayed</th>
                <th className="pb-1.5 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {sheet.map(([n, j, s, st]) => (
                <tr key={n} className="border-t" style={{ borderColor: LINE }}>
                  <td className="py-2 font-medium">{n}</td>
                  <td className="py-2" style={{ color: MUTED }}>
                    {j}
                  </td>
                  <td className="py-2" style={{ color: MUTED }}>
                    {s}
                  </td>
                  <td className="py-2 text-right">
                    <span className={`bp-status bp-status--${st.toLowerCase()}`}>{st}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </>
  );
}

export function TeacherStudents({ cur }: { cur: Curriculum }) {
  const [filter, setFilter] = useState<"All" | "Fee due" | "Low attendance">("All");
  const rows = [
    ["Ayesha Rahman", "Batch A", 98, 96, "Paid"],
    ["Zain Malik", "Batch A", 95, 93, "Paid"],
    ["Sara Khan", "Batch A", 94, 91, "Paid"],
    ["Hamza Naveed", "Batch B", 81, 88, "Due"],
    ["Omar Khalid", "Batch B", 68, 64, "Due"],
    ["Yusuf Saleem", "Past papers", 72, 79, "Paid"],
  ] as const;
  const shown = rows.filter((r) => filter === "All" || (filter === "Fee due" && r[4] === "Due") || (filter === "Low attendance" && r[2] < 80));
  return (
    <>
      <PageHead title="Students" sub={`128 students in ${cur.courses[0]}`}>
        <span className="bp-field w-48 text-[12px]" style={{ color: MUTED }}>
          Search students
        </span>
      </PageHead>
      <div className="mb-3 grid grid-cols-4 gap-3">
        <Kpi label="Students" value="128" note="+6 this month" spark={[104, 109, 112, 118, 121, 128]} />
        <Kpi label="Average attendance" value="89%" note="All courses" />
        <Kpi label="Average mark" value="74%" note="Up from 69%" delta="+5" />
        <Kpi label="Fees due" value="9" note="Reminders sent" />
      </div>
      <Tabs tabs={["All", "Fee due", "Low attendance"] as const} value={filter} onChange={setFilter} />
      <Card className="mt-3">
        <table className="w-full text-[12.5px]">
          <thead>
            <tr className="text-left text-[11px]" style={{ color: MUTED }}>
              <th className="pb-2 font-medium">Student</th>
              <th className="pb-2 font-medium">Course</th>
              <th className="pb-2 font-medium">Attendance</th>
              <th className="pb-2 font-medium">Average mark</th>
              <th className="pb-2 text-right font-medium">Fees</th>
            </tr>
          </thead>
          <tbody key={filter} className="bp-swap">
            {shown.map(([n, c, a, m, f], i) => (
              <tr key={n} className="border-t" style={{ borderColor: LINE }}>
                <td className="py-2">
                  <span className="flex items-center gap-2.5 font-medium">
                    <Avatar text={n.split(" ").map((p) => p[0]).join("")} i={i} size={24} />
                    {n}
                  </span>
                </td>
                <td className="py-2" style={{ color: MUTED }}>
                  {c}
                </td>
                <td className="py-2">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-[#eef0f5]">
                      <span className="block h-full rounded-full" style={{ width: `${a}%`, background: a < 80 ? "#e8806d" : "var(--brand)" }} />
                    </span>
                    {a}%
                  </span>
                </td>
                <td className="py-2">{m}%</td>
                <td className="py-2 text-right">
                  <span className={`bp-status bp-status--${f.toLowerCase()}`}>{f}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

export function TeacherSignups({ cur }: { cur: Curriculum }) {
  const [pending, setPending] = useState([
    ["Maryam Iqbal", cur.courses[0] + ", batch A", "Today, 2:14 pm", "Mother: Hina Iqbal"],
    ["Ali Raza", cur.courses[0] + " past paper course", "Today, 11:40 am", "Father: Imran Raza"],
    ["Noor Fatima", cur.courses[0] + ", batch B", "Yesterday", "Mother: Sana Tariq"],
    ["Daniyal Shah", cur.courses[0] + ", summer batch", "Yesterday", "Father: Kamran Shah"],
  ]);
  const [approved, setApproved] = useState(0);
  return (
    <>
      <PageHead title="Sign-ups" sub="Students sign up on your site. You approve who gets in." />
      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <Card title="New sign-ups per week" aside={<Delta>+38% this month</Delta>}>
          <svg width="460" height="150" className="block">
            {[5, 7, 6, 9, 8, 12, 11, 15].map((v, i) => {
              const h = (v / 15) * 112;
              return (
                <g key={i}>
                  <rect x={14 + i * 56} y={126 - h} width="34" height={h} rx="6" fill={i === 7 ? "var(--brand)" : "color-mix(in srgb, var(--brand) 26%, #fff)"} className="bp-grow" style={{ "--d": i } as React.CSSProperties} />
                  <text x={31 + i * 56} y={120 - h} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0e1a47" className="bp-pop">
                    {v}
                  </text>
                  <text x={31 + i * 56} y="144" textAnchor="middle" fontSize="10.5" fill={MUTED}>
                    {i === 7 ? "This wk" : `W${i + 1}`}
                  </text>
                </g>
              );
            })}
          </svg>
        </Card>
        <div className="grid grid-rows-2 gap-4">
          <Kpi label="Waiting for you" value={String(pending.length)} note="Sign-ups to approve" />
          <Kpi label="Approved today" value={String(approved + 3)} note="They can log in now" spark={[1, 2, 2, 3, 3 + approved / 2, 3 + approved]} />
        </div>
      </div>
      <Card title="Waiting for approval" className="mt-4">
        {pending.length === 0 ? (
          <p className="bp-swap py-4 text-center text-[13px]" style={{ color: MUTED }}>
            All caught up. New sign-ups will show here.
          </p>
        ) : (
          <ul className="divide-y divide-[#e6e8f0]">
            {pending.map(([n, c, when, parent], i) => (
              <li key={n} className="bp-swap flex items-center gap-3 py-2.5 text-[12.5px]">
                <Avatar text={n.split(" ").map((p) => p[0]).join("")} i={i} size={30} />
                <span className="w-36">
                  <span className="block font-semibold">{n}</span>
                  <span className="text-[11px]" style={{ color: MUTED }}>
                    {parent}
                  </span>
                </span>
                <span className="flex-1 truncate" style={{ color: MUTED }}>
                  {c}
                </span>
                <span className="w-28 text-[11.5px]" style={{ color: MUTED }}>
                  {when}
                </span>
                <button type="button" className="bp-ghost" onClick={() => setPending((p) => p.filter((x) => x[0] !== n))}>
                  Decline
                </button>
                <button
                  type="button"
                  className="bp-btn"
                  onClick={() => {
                    setPending((p) => p.filter((x) => x[0] !== n));
                    setApproved((a) => a + 1);
                  }}
                >
                  Approve
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

export function TeacherFees({ cur }: { cur: Curriculum }) {
  const [checked, setChecked] = useState<string[]>([]);
  const orders = [
    ["Sara Khan", "Card", aed(900), "Today", "Paid"],
    ["Zain Malik", "Bank transfer", aed(450), "Today", "Check receipt"],
    ["Ayesha Rahman", "Card", aed(1050), "Yesterday", "Paid"],
    ["Yusuf Saleem", "Bank transfer", aed(600), "Yesterday", "Check receipt"],
    ["Hamza Naveed", "Card", aed(450), "2 days ago", "Paid"],
  ];
  return (
    <>
      <PageHead title="Orders" sub={`Fee payments for March, all ${cur.courses[0]} courses`}>
        <span className="text-[12px]" style={{ color: MUTED }}>
          Coupons and discounts built in
        </span>
      </PageHead>
      <div className="grid grid-cols-[1.5fr_1fr] gap-4">
        <Card title="Fees collected" aside={<Delta>+12% vs February</Delta>}>
          <AreaChart data={[31, 34, 33, 38, 41, 44, 47, 52]} labels={["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"]} w={460} h={150} min={25} max={55} unit="k" />
        </Card>
        <div className="grid grid-rows-2 gap-4">
          <Kpi label="Collected in March" value={aed(52400)} note="119 of 128 students" />
          <Kpi label="Still due" value={aed(4050)} note="9 students, reminders sent" />
        </div>
      </div>
      <Card title="Latest payments" className="mt-4">
        <ul className="divide-y divide-[#e6e8f0]">
          {orders.map(([n, how, amt, when, s]) => {
            const ok = s === "Paid" || checked.includes(n);
            return (
              <li key={n} className="flex items-center gap-4 py-2 text-[12.5px]">
                <span className="w-36 font-medium">{n}</span>
                <span className="w-28" style={{ color: MUTED }}>
                  {how}
                </span>
                <span className="w-24 font-semibold">{amt}</span>
                <span className="flex-1" style={{ color: MUTED }}>
                  {when}
                </span>
                {ok ? (
                  <span className="bp-status bp-status--paid">{s === "Paid" ? "Paid" : "Approved"}</span>
                ) : (
                  <button type="button" className="bp-btn !px-3 !py-1 !text-[11.5px]" onClick={() => setChecked((c) => [...c, n])}>
                    Approve receipt
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </>
  );
}

export function TeacherTeam({ cur }: { cur: Curriculum }) {
  const team = [
    ["BA", "Bilal Ahmed", "Teacher's Assistant", "Answers doubts, marks assignments", ["Batch A", "Batch B"]],
    ["HZ", "Hira Zafar", "Teacher's Assistant", "Uploads notes and recordings", ["Past paper course"]],
    ["KS", "Kashif Siddiqui", "Admin Assistant", "Sign-ups, fees and receipts", ["All courses"]],
  ] as const;
  return (
    <>
      <PageHead title="Manage users" sub="Give your assistants their own logins. They only see what you allow.">
        <span className="bp-btn">Invite someone</span>
      </PageHead>
      <div className="grid grid-cols-3 gap-4">
        {team.map(([i, n, role, job, courses], k) => (
          <div key={n} className="bp-card">
            <div className="flex items-center gap-3">
              <Avatar text={i} i={k} size={40} />
              <span>
                <span className="block text-[14px] font-semibold">{n}</span>
                <span className="bp-tag !text-[11px]">{role}</span>
              </span>
            </div>
            <p className="mt-3 text-[12.5px]" style={{ color: MUTED }}>
              {job}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {courses.map((c) => (
                <span key={c} className="bp-tag bp-tag--soft !text-[11px]">
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Card title="Who can do what" className="mt-4">
        <table className="w-full text-[12.5px]">
          <thead>
            <tr className="text-left text-[11px]" style={{ color: MUTED }}>
              <th className="pb-2 font-medium" />
              {["Teacher", "Teacher's Assistant", "Admin Assistant"].map((r) => (
                <th key={r} className="pb-2 text-center font-medium">
                  {r}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ["Run live classes", 1, 0, 0],
              ["Upload recordings and notes", 1, 1, 0],
              ["Answer doubts and mark tests", 1, 1, 0],
              ["Approve sign-ups", 1, 0, 1],
              ["See fees and approve receipts", 1, 0, 1],
            ].map(([what, ...can]) => (
              <tr key={what as string} className="border-t" style={{ borderColor: LINE }}>
                <td className="py-2">{what}</td>
                {can.map((c, j) => (
                  <td key={j} className="py-2 text-center">
                    {c ? <span className="bp-yes">✓</span> : <span style={{ color: "#c3c8d8" }}>–</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-[11.5px]" style={{ color: MUTED }}>
          Teaching {cur.courses[0]} with a team of three.
        </p>
      </Card>
    </>
  );
}

export function TeacherDoubts({ cur }: { cur: Curriculum }) {
  const [doubts, setDoubts] = useState([
    { who: "Sara K.", course: "Batch A", q: `In question 6, why does ${cur.topics[0].toLowerCase()} change the answer?`, when: "20 min ago", done: false },
    { who: "Hamza N.", course: "Batch B", q: "Is the 2023 Paper 4 still in this year's syllabus?", when: "2 hours ago", done: false },
    { who: "Ayesha R.", course: "Past papers", q: "Can you explain mark scheme point 3b again?", when: "Yesterday", done: false },
    { who: "Zain M.", course: "Batch A", q: "Will the recording of today's class be up tonight?", when: "Yesterday", done: true },
  ]);
  const [open, setOpen] = useState(0);
  const [reply, setReply] = useState("Good question. Look at the second step: the direction changes, so the sign flips. I'll go over it in Saturday's class too.");
  const d = doubts[open];
  return (
    <>
      <PageHead title="Doubts" sub="Students ask after class. You or your assistant answer.">
        <span className="bp-chip">{doubts.filter((x) => !x.done).length} open</span>
      </PageHead>
      <div className="grid grid-cols-[1fr_1.3fr] gap-4">
        <ul className="space-y-2">
          {doubts.map((x, i) => (
            <li key={x.q}>
              <button type="button" onClick={() => setOpen(i)} className={`bp-rec !items-start ${i === open ? "is-on" : ""}`}>
                <Avatar text={x.who.split(" ").map((p) => p[0]).join("")} i={i} size={28} />
                <span className="min-w-0 flex-1 text-left">
                  <span className="flex items-center justify-between text-[12px]">
                    <b>{x.who}</b>
                    <span className={`bp-status ${x.done ? "bp-status--paid" : "bp-status--due"}`}>{x.done ? "Answered" : "Open"}</span>
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug" style={{ color: MUTED }}>
                    {x.q}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Card key={open} className="bp-swap flex flex-col">
          <p className="text-[11.5px]" style={{ color: MUTED }}>
            {d.who}, {d.course}, {d.when}
          </p>
          <p className="mt-1 text-[15px] font-semibold leading-snug">{d.q}</p>
          {d.done ? (
            <p className="bp-msg bp-msg--me mt-4">Answered. The student got a notification.</p>
          ) : (
            <form
              className="mt-4 flex flex-1 flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setDoubts((all) => all.map((x, i) => (i === open ? { ...x, done: true } : x)));
              }}
            >
              <textarea value={reply} onChange={(e) => setReply(e.target.value)} className="bp-field min-h-[110px] resize-none leading-snug" aria-label="Your answer" />
              <div className="flex items-center justify-between">
                <span className="text-[11.5px]" style={{ color: MUTED }}>
                  The student is notified when you answer
                </span>
                <button type="submit" className="bp-btn">
                  Send answer
                </button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </>
  );
}

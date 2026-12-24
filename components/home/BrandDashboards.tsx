"use client";

import { useId, useState } from "react";

/**
 * The three sample dashboards inside the brand preview: student, parent and teacher.
 * Everything is drawn at a fixed 1120x700 design size (see Scaled) and coloured from --brand,
 * so the charts recolour with the academy's colour. Data is sample data.
 */

export type Curriculum = { label: string; year: string; courses: readonly string[]; topics: readonly string[] };

export const INK = "#0e1a47";
export const MUTED = "#6b7290";
export const LINE = "#e6e8f0";

/* ---------------------------------------------------------------- chart primitives */

type Pt = [number, number];

/** A smooth curve through the points (Catmull-Rom turned into cubic Béziers). */
function smooth(pts: Pt[]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function AreaChart({
  data,
  compare,
  labels,
  w,
  h,
  min,
  max,
  unit = "%",
}: {
  data: number[];
  compare?: number[];
  labels: string[];
  w: number;
  h: number;
  min: number;
  max: number;
  unit?: string;
}) {
  const id = useId().replace(/:/g, "");
  const pad = { l: 30, r: 12, t: 14, b: 24 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const x = (i: number) => pad.l + (i * iw) / (data.length - 1);
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih;
  const pts = data.map((v, i) => [x(i), y(v)] as Pt);
  const line = smooth(pts);
  const area = `${line} L${x(data.length - 1)},${pad.t + ih} L${pad.l},${pad.t + ih} Z`;
  const ticks = [0, 1, 2, 3].map((k) => min + ((max - min) * k) / 3);
  const last = pts.at(-1)!;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block overflow-visible">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--brand)", stopOpacity: 0.32 }} />
          <stop offset="100%" style={{ stopColor: "var(--brand)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke={LINE} strokeDasharray="3 4" />
          <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="10.5" fill={MUTED}>
            {Math.round(t)}
            {unit}
          </text>
        </g>
      ))}
      {labels.map((l, i) => (
        <text key={l + i} x={x(i)} y={h - 6} textAnchor="middle" fontSize="10.5" fill={MUTED}>
          {l}
        </text>
      ))}
      {compare && <path d={smooth(compare.map((v, i) => [x(i), y(v)] as Pt))} fill="none" stroke="#b9bfd3" strokeWidth="2" strokeDasharray="5 5" className="bp-fade" />}
      <path d={area} fill={`url(#g${id})`} className="bp-area" />
      <path d={line} fill="none" stroke="var(--brand)" strokeWidth="2.75" strokeLinecap="round" pathLength={1} className="bp-draw" />
      <g className="bp-pop">
        <circle cx={last[0]} cy={last[1]} r="9" style={{ fill: "var(--brand)", opacity: 0.18 }} />
        <circle cx={last[0]} cy={last[1]} r="4.5" fill="#fff" stroke="var(--brand)" strokeWidth="2.5" />
        <rect x={last[0] - 50} y={last[1] - 34} width="42" height="22" rx="6" fill={INK} />
        <text x={last[0] - 29} y={last[1] - 19} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">
          {data.at(-1)}
          {unit}
        </text>
      </g>
    </svg>
  );
}

export function Sparkline({ data, w = 96, h = 30 }: { data: number[]; w?: number; h?: number }) {
  const lo = Math.min(...data);
  const hi = Math.max(...data);
  const pts = data.map((v, i) => [(i * w) / (data.length - 1), h - 3 - ((v - lo) / (hi - lo || 1)) * (h - 6)] as Pt);
  return (
    <svg width={w} height={h} className="block overflow-visible">
      <path d={smooth(pts)} fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" pathLength={1} className="bp-draw" />
      <circle cx={pts.at(-1)![0]} cy={pts.at(-1)![1]} r="3" fill="var(--brand)" className="bp-pop" />
    </svg>
  );
}

export function Ring({ value, size = 112, stroke = 11, children }: { value: number; size?: number; stroke?: number; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef0f5" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--brand)" strokeWidth={stroke} strokeLinecap="round" pathLength={100} strokeDasharray={`${value} 100`} className="bp-ring" />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

export function Delta({ children, down }: { children: React.ReactNode; down?: boolean }) {
  return <span className={`bp-delta ${down ? "bp-delta--down" : ""}`}>{children}</span>;
}

export function Card({ title, aside, className = "", children }: { title?: string; aside?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={`bp-card ${className}`}>
      {title && (
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-[14px] font-semibold">{title}</p>
          {aside}
        </div>
      )}
      {children}
    </div>
  );
}

export function Kpi({ label, value, note, spark, delta }: { label: string; value: string; note: string; spark?: number[]; delta?: string }) {
  return (
    <div className="bp-card !py-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[12.5px]" style={{ color: MUTED }}>
          {label}
        </p>
        {delta && <Delta>{delta}</Delta>}
      </div>
      <div className="mt-1.5 flex items-end justify-between gap-2">
        <p className="bp-kpi">{value}</p>
        {spark && <Sparkline data={spark} w={82} h={28} />}
      </div>
      <p className="mt-0.5 text-[11.5px]" style={{ color: MUTED }}>
        {note}
      </p>
    </div>
  );
}

export function Header({ date, title, children }: { date: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <p className="text-[12.5px]" style={{ color: MUTED }}>
          {date}
        </p>
        <p className="mt-0.5 text-[25px] font-bold tracking-[-0.02em]">{title}</p>
      </div>
      <div className="flex items-center gap-2.5">{children}</div>
    </div>
  );
}

export function Bell({ count }: { count: number }) {
  return (
    <span className="bp-icon-btn relative">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
      <span className="bp-badge">{count}</span>
    </span>
  );
}

export function Avatar({ text, i = 0, size = 26 }: { text: string; i?: number; size?: number }) {
  const mix = [88, 62, 40, 24][i % 4];
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-bold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `color-mix(in srgb, var(--brand) ${mix}%, #fff)`,
        color: mix > 50 ? "var(--on-brand)" : INK,
        boxShadow: "0 0 0 2px #fff",
      }}
    >
      {text}
    </span>
  );
}

/* ---------------------------------------------------------------- student */

/** Deterministic attendance for the heatmap: 0 no class, 1 present, 2 late, 3 absent. */
const heat = Array.from({ length: 18 * 5 }, (_, i) => {
  const r = (i * 37 + 11) % 23;
  return r === 0 ? 3 : r === 7 || r === 15 ? 2 : r === 4 ? 0 : 1;
});

export function StudentView({ cur, go }: { cur: Curriculum; go?: (page: string) => void }) {
  return (
    <>
      <Header date="Thursday, 12 March" title="Welcome back, Sara.">
        <span className="bp-chip">
          <i className="bp-chip-dot" /> 12-day streak
        </span>
        <Bell count={3} />
      </Header>

      <div className="bp-live mt-4">
        <span className="bp-pulse" />
        <span>
          <span className="block text-[11.5px] opacity-80">Live now, started 6 minutes ago</span>
          <span className="block text-[16px] font-semibold">
            {cur.courses[0]}: {cur.topics[0]}
          </span>
        </span>
        <span className="ml-auto flex items-center gap-3">
          <span className="flex -space-x-2">
            {["AR", "ZM", "HN", "YS"].map((t, i) => (
              <Avatar key={t} text={t} i={i + 1} size={26} />
            ))}
          </span>
          <span className="text-[12px] opacity-85">38 classmates in</span>
          <button type="button" className="bp-join !ml-2" onClick={() => go?.("Live classes")}>
            Join class
          </button>
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-[1.6fr_1fr] gap-3.5">
        <Card
          title="Your test scores"
          aside={
            <span className="flex items-center gap-3 text-[11.5px]" style={{ color: MUTED }}>
              <span className="flex items-center gap-1.5">
                <i className="bp-key" /> You
              </span>
              <span className="flex items-center gap-1.5">
                <i className="bp-key bp-key--dash" /> Class average
              </span>
              <Delta>+9 this term</Delta>
            </span>
          }
        >
          <AreaChart data={[64, 69, 66, 74, 72, 79, 77, 85]} compare={[62, 64, 63, 66, 67, 68, 69, 70]} labels={["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8"]} w={468} h={168} min={50} max={95} />
        </Card>
        <Card title="Syllabus covered">
          <div className="flex items-center gap-4">
            <Ring value={68} size={104}>
              <span>
                <span className="block text-[22px] font-bold leading-none">68%</span>
                <span className="text-[10.5px]" style={{ color: MUTED }}>
                  of {cur.courses[0].split(" ").at(-1)}
                </span>
              </span>
            </Ring>
            <ul className="flex-1 space-y-3">
              {cur.courses.slice(0, 2).map((c, i) => (
                <li key={c}>
                  <div className="flex justify-between text-[11.5px]">
                    <span className="truncate pr-2">{c.split(" ").slice(-2).join(" ")}</span>
                    <span className="font-semibold">{[68, 54, 81][i]}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#eef0f5]">
                    <div className="bp-bar-fill h-full rounded-full" style={{ width: `${[68, 54, 81][i]}%`, animationDelay: `${0.15 + i * 0.1}s` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="mt-3.5 grid grid-cols-[1fr_1.15fr] gap-3.5">
        <Card title="Attendance" aside={<span className="text-[12px] font-semibold">94% this term</span>}>
          <div className="grid grid-flow-col grid-rows-5 grid-cols-[repeat(18,minmax(0,1fr))] gap-[4px]">
            {heat.map((v, i) => (
              <i key={i} className={`bp-cell bp-cell--${v}`} style={{ "--d": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-[11px]" style={{ color: MUTED }}>
            {[
              ["1", "Present"],
              ["2", "Late"],
              ["3", "Absent"],
            ].map(([k, l]) => (
              <span key={k} className="flex items-center gap-1.5">
                <i className={`bp-cell bp-cell--${k} !animate-none`} /> {l}
              </span>
            ))}
          </div>
        </Card>
        <Card title="Coming up">
          <ol className="bp-timeline">
            {[
              ["Today, 7:00 pm", `${cur.courses[1]}: chapter 4 test`, "Test", true],
              ["Saturday, 4:00 pm", `${cur.courses[1]}: ${cur.topics[1]}`, "Class", false],
              ["Sunday", `New recording: ${cur.topics[0]}, part 2`, "Recording", false],
            ].map(([when, what, tag, hot]) => (
              <li key={what as string} className={hot ? "is-hot" : ""}>
                <span className="text-[11px]" style={{ color: MUTED }}>
                  {when}
                </span>
                <span className="flex items-center justify-between gap-3">
                  <span className="truncate text-[13px] font-medium">{what}</span>
                  <span className="bp-tag">{tag}</span>
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- parent */

export function ParentView({ cur, go }: { cur: Curriculum; go?: (page: string) => void }) {
  const months = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
  const sara = [71, 74, 72, 78, 81, 84];
  const cls = [68, 69, 70, 69, 71, 72];
  return (
    <>
      <Header date="Sara Khan, this term" title="How Sara is doing.">
        <span className="bp-seg-mini">
          <span className="is-on">Sara</span>
          <span>Omar</span>
        </span>
        <Bell count={2} />
      </Header>

      <div className="mt-4 grid grid-cols-4 gap-3">
        <Kpi label="Attendance" value="94%" note="31 of 33 classes" spark={[88, 90, 91, 89, 93, 94]} delta="+3%" />
        <Kpi label="Average score" value="84%" note="Class average 72%" spark={sara} delta="+6" />
        <Kpi label="Homework" value="18/19" note="Handed in on time" spark={[12, 13, 15, 15, 17, 18]} />
        <Kpi label="Fees" value="Paid" note="Up to March" />
      </div>

      <div className="mt-3.5 grid grid-cols-[1.55fr_1fr] gap-3.5">
        <Card
          title="Sara against the class average"
          aside={
            <span className="flex items-center gap-3 text-[11.5px]" style={{ color: MUTED }}>
              <span className="flex items-center gap-1.5">
                <i className="bp-key" /> Sara
              </span>
              <span className="flex items-center gap-1.5">
                <i className="bp-key bp-key--grey" /> Class
              </span>
            </span>
          }
        >
          <svg width="466" height="176" className="block">
            {[60, 70, 80, 90].map((t) => {
              const yy = 150 - ((t - 50) / 45) * 140;
              return (
                <g key={t}>
                  <line x1="30" x2="466" y1={yy} y2={yy} stroke={LINE} strokeDasharray="3 4" />
                  <text x="22" y={yy + 4} textAnchor="end" fontSize="10.5" fill={MUTED}>
                    {t}
                  </text>
                </g>
              );
            })}
            {months.map((m, i) => {
              const gx = 48 + i * 70;
              const hA = ((sara[i] - 50) / 45) * 140;
              const hB = ((cls[i] - 50) / 45) * 140;
              return (
                <g key={m}>
                  <rect x={gx} y={150 - hA} width="20" height={hA} rx="4" fill="var(--brand)" className="bp-grow" style={{ "--d": i * 2 } as React.CSSProperties} />
                  <rect x={gx + 23} y={150 - hB} width="20" height={hB} rx="4" fill="#d5d9e5" className="bp-grow" style={{ "--d": i * 2 + 1 } as React.CSSProperties} />
                  <text x={gx + 21} y="168" textAnchor="middle" fontSize="10.5" fill={MUTED}>
                    {m}
                  </text>
                  {i === months.length - 1 && (
                    <text x={gx + 10} y={150 - hA - 7} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} className="bp-pop">
                      {sara[i]}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </Card>
        <Card title="Fees this year">
          <div className="flex items-center gap-4">
            <Ring value={83} size={100} stroke={12}>
              <span>
                <span className="block text-[20px] font-bold leading-none">5/6</span>
                <span className="text-[10.5px]" style={{ color: MUTED }}>
                  months paid
                </span>
              </span>
            </Ring>
            <div className="flex-1">
              <p className="text-[12px]" style={{ color: MUTED }}>
                April fees
              </p>
              <p className="text-[15px] font-semibold">Due on the 10th</p>
              <button type="button" className="bp-btn mt-3" onClick={() => go?.("Fees")}>
                Pay April fees
              </button>
              <p className="mt-2 text-[11px]" style={{ color: MUTED }}>
                Receipts download as PDF
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-3.5 grid grid-cols-[1fr_1fr] gap-3.5">
        <Card title="Note from the teacher">
          <div className="flex gap-3">
            <Avatar text="MA" size={34} />
            <div>
              <p className="text-[13px] font-semibold">
                Mr Ahmed<span className="font-normal" style={{ color: MUTED }}>, {cur.courses[0]}</span>
              </p>
              <p className="mt-1 text-[12.5px] leading-snug" style={{ color: "#3c4466" }}>
                Sara did really well on {cur.topics[0].toLowerCase()}. Two more past papers before the mock and she&apos;s ready.
              </p>
            </div>
          </div>
        </Card>
        <Card title="Latest results">
          <ul className="space-y-2">
            {[
              [`${cur.courses[0]}: chapter 3`, "17/20", 85],
              [`${cur.courses[1]}: quiz 5`, "9/10", 90],
              [`${cur.courses[0]}: worksheet 4`, "22/25", 88],
            ].map(([what, score, pct], i) => (
              <li key={what as string} className="flex items-center gap-3 text-[12.5px]">
                <span className="w-[170px] truncate">{what}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef0f5]">
                  <span className="bp-bar-fill block h-full rounded-full" style={{ width: `${pct}%`, animationDelay: `${0.2 + i * 0.1}s` }} />
                </span>
                <span className="w-9 text-right font-semibold">{score}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- teacher */

export function TeacherView({ cur, go }: { cur: Curriculum; go?: (page: string) => void }) {
  const [showFees, setShowFees] = useState(false);
  const buckets = ["<40", "40s", "50s", "60s", "70s", "80s", "90+"];
  const counts = [2, 3, 6, 11, 14, 9, 5];
  const top = Math.max(...counts);
  return (
    <>
      <Header date="Thursday, 12 March" title="Good evening, Mr Ahmed.">
        <span className="text-[12px]" style={{ color: MUTED }}>
          Next class at 6:00 pm
        </span>
        <button type="button" className="bp-btn !px-4 !py-2" onClick={() => go?.("Live classes")}>
          Start class
        </button>
        <Bell count={5} />
      </Header>

      <div className="mt-4 grid grid-cols-4 gap-3">
        <Kpi label="Total courses" value="4" note="All statuses" />
        <Kpi label="Total students" value="128" note="Actively enrolled" spark={[104, 109, 112, 118, 121, 128]} delta="+6" />
        <div className="bp-card !py-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[12.5px]" style={{ color: MUTED }}>
              Fee collected
            </p>
            <button type="button" onClick={() => setShowFees((v) => !v)} className="bp-eye" aria-label={showFees ? "Hide fees" : "Show fees"}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
                {!showFees && <path d="M3 3l18 18" />}
              </svg>
            </button>
          </div>
          <p className="bp-kpi mt-1.5">{showFees ? "AED 52,400" : "******"}</p>
          <p className="mt-0.5 text-[11.5px]" style={{ color: MUTED }}>
            {showFees ? "This month, paid payments" : "Hidden. Tap the eye to show"}
          </p>
        </div>
        <Kpi label="Upcoming classes" value="3" note="Scheduled sessions" />
      </div>

      <div className="mt-3.5 grid grid-cols-[1.55fr_1fr] gap-3.5">
        <Card title="Students per course" aside={<span className="text-[11.5px]" style={{ color: MUTED }}>Active enrollments</span>}>
          <svg width="462" height="150" className="block">
            {[
              ["Batch A", 46],
              ["Batch B", 39],
              ["Past papers", 31],
              ["Summer", 12],
            ].map(([l, v], i) => {
              const bh = ((v as number) / 46) * 104;
              const x = 26 + i * 112;
              return (
                <g key={l as string}>
                  <line x1="0" x2="462" y1="126" y2="126" stroke={LINE} />
                  <rect x={x} y={126 - bh} width="64" height={bh} rx="7" fill="var(--brand)" opacity={1 - i * 0.16} className="bp-grow" style={{ "--d": i } as React.CSSProperties} />
                  <text x={x + 32} y={120 - bh} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} className="bp-pop">
                    {v}
                  </text>
                  <text x={x + 32} y="144" textAnchor="middle" fontSize="10.5" fill={MUTED}>
                    {l}
                  </text>
                </g>
              );
            })}
          </svg>
        </Card>
        <Card title="Courses by status">
          <div className="flex items-center gap-4">
            <Ring value={75} size={104} stroke={12}>
              <span>
                <span className="block text-[22px] font-bold leading-none">3/4</span>
                <span className="text-[10.5px]" style={{ color: MUTED }}>
                  live now
                </span>
              </span>
            </Ring>
            <ul className="flex-1 space-y-2.5 text-[12.5px]">
              {[
                ["Live", 3, "var(--brand)"],
                ["Enrolling", 1, "color-mix(in srgb, var(--brand) 40%, #fff)"],
                ["Archived", 2, "#d5d9e5"],
              ].map(([l, n, c]) => (
                <li key={l as string} className="flex items-center gap-2">
                  <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: c as string }} />
                  <span className="flex-1">{l}</span>
                  <b>{n}</b>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="mt-3.5 grid grid-cols-[1.2fr_1fr] gap-3.5">
        <Card title="Today's classes">
          <ul className="space-y-2">
            {[
              ["4:00 pm", `${cur.courses[0]}: ${cur.topics[0]}`, "41 of 46 attended", "done"],
              ["6:00 pm", `${cur.courses[0]}: past paper practice`, "Starts in 1 hour", "next"],
              ["8:00 pm", `${cur.courses[0]}, batch B: ${cur.topics[0]}`, "39 students", "later"],
            ].map(([when, what, note, state]) => (
              <li key={when} className={`bp-class bp-class--${state}`}>
                <span className="w-14 shrink-0 text-[12px] font-semibold">{when}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-medium">{what}</span>
                  <span className="text-[11px]" style={{ color: MUTED }}>
                    {note}
                  </span>
                </span>
                {state === "done" && <span className="bp-tag">Ended</span>}
                {state === "next" && (
                  <button type="button" className="bp-btn !px-3 !py-1.5 !text-[11.5px]" onClick={() => go?.("Live classes")}>
                    Start
                  </button>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Top of the class">
          <ul className="space-y-2.5">
            {[
              ["Ayesha R.", 96],
              ["Zain M.", 93],
              ["Sara K.", 91],
              ["Hamza N.", 88],
            ].map(([n, s], i) => (
              <li key={n} className="flex items-center gap-2.5 text-[12.5px]">
                <span className="w-3 text-[11px] font-semibold" style={{ color: MUTED }}>
                  {i + 1}
                </span>
                <Avatar text={(n as string).split(" ").map((p) => p[0]).join("")} i={i} size={24} />
                <span className="w-[72px] truncate">{n}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef0f5]">
                  <span className="bp-bar-fill block h-full rounded-full" style={{ width: `${s}%`, animationDelay: `${0.2 + i * 0.08}s` }} />
                </span>
                <span className="w-8 text-right font-semibold">{s}%</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

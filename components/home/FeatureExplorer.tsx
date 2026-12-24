"use client";

import { useState } from "react";

type Role = "owner" | "teacher" | "student" | "parent";

const ROLES: { id: Role | "all"; label: string; blurb: string }[] = [
  { id: "all", label: "Everyone", blurb: "Six areas, one login for each person. Pick a role to see what they get." },
  { id: "owner", label: "Owner", blurb: "Fees, staff, enrolments and the whole academy, without a spreadsheet." },
  { id: "teacher", label: "Teacher", blurb: "Teach the class. Scheduling, attendance and marking take care of themselves." },
  { id: "student", label: "Student", blurb: "Every class, recording, paper and test for their course, on their phone." },
  { id: "parent", label: "Parent", blurb: "Attendance and fees for each child, without calling the academy." },
];

const GROUPS: { title: string; items: [text: string, roles: Role[]][] }[] = [
  {
    title: "Live classes",
    items: [
      ["Zoom meetings created for you", ["owner", "teacher"]],
      ["Attendance taken from Zoom", ["owner", "teacher", "parent"]],
      ["One-tap join, one device per link", ["student"]],
      ["Several batches in one class", ["teacher"]],
    ],
  },
  {
    title: "Recordings and notes",
    items: [
      ["Recordings in chapter folders", ["student", "teacher"]],
      ["Autoplay, with next and previous", ["student"]],
      ["Notes and books in the browser", ["student", "teacher"]],
      ["Topical and yearly past papers", ["student", "teacher"]],
      ["Share content across courses", ["teacher", "owner"]],
    ],
  },
  {
    title: "Tests",
    items: [
      ["Timed MCQs, marked instantly", ["student", "teacher"]],
      ["A whole test uploaded from Word", ["teacher"]],
      ["Quizzes and assignments", ["student", "teacher"]],
      ["Checked copies sent back", ["student", "teacher"]],
    ],
  },
  {
    title: "Fees",
    items: [
      ["Monthly fee schedules", ["owner", "parent"]],
      ["Online payment or receipt upload", ["owner", "parent", "student"]],
      ["Free months, waivers and coupons", ["owner"]],
      ["Reminders for overdue fees", ["owner", "parent"]],
    ],
  },
  {
    title: "Parents",
    items: [
      ["A login linked to each child", ["parent"]],
      ["Attendance after every class", ["parent"]],
      ["Fees paid and due", ["parent"]],
      ["A direct line to the academy", ["parent", "owner"]],
    ],
  },
  {
    title: "Running the academy",
    items: [
      ["Roles for every staff member", ["owner"]],
      ["Sign-ups and enrolments", ["owner"]],
      ["Excel and PDF exports", ["owner"]],
      ["Works on any phone", ["owner", "teacher", "student", "parent"]],
    ],
  },
];

const countFor = (role: Role) => GROUPS.reduce((n, g) => n + g.items.filter(([, r]) => r.includes(role)).length, 0);

/** The feature list as a role explorer: pick a role and its features light up with a red tick. */
export function FeatureExplorer() {
  const [role, setRole] = useState<Role | "all">("all");
  const active = ROLES.find((r) => r.id === role)!;

  function onKey(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = ROLES.findIndex((r) => r.id === role);
    const next = ROLES[(i + step + ROLES.length) % ROLES.length].id;
    setRole(next);
    document.getElementById(`fx-${next}`)?.focus();
  }

  return (
    <div className="fx" data-role={role}>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="radiogroup" aria-label="Show features for" className="fx-roles" onKeyDown={onKey}>
          {ROLES.map((r) => (
            <button
              key={r.id}
              id={`fx-${r.id}`}
              type="button"
              role="radio"
              aria-checked={role === r.id}
              tabIndex={role === r.id ? 0 : -1}
              onClick={() => setRole(r.id)}
              className="fx-role"
            >
              {r.label}
              {r.id !== "all" && <span className="fx-count">{countFor(r.id)}</span>}
            </button>
          ))}
        </div>
        <p key={role} className="fx-blurb max-w-md text-muted" aria-live="polite">
          {active.blurb}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-3">
        {GROUPS.map((g) => {
          const lit = role === "all" ? g.items.length : g.items.filter(([, r]) => r.includes(role)).length;
          return (
            <div key={g.title} className="fx-group" data-empty={lit === 0 || undefined}>
              <div className="fx-rule" aria-hidden="true" />
              <h3 className="flex items-baseline justify-between gap-3 text-lg sm:text-xl">
                {g.title}
                {role !== "all" && (
                  <span className="text-sm font-normal text-dim tabular-nums">
                    {lit} of {g.items.length}
                  </span>
                )}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map(([text, roles], i) => {
                  const on = role === "all" || roles.includes(role);
                  return (
                    <li key={text} className="fx-item" data-on={on} style={{ "--d": `${i * 45}ms` } as React.CSSProperties}>
                      <svg className="fx-tick" viewBox="0 0 40 32" aria-hidden="true">
                        <path d="M3 17 C 8 21, 11 25, 14 29 C 20 18, 28 9, 37 3" pathLength={1} />
                      </svg>
                      <span>{text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

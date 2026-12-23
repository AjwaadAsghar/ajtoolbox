"use client";

import { useId, useMemo, useState } from "react";
import { Scaled } from "@/components/lms/Scaled";

const SWATCHES = [
  { name: "Maroon", hex: "#8a1c2b" },
  { name: "Teal", hex: "#0f766e" },
  { name: "Royal blue", hex: "#2342d8" },
  { name: "Purple", hex: "#5b2a86" },
  { name: "Orange", hex: "#d9480f" },
  { name: "Charcoal", hex: "#1f2937" },
];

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

/**
 * "See it with your name on it": type an academy name, pick a colour, and a sample LMS
 * dashboard rebrands itself on lms.<name>.com.
 */
export function BrandPreview() {
  const [name, setName] = useState(DEFAULT_NAME);
  const [color, setColor] = useState(SWATCHES[0].hex);
  const id = useId();

  const shown = name.trim() || DEFAULT_NAME;
  const slug = useMemo(() => shown.toLowerCase().replace(/[^a-z0-9]/g, "") || "youracademy", [shown]);
  const domain = `lms.${slug}.com`;
  const vars = { "--brand": color, "--on-brand": textOn(color) } as React.CSSProperties;

  return (
    <div className="bp grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14">
      <div className="bp-controls">
        <label htmlFor={`${id}-name`} className="block text-sm font-medium">
          Your academy&apos;s name
        </label>
        <input
          id={`${id}-name`}
          value={name}
          maxLength={32}
          autoComplete="organization"
          onChange={(e) => setName(e.target.value)}
          className="bp-input mt-2"
        />

        <fieldset className="mt-7">
          <legend className="text-sm font-medium">Your colour</legend>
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

        <p className="mt-8 text-[15px] leading-relaxed text-muted">
          Your students and parents would log in at <span className="font-semibold text-fg">{domain}</span>. Your logo goes where the initials are.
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
        <Scaled width={1040} height={600} label={`Sample student dashboard for ${shown} at ${domain}`}>
          <Dashboard name={shown} />
        </Scaled>
      </div>
    </div>
  );
}

function Dashboard({ name }: { name: string }) {
  const nav = ["Dashboard", "My courses", "Live classes", "Tests", "Fees"];
  return (
    <div className="bp-app">
      <aside className="bp-side">
        <div className="flex items-center gap-3">
          <span className="bp-logo">{initials(name)}</span>
          <span className="bp-name">{name}</span>
        </div>
        <ul className="mt-9 space-y-1">
          {nav.map((n, i) => (
            <li key={n} className={i === 0 ? "bp-nav bp-nav--on" : "bp-nav"}>
              {n}
            </li>
          ))}
        </ul>
        <div className="bp-user">
          <span className="bp-avatar">SK</span>
          <span>
            Sara Khan
            <span className="block text-[12px] opacity-70">IGCSE, Year 10</span>
          </span>
        </div>
      </aside>

      <main className="bp-main">
        <p className="text-[13px] text-[#6b7290]">Thursday, 12 March</p>
        <p className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-[#0e1a47]">Welcome back, Sara.</p>

        <div className="bp-live">
          <span className="bp-pulse" />
          <span>
            <span className="block text-[12px] opacity-80">Live now, started 6 minutes ago</span>
            <span className="block text-[17px] font-semibold">IGCSE Physics: Forces and motion</span>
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
              <p className="text-[13px] text-[#6b7290]">{k}</p>
              <p className="bp-stat__v">{v}</p>
              <p className="text-[12px] text-[#6b7290]">{s}</p>
            </div>
          ))}
        </div>

        <div className="bp-card mt-5">
          <p className="text-[14px] font-semibold text-[#0e1a47]">Coming up</p>
          <ul className="mt-3 divide-y divide-[#e3e6ee] text-[14px] text-[#0e1a47]">
            {[
              ["Today, 7:00 pm", "Chapter 4 test, 20 questions", "Test"],
              ["Saturday, 4:00 pm", "A Level Maths: Integration", "Class"],
              ["Sunday", "New recording: Moments and levers", "Recording"],
            ].map(([when, what, tag]) => (
              <li key={what} className="flex items-center gap-4 py-2.5">
                <span className="w-36 shrink-0 text-[#6b7290]">{when}</span>
                <span className="flex-1">{what}</span>
                <span className="bp-tag">{tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

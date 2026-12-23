"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Scaled } from "@/components/lms/Scaled";

/**
 * One story, on a loop: a page is designed, coded and shipped, a customer
 * orders, and an automation handles the rest. Everything is driven by one
 * clock (t, in seconds), so each part can react to the others.
 */
const LOOP = 18;
const FINAL = 15; // the frame shown when motion is reduced

const W = 560;
const H = 614;
const DESIGNER = "var(--color-glow-violet)";

/* ---------------------------------------------------------------- code */
type Tok = [string, string];
const C = { kw: "#c4a7ff", fn: "#f4f2ed", tag: "#8fd3ff", attr: "#d4ff3a", txt: "#e9e7e1", p: "#8f8c85" };
const CODE: Tok[][] = [
  [["export function ", C.kw], ["Order", C.fn], ["() {", C.p]],
  [["  return ", C.kw], ["(", C.p]],
  [["    <", C.p], ["Button", C.tag], [" onClick", C.attr], ["={", C.p], ["placeOrder", C.fn], ["}>", C.p]],
  [["      Order for tomorrow", C.txt]],
  [["    </", C.p], ["Button", C.tag], [">", C.p]],
  [["  )", C.p]],
  [["}", C.p]],
];
const CODE_START = 3.6;
const CPS = 40;

/* ---------------------------------------------------------- automation */
const FLOW: { at: number; title: string; detail: string }[] = [
  { at: 8.3, title: "New order", detail: "Sara, 2 sourdough, collect 8am" },
  { at: 9.3, title: "AI writes the reply", detail: "In the bakery's own tone" },
  { at: 10.3, title: "Sent on WhatsApp", detail: "Delivered to Sara" },
  { at: 11.3, title: "Added to the orders sheet", detail: "Row 24, kitchen list updated" },
  { at: 12.3, title: "Invoice sent", detail: "£9.00 to Sara, pay by card" },
];

/* ------------------------------------------------------------- cursors */
type Pt = { x: number; y: number; at: number };
const DESIGN_PATH: Pt[] = [
  { at: 0, x: 210, y: 40 },
  { at: 0.7, x: 150, y: 84 },
  { at: 1.6, x: 300, y: 109 },
  { at: 2.4, x: 92, y: 158 },
  { at: 3.3, x: 250, y: 214 },
];
const CUSTOMER_PATH: Pt[] = [
  { at: 0, x: 300, y: 214 },
  { at: 7.4, x: 300, y: 214 },
  { at: 7.7, x: 96, y: 158 },
];
const pos = (path: Pt[], t: number) => [...path].reverse().find((p) => t >= p.at) ?? path[0];

export function HeroBuild() {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setT(FINAL);
      return;
    }
    const start = performance.now();
    const id = setInterval(() => setT(((performance.now() - start) / 1000) % LOOP), 50);
    return () => clearInterval(id);
  }, []);

  const at = (s: number) => t >= s;
  const between = (a: number, b: number) => t >= a && t < b;
  const shown = (s: number): CSSProperties => ({
    opacity: at(s) ? 1 : 0,
    transform: at(s) ? "none" : "translateY(6px)",
    transition: "opacity .5s, transform .7s cubic-bezier(.16,1,.3,1)",
  });

  const live = at(7.3);
  const ordered = between(8, 9.8);
  const typed = Math.max(0, Math.floor((t - CODE_START) * CPS));
  const stage = FLOW.filter((f) => at(f.at)).length; // 0..FLOW.length
  const paid = at(13.6);

  const d = pos(DESIGN_PATH, t);
  const c = pos(CUSTOMER_PATH, t);

  return (
    <Scaled width={W} height={H} className="hero-mix overflow-visible!">
      <div
        className="relative size-full transition-opacity duration-500"
        style={{ opacity: t > 0.25 && t < LOOP - 0.7 ? 1 : 0 }}
        aria-hidden="true"
      >
        {/* ---------------- Design ---------------- */}
        <Panel style={{ left: 0, top: 8, width: 362, height: 284, zIndex: 10 }}>
          <div className="flex items-center justify-between px-4 pt-3 text-[11px]">
            <span className="text-muted">Design</span>
            <span className="text-dim transition-colors duration-500" style={{ color: live ? "var(--color-fg)" : undefined }}>
              {live ? "Live on harbourbakery.co.uk" : "Draft"}
            </span>
          </div>

          <div className="relative mx-3.5 mt-2.5 h-[234px] rounded-xl bg-ink-2">
            <div className="absolute left-4 right-14 top-3.5 flex items-center justify-between" style={shown(0.3)}>
              <span className="font-display text-[14px]">Harbour Bakery</span>
              <span className="flex gap-3 text-[9.5px] text-muted">
                <span>Menu</span>
                <span>Visit</span>
              </span>
            </div>

            <div className="absolute left-4 top-[46px] w-[210px]" style={shown(0.8)}>
              <p className="font-display text-[27px] leading-[0.98] tracking-[-0.02em]">Fresh bread, every morning.</p>
              <Selection on={between(0.8, 1.7)} />
            </div>

            <p className="absolute left-4 top-[112px] text-[10px] text-muted" style={shown(1.2)}>
              Order by 8pm, collect from 7am.
            </p>

            <div className="absolute left-4 top-[140px]" style={shown(2.4)}>
              <span
                className="relative block rounded-full px-3.5 py-[7px] text-[10.5px] font-medium transition-colors duration-500"
                style={{
                  background: at(2.9) ? "var(--color-accent)" : "color-mix(in srgb, var(--color-fg) 12%, transparent)",
                  color: at(2.9) ? "var(--color-accent-ink)" : "var(--color-fg)",
                }}
              >
                {ordered ? "Order placed" : "Order for tomorrow"}
                {between(7.85, 8.6) && <span className="hm-ripple" />}
              </span>
              <Selection on={between(2.4, 3.3)} />
            </div>

            {/* palette */}
            <div className="absolute right-3.5 top-[50px] flex flex-col gap-1.5" style={shown(0.2)}>
              {["var(--color-fg)", "#efe6d6", "var(--color-accent)", "#b8662f"].map((bg, i) => (
                <span
                  key={i}
                  className="block size-[18px] rounded-md ring-1 ring-line transition-shadow duration-300"
                  style={{ background: bg, boxShadow: i === 2 && between(1.7, 3.3) ? `0 0 0 2px var(--color-ink-2), 0 0 0 3.5px ${DESIGNER}` : undefined }}
                />
              ))}
            </div>
            <span
              className="absolute right-11 top-[100px] rounded bg-fg px-1.5 py-0.5 font-mono text-[9px] text-ink transition-opacity duration-300"
              style={{ opacity: between(1.7, 2.6) ? 1 : 0 }}
            >
              Fill, lime
            </span>

            <div className="absolute inset-x-4 top-[184px] grid grid-cols-2 gap-4" style={shown(3)}>
              {[
                ["Sourdough", "£4.50"],
                ["Croissant", "£2.20"],
              ].map(([n, p]) => (
                <div key={n} className="flex justify-between border-t border-fg/70 pt-1.5 text-[10px]">
                  <span>{n}</span>
                  <span className="text-muted tabular-nums">{p}</span>
                </div>
              ))}
            </div>

            <Cursor x={d.x} y={d.y} label="Design" color={DESIGNER} on={between(0.3, 3.6)} />
            <Cursor x={c.x} y={c.y} label="Customer" color="var(--color-fg)" labelInk on={between(7.35, 9.4)} />
          </div>
        </Panel>

        {/* ---------------- Code ---------------- */}
        <div
          className="absolute overflow-hidden rounded-2xl bg-[#141413] shadow-[0_24px_50px_-24px_rgb(0_0_0/0.55)] ring-1 ring-white/10"
          style={{ left: 22, top: 268, width: 344, height: 218, zIndex: 20 }}
        >
          <div className="px-4 pt-3 text-[11px] text-[#8f8c85]">Order.tsx</div>
          <pre className="mt-2 px-4 font-mono text-[11.5px] leading-[17px]">
            {renderCode(typed, at(CODE_START) && !at(6.8))}
          </pre>
          <div className="mt-2 border-t border-white/10 px-4 pt-2 font-mono text-[11px] leading-[17px]">
            <div className="text-[#8f8c85]" style={{ opacity: at(6.8) ? 1 : 0 }}>
              $ git push
            </div>
            <div className="text-[#d4ff3a] transition-opacity duration-300" style={{ opacity: live ? 1 : 0 }}>
              Deployed to production
            </div>
          </div>
        </div>

        {/* ---------------- Automation ---------------- */}
        <Panel style={{ left: 332, top: 36, width: 222, height: 344, zIndex: 30 }}>
          <div className="px-4 pt-3">
            <p className="text-[11px] text-muted">Automation</p>
            <p className="mt-0.5 text-[13px] font-medium">When an order comes in</p>
          </div>
          <ol className="relative mx-4 mt-4">
            <span className="absolute bottom-[34px] left-[5px] top-[6px] w-px bg-line" />
            <span
              className="absolute left-[2px] size-[7px] rounded-full bg-accent-deep transition-[top,opacity] duration-[900ms] ease-in-out"
              style={{ top: 6 + Math.max(0, stage - 1) * 52, opacity: stage > 0 && stage < FLOW.length ? 1 : 0 }}
            />
            {FLOW.map((f, i) => {
              const done = i < stage;
              return (
                <li key={f.title} className="relative flex h-[52px] gap-3">
                  <span
                    className="relative mt-[3px] size-[11px] shrink-0 rounded-full border transition-colors duration-500"
                    style={{
                      background: done ? "var(--color-accent)" : "var(--color-surface)",
                      borderColor: done ? "var(--color-accent-deep)" : "var(--color-line)",
                    }}
                  />
                  <span className="transition-opacity duration-500" style={{ opacity: done ? 1 : 0.38 }}>
                    <span className="block text-[11.5px] font-medium leading-tight">{f.title}</span>
                    <span className="mt-0.5 block text-[10px] leading-tight text-muted">{f.detail}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </Panel>

        {/* ---------------- Message on the customer's phone ---------------- */}
        <div
          className="absolute rounded-2xl bg-surface p-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)] ring-1 ring-line"
          style={{ left: 342, top: 394, width: 212, zIndex: 40, ...shown(10.4) }}
        >
          <p className="text-[9.5px] text-muted">WhatsApp, now</p>
          <p className="mt-1 text-[11px] font-medium">Harbour Bakery</p>
          <p className="mt-0.5 text-[10.5px] leading-snug text-muted">
            Thanks Sara! Two sourdough loaves, ready for you at 8am tomorrow.
          </p>
        </div>

        {/* ---------------- Invoice ---------------- */}
        <div
          className="absolute rounded-2xl bg-surface px-4 py-3.5 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)] ring-1 ring-line"
          style={{ left: 44, top: 498, width: 268, zIndex: 40, ...shown(12.4) }}
        >
          <div className="flex items-center justify-between">
            <p className="text-[11.5px] font-medium">Invoice 0024</p>
            <span
              className="rounded-full px-2 py-0.5 text-[9.5px] font-medium transition-[background-color,color,transform] duration-300"
              style={{
                background: paid ? "var(--color-accent)" : "color-mix(in srgb, var(--color-fg) 10%, transparent)",
                color: paid ? "var(--color-accent-ink)" : "var(--color-muted)",
                transform: between(13.6, 13.9) ? "scale(1.12)" : "none",
              }}
            >
              {paid ? "Paid" : "Due"}
            </span>
          </div>
          <div className="mt-2 flex justify-between border-t border-line pt-2 text-[10px] text-muted">
            <span>Sara, 2 × Sourdough</span>
            <span className="tabular-nums">£9.00</span>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <p className="font-display text-[24px] leading-none tabular-nums">£9.00</p>
            <p className="text-[9.5px] text-muted">{paid ? "Paid by card, 8:14pm" : "Sent 8:12pm"}</p>
          </div>
        </div>

        {/* ---------------- Orders today ---------------- */}
        <div
          className="absolute flex items-end justify-between rounded-2xl bg-surface px-3.5 py-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)] ring-1 ring-line"
          style={{ left: 382, top: 500, width: 172, zIndex: 40, ...shown(9.8) }}
        >
          <div>
            <p className="text-[9.5px] text-muted">Orders today</p>
            <p className="font-display text-[30px] leading-none tabular-nums">{at(11.4) ? 24 : 23}</p>
          </div>
          <div className="flex h-9 items-end gap-[3px]">
            {[38, 52, 44, 66, 58, 74].map((h, i) => (
              <span key={i} className="w-[7px] rounded-[2px] bg-fg/20" style={{ height: `${h}%` }} />
            ))}
            <span
              className="w-[7px] rounded-[2px] bg-accent-deep transition-[height] duration-700"
              style={{ height: at(11.4) ? "100%" : "80%" }}
            />
          </div>
        </div>
      </div>
    </Scaled>
  );
}

function renderCode(typed: number, caret: boolean) {
  let left = typed;
  const out: ReactNode[] = [];
  let caretPlaced = false;
  CODE.forEach((line, li) => {
    const parts: ReactNode[] = [];
    line.forEach(([text, color], ti) => {
      if (left <= 0) return;
      const s = text.slice(0, left);
      left -= text.length;
      parts.push(
        <span key={ti} style={{ color }}>
          {s}
        </span>,
      );
    });
    const lineDone = left > 0;
    if (!caretPlaced && caret && !lineDone) {
      parts.push(<span key="c" className="hm-caret" />);
      caretPlaced = true;
    }
    out.push(<div key={li}>{parts.length ? parts : "\u00a0"}</div>);
  });
  return out;
}

function Panel({ style, children }: { style: CSSProperties; children: ReactNode }) {
  return (
    <div
      className="absolute overflow-hidden rounded-2xl bg-surface shadow-[0_24px_50px_-26px_rgb(0_0_0/0.35)] ring-1 ring-line"
      style={style}
    >
      {children}
    </div>
  );
}

function Selection({ on }: { on: boolean }) {
  const corner = "absolute size-[6px] border bg-white";
  return (
    <span
      className="pointer-events-none absolute -inset-[5px] border transition-opacity duration-200"
      style={{ borderColor: DESIGNER, opacity: on ? 1 : 0 }}
    >
      {["-left-[3.5px] -top-[3.5px]", "-right-[3.5px] -top-[3.5px]", "-bottom-[3.5px] -left-[3.5px]", "-bottom-[3.5px] -right-[3.5px]"].map((p) => (
        <span key={p} className={`${corner} ${p}`} style={{ borderColor: DESIGNER }} />
      ))}
    </span>
  );
}

function Cursor({ x, y, label, color, on, labelInk }: { x: number; y: number; label: string; color: string; on: boolean; labelInk?: boolean }) {
  return (
    <span
      className="pointer-events-none absolute left-0 top-0 z-10"
      style={{
        transform: `translate(${x}px, ${y}px)`,
        opacity: on ? 1 : 0,
        transition: "transform .75s cubic-bezier(.65,0,.35,1), opacity .3s",
      }}
    >
      <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
        <path d="M1 1l11.5 6.2-5.3 1.4-2.2 5.2L1 1z" fill={color} stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span
        className="absolute left-3 top-3.5 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[9.5px] font-medium"
        style={{ background: color, color: labelInk ? "var(--color-ink)" : "white" }}
      >
        {label}
      </span>
    </span>
  );
}
